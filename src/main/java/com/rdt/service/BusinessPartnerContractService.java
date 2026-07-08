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

public class BusinessPartnerContractService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();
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
				+ " ORDER BY elem.data_date desc";

	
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
			param.put("fcnCode", "BUSINESS PARTNER CONTRACT");
			param.put("mode", "A");
			Boolean maintPermAdd = roleService.permission(param);
			map.put("permAdd", maintPermAdd.toString());
			Map<String, String> paramRemove = new HashMap<String, String>();
			paramRemove.put("roleId", role);
			paramRemove.put("deptCode", m.get("dept_code"));
			paramRemove.put("fcnCode", "BUSINESS PARTNER CONTRACT");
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

		
		String sql = "SELECT ";
        
        if(!objSearch.get("pageType").toString().equals("maintenance")) {
            sql += "a.freq, ";
        }
        
        sql += " a.GRPHID"
				+ "      ,a.OBJID"
				+ "      ,a.pcs_dte"
			
				+ "      ,a.data_date"
				+ "      ,a.contract_number"
				+ "      ,a.contractor_identification"
				+ "      ,a.contractor_identification_type"
				+ "      ,a.counterparty_identification"
				+ "      ,a.counterparty_identification_type"
				+ "      ,a.commercial_name"
				+ "      ,a.co_agent_appointer_name"
				+ "      ,a.open_ended_contract_flag"
				+ "      ,a.contract_start_date"
				+ "      ,a.contract_end_date"
				+ "      ,a.bot_approval_date"
				+ "      ,a.bot_reference_letter_no"
				+ "      ,a.business_change_flag"
				+ "      ,a.remark_1"
				+ "      ,a.remark_2"
				+ "      ,a.remark_3"
				+ "      ,a.remark_4"
				+ "      ,a.remark_5"
				+ "      ,a.upd_dte_tme"
				+ "      ,a.cre_dte_tme"
				+ "      ,a.user_id"
				+ "      ,a.dept_code"
				+ "      ,a.sys_id,c.display_name AS counterparty_name ";
		sql += " ,COUNT(vld.OBJID) AS validation ";
		if(objSearch.get("pageType").toString().equals("maintenance")) {
			sql += "FROM MD_RDT_Business_Partner_Contract a ";
		}else {
			sql += "FROM MD_Final_Business_Partner_Contract a ";
		}
		sql += "LEFT JOIN MD_Final_Counterparty_WEB1 c on (c.identification_number = a.Contractor_Identification) ";
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on (vld.data_entity = 'Business_Partner_Contract' and CONCAT(a.contract_number,'|',a.counterparty_identification,'|',a.counterparty_identification_type) = vld.id and a.data_date = vld.pcs_dte)";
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
		
		if(!objSearch.get("counterparty_identification_type").toString().equals("All")) {
			sql += " and a.counterparty_identification_type = ? ";
			params.add(objSearch.get("counterparty_identification_type").toString());
		}
		
		if(objSearch.get("contract_number") != "" && objSearch.get("contract_number") != null && !objSearch.get("contract_number").toString().isEmpty()) {
			sql += " and a.contract_number like '%"+objSearch.get("contract_number").toString()+"%' ";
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
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and a.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and a.upd_dte_tme IS NOT NULL ";
		}
		
		sql += " GROUP BY ";
        if(!objSearch.get("pageType").toString().equals("maintenance")) {
            sql += "a.freq, ";
        }
        sql += "       a.GRPHID"
				+ "      ,a.OBJID"
				+ "      ,a.pcs_dte"
				+ "      ,a.data_date"
				+ "      ,a.contract_number"
				+ "      ,a.contractor_identification"
				+ "      ,a.contractor_identification_type"
				+ "      ,a.counterparty_identification"
				+ "      ,a.counterparty_identification_type"
				+ "      ,a.commercial_name"
				+ "      ,a.co_agent_appointer_name"
				+ "      ,a.open_ended_contract_flag"
				+ "      ,a.contract_start_date"
				+ "      ,a.contract_end_date"
				+ "      ,a.bot_approval_date"
				+ "      ,a.bot_reference_letter_no"
				+ "      ,a.business_change_flag"
				+ "      ,a.remark_1"
				+ "      ,a.remark_2"
				+ "      ,a.remark_3"
				+ "      ,a.remark_4"
				+ "      ,a.remark_5"
				+ "      ,a.upd_dte_tme"
				+ "      ,a.cre_dte_tme"
				+ "      ,a.user_id"
				+ "      ,a.dept_code"
				+ "      ,a.sys_id,c.display_name ";
		
		if (objSearch.get("validation_status").equals("success")) {
			sql += " HAVING COUNT(vld.OBJID) = 0 ";
		}
		if (objSearch.get("validation_status").equals("error")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
		if (objSearch.get("validation_status").equals("fixing")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
	

		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getData(String contractor_identification,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" WHERE 1=1 ";

		sql += " AND contractor_identification = ? ";
		permList.add(contractor_identification);

		sql += "AND data_date = ? ";
    	permList.add(Process.toDateSqlFormat(data_date));

    	System.out.println("sql : "+sql);
    	System.out.println("contractor_identification : "+contractor_identification);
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
