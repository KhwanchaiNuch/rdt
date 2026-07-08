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

public class RDTCollateralService {
	
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();
	private final String TABLE_NAME = "MD_RDT_Collateral";
	private final String TABLE_NAME1 = "MD_Final_Collateral_Valuation_Group";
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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date ) AS r,* FROM ("
				+ gen.get("sql").get(0) + ") data " + ") elem " + "WHERE elem.r BETWEEN " + sta + " AND " + end;

		System.out.println(sql.toString());
	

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
			param.put("fcnCode", "Collateral");
			param.put("mode", "U");
			Boolean maintPermAdd = roleService.permission(param);
			map.put("permAdd", maintPermAdd.toString());
			Map<String, String> paramRemove = new HashMap<String, String>();
			paramRemove.put("roleId", role);
			paramRemove.put("deptCode", m.get("dept_code"));
			paramRemove.put("fcnCode", "Collateral");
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
	public Object listCount(String perm, JSONObject objSearch, String mx,HttpServletRequest req) {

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

		
		String sql = "SELECT a.* FROM MD_RDT_Collateral a ";
//				+ "LEFT JOIN MD_RDT_Collateral_Valuation_Group b on(a.collateral_id = b.collateral_id and a.data_date = b.data_date) ";
		sql += " WHERE 1 = 1 ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and (a.dept_code is null or a.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and a.dept_code in (" + set + ") ";
		}
		
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and a.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}
		
		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null && !objSearch.get("data_date").toString().isEmpty()) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  a.data_date = ? ";
					params.add(_sqlDate);
				}
			}
		}
		if(objSearch.get("collateral_id") != "" && objSearch.get("collateral_id") != null && !objSearch.get("collateral_id").toString().isEmpty()) {
			sql += " and a.collateral_id like '%"+objSearch.get("collateral_id").toString()+"%' ";
		}
		if(objSearch.get("valuation_group_id") != "" && objSearch.get("valuation_group_id") != null && !objSearch.get("valuation_group_id").toString().isEmpty()) {
			sql += " and b.valuation_group_id like '%"+objSearch.get("valuation_group_id").toString()+"%' ";
		}
		if(objSearch.get("collateral_type") != "" && objSearch.get("collateral_type") != null && !objSearch.get("collateral_type").toString().isEmpty()) {
			sql += " and a.collateral_type = ? ";
			params.add(objSearch.get("collateral_type").toString());
		}
		if(objSearch.get("collateral_status") != "" && objSearch.get("collateral_status") != null && !objSearch.get("collateral_status").toString().isEmpty()) {
			sql += " and a.collateral_status = ? ";
			params.add(objSearch.get("collateral_status").toString());
		}
		
	

		
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getByCollateralId(String collateral_id,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" a WHERE 1=1 ";

		sql += "AND  a.collateral_id = ? ";
		permList.add(collateral_id);
		if(data_date != null && data_date != "") {
			sql += "AND data_date = ? ";
			permList.add(Process.toDateSqlFormat(data_date));

		}
		
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}@SuppressWarnings("unchecked")
	public JSONArray getByCollateralId2(String collateral_id,String data_date,String tb,String comp) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" a WHERE 1=1 ";

		sql += "AND  a.collateral_id = ? ";
		permList.add(collateral_id);
		if(data_date != null && data_date != "" && !data_date.isEmpty()) {
			
//			if(comp.equals("<") || comp.equals("<=")) {
//				sql += "AND  a.data_date <= (SELECT max(data_date) from "+tb+" where collateral_id = a.collateral_id and data_date <= '"+Process.toDateSqlFormat(data_date)+"') ";
//
//			}else if(comp.equals(">") || comp.equals(">=")) {
//				sql += "AND  a.data_date <= (SELECT min(data_date) from "+tb+" where collateral_id = a.collateral_id and data_date <= '"+Process.toDateSqlFormat(data_date)+"') ";
//
//			}else {
				sql += "AND a.data_date "+ comp +" ? ";
				permList.add(Process.toDateSqlFormat(data_date));
//			}

		}
		
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
	
	public JSONArray getByCollateralIdFinal(String collateral_id,String data_date,String tb,String comp) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" a WHERE 1=1 ";

		sql += "AND  a.collateral_id = ? ";
		permList.add(collateral_id);
		if(data_date != null && data_date != "" && !data_date.isEmpty()) {
			
			if(comp.equals("<") || comp.equals("<=")) {
				sql += "AND  a.data_date = (SELECT max(data_date) from "+tb+" where collateral_id = a.collateral_id and data_date "+comp+" '"+Process.toDateSqlFormat(data_date)+"') ";

			}else if(comp.equals(">") || comp.equals(">=")) {
				sql += "AND  a.data_date = (SELECT min(data_date) from "+tb+" where collateral_id = a.collateral_id and data_date "+comp+" '"+Process.toDateSqlFormat(data_date)+"') ";

			}else {
				sql += "AND a.data_date "+ comp +" ? ";
				permList.add(Process.toDateSqlFormat(data_date));
			}

		}
		
		System.out.println("sql getByCollateralIdFinal : "+sql);
		
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
	
	public JSONArray getByCollateralIdByDataDate(String collateral_id,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" a WHERE 1=1 ";

		sql += "AND  a.collateral_id = ? ";
		permList.add(collateral_id);
		if(data_date != null && data_date != "") {
			sql += "AND  a.data_date <= (SELECT max(data_date) from "+tb+" where collateral_id = a.collateral_id and data_date <= '"+Process.toDateSqlFormat(data_date)+"') ";

		}
		
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
		@SuppressWarnings("unchecked")
	public JSONArray getByCollateralxId(String collateral_id,String collateral_reference_type,String collateral_reference ,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" WHERE 1=1 ";

		sql += "AND collateral_id = ? ";
		permList.add(collateral_id);

		sql += "AND collateral_reference_type = ? ";
		permList.add(collateral_reference_type);
		
		sql += "AND collateral_reference = ? ";
		permList.add(collateral_reference);

		if(data_date != null) {
			sql += "AND data_date = ? ";
			permList.add(Process.toDateSqlFormat(data_date));
		}
		


		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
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
	public String edit(Map<String, String> newValue, String permGrp,HttpServletRequest request,String tb) {

        Map<String, String> m = new HashMap<String, String>();
        m.putAll(newValue);
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
        m.put("dept_code", newValue.get("dept_code"));
        int flag = 0;
        flag = query.update(m, tb);
        if(flag==1)
            return "success";

        return "ERROR";
    }
	public String editByKey(Map<String, String> newValue, String permGrp,HttpServletRequest request,String tb,String key) {

        Map<String, String> m = new HashMap<String, String>();
        m.putAll(newValue);
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
        m.put("dept_code", (String) newValue.get("dept_code"));
//        m.put("dept_code", permGrp);
        int flag = 0;
        flag = query.updateByKey(m, tb,key);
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
    	System.out.println("sql : "+sql);
    	System.out.println("mainObjId : "+mainObjId);
    	
		int flag = 0;
		flag = query.deleteRecord(sql,mainObjId);
	   return flag;
	}
    
    @SuppressWarnings("unchecked")
	public JSONArray getDataListValGrpId(String ValuationGroupId) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME1+" WHERE valuation_group_id like '%"+ValuationGroupId+"%' ";
				/*+ "OR parent_credit_line_id like '%"+creditLine+"%' "
				+ "OR root_credit_line_id like '%"+creditLine+"%' "
				+ "OR level_number like '%"+creditLine+"%' ";*/	
	
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	} 
    @SuppressWarnings("unchecked")
	public JSONArray getDataList(String collateral) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME+" WHERE collateral_id like '%"+collateral+"%' ";
				/*+ "OR parent_credit_line_id like '%"+creditLine+"%' "
				+ "OR root_credit_line_id like '%"+creditLine+"%' "
				+ "OR level_number like '%"+creditLine+"%' ";*/	
	
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
}
