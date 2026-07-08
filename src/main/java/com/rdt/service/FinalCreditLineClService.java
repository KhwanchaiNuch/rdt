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

public class FinalCreditLineClService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Credit_Line";
	private final String TABLE_NAME_FORNAME1 = "MD_Final_Credit_Account";  
	private final String TABLE_NAME_FORNAME2 = "MD_Final_Counterparty_WEB";  
	private final String TABLE_NAME_RDT   = "MD_Rdt_Credit_Line";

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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.credit_line_id ) AS r,* FROM ("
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


   		String sql = "SELECT  cl.GRPHID,cl.OBJID,cl.pcs_dte,cl.data_date,cl.credit_line_id,cl.entity_id,cl.parent_credit_line_id,cl.root_credit_line_id,cl.level_number,cl.credit_line_approval_branch_number,cl.credit_line_branch_number,\r\n"
                   + " cl.joint_flag,cl.share_flag,cl.credit_line_revolving_type,cl.credit_line_committed_type,cl.application_id,cl.credit_line_approve_date,cl.credit_line_effective_date,cl.delegation_level_authority,\r\n"
                   + " cl.currency,cl.credit_line_amount_in_original_currency,cl.availability_period_end_date,cl.freq,cl.revision,cl.upd_dte_tme,cl.cre_dte_tme,cl.user_id,cl.dept_code,cl.sys_id ";
        sql += ",mfcw.display_name AS display_name_rdt ";                   
		sql += ",web.OBJID AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
		sql += " FROM " + tb + " cl ";
		//sql += "LEFT JOIN "+TABLE_NAME_FORNAME1+" mfca on (intp.account_id = mfca.account_id ";
		//sql += "   and mfca.pcs_dte = (select max(mfcaa.pcs_dte) from "+TABLE_NAME_FORNAME1+" mfcaa where mfcaa.account_id = mfca.account_id)) ";
		sql += "LEFT JOIN "+TABLE_NAME_FORNAME2+" mfcw on (cl.entity_id = mfcw.entity_id) ";
		sql += "LEFT JOIN "+TABLE_NAME_RDT+" web on (web.credit_line_id = cl.credit_line_id  ";
		sql +=           "   and web.pcs_dte = ( select max(b.pcs_dte) from "+TABLE_NAME_RDT+" b where b.credit_line_id = cl.credit_line_id and b.pcs_dte <= cl.pcs_dte) " ; 
		sql += " ) ";		
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on (cl.credit_line_id = vld.id and cl.data_date = vld.pcs_dte and vld.data_entity = 'Credit_Line' ) ";	
		 
		//sql += " WHERE 1 = 1 ";
		sql += " WHERE cl.revision = (select max(revision) from "+tb+" rev2 where cl.pcs_dte = rev2.pcs_dte) ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( cl.dept_code is null or cl.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and cl.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and cl.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  cl.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}	
		if(objSearch.get("credit_line_id").toString() != "" && objSearch.get("credit_line_id").toString() != null && !objSearch.get("credit_line_id").toString().isEmpty()) {
			sql += " and cl.credit_line_id like '%" + objSearch.get("credit_line_id").toString() + "%' ";
		}
		if(objSearch.get("root_credit_line_id").toString() != "" && objSearch.get("root_credit_line_id").toString() != null && !objSearch.get("root_credit_line_id").toString().isEmpty()) {
			sql += " and cl.root_credit_line_id like '%" + objSearch.get("root_credit_line_id").toString() + "%' ";
		}
		
		if(objSearch.get("entity_id").toString() != "" && objSearch.get("entity_id").toString() != null && !objSearch.get("entity_id").toString().isEmpty() ) { 
		   sql += " and cl.entity_id like '%" + objSearch.get("entity_id").toString() + "%' "; 
		}

		if(objSearch.get("validation_status").equals("error")) {
			sql += " and cl.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and cl.upd_dte_tme IS NOT NULL ";
		}
			
 		sql += " GROUP BY cl.GRPHID,cl.OBJID,cl.pcs_dte,cl.data_date,cl.credit_line_id,cl.entity_id,cl.parent_credit_line_id,cl.root_credit_line_id,cl.level_number,cl.credit_line_approval_branch_number,cl.credit_line_branch_number,"
            +  " cl.joint_flag,cl.share_flag,cl.credit_line_revolving_type,cl.credit_line_committed_type,cl.application_id,cl.credit_line_approve_date,cl.credit_line_effective_date,cl.delegation_level_authority," 
            +  " cl.currency,cl.credit_line_amount_in_original_currency,cl.availability_period_end_date,cl.freq,cl.revision,cl.upd_dte_tme,cl.cre_dte_tme,cl.user_id,cl.dept_code,cl.sys_id"
		    +  " ,mfcw.display_name" 
			+  " ,web.OBJID ";
		
		if(objSearch.get("validation_status").equals("success")) {
			sql += " HAVING COUNT(vld.OBJID) = 0 ";
		}
		if(objSearch.get("validation_status").equals("error")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " HAVING COUNT(vld.OBJID) > 0 ";
		}
		
		//sql += " ORDER BY cac.account_id,cac.currency,cac.contract_amount_in_original_currency";
				
		Logger.debug("++++++++SQL+++++++++");
		Logger.debug(sql);
		
		System.out.println("++++++++SQL+++++++++");
		System.out.println("credit_line_id : "+objSearch.get("credit_line_id")); 
		System.out.println(sql);
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	

    
    
    @SuppressWarnings("unchecked")
	public JSONArray getByCounterpartyByObj(JSONObject obj) throws org.json.simple.parser.ParseException  {
   

		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME_FINAL+" WHERE 1=1 ";
		if(!Process.isNullOrEmpty(obj.get("credit_line_id").toString())) {
			sql += "AND credit_line_id = ? ";
			permList.add(obj.get("credit_line_id").toString());
		}

		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}

}
