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
import org.json.simple.parser.ParseException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.service.Process;
import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RDTInterestPlanService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FORNAME1 = "MD_Final_Credit_Account";
	private final String TABLE_NAME_FORNAME2 = "MD_Final_Counterparty_WEB";
	private final String TABLE_NAME_RDT = "MD_RDT_Interest_Plan";
	private RoleTableService roleService = new RoleTableService();

	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String perm, JSONObject objSearch, String mx, HttpServletRequest req) {

		System.out.println(objSearch);

		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) {
			page = 1;
		}

		int end = page * max;

		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);

		String sql = "SELECT * FROM ("
				+ "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date DESC,data.interest_rate_effective_date,data.interest_rate_end_date ) AS r,* FROM ("
				+ gen.get("sql").get(0) + ") data " + ") elem " + "WHERE elem.r BETWEEN " + sta + " AND " + end;

//		sql = gen.get("sql").get(0);

		List<Map<String, String>> list = query.list(gen.get("params"), sql.toString());

		List<Map<String, String>> RESULT_SEARCH = new ArrayList<Map<String, String>>();
		Map<String, String> map = new HashMap<String, String>();
		String state = "";
		String text = "";
		String temp = "";
		for (Map<String, String> m : list) {
			state = "n";
			map = new HashMap<String, String>();
			map.putAll(m);
			for (java.util.Map.Entry<String, String> t : map.entrySet()) {
				temp = "";
				if (t.getKey().toUpperCase().endsWith("AMT")) {
					temp = t.getValue();
					if (!Process.isNullOrEmpty(temp))
						temp = temp.replaceAll(Pattern.quote(","), "");
					t.setValue(temp);
				}
			}
			String createDate = Process.toDateDisplayFormat(m.get("cre_dte_tme"));
			String updateDate = Process.toDateDisplayFormat(m.get("upd_dte_tme"));
			if (updateDate != null && updateDate != "") {
				state = "c";
			}
			if (state.equals("n")) {
				text = createDate + " --- " + m.get("user_id");
			} else {
				text = updateDate + " --- " + m.get("user_id");
			}
			if (Process.isNullOrEmpty(m.get("user_id")))
				switch (state) {
				case "c":
					text = updateDate;
					break;
				case "n":
					text = createDate;
					break;
				}
			map.put("state", state);
			map.put("text", text);

			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", m.get("dept_code"));
			param.put("fcnCode", "INTEREST PLAN");
			param.put("mode", "U");
			Boolean maintPermAdd = roleService.permission(param);
			map.put("permAdd", maintPermAdd.toString());
			Map<String, String> paramRemove = new HashMap<String, String>();
			paramRemove.put("roleId", role);
			paramRemove.put("deptCode", m.get("dept_code"));
			paramRemove.put("fcnCode", "INTEREST PLAN");
			paramRemove.put("mode", "D");
			Boolean maintPermRemove = roleService.permission(paramRemove);
			map.put("permRemove", maintPermRemove.toString());

			JSONObject jsonData = new JSONObject();
			jsonData.putAll(map);
			RESULT_SEARCH.add(jsonData);
		}

		return RESULT_SEARCH;// Process.addAction(RESULT_SEARCH);

	}

	@SuppressWarnings("unchecked")
	public Object listCount(String perm, JSONObject objSearch, String mx) {

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);

		String sql = "SELECT " + "COUNT(*) AS range FROM ( " + gen.get("sql").get(0) + " ) data ";

		List<Map<String, String>> list = query.list(gen.get("params"), sql.toString());

		Double range = Double.parseDouble(list.get(0).get("range"));

		int pageAmount = (int) Math.ceil(range / Double.parseDouble(mx));
		if (pageAmount < 1)
			pageAmount = 1;

		JSONObject json = new JSONObject();
		json.put("countAll", range);
		json.put("pageAmount", pageAmount);

		return json;
	}

	@SuppressWarnings("unchecked")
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
				if (i != permList.size() - 1)
					set += ",";
			}

		String sql = "SELECT intp.*,mfcw.display_name AS display_name_rdt FROM " + TABLE_NAME_RDT + " intp ";
		sql += "LEFT JOIN MD_RDT_Credit_Account mfca on (intp.account_id = mfca.account_id ";
		sql += "   and mfca.pcs_dte = (select max(mfcaa.pcs_dte) from MD_RDT_Credit_Account mfcaa where mfcaa.account_id = mfca.account_id)) ";
		sql += "LEFT JOIN MD_Final_Counterparty_WEB mfcw on (mfca.entity_id = mfcw.entity_id) ";

		sql += " WHERE 1 = 1 ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( intp.dept_code is null or intp.dept_code ='' ) ";

		} else if (!perm.contains("EMPTY")) {
			sql += " and intp.dept_code in (" + set + ") ";
		}
		if (!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and intp.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		if (objSearch.get("data_date") != "" && objSearch.get("data_date") != null
				&& !objSearch.get("data_date").toString().isEmpty()) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  intp.data_date = ? ";
					params.add(_sqlDate);
				}
			}
		}
		if (objSearch.get("account_id").toString() != "" && objSearch.get("account_id").toString() != null
				&& !objSearch.get("account_id").toString().isEmpty()) {
			sql += " and intp.account_id like '%" + objSearch.get("account_id").toString() + "%' ";
		}

		if (objSearch.get("reference_rate_id").toString() != "" && objSearch.get("reference_rate_id").toString() != null
				&& !objSearch.get("reference_rate_id").toString().isEmpty()) {
			sql += " and intp.reference_rate_id like '%" + objSearch.get("reference_rate_id").toString() + "%' ";
		}

//		if(objSearch.get("Frequency").equals("D")) {
//			sql += " and intp.freq = 'D' ";
//		}		
//		if(objSearch.get("Frequency").equals("M")) {
//			sql += " and intp.freq = 'M' ";
//		}		

		Logger.debug("++++++++SQL+++++++++");
		Logger.debug(sql);

		System.out.println("++++++++SQL+++++++++");
		System.out.println("account_id : " + objSearch.get("account_id"));
		System.out.println(sql);

		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}

	@SuppressWarnings("unchecked")
	public JSONArray getByCounterpartyByObj(JSONObject obj) throws org.json.simple.parser.ParseException {

		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM " + TABLE_NAME_RDT + " WHERE 1=1 ";
		if (!Process.isNullOrEmpty(obj.get("account_id").toString())) {
			sql += "AND account_id = ? ";
			permList.add(obj.get("account_id").toString());
		}
		if(!Process.isNullOrEmpty(obj.get("objId").toString())) {
			sql += "AND OBJID = ? ";
			permList.add(obj.get("objId").toString());
		}
		if (obj.get("data_date") != "" && obj.get("data_date") != null && !obj.get("data_date").toString().isEmpty()) {
			sql += " and  data_date = ? ";
			permList.add(Process.toDateSqlFormat(obj.get("data_date").toString()));

		}
		System.out.println("sql : " + sql);
		System.out.println("obj : " + obj);
		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson();
		String json = gson.toJson(results);

		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

		return jsonArray;
	}

	@SuppressWarnings("unchecked")
	public JSONArray getByOBJID(String objid, String tb) throws org.json.simple.parser.ParseException {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM " + tb + " WHERE 1=1 ";

		sql += "AND OBJID = ? ";
		permList.add(objid);

		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson();
		String json = gson.toJson(results);

		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

		System.out.println(jsonArray);

		return jsonArray;
	}

	public String scriptDelete(String Table, String condition) {
		String sql = "\nDELETE " + Table + " " + condition;
		return sql;
	}

	public int runScriptDelete(String sql, String mainObjId) {
		int flag = 0;
		flag = query.deleteRecord(sql, mainObjId);
		return flag;
	}

	public String edit(Map<String, String> newValue, String permGrp, HttpServletRequest request, String tb) {

		Map<String, String> m = new HashMap<String, String>();
		m.putAll(newValue);
		m.put("user_id", (String) request.getSession().getAttribute("userName"));
		m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
		m.put("dept_code", (String) newValue.get("dept_code"));
//        m.put("dept_code", permGrp);
		int flag = 0;
		flag = query.update(m, tb);
		if (flag == 1)
			return "success";

		return "ERROR";
	}

	public String add(Map<String, String> newValue, String permGrp, HttpServletRequest request, String tb) {

		newValue.put("pcs_dte", Process.toDateSqlFormat(newValue.get("pcs_dte")));

		Map<String, String> m = new HashMap<String, String>();
		m.putAll(newValue);
		String objid = Process.generateToken();
		m.put("OBJID", objid);
		m.put("user_id", (String) request.getSession().getAttribute("userName"));
		m.put("cre_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
		m.put("upd_dte_tme", null);
		m.put("dept_code", newValue.get("dept_code"));
		m.put("sys_id", "RDT");

		int flag = 0;
		flag = query.insert(m, tb);
		if (flag == 1)
			return "success";
		return "error";
	}

	public JSONArray getByAccountId(String account_id, String data_date) throws ParseException {
		// TODO Auto-generated method stub
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM " + TABLE_NAME_RDT + " WHERE 1=1 ";
		sql += "AND account_id = ? ";
		permList.add(account_id);

		sql += " and data_date = ? ";
		permList.add(Process.toDateSqlFormat(data_date));

		System.out.println("sql : " + sql);
		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson();
		String json = gson.toJson(results);

		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

		return jsonArray;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getByAccountId2(String account_id,String data_date,String tb,String comp
			,String interest_rate_effective_date
			,String tier_by_balance_threshold
			,String reference_rate_id) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" a WHERE 1=1 ";

		sql += "AND a.account_id = ? ";
		permList.add(account_id);
		if(data_date != null && data_date != "" && !data_date.isEmpty()) {
			if(comp.equals("<") || comp.equals("<=")) {
				sql += "AND  a.data_date <= (SELECT max(data_date) from "+tb+" where "
						+ "account_id = a.account_id "
						+ "	AND interest_rate_effective_date = a.interest_rate_effective_date "
						+ " AND tier_by_balance_threshold = a.tier_by_balance_threshold "
						+ " AND reference_rate_id = a.reference_rate_id "
						+ "and data_date "+comp+" '"+Process.toDateSqlFormat(data_date)+"') ";

			}else if(comp.equals(">") || comp.equals(">=")) {
				sql += "AND  a.data_date >= (SELECT min(data_date) from "+tb+" where account_id = a.account_id "
						+ "	AND interest_rate_effective_date = a.interest_rate_effective_date "
						+ " AND tier_by_balance_threshold = a.tier_by_balance_threshold "
						+ " AND reference_rate_id = a.reference_rate_id "
						+ "	and data_date "+comp+" '"+Process.toDateSqlFormat(data_date)+"') ";

			}else {
				sql += "AND data_date "+ comp +" ? ";
				permList.add(Process.toDateSqlFormat(data_date));
			}
		}
		if(interest_rate_effective_date != null && interest_rate_effective_date != "" && !interest_rate_effective_date.isEmpty()) {
			sql += "AND interest_rate_effective_date = ? ";
			permList.add(Process.toDateSqlFormat(interest_rate_effective_date));
			
		}
		if(tier_by_balance_threshold != null && tier_by_balance_threshold != "" && !tier_by_balance_threshold.isEmpty()) {
			sql += "AND tier_by_balance_threshold = ? ";
			permList.add(tier_by_balance_threshold);
				}
		if(reference_rate_id != null && reference_rate_id != "" && !reference_rate_id.isEmpty()) {
			sql += "AND reference_rate_id = ? ";
			permList.add(reference_rate_id);
		}
		
		System.out.println("sql getByAccountId2 : "+sql.toString());


		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
	public JSONArray checkAccountId(String account_id, String data_date, String interest_rate_effective_date,
			String interest_rate_end_date, String tier_by_balance_threshold, String reference_rate_id,
			String billing_interest_flag) throws ParseException {
		// TODO Auto-generated method stub
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM " + TABLE_NAME_RDT + " WHERE 1=1 ";
		sql += "AND account_id = ? ";
		permList.add(account_id);

		sql += " and data_date = ? ";
		permList.add(Process.toDateSqlFormat(data_date));

		if (interest_rate_effective_date != "" && interest_rate_effective_date != null
				&& !interest_rate_effective_date.isEmpty()) {
			sql += " and interest_rate_effective_date = ? ";
			permList.add(Process.toDateSqlFormat(interest_rate_effective_date));
		}

		if (interest_rate_end_date != "" && interest_rate_end_date != null && !interest_rate_end_date.isEmpty()) {

			sql += " and interest_rate_end_date = ? ";
			permList.add(Process.toDateSqlFormat(interest_rate_end_date));
		}

		if (tier_by_balance_threshold != "" && tier_by_balance_threshold != null
				&& !tier_by_balance_threshold.isEmpty()) {

			sql += "AND tier_by_balance_threshold = ? ";
			permList.add(tier_by_balance_threshold);
		}

		if (reference_rate_id != "" && reference_rate_id != null && !reference_rate_id.isEmpty()) {

			sql += "AND reference_rate_id = ? ";
			permList.add(reference_rate_id);
		}

		if (billing_interest_flag != "" && billing_interest_flag != null && !billing_interest_flag.isEmpty()) {

			sql += "AND billing_interest_flag = ? ";
			permList.add(billing_interest_flag);
		}

		System.out.println("sql : " + sql);
		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson();
		String json = gson.toJson(results);

		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

		return jsonArray;
	}

}
