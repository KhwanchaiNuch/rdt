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

public class RDTValuationService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();
	private final String TABLE_NAME = "MD_RDT_Valuation";
	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String perm, JSONObject objSearch, String mx,HttpServletRequest req) {

		System.out.println(objSearch);

		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) {
			page = 1;
		}
		
		int end = page * max;
	
		int sta = end - max + 1;
		
		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);
		System.out.println(" PERM GEN : " + perm);
		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date DESC   ) AS r,* FROM ("
				+ gen.get("sql").get(0) + ") data " + ") elem " + "WHERE elem.r BETWEEN " + sta + " AND " + end ;

//		sql = gen.get("sql").get(0);
	
		System.out.println("SEARCH SQL Query : "+sql.toString());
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
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", m.get("dept_code"));
			param.put("fcnCode", "Valuation");
			param.put("mode", "A");
			Boolean maintPermAdd = roleService.permission(param);
			map.put("permAdd", maintPermAdd.toString());
			Map<String, String> paramRemove = new HashMap<String, String>();
			paramRemove.put("roleId", role);
			paramRemove.put("deptCode", m.get("dept_code"));
			paramRemove.put("fcnCode", "Valuation");
			paramRemove.put("mode", "D");
			Boolean maintPermRemove = roleService.permission(paramRemove);
			map.put("permRemove", maintPermRemove.toString());
			
			
			
			
			JSONObject jsonData = new JSONObject();
			jsonData.putAll(map);
			RESULT_SEARCH.add(jsonData);
		}
		System.out.println("RESULT SEARCH : " + RESULT_SEARCH);
		return RESULT_SEARCH;// Process.addAction(RESULT_SEARCH);

	}

	@SuppressWarnings("unchecked")
	public Object listCount(String perm, JSONObject objSearch, String mx,HttpServletRequest req) {

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);

		String sql = "SELECT  " + "COUNT(*) AS range FROM ( " + gen.get("sql").get(0) + " ) data ";
		
		System.out.println("xxx");
		System.out.println(gen.get("params"));
		System.out.println(sql.toString());
		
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

		
		String sql = "SELECT * FROM MD_RDT_Valuation ";
		sql += " WHERE 1 = 1 ";
	
		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and (dept_code is null or dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and dept_code in (" + set + ") ";
		}
		
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}
		
		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null && !objSearch.get("data_date").toString().isEmpty()) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  data_date = ?  ";
					params.add(_sqlDate);
				}
			}
		}
		if(objSearch.get("valuation_date") != "" && objSearch.get("valuation_date") != null && !objSearch.get("valuation_date").toString().isEmpty()) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("valuation_date").toString());
				if (_sqlDate != null) {
					sql += " and  valuation_date = ?  ";
					params.add(_sqlDate);
				}
			}
		}
		if(objSearch.get("valuation_group_id") != "" && objSearch.get("valuation_group_id") != null && !objSearch.get("valuation_group_id").toString().isEmpty()) {
			sql += " and valuation_group_id like '%"+objSearch.get("valuation_group_id").toString()+"%' ";
		}
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getByValuationId(String valuation_group_id,String data_date,String tb,String valuation_date) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" WHERE 1=1 ";
		

		sql += "AND valuation_group_id = ? ";
		permList.add(valuation_group_id);
		System.out.println("valuation_date : "+valuation_date);
		if(valuation_date != null && !valuation_date.isEmpty()) {
			sql += "AND valuation_date = ? ";
			permList.add(Process.toDateSqlFormat(valuation_date));
		}
		
		
		sql += "AND data_date = ? ";
		permList.add(Process.toDateSqlFormat(data_date));
		 
		
		System.out.println("SQL Get By ID  : "+sql);
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getByFinalValuationId(String valuation_group_id,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME+" WHERE 1=1 ";
		

		sql += "AND valuation_group_id = ? ";
		permList.add(valuation_group_id);
		
		  sql += "AND valuation_date = ? ";
		  permList.add(Process.toDateSqlFormat(data_date));
		 
		
		System.out.println("SQL Get By ID  : "+sql);
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
	 @SuppressWarnings("unchecked")
		public JSONArray getByOBJID(String objid) throws org.json.simple.parser.ParseException  {
			List<String> permList = new ArrayList<String>();
			String sql = " SELECT * FROM "+TABLE_NAME+" WHERE 1=1 ";

			sql += "AND OBJID = ? ";
			permList.add(objid);

			
			List<Map<String,String>> results = query.list(permList,sql.toString()); 
			Gson gson = new Gson(); 
			String json = gson.toJson(results); 
	 
			JSONParser jsonParser = new JSONParser();
			JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
			
			System.out.println(" Get By OBJID   : "+jsonArray);

		    return jsonArray;
		}
	public String edit(Map<String, String> newValue, String permGrp,HttpServletRequest request,String tb) {

        Map<String, String> m = new HashMap<String, String>();
        m.putAll(newValue);
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
//        m.put("dept_code", (String) newValue.get("dept_code"));
        m.put("dept_code", newValue.get("dept_code"));
        m.put("sys_id", "RDT");
        int flag = 0;
        flag = query.update(m, tb);
        if(flag==1)
            return "success";

        return "ERROR";
    }
    
    public String add(Map<String, String> newValue, String permGrp,HttpServletRequest request,String tb) {
    	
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
        if(flag==1)
            return "success";
        return "error";
    }
    
    public String scriptDelete(String Table,String condition){
        String sql="\nDELETE "+Table+" "+condition;
        return sql;
	}
    public int runScriptDelete(String sql,String mainObjId){
		int flag = 0;
		flag = query.deleteRecord(sql,mainObjId);
	   return flag;
	}
    
	@SuppressWarnings("unchecked")
	public JSONArray getDataList(String entity) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME+" WHERE valuation_group_id like '%"+entity+"%' "
		 + "AND valuation_date = '%"+entity+"%' "; 
	
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}   
   
}
