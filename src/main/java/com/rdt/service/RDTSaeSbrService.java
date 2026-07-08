package com.rdt.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RDTSaeSbrService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();
	private final String TABLE_NAME = "MD_RDT_Inspection_Results_EDD";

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
			param.put("fcnCode", "DS_SAE");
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

		String sql = "SELECT * FROM MD_RDT_Inspection_Results_EDD WHERE 1=1";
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

	public String scriptDelete(String table, String condition) {
		return "DELETE " + table + " " + condition;
	}

	public int runScriptDelete(String sql, String mainObjId) {
		return query.deleteRecord(sql, mainObjId);
	}
}
