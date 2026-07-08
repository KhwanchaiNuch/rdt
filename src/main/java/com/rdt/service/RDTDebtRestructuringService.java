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

public class RDTDebtRestructuringService {

	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();
	private final String TABLE_NAME_MANAGMENT = "MD_RDT_Debt_Restructuring";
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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date DESC ) AS r,* FROM ("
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
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", m.get("dept_code"));
			param.put("fcnCode", "DER_DR");
			param.put("mode", "A");
			Boolean maintPermAdd = roleService.permission(param);
			map.put("permAdd", maintPermAdd.toString());
			Map<String, String> paramRemove = new HashMap<String, String>();
			paramRemove.put("roleId", role);
			paramRemove.put("deptCode", m.get("dept_code"));
			paramRemove.put("fcnCode", "DER_DR");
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

		String tb = TABLE_NAME_MANAGMENT;

	

		/*
		 * String sql =
		 * "SELECT  jcp.GRPHID,jcp.OBJID,jcp.pcs_dte,jcp.data_date,jcp.counterparty_id,jcp.counterparty_type,jcp.title_thai,jcp.registered_business_name_thai,\r\n"
		 * +
		 * "      jcp.title_english,jcp.registered_business_name_english,jcp.registered_country,jcp.nationality_of_headquarter,jcp.juristic_date,jcp.primary_business_type,\r\n"
		 * +
		 * "      jcp.boi_flag,jcp.upd_dte_tme,jcp.cre_dte_tme,jcp.user_id,jcp.dept_code,jcp.sys_id"
		 * ;
		 * 
		 * sql += " ,jcp.display_name ";
		 * 
		 * sql += " FROM " + tb + " jcp ";
		 */
		
		String sql = "select * from MD_RDT_Debt_Restructuring ";		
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
					sql += " and  data_date = ? ";
					params.add(_sqlDate);
				}
			}
		}
		if(objSearch.get("account_id") != "" && objSearch.get("account_id") != null && !objSearch.get("account_id").toString().isEmpty()) {
			sql += " and account_id like '%"+objSearch.get("account_id").toString()+"%' ";
		
		}
		/*
		 * if(objSearch.get("counterparty_type") != "" &&
		 * objSearch.get("counterparty_type") != null &&
		 * !objSearch.get("counterparty_type").toString().isEmpty()) { sql +=
		 * " and  counterparty_type = ? ";
		 * params.add(objSearch.get("counterparty_type").toString()); }
		 * if(objSearch.get("customer_name") != "" && objSearch.get("customer_name") !=
		 * null && !objSearch.get("customer_name").toString().isEmpty()) { sql +=
		 * " and  display_name = ? ";
		 * params.add(objSearch.get("customer_name").toString()); }
		 */
		/*
		 * set = ""; if (!perm.contains("EMPTY")) for (int i = 0; i < permList.size();
		 * i++) { params.add(permList.get(i)); set += "?"; if (i != permList.size() - 1)
		 * set += ","; } sql += " UNION ALL "; sql +=
		 * "select OBJID,pcs_dte,data_date,debtor_group_id,counterparty_id,debtor_group_reason,upd_dte_tme,cre_dte_tme,user_id,dept_code ,sys_id,'Counterparty' as data_type from MD_RDT_Counterparty_Debtor_Group "
		 * ; sql += " WHERE 1 = 1 "; if (perm.contains("EMPTY") && permList.size() == 1)
		 * { sql += " and (dept_code is null or dept_code ='' ) ";
		 * 
		 * } else if (!perm.contains("EMPTY")) { sql += " and dept_code in (" + set +
		 * ") "; } if(!objSearch.get("dept_code").toString().equals("All")) { sql +=
		 * " and dept_code = ? "; params.add(objSearch.get("dept_code").toString()); }
		 * 
		 * if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null &&
		 * !objSearch.get("data_date").toString().isEmpty()) { sql +=
		 * " and  data_date = ? ";
		 * params.add(Process.toDateSqlFormat(objSearch.get("data_date").toString())); }
		 * if(objSearch.get("debtor_group_id") != "" && objSearch.get("debtor_group_id")
		 * != null && !objSearch.get("debtor_group_id").toString().isEmpty()) { sql +=
		 * " and debtor_group_id like '%"+objSearch.get("debtor_group_id").toString()
		 * +"%' "; // params.add(objSearch.get("counterparty_id").toString()); }
		 */
		
		Logger.debug("++++++++SQL+++++++++");
		Logger.debug(sql);
		
		System.out.println("++++++++SQL+++++++++");
		System.out.println(sql);
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	
	public String edit(Map<String, String> newValue, String permGrp,HttpServletRequest request,String tb) {

        Map<String, String> m = new HashMap<String, String>();
        m.putAll(newValue);
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
        m.put("dept_code", (String) newValue.get("dept_code"));
//        m.put("dept_code", permGrp);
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
        m.put("dept_code", (String) newValue.get("dept_code"));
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
	public JSONArray getByDebtRestructuringId(String account_id,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME_MANAGMENT+" WHERE 1=1 ";

		sql += "AND account_id = ? ";
		permList.add(account_id);

		sql += "AND data_date = ? ";
		permList.add(Process.toDateSqlFormat(data_date));
		
		System.out.println("sql : "+sql);
		System.out.println("permList : "+permList);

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
		String sql = " SELECT * FROM "+TABLE_NAME_MANAGMENT+" WHERE 1=1 ";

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
