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

public class FinalCounterpartyDGService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Counterparty_Debtor_Group";
	private final String TABLE_NAME_MANAGMENT = "MD_RDT_Counterparty_Debtor_Group";
	private final String TABLE_NAME_J_COUNTERPARTYNAME = "MD_RDT_Juristic_Counterparty";
	private final String TABLE_NAME_O_COUNTERPARTYNAME = "MD_RDT_Ordinary_Counterparty";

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

		Map<String, List<String>> gen = generateQuerySearchGroup(perm, objSearch);

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.debtor_group_id,data.counterparty_id,data.debtor_group_reason  ) AS r,* FROM ("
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
/*---------------------------------------------------------------------------------------------*/
	@SuppressWarnings("unchecked")
	public List<Map<String, String>> dgres(String perm, JSONObject objSearch, String mx) {

		System.out.println(objSearch);

		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) {
			page = 1;
		}
		
		int end = page * max;
	
		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);

		String sql = "SELECT counterparty_id,debtor_group_reason FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.debtor_group_id,data.counterparty_id  ) AS r,* FROM ("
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
/*---------------------------------------------------------------------------------------------*/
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


		String sql = "SELECT  dg.GRPHID,dg.OBJID,dg.pcs_dte,dg.data_date,dg.debtor_group_id,dg.counterparty_id,dg.debtor_group_reason,dg.freq,\r\n"
				+ "      dg.revision,dg.upd_dte_tme,dg.cre_dte_tme,dg.user_id,dg.dept_code,dg.sys_id"; 
		sql += ",COALESCE(mnj.display_name,mno.display_name,'') AS display_name_rdt ";
		sql += ",mnj.OBJID AS OBJID_MNJ , mno.OBJID AS OBJID_MNO ";
		sql += ",COUNT(vld.OBJID) AS validation ";				
		
		//sql += ",ISNULL(mn.display_name,'') AS display_name_rdt ";
		//sql += ",mn.OBJID AS OBJID_MN ";
		//sql += ",COUNT(vld.OBJID) AS validation ";
	
		sql += " FROM " + tb + " dg ";
	
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on (dg.debtor_group_id = vld.id and dg.data_date = vld.pcs_dte and vld.data_entity = 'Counterparty_Debtor_Group') ";
		//sql += "LEFT JOIN "+TABLE_NAME_COUNTERPARTYNAME+" mn on (rtr.counterparty_id = mn.counterparty_id and rtr.data_date = mn.data_date) ";
		sql += "LEFT JOIN "+TABLE_NAME_J_COUNTERPARTYNAME+" mnj on (dg.counterparty_id = mnj.counterparty_id and dg.data_date between mnj.start_dte and mnj.end_dte) ";
		sql += "LEFT JOIN "+TABLE_NAME_O_COUNTERPARTYNAME+" mno on (dg.counterparty_id = mno.counterparty_id and dg.data_date between mno.start_dte and mno.end_dte) ";			

		//sql += " WHERE 1 = 1 ";
		sql += " WHERE dg.revision = (select max(revision) from "+tb+" rev2 where dg.pcs_dte = rev2.pcs_dte) ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( dg.dept_code is null or dg.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and dg.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and dg.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  dg.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}
		//if(objSearch.get("customer_name").toString() != "" && objSearch.get("customer_name").toString() != null && !objSearch.get("customer_name").toString().isEmpty() ) {
		//	sql += " and mn.display_name like '%" + objSearch.get("customer_name").toString() + "%' ";
		//}
		if(objSearch.get("debtor_group_id").toString() != "" && objSearch.get("debtor_group_id").toString() != null && !objSearch.get("debtor_group_id").toString().isEmpty()) {
			sql += " and dg.debtor_group_id like '%" + objSearch.get("debtor_group_id").toString() + "%' ";
		}
        if(objSearch.get("counterparty_id").toString() != "" && objSearch.get("counterparty_id").toString() != null && !objSearch.get("counterparty_id").toString().isEmpty()) {
			sql += " and dg.counterparty_id like '%" + objSearch.get("counterparty_id").toString() + "%' ";
		}				
		//if(objSearch.get("debtor_group_name").toString() != "" && objSearch.get("debtor_group_name").toString() != null && !objSearch.get("debtor_group_name").toString().isEmpty()) {
		//	sql += " and dg.debtor_group_name like '%" + objSearch.get("debtor_group_name").toString() + "%' ";
		//}
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and dg.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and dg.upd_dte_tme IS NOT NULL ";
		}
			
		//sql += " GROUP BY ocp.GRPHID,ocp.OBJID,ocp.pcs_dte,ocp.data_date,ocp.counterparty_id,ocp.counterparty_type,ocp.title_thai,ocp.registered_business_name_thai, "
		//	+ "  ocp.title_english,ocp.registered_business_name_english,ocp.registered_country,ocp.nationality_of_headquarter,ocp.juristic_date,ocp.primary_business_type, "
		//	+ "  ocp.boi_flag,ocp.upd_dte_tme,ocp.cre_dte_tme,ocp.user_id,ocp.dept_code,ocp.sys_id,ISNULL(mn.display_name,''),mn.OBJID ";
        //sql += " GROUP BY plp.GRPHID,plp.OBJID,plp.pcs_dte,plp.data_date,plp.counterparty_id,plp.counterparty_type,plp.title_thai,plp.first_name_thai,plp.middle_name_thai, "
		//	+ "  ocp.last_name_thai,ocp.title_english,ocp.first_name_english,ocp.middle_name_english,ocp.last_name_english,ocp.country_of_residence, "
		//	+ "  ocp.nationality,ocp.birthdate,ocp.freq,ocp.revision,ocp.upd_dte_tme,ocp.cre_dte_tme,ocp.user_id,ocp.dept_code,ocp.sys_id,ISNULL(mn.display_name,''),mn.OBJID" ;
        //sql += " GROUP BY dg.GRPHID,dg.OBJID,dg.pcs_dte,dg.data_date,dg.debtor_group_id,dg.debtor_group_name,dg.freq,dg.revision, " 
        //    +  "  dg.upd_dte_tme,dg.cre_dte_tme,dg.user_id,dg.dept_code,dg.sys_id  " ;
        sql += " GROUP BY dg.GRPHID,dg.OBJID,dg.pcs_dte,dg.data_date,dg.debtor_group_id,dg.counterparty_id,dg.debtor_group_reason,dg.freq," 
            +  "  dg.revision,dg.upd_dte_tme,dg.cre_dte_tme,dg.user_id,dg.dept_code,dg.sys_id,  " 
            +  "  COALESCE(mnj.display_name,mno.display_name,''),mnj.OBJID,mno.OBJID";             

         
		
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
		System.out.println("debtor_group_id : "+objSearch.get("debtor_group_id"));
		System.out.println("counterparty_id : "+objSearch.get("counterparty_id"));
		System.out.println(sql);
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	
	@SuppressWarnings("unchecked")
	private Map<String, List<String>> generateQuerySearchGroup(String perm, JSONObject objSearch) {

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


		String sql = " select abc.* from  ( " 
		        + " SELECT  dg.GRPHID,dg.OBJID,dg.pcs_dte,dg.data_date,dg.debtor_group_id,dg.counterparty_id,dg.debtor_group_reason,dg.freq,\r\n"
				+ "      dg.revision,dg.upd_dte_tme,dg.cre_dte_tme,dg.user_id,dg.dept_code,dg.sys_id"; 
		sql += ",COALESCE(mnj.display_name,mno.display_name,'') AS display_name_rdt ";
		sql += ",mnj.OBJID AS OBJID_MNJ , mno.OBJID AS OBJID_MNO ";
		sql += ",COUNT(vld.OBJID) AS validation ";	 
	
		sql += " FROM " + tb + " dg ";
	
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on ("
				+ "CONCAT(dg.debtor_group_id,'|',dg.counterparty_id,'|',dg.debtor_group_reason) = vld.id "
				+ "and dg.data_date = vld.pcs_dte "
				+ "and vld.data_entity = 'Counterparty_Debtor_Group') ";
		sql += "LEFT JOIN "+TABLE_NAME_J_COUNTERPARTYNAME+" mnj on (dg.counterparty_id = mnj.counterparty_id and dg.data_date between mnj.start_dte and mnj.end_dte) ";
		sql += "LEFT JOIN "+TABLE_NAME_O_COUNTERPARTYNAME+" mno on (dg.counterparty_id = mno.counterparty_id and dg.data_date between mno.start_dte and mno.end_dte) ";			

		sql += " WHERE 1 = 1 ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( dg.dept_code is null or dg.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and dg.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and dg.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}
		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  dg.data_date = ? ";
					params.add(_sqlDate);
				}
			}
		}
 
		if(objSearch.get("debtor_group_id").toString() != "" && objSearch.get("debtor_group_id").toString() != null && !objSearch.get("debtor_group_id").toString().isEmpty()) {
			sql += " and dg.debtor_group_id like '%" + objSearch.get("debtor_group_id").toString() + "%' ";
		}
        if(objSearch.get("counterparty_id").toString() != "" && objSearch.get("counterparty_id").toString() != null && !objSearch.get("counterparty_id").toString().isEmpty()) {
			sql += " and dg.counterparty_id like '%" + objSearch.get("counterparty_id").toString() + "%' ";
		}				
 
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and dg.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and dg.upd_dte_tme IS NOT NULL ";
		}
			
 
        sql += " GROUP BY dg.GRPHID,dg.OBJID,dg.pcs_dte,dg.data_date,dg.debtor_group_id,dg.counterparty_id,dg.debtor_group_reason,dg.freq," 
            +  "  dg.revision,dg.upd_dte_tme,dg.cre_dte_tme,dg.user_id,dg.dept_code,dg.sys_id,  " 
            +  "  COALESCE(mnj.display_name,mno.display_name,''),mnj.OBJID,mno.OBJID";             

         
		
		if(objSearch.get("validation_status").equals("success")) {
			sql += " HAVING COUNT(vld.OBJID) = 0 ";
		}
		if(objSearch.get("validation_status").equals("error")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
		

		sql += ")abc where abc.objid in ( select max(objid) from MD_Final_Counterparty_Debtor_Group def " 
             + "where def.data_date = abc.data_date and  "
			 + "		         def.debtor_group_id = abc.debtor_group_id and "
			 + " 				 def.counterparty_id = abc.counterparty_id  " 
             + "         group by debtor_group_id,counterparty_id  ) " ;

		Logger.debug("++++++++SQL+++++++++");
		Logger.debug(sql);
		
		System.out.println("++++++++SQL+++++++++");
		System.out.println("debtor_group_id : "+objSearch.get("debtor_group_id"));
		System.out.println("counterparty_id : "+objSearch.get("counterparty_id"));
		System.out.println(sql);
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}	

    
   
    
    @SuppressWarnings("unchecked")
	public JSONArray getByCounterpartyByObj(JSONObject obj) throws org.json.simple.parser.ParseException  {
   

		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME_MANAGMENT+" WHERE 1=1 ";
		if(!Process.isNullOrEmpty(obj.get("counterparty_id").toString())) {
			sql += "AND counterparty_id = ? ";
			permList.add(obj.get("counterparty_id").toString());
		}

		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}

}
