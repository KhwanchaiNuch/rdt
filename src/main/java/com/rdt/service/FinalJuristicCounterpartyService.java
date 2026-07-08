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

import com.rdt.service.Process;
import com.google.gson.Gson;
import com.rdt.dao.Query;

public class FinalJuristicCounterpartyService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Juristic_Counterparty";
	private final String TABLE_NAME_MANAGMENT = "MD_RDT_Juristic_Counterparty";

	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String perm, JSONObject objSearch, String mx) {

		System.out.println(objSearch);

		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) {
			page = 1;
		}
		
		int end = page * max;
	
		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.counterparty_id ) AS r,* FROM ("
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
			if (updateDate != null && updateDate != "" ) {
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

		String tb = TABLE_NAME_FINAL;


		String sql = "SELECT  jcp.freq,jcp.GRPHID,jcp.OBJID,jcp.pcs_dte,jcp.data_date,jcp.counterparty_id,jcp.counterparty_type,jcp.title_thai,jcp.registered_business_name_thai,\r\n"
				+ "      jcp.title_english,jcp.registered_business_name_english,jcp.registered_country,jcp.nationality_of_headquarter,jcp.juristic_date,jcp.primary_business_type,\r\n"
				+ "      jcp.boi_flag,jcp.upd_dte_tme,jcp.cre_dte_tme,jcp.user_id,jcp.dept_code,jcp.sys_id,jcp.adjust_flag";
		
		sql += ",ISNULL(mn.display_name,'') AS display_name_rdt ";
		sql += ",mn.OBJID AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
	
		sql += " FROM " + tb + " jcp ";
	
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on (jcp.counterparty_id = vld.id and jcp.data_date = vld.pcs_dte and vld.data_entity = 'Juristic_Counterparty') ";
		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT+" mn on (jcp.counterparty_id = mn.counterparty_id and mn.data_date =  (select max(data_date) from "+TABLE_NAME_MANAGMENT+" mn2 where mn2.data_date <= jcp.data_date and mn2.counterparty_id = jcp.counterparty_id)) ";
		

		//sql += " WHERE 1 = 1 ";
		sql += " WHERE jcp.revision = (select max(revision) from "+tb+" rev2 where jcp.data_date = rev2.data_date) ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( jcp.dept_code is null or jcp.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and jcp.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and jcp.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null ) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  jcp.data_date = ? ";
					params.add(_sqlDate);
				}
			}
		}
		if(objSearch.get("customer_name").toString() != "" && objSearch.get("customer_name").toString() != null && !objSearch.get("customer_name").toString().isEmpty() ) {
			sql += " and mn.display_name like '%" + objSearch.get("customer_name").toString() + "%' ";
		}
		if(objSearch.get("counterparty_id").toString() != "" && objSearch.get("counterparty_id").toString() != null && !objSearch.get("counterparty_id").toString().isEmpty()) {
			sql += " and jcp.counterparty_id like '%" + objSearch.get("counterparty_id").toString() + "%' ";
		}
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and jcp.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and jcp.upd_dte_tme IS NOT NULL ";
		}
			
		sql += " GROUP BY jcp.freq,jcp.GRPHID,jcp.OBJID,jcp.pcs_dte,jcp.data_date,jcp.counterparty_id,jcp.counterparty_type,jcp.title_thai,jcp.registered_business_name_thai, "
			+ "  jcp.title_english,jcp.registered_business_name_english,jcp.registered_country,jcp.nationality_of_headquarter,jcp.juristic_date,jcp.primary_business_type, "
			+ "  jcp.boi_flag,jcp.upd_dte_tme,jcp.cre_dte_tme,jcp.user_id,jcp.dept_code,jcp.sys_id,ISNULL(mn.display_name,''),mn.OBJID,jcp.adjust_flag ";
		
		if(objSearch.get("validation_status").equals("success")) {
			sql += " HAVING COUNT(vld.OBJID) = 0 ";
		}
		if(objSearch.get("validation_status").equals("error")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
		
		Logger.debug("++++++++SQL+++++++++");
		Logger.debug(sql);
		
		System.out.println("++++++++SQL+++++++++");
		System.out.println("customer_name : "+objSearch.get("customer_name"));
		System.out.println("counterparty_id : "+objSearch.get("counterparty_id"));
		System.out.println(sql);
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getByCounterpartyId(String counterparty_id,String pcs_dte) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME_FINAL+" WHERE 1=1 ";

		sql += "AND counterparty_id = ? ";
		permList.add(counterparty_id);
		
		sql += "AND pcs_dte = ? ";
		permList.add(Process.toDateSqlFormat(pcs_dte));
	
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
	
	 @SuppressWarnings("unchecked")
		public JSONArray getByOBJID(String objid,String tb) throws org.json.simple.parser.ParseException  {
			List<String> permList = new ArrayList<String>();
			String sql = " SELECT * FROM "+tb+" WHERE 1=1 ";

			sql += "AND OBJID = ? ";
			permList.add(objid);

			
			List<Map<String,String>> results = query.list(permList,sql.toString()); 
			Gson gson = new Gson(); 
			String json = gson.toJson(results); 
	 
			JSONParser jsonParser = new JSONParser();
			JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
			
			System.out.println(jsonArray);

		    return jsonArray;
		}
	

}
