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

public class FinalCreditAccountService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Credit_Account";
	private final String TABLE_NAME_MANAGMENT = "MD_Final_Counterparty_WEB";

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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.account_id,data.currency,data.contract_amount_in_original_currency) AS r,* FROM ("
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


		String sql = "SELECT  cac.pcs_dte,cac.data_date,cac.account_id,cac.entity_id,cac.original_contract_number,cac.original_account_number,cac.branch_number\r\n"
				+ "  ,cac.contract_date,cac.effective_date,cac.maturity_date,cac.loan_and_contingent_type,cac.original_loan_and_contingent_type,cac.share_lending_type\r\n"
				+ "  ,cac.share_lending_total_contract_amount_in_baht,cac.account_term_type,cac.currency,cac.credit_line_assignment_flag,cac.contract_amount_in_original_currency\r\n"
				+ "  ,cac.number_of_principal_payment,cac.principal_payment_frequency,cac.principal_payment_frequency_unit,cac.number_of_interest_payment,cac.interest_payment_frequency\r\n"
				+ "  ,cac.interest_payment_frequency_unit,cac.payment_frequency_condition,cac.interbank_flag,cac.been_extended_flag,cac.freq,cac.upd_dte_tme,cac.cre_dte_tme,cac.user_id,cac.dept_code,cac.sys_id ";	
				
		sql += ",web.display_name AS display_name_rdt ";
		//sql += ",cpen.OBJID AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
	
		sql += " FROM " + tb + " cac ";
		
		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT+" web on (web.entity_id = cac.entity_id) ";	
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on (vld.data_entity = 'Credit_Account_"+objSearch.get("Frequency")+"' and cac.account_id = vld.id and cac.data_date = vld.pcs_dte) ";		

		//sql += " WHERE 1 = 1 and cac.data_date = ( select max(c.data_date) from "+ tb +" c where c.account_id = cac.account_id and c.data_date <= cac.data_date)";
		sql += " WHERE cac.revision = (select max(revision) from "+tb+" rev2 where cac.pcs_dte = rev2.pcs_dte and cac.freq = rev2.freq) ";
		
		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( cac.dept_code is null or cac.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and cac.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and cac.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		Object _ddObj = objSearch.get("data_date");
		if(_ddObj != null && !_ddObj.toString().trim().isEmpty()) {
			String _sqlDate = Process.toDateSqlFormat(_ddObj.toString());
			if (_sqlDate != null) {
				sql += " and  cac.pcs_dte = ? ";
				params.add(_sqlDate);
			}
		}
		
		if(objSearch.get("account_id").toString() != "" && objSearch.get("account_id").toString() != null && !objSearch.get("account_id").toString().isEmpty() ) { 
		   sql += " and cac.account_id like '%" + objSearch.get("account_id").toString() + "%' "; 
		}
		
		if(objSearch.get("entity_id").toString() != "" && objSearch.get("entity_id").toString() != null && !objSearch.get("entity_id").toString().isEmpty()) {
			sql += " and cac.entity_id like '%" + objSearch.get("entity_id").toString() + "%' ";
		}
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and cac.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and cac.upd_dte_tme IS NOT NULL ";
		}
		//if(objSearch.get("Frequency").equals("D") && objSearch.get("Frequency") == "" && objSearch.get("Frequency") == null) {
		if(objSearch.get("Frequency").equals("D")) {
			sql += " and cac.freq = 'D' ";
		}		
		//if(objSearch.get("Frequency").equals("M") && objSearch.get("Frequency") == "" && objSearch.get("Frequency") == null) {
		if(objSearch.get("Frequency").equals("M")) {
			sql += " and cac.freq = 'M' ";
		}
		
		sql += " GROUP BY cac.pcs_dte,cac.data_date,cac.account_id,cac.entity_id,cac.original_contract_number,cac.original_account_number,cac.branch_number\r\n"  
			+ " ,cac.contract_date,cac.effective_date,cac.maturity_date,cac.loan_and_contingent_type,cac.original_loan_and_contingent_type,cac.share_lending_type\r\n"  
			+ " ,cac.share_lending_total_contract_amount_in_baht,cac.account_term_type,cac.currency,cac.credit_line_assignment_flag,cac.contract_amount_in_original_currency\r\n"  
			+ " ,cac.number_of_principal_payment,cac.principal_payment_frequency,cac.principal_payment_frequency_unit,cac.number_of_interest_payment,cac.interest_payment_frequency\r\n"  
			+ " ,cac.interest_payment_frequency_unit,cac.payment_frequency_condition,cac.interbank_flag,cac.been_extended_flag,cac.freq,cac.upd_dte_tme,cac.cre_dte_tme,cac.user_id,cac.dept_code,cac.sys_id\r\n"  
			+ " ,web.display_name"; 

		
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
		System.out.println("account_id : "+objSearch.get("account_id"));
		System.out.println("entity_id : "+objSearch.get("entity_id"));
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
		if(!Process.isNullOrEmpty(obj.get("account_id").toString())) {
			sql += "AND account_id = ? ";
			permList.add(obj.get("account_id").toString());
		}

		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}

}
