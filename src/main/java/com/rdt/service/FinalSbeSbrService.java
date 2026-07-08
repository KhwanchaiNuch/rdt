package com.rdt.service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class FinalSbeSbrService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Suspicious_Behavior_Customer";
	private final String TABLE_NAME_RDT   = "MD_RDT_Suspicious_Behavior_Customer";

	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String perm, JSONObject objSearch, String mx) {
		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) page = 1;
		int end = page * max;
		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);
		String sql = "SELECT * FROM ("
				+ "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date DESC, data.reference_number) AS r,* FROM ("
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
			JSONObject jsonData = new JSONObject();
			jsonData.putAll(map);
			RESULT_SEARCH.add(jsonData);
		}
		return RESULT_SEARCH;
	}

	@SuppressWarnings("unchecked")
	public Object listCount(String perm, JSONObject objSearch, String mx) {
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

		String validationSub = "(SELECT COUNT(vld.OBJID) FROM MD_RDT_Validation_Result vld"
				+ " WHERE vld.data_entity = 'Suspicious_Behavior_Customer'"
				+ " AND vld.id = CONCAT(f.data_date,'|',f.reference_number)"
				+ " AND vld.pcs_dte = f.data_date)";

		String sql = "SELECT f.*, " + validationSub + " AS validation FROM " + TABLE_NAME_FINAL + " f WHERE 1=1";
		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " AND (f.dept_code IS NULL OR f.dept_code='')";
		} else if (!perm.contains("EMPTY")) {
			sql += " AND f.dept_code IN (" + set + ")";
		}

		if (objSearch.get("data_date") != null && !objSearch.get("data_date").toString().isEmpty()) {
			String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
			if (_sqlDate != null) {
				sql += " AND f.data_date = ?";
				params.add(_sqlDate);
			}
		}
		if (objSearch.get("reference_number") != null && !objSearch.get("reference_number").toString().isEmpty()) {
			sql += " AND f.reference_number LIKE '%" + objSearch.get("reference_number").toString() + "%'";
		}
		if (objSearch.get("types_reference_numbers_juristic_person") != null && !objSearch.get("types_reference_numbers_juristic_person").toString().isEmpty()) {
			sql += " AND f.types_reference_numbers_juristic_person = ?";
			params.add(objSearch.get("types_reference_numbers_juristic_person").toString());
		}
		if (objSearch.get("country_reference_numbers_juristic_person") != null && !objSearch.get("country_reference_numbers_juristic_person").toString().isEmpty()) {
			sql += " AND f.country_reference_numbers_juristic_person = ?";
			params.add(objSearch.get("country_reference_numbers_juristic_person").toString());
		}

		String valStatus = objSearch.get("validation_status") != null ? objSearch.get("validation_status").toString() : "all";
		if (valStatus.equals("success")) {
			sql += " AND " + validationSub + " = 0";
		} else if (valStatus.equals("error")) {
			sql += " AND f.upd_dte_tme IS NULL AND " + validationSub + " > 0";
		} else if (valStatus.equals("fixing")) {
			sql += " AND f.upd_dte_tme IS NOT NULL AND " + validationSub + " > 0";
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
		String sql = "SELECT * FROM " + tb + " WHERE data_date = ? AND reference_number = ?";
		params.add(Process.toDateSqlFormat(data_date));
		params.add(reference_number);
		List<Map<String, String>> results = query.list(params, sql);
		Gson gson = new Gson();
		JSONParser jsonParser = new JSONParser();
		return (JSONArray) jsonParser.parse(gson.toJson(results));
	}
}
