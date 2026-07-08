package com.rdt.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RDTSbeSbrService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();
	private final String TABLE_NAME = "MD_RDT_Suspicious_Behavior_Customer";

	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String perm, JSONObject objSearch, String mx, HttpServletRequest req) {
		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) page = 1;
		int end = page * max;
		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);
		String sql = "SELECT * FROM ("
				+ "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date DESC) AS r,* FROM ("
				+ gen.get("sql").get(0) + ") data "
				+ ") elem WHERE elem.r BETWEEN " + sta + " AND " + end;

		List<Map<String, String>> list = query.list(gen.get("params"), sql);
		List<Map<String, String>> RESULT_SEARCH = new ArrayList<Map<String, String>>();

		for (Map<String, String> m : list) {
			String state = "n";
			Map<String, String> map = new HashMap<String, String>();
			map.putAll(m);
			String createDate = Process.toDateDisplayFormat(m.get("cre_dte_tme"));
			String updateDate = Process.toDateDisplayFormat(m.get("upd_dte_tme"));
			if (updateDate != null && !updateDate.isEmpty()) state = "c";
			String text = state.equals("c") ? updateDate + " --- " + m.get("user_id")
					: createDate + " --- " + m.get("user_id");
			if (Process.isNullOrEmpty(m.get("user_id")))
				text = state.equals("c") ? updateDate : createDate;

			map.put("state", state);
			map.put("text", text);

			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", m.get("dept_code"));
			param.put("fcnCode", "DS_SBE");
			param.put("mode", "A");
			map.put("permAdd", roleService.permission(param).toString());
			param.put("mode", "D");
			map.put("permRemove", roleService.permission(param).toString());

			JSONObject jsonData = new JSONObject();
			jsonData.putAll(map);
			RESULT_SEARCH.add(jsonData);
		}
		return RESULT_SEARCH;
	}

	@SuppressWarnings("unchecked")
	public Object listCount(String perm, JSONObject objSearch, String mx, HttpServletRequest req) {
		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);
		String sql = "SELECT COUNT(*) AS range FROM (" + gen.get("sql").get(0) + ") data";
		List<Map<String, String>> list = query.list(gen.get("params"), sql);
		Double range = Double.parseDouble(list.get(0).get("range"));
		int pageAmount = (int) Math.ceil(range / Double.parseDouble(mx));
		if (pageAmount < 1) pageAmount = 1;
		JSONObject json = new JSONObject();
		json.put("countAll", range);
		json.put("pageAmount", pageAmount);
		return json;
	}

	private Map<String, List<String>> generateQuerySearch(String perm, JSONObject objSearch) {
		Map<String, List<String>> m = new HashMap<String, List<String>>();
		List<String> params = new ArrayList<String>();
		List<String> listSql = new ArrayList<String>();

		List<String> permList = new ArrayList<String>();
		if (perm.indexOf(",") > 0) {
			permList = Arrays.asList(perm.split(","));
		} else {
			permList.add(perm);
		}
		String set = "";
		if (!perm.contains("EMPTY"))
			for (int i = 0; i < permList.size(); i++) {
				params.add(permList.get(i));
				set += "?";
				if (i != permList.size() - 1) set += ",";
			}

		String sql = "SELECT * FROM MD_RDT_Suspicious_Behavior_Customer WHERE 1=1";
		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " AND (dept_code IS NULL OR dept_code='')";
		} else if (!perm.contains("EMPTY")) {
			sql += " AND dept_code IN (" + set + ")";
		}

		if (objSearch.get("data_date") != null && !objSearch.get("data_date").toString().isEmpty()) {
			String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
			if (_sqlDate != null) {
				sql += " AND data_date = ?";
				params.add(_sqlDate);
			}
		}
		if (objSearch.get("reference_number") != null && !objSearch.get("reference_number").toString().isEmpty()) {
			sql += " AND reference_number LIKE '%" + objSearch.get("reference_number").toString() + "%'";
		}

		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}

	@SuppressWarnings("unchecked")
	public JSONArray getByKey(String data_date, String reference_number, String tb)
			throws org.json.simple.parser.ParseException {
		List<String> params = new ArrayList<String>();
		String sql = "SELECT * FROM " + tb + " WHERE 1=1";
		sql += " AND data_date = ?";
		params.add(Process.toDateSqlFormat(data_date));
		sql += " AND reference_number = ?";
		params.add(reference_number);
		List<Map<String, String>> results = query.list(params, sql);
		Gson gson = new Gson();
		JSONParser jsonParser = new JSONParser();
		return (JSONArray) jsonParser.parse(gson.toJson(results));
	}

	@SuppressWarnings("unchecked")
	public JSONArray getByOBJID(String objid) throws org.json.simple.parser.ParseException {
		List<String> params = new ArrayList<String>();
		String sql = "SELECT * FROM " + TABLE_NAME + " WHERE OBJID = ?";
		params.add(objid);
		List<Map<String, String>> results = query.list(params, sql);
		Gson gson = new Gson();
		JSONParser jsonParser = new JSONParser();
		return (JSONArray) jsonParser.parse(gson.toJson(results));
	}

	public String edit(Map<String, String> newValue, String permGrp, HttpServletRequest request, String tb) {
		Map<String, String> m = new HashMap<String, String>();
		m.putAll(newValue);
		m.put("user_id", (String) request.getSession().getAttribute("userName"));
		m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
		m.put("sys_id", "RDT");
		int flag = query.update(m, tb);
		return flag == 1 ? "success" : "ERROR";
	}

	public String add(Map<String, String> newValue, String permGrp, HttpServletRequest request, String tb) {
		newValue.put("pcs_dte", Process.toDateSqlFormat(newValue.get("pcs_dte")));
		Map<String, String> m = new HashMap<String, String>();
		m.putAll(newValue);
		m.put("OBJID", Process.generateToken());
		m.put("user_id", (String) request.getSession().getAttribute("userName"));
		m.put("cre_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
		m.put("upd_dte_tme", null);
		m.put("sys_id", "RDT");
		int flag = query.insert(m, tb);
		return flag == 1 ? "success" : "error";
	}

	@SuppressWarnings("unchecked")
	public JSONObject searchPersonDebug(String keyword) throws org.json.simple.parser.ParseException {
		String configSql = "SELECT TOP 1 Val1 FROM RDT_Config WHERE RDT_Param = 'SBE'";
		List<Map<String, String>> configResult = query.list(new ArrayList<String>(), configSql);
		String val1 = "N/A (RDT_Config returned 0 rows)";
		if (!configResult.isEmpty()) {
			val1 = configResult.get(0).get("Val1") != null ? configResult.get(0).get("Val1").trim() : "null";
		}
		JSONArray data = searchPerson(keyword);
		JSONObject obj = new JSONObject();
		obj.put("data", data);
		obj.put("val1", val1);
		obj.put("sql", "keyword=" + keyword + " | val1=" + val1 + " | rows=" + data.size());
		return obj;
	}

	@SuppressWarnings("unchecked")
	public JSONArray searchPerson(String keyword) throws org.json.simple.parser.ParseException {
		// Check RDT_Config to determine data source
		String configSql = "SELECT TOP 1 Val1 FROM RDT_Config WHERE RDT_Param = 'SBE'";
		List<Map<String, String>> configResult = query.list(new ArrayList<String>(), configSql);
		String val1 = "";
		if (!configResult.isEmpty()) {
			Map<String, String> row = configResult.get(0);
			// key may be lowercase or mixed depending on JDBC driver
			String v = row.get("Val1");
			if (v == null) v = row.get("val1");
			if (v == null) v = row.get("VAL1");
			if (v != null) val1 = v.trim();
		}
		System.out.println("searchPerson val1=[" + val1 + "] configRows=" + configResult.size());

		List<String> permList = new ArrayList<String>();
		String kw = "%" + keyword + "%";
		String sql;

		if ("IPI".equalsIgnoreCase(val1)) {
			// MD_IPI path
			permList.add(kw); // unique_id
			permList.add(kw); // regis_name_th
			permList.add(kw); // first_name_th
			permList.add(kw); // regis_name
			permList.add(kw); // first_name
			permList.add(kw); // last_name_th
			permList.add(kw); // last_name
			permList.add(kw); 
			sql = "SELECT TOP 100"
				+ "  ipi.unique_id AS reference_number_juristic_person,"
				+ "  ipi.cust_cd,"
				+ "  CONVERT(VARCHAR(10), ipi.pcs_dte, 105) AS data_date,"
				+ "  COALESCE(ipi.cnty_res,'') AS country_reference_numbers_juristic_person,"
				+ "  CASE WHEN COALESCE(ipi.title_th,'') <> '' THEN ipi.title_th"
				+ "       WHEN COALESCE(ipi.title,'') <> '' THEN ipi.title"
				+ "       ELSE '' END AS title,"
				+ "  CASE WHEN COALESCE(ipi.regis_name_th,'') <> '' THEN ipi.regis_name_th"
				+ "       WHEN COALESCE(ipi.first_name_th,'') <> '' THEN ipi.first_name_th"
				+ "       WHEN COALESCE(ipi.regis_name,'') <> '' THEN ipi.regis_name"
				+ "       WHEN COALESCE(ipi.first_name,'') <> '' THEN ipi.first_name"
				+ "       ELSE '' END AS name,"
				+ "  CASE WHEN COALESCE(ipi.middle_name_th,'') <> '' THEN ipi.middle_name_th"
				+ "       WHEN COALESCE(ipi.middle_name,'') <> '' THEN ipi.middle_name"
				+ "       ELSE '' END AS middle_name,"
				+ "  CASE WHEN COALESCE(ipi.last_name_th,'') <> '' THEN ipi.last_name_th"
				+ "       WHEN COALESCE(ipi.last_name,'') <> '' THEN ipi.last_name"
				+ "       ELSE '' END AS last_name,"
				+ "  LTRIM(RTRIM("
				+ "    COALESCE(ipi.regis_house_no,'') + ' '"
				+ "    + COALESCE(ipi.regis_moo,'') + ' '"
				+ "    + COALESCE(ipi.regis_building,'') + ' '"
				+ "    + COALESCE(ipi.regis_soi,'') + ' '"
				+ "    + COALESCE(ipi.regis_road,'') + ' '"
				+ "    + COALESCE(ipi.regis_sub_district,'') + ' '"
				+ "    + COALESCE(ipi.regis_district,'') + ' '"
				+ "    + COALESCE(ipi.regis_province,'')"
				+ "  )) AS address,"
				+ "  COALESCE(ipi.regis_zip_code,'') AS zip_code"
				+ " FROM ETL_BOFA.dbo.MD_IPI ipi"
				+ " WHERE ipi.unique_id LIKE ?"
				+ "    OR ipi.regis_name_th LIKE ?"
				+ "    OR ipi.first_name_th LIKE ?"
				+ "    OR ipi.regis_name LIKE ?"
				+ "    OR ipi.first_name LIKE ?"
				+ "    OR ipi.last_name_th LIKE ?"
				+ "    OR ipi.last_name LIKE ?"
				+ "    OR ipi.cust_cd LIKE ?"
				+ " ORDER BY ipi.pcs_dte DESC";
		} else {
			// CTP (Counterparty) path
			permList.add(kw); // identification_number
			permList.add(kw); // registered_business_name_thai
			permList.add(kw); // first_name_thai
			permList.add(kw); // registered_business_name_english
			permList.add(kw); // first_name_english
			permList.add(kw); // last_name_thai
			permList.add(kw); // last_name_english
			permList.add(kw);
			sql = "SELECT TOP 100"
				+ "  xid.identification_number AS reference_number_juristic_person,"
				+ "  xid.counterparty_id,"
				+ "  xid.data_date,"
				+ "  COALESCE(xid.identification_type_country,'') AS country_reference_numbers_juristic_person,"
				+ "  CASE WHEN COALESCE(ocp.title_thai,'') <> '' THEN ocp.title_thai"
				+ "       WHEN COALESCE(jcp.title_thai,'') <> '' THEN jcp.title_thai"
				+ "       WHEN COALESCE(ocp.title_english,'') <> '' THEN ocp.title_english"
				+ "       WHEN COALESCE(jcp.title_english,'') <> '' THEN jcp.title_english"
				+ "       ELSE '' END AS title,"
				+ "  CASE WHEN COALESCE(jcp.registered_business_name_thai,'') <> '' THEN jcp.registered_business_name_thai"
				+ "       WHEN COALESCE(ocp.first_name_thai,'') <> '' THEN ocp.first_name_thai"
				+ "       WHEN COALESCE(jcp.registered_business_name_english,'') <> '' THEN jcp.registered_business_name_english"
				+ "       WHEN COALESCE(ocp.first_name_english,'') <> '' THEN ocp.first_name_english"
				+ "       ELSE '' END AS name,"
				+ "  CASE WHEN COALESCE(ocp.middle_name_thai,'') <> '' THEN ocp.middle_name_thai"
				+ "       WHEN COALESCE(ocp.middle_name_english,'') <> '' THEN ocp.middle_name_english"
				+ "       ELSE '' END AS middle_name,"
				+ "  CASE WHEN COALESCE(ocp.last_name_thai,'') <> '' THEN ocp.last_name_thai"
				+ "       WHEN COALESCE(ocp.last_name_english,'') <> '' THEN ocp.last_name_english"
				+ "       ELSE '' END AS last_name,"
				+ "  LTRIM(RTRIM("
				+ "    COALESCE(ipi.regis_house_no,'') + ' '"
				+ "    + COALESCE(ipi.regis_moo,'') + ' '"
				+ "    + COALESCE(ipi.regis_building,'') + ' '"
				+ "    + COALESCE(ipi.regis_soi,'') + ' '"
				+ "    + COALESCE(ipi.regis_road,'') + ' '"
				+ "    + COALESCE(ipi.regis_sub_district,'') + ' '"
				+ "    + COALESCE(ipi.regis_district,'') + ' '"
				+ "    + COALESCE(ipi.regis_province,'')"
				+ "  )) AS address,"
				+ "  COALESCE(ipi.regis_zip_code,'') AS zip_code"
				+ " FROM MD_RDT_Counterparty_x_Id xid"
				+ " LEFT JOIN MD_RDT_Ordinary_Counterparty ocp ON xid.counterparty_id = ocp.counterparty_id"
				+ " LEFT JOIN MD_RDT_Juristic_Counterparty jcp ON xid.counterparty_id = jcp.counterparty_id"
				+ " LEFT JOIN ETL_BOFA.dbo.MD_IPI ipi ON ipi.unique_id = xid.identification_number"
				+ " WHERE xid.identification_number LIKE ?"
				+ "    OR jcp.registered_business_name_thai LIKE ?"
				+ "    OR ocp.first_name_thai LIKE ?"
				+ "    OR jcp.registered_business_name_english LIKE ?"
				+ "    OR ocp.first_name_english LIKE ?"
				+ "    OR ocp.last_name_thai LIKE ?"
				+ "    OR ocp.last_name_english LIKE ?"
				+ "    OR ocp.counterparty_id LIKE ?"
				+ " ORDER BY xid.data_date DESC";
		}
		System.out.println("sql : "+sql);
		List<Map<String, String>> results = query.list(permList, sql);
		Gson gson = new Gson();
		String json = gson.toJson(results);
		JSONParser jsonParser = new JSONParser();
		return (JSONArray) jsonParser.parse(json);
	}


	public String scriptDelete(String table, String condition) {
		return "DELETE " + table + " " + condition;
	}

	public int runScriptDelete(String sql, String mainObjId) {
		return query.deleteRecord(sql, mainObjId);
	}
}
