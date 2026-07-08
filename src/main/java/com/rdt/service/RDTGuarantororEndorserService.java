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

public class RDTGuarantororEndorserService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();
	private final String TABLE_NAME = "MD_RDT_Guarantor_or_Endorser";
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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date desc ) AS r,* FROM ("
				+ gen.get("sql").get(0) + ") data " + ") elem " + "WHERE elem.r BETWEEN " + sta + " AND " + end
				+ " ORDER BY elem.data_date desc,elem.guarantor_or_endorser_group_id,elem.guarantor_or_endorser_name ";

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
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", m.get("dept_code"));
			param.put("fcnCode", "Guarantor or Endorser");
			param.put("mode", "A");
			Boolean maintPermAdd = roleService.permission(param);
			map.put("permAdd", maintPermAdd.toString());
			Map<String, String> paramRemove = new HashMap<String, String>();
			paramRemove.put("roleId", role);
			paramRemove.put("deptCode", m.get("dept_code"));
			paramRemove.put("fcnCode", "Guarantor or Endorser");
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

		
		String sql = "SELECT a.*,c.display_name AS counterparty_name FROM MD_RDT_Guarantor_or_Endorser a "
		        +  "LEFT JOIN MD_Final_Counterparty_WEB c on (c.counterparty_id = a.counterparty_id) "
				//+ "LEFT JOIN MD_Final_Credit_Account  fc ON (fc.account_id = a.account_id and  fc.data_date = (select max(data_date) from MD_Final_Credit_Account where account_id = a.account_id )) "
				+ "LEFT JOIN MD_RDT_Validation_Result vld on (vld.data_entity = 'Guarantor_or_Endorser' and a.guarantor_or_endorser_group_id = vld.id and a.data_date = vld.pcs_dte)";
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
		//if(objSearch.get("transaction_id") != "" && objSearch.get("transaction_id") != null && !objSearch.get("transaction_id").toString().isEmpty()) {
		//	sql += " and a.transaction_id like '%"+objSearch.get("transaction_id").toString()+"%' ";
		//}
		if(objSearch.get("guarantor_or_endorser_group_id") != "" && objSearch.get("guarantor_or_endorser_group_id") != null && !objSearch.get("guarantor_or_endorser_group_id").toString().isEmpty()) {
			sql += " and a.guarantor_or_endorser_group_id like '%"+objSearch.get("guarantor_or_endorser_group_id").toString()+"%' ";
		}
		if(objSearch.get("counterparty_id") != "" && objSearch.get("counterparty_id") != null && !objSearch.get("counterparty_id").toString().isEmpty()) {
			sql += " and a.counterparty_id like '%"+objSearch.get("counterparty_id").toString()+"%' ";
		}

		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getByGroupId(String guarantor_or_endorser_group_id,String counterparty_id,String guarantor_or_endorser_name,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" WHERE 1=1 ";
		
		if(guarantor_or_endorser_group_id != "" && guarantor_or_endorser_group_id != null && !guarantor_or_endorser_group_id.isEmpty()) {
			sql += " AND guarantor_or_endorser_group_id = ? ";
			permList.add(guarantor_or_endorser_group_id);
		}
		if(counterparty_id != "" && counterparty_id != null && !counterparty_id.isEmpty()) {
			sql += " AND counterparty_id = ? ";
			permList.add(counterparty_id);
		}
		if(guarantor_or_endorser_name != "" && guarantor_or_endorser_name != null && !guarantor_or_endorser_name.isEmpty()) {
			sql += " AND guarantor_or_endorser_name = ? ";
			permList.add(guarantor_or_endorser_name);
		}
		if(data_date != "" && data_date != null && !data_date.isEmpty()) {
			sql += " AND data_date = ? ";
	    	permList.add(Process.toDateSqlFormat(data_date));
		}

		System.out.println("++++++++FIX GuarantororEndorser ++++++++++++");
		System.out.println("TB : "+tb);
		System.out.println("sql : "+sql);
		System.out.println("guarantor_or_endorser_group_id : "+guarantor_or_endorser_group_id);
		System.out.println("counterparty_id : "+counterparty_id);
		System.out.println("guarantor_or_endorser_name : "+guarantor_or_endorser_name);
		System.out.println("data_date : "+Process.toDateSqlFormat(data_date));
		
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
	
	@SuppressWarnings("unchecked")
	public JSONArray getByGroupId2(String guarantor_or_endorser_group_id,String counterparty_id,String guarantor_or_endorser_name,String data_date,String tb,String comp) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" a WHERE 1=1 ";
		
		if(guarantor_or_endorser_group_id != "" && guarantor_or_endorser_group_id != null && !guarantor_or_endorser_group_id.isEmpty()) {
			sql += " AND guarantor_or_endorser_group_id = ? ";
			permList.add(guarantor_or_endorser_group_id);
		}
		if(counterparty_id != "" && counterparty_id != null && !counterparty_id.isEmpty()) {
			sql += " AND counterparty_id = ? ";
			permList.add(counterparty_id);
		}
		if(guarantor_or_endorser_name != "" && guarantor_or_endorser_name != null && !guarantor_or_endorser_name.isEmpty()) {
			sql += " AND guarantor_or_endorser_name = ? ";
			permList.add(guarantor_or_endorser_name);
		}
//		if(data_date != "" && data_date != null && !data_date.isEmpty()) {
//			sql += " AND data_date = ? ";
//	    	permList.add(Process.toDateSqlFormat(data_date));
//		}
		if(data_date != null && data_date != "" && !data_date.isEmpty()) {
			if(comp.equals("<") || comp.equals("<=")) {
				sql += "AND  a.data_date = (SELECT max(data_date) from "+tb+" where guarantor_or_endorser_group_id = a.guarantor_or_endorser_group_id and counterparty_id = a.counterparty_id and data_date "+comp+" '"+Process.toDateSqlFormat(data_date)+"') ";

			}else if(comp.equals(">") || comp.equals(">=")) {
				sql += "AND  a.data_date = (SELECT min(data_date) from "+tb+" where guarantor_or_endorser_group_id = a.guarantor_or_endorser_group_id and counterparty_id = a.counterparty_id and data_date "+comp+" '"+Process.toDateSqlFormat(data_date)+"') ";

			}else {
				sql += "AND data_date "+ comp +" ? ";
				permList.add(Process.toDateSqlFormat(data_date));
			}
		}

		System.out.println("++++++++FIX GuarantororEndorser ++++++++++++");
		System.out.println("TB : "+tb);
		System.out.println("sql : "+sql);
		System.out.println("guarantor_or_endorser_group_id : "+guarantor_or_endorser_group_id);
		System.out.println("counterparty_id : "+counterparty_id);
		System.out.println("guarantor_or_endorser_name : "+guarantor_or_endorser_name);
		System.out.println("data_date : "+Process.toDateSqlFormat(data_date));
		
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
//        m.put("dept_code", (String) newValue.get("dept_code"));
        m.put("dept_code", permGrp);
        //m.put("sys_id", "RDT");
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
        m.put("dept_code", permGrp);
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
    
   

}
