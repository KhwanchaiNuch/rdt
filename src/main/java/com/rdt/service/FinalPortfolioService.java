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

public class FinalPortfolioService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Portfolio";
	//private final String TABLE_NAME_MANAGMENT = "MD_Final_Counterparty_WEB";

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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.portfolio_id) AS r,* FROM ("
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


		String sql = "SELECT  prt.freq,prt.pcs_dte,prt.data_date,prt.portfolio_id,prt.portfolio_name\r\n"
				+ " ,prt.upd_dte_tme,prt.cre_dte_tme,prt.user_id,prt.dept_code,prt.sys_id";
				
		//sql += ",web.display_name AS display_name_rdt ";
		//sql += ",cpen.OBJID AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
	
		sql += " FROM " + tb + " prt ";
		
		//sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT+" web on (web.entity_id = prt.entity_id) ";
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on ("
				+ "prt.portfolio_id = vld.id "
				+ "and prt.data_date = vld.pcs_dte) ";		

		//sql += " WHERE 1 = 1 and prt.data_date = ( select max(c.data_date) from "+ tb +" c where c.portfolio_id = prt.portfolio_id and c.data_date <= prt.data_date)";
		sql += " WHERE prt.revision = (select max(revision) from "+tb+" rev2 where prt.pcs_dte = rev2.pcs_dte and prt.freq = rev2.freq) ";
		
		
		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( prt.dept_code is null or prt.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and prt.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and prt.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  prt.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}
		
		if(objSearch.get("portfolio_id").toString() != "" && objSearch.get("portfolio_id").toString() != null && !objSearch.get("portfolio_id").toString().isEmpty() ) { 
		   sql += " and prt.portfolio_id like '%" + objSearch.get("portfolio_id").toString() + "%' "; 
		}
		
		if(objSearch.get("portfolio_name").toString() != "" && objSearch.get("portfolio_name").toString() != null && !objSearch.get("portfolio_name").toString().isEmpty()) {
			sql += " and prt.portfolio_name like '%" + objSearch.get("portfolio_name").toString() + "%' ";
		}

		if(objSearch.get("validation_status").equals("error")) {
			sql += " and prt.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and prt.upd_dte_tme IS NOT NULL ";
		}	
			
		sql += 	" GROUP BY prt.freq,prt.pcs_dte,prt.data_date,prt.portfolio_id,prt.portfolio_name,prt.upd_dte_tme,prt.cre_dte_tme,prt.user_id,prt.dept_code,prt.sys_id"; 
		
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
		System.out.println("portfolio_id : "+objSearch.get("portfolio_id"));
		System.out.println("portfolio_name : "+objSearch.get("portfolio_name"));
		System.out.println(sql);
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	
	@SuppressWarnings("unchecked")
	public JSONArray getByPortfolioId(String portfolio_id,String data_date) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME_FINAL+" WHERE 1=1 ";

		sql += "AND portfolio_id = ? ";
		permList.add(portfolio_id);
		
		sql += "AND data_date = ? ";
		permList.add(Process.toDateSqlFormat(data_date));
	
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
}
