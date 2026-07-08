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

public class FinalCreditMovementRliService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "Md_Final_Related_Loan_or_Investment";
	private final String TABLE_NAME_FINAL_FOR_ACCID = "MD_Final_Transaction_Flow";
	private final String TABLE_NAME_FORNAME1 = "MD_Final_Credit_Account";  
	private final String TABLE_NAME_FORNAME2 = "MD_Final_Counterparty_WEB";  
	private final String TABLE_NAME_RDT   = "Md_Rdt_Related_Loan_or_Investment";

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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.transaction_id) AS r,* FROM ("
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


		String sql = "SELECT  rli.GRPHID,rli.OBJID,rli.pcs_dte,rli.data_date,rli.transaction_id,rli.investment_type,rli.financial_market_instrument_type,rli.term_range,rli.interest_rate_type,\r\n"
               +     " rli.interest_rate,rli.interest_rate_margin,rli.first_installment_date,rli.first_disbursement_date,rli.maturity_date,rli.loan_declaration_type,rli.repayment_due_indicator,\r\n"
               +     " rli.freq,rli.revision,rli.upd_dte_tme,rli.cre_dte_tme,rli.user_id,rli.dept_code,rli.sys_id";
		sql += ",web.display_name AS display_name_rdt ";
		sql += ",rdt.OBJID AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
		sql += " FROM " + tb + " rli ";
		sql += "LEFT JOIN "+TABLE_NAME_FINAL_FOR_ACCID+" mfaccid on (mfaccid.transaction_id = rli.transaction_id and mfaccid.pcs_dte = rli.pcs_dte) ";
		sql += "LEFT JOIN "+TABLE_NAME_FORNAME1+" mfca on (mfca.account_id = mfaccid.account_id and mfca.pcs_dte = ";
		sql += " (select max(pcs_dte) from "+TABLE_NAME_FORNAME1+" mfca2 where mfca2.account_id = mfca.account_id) ) ";
		sql += "LEFT JOIN "+TABLE_NAME_FORNAME2+" web on (web.entity_id = mfca.entity_id) "; 
		sql += "LEFT JOIN "+TABLE_NAME_RDT+" rdt on (rdt.transaction_id = rli.transaction_id  ";
		sql +=           "   and rdt.pcs_dte = ( select max(b.pcs_dte) from "+TABLE_NAME_RDT+" b where b.transaction_id = rli.transaction_id and b.pcs_dte <= rli.pcs_dte) " ; 
		sql += " ) ";		
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on (rli.transaction_id = vld.id and rli.data_date = vld.pcs_dte and vld.data_entity = 'Related_loan_or_Investment') ";	
		 
		//sql += " WHERE 1 = 1 ";
		sql += " WHERE rli.revision = (select max(revision) from "+tb+" rev2 where rli.pcs_dte = rev2.pcs_dte) ";


		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( rli.dept_code is null or rli.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and rli.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and rli.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  rli.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}
		
		if(objSearch.get("transaction_id").toString() != "" && objSearch.get("transaction_id").toString() != null && !objSearch.get("transaction_id").toString().isEmpty() ) { 
		   sql += " and rli.transaction_id like '%" + objSearch.get("transaction_id").toString() + "%' "; 
		}
		
		if(objSearch.get("investment_type").toString() != "" && objSearch.get("investment_type").toString() != null && !objSearch.get("investment_type").toString().isEmpty()) {
			sql += " and rli.investment_type like '%" + objSearch.get("investment_type").toString() + "%' ";
		}		
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and rli.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and rli.upd_dte_tme IS NOT NULL ";
		}
			
		sql += " GROUP BY  rli.GRPHID,rli.OBJID,rli.pcs_dte,rli.data_date,rli.transaction_id,rli.investment_type,rli.financial_market_instrument_type,rli.term_range,rli.interest_rate_type,"
            +  "  rli.interest_rate,rli.interest_rate_margin,rli.first_installment_date,rli.first_disbursement_date,rli.maturity_date,rli.loan_declaration_type,rli.repayment_due_indicator,"
            +  "  rli.freq,rli.revision,rli.upd_dte_tme,rli.cre_dte_tme,rli.user_id,rli.dept_code,rli.sys_id"
		    +  " ,web.display_name" 
			+  " ,rdt.OBJID ";
		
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
	@SuppressWarnings("unchecked")
	public JSONArray getByTransactionId(String transaction_id,String data_date,String tb) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+tb+" WHERE 1=1 ";

		sql += "AND transaction_id = ? ";
		permList.add(transaction_id);

//		sql += "AND data_date = ? ";
//		permList.add(Process.toDateSqlFormat(data_date));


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

		
}
