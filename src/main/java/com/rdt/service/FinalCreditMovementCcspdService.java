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

public class FinalCreditMovementCcspdService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "Md_Final_Credit_Card_Spending";
	private final String TABLE_NAME_FORNAME1 = "MD_Final_Credit_Account";  
	private final String TABLE_NAME_FORNAME2 = "MD_Final_Counterparty_WEB";  
	private final String TABLE_NAME_RDT   = "Md_Rdt_Credit_Card_Spending";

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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.account_id,data.currency) AS r,* FROM ("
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


		String sql = "SELECT  ccspd.GRPHID,ccspd.OBJID,ccspd.pcs_dte,ccspd.data_date,ccspd.account_id,ccspd.currency,ccspd.domestic_spending_amount_in_original_currency,ccspd.domestic_spending_amount_in_baht,ccspd.oversea_spending_amount_in_original_currency,\r\n"
                   + "ccspd.oversea_spending_amount_in_baht,ccspd.cash_advance_amount_in_original_currency,ccspd.cash_advance_amount_in_baht,ccspd.freq,ccspd.revision,ccspd.upd_dte_tme,ccspd.cre_dte_tme,ccspd.user_id,ccspd.dept_code,ccspd.sys_id ";
		sql += ",mfcw.display_name AS display_name_rdt ";
		sql += ",web.OBJID AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
		sql += " FROM " + tb + " ccspd ";
		sql += "LEFT JOIN "+TABLE_NAME_FORNAME1+" mfca on (ccspd.account_id = mfca.account_id ";
		sql += "   and mfca.pcs_dte = (select max(mfcaa.pcs_dte) from "+TABLE_NAME_FORNAME1+" mfcaa where mfcaa.account_id = mfca.account_id)) ";
		sql += "LEFT JOIN "+TABLE_NAME_FORNAME2+" mfcw on (mfca.entity_id = mfcw.entity_id) ";
		sql += "LEFT JOIN "+TABLE_NAME_RDT+" web on (web.account_id = ccspd.account_id  ";
		sql +=           "   and web.pcs_dte = ( select max(b.pcs_dte) from "+TABLE_NAME_RDT+" b where b.account_id = ccspd.account_id and b.pcs_dte <= ccspd.pcs_dte) " ; 
		sql += " ) ";		
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on ("
				+ "CONCAT(ccspd.account_id,'|',ccspd.currency) = vld.id "
				+ "and ccspd.data_date = vld.pcs_dte "
				+ "and vld.data_entity = 'Credit_Card_Spending') ";	
		 
		//sql += " WHERE 1 = 1 ";
		sql += " WHERE ccspd.revision = (select max(revision) from "+tb+" rev2 where ccspd.pcs_dte = rev2.pcs_dte) ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( ccspd.dept_code is null or ccspd.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and ccspd.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and ccspd.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  ccspd.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}
		
		if(objSearch.get("account_id").toString() != "" && objSearch.get("account_id").toString() != null && !objSearch.get("account_id").toString().isEmpty() ) { 
		   sql += " and ccspd.account_id like '%" + objSearch.get("account_id").toString() + "%' "; 
		}
		
		if(objSearch.get("currency").toString() != "" && objSearch.get("currency").toString() != null && !objSearch.get("currency").toString().isEmpty()) {
			sql += " and ccspd.currency like '%" + objSearch.get("currency").toString() + "%' ";
		}		
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and ccspd.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and ccspd.upd_dte_tme IS NOT NULL ";
		}
			
		sql += " GROUP BY ccspd.GRPHID,ccspd.OBJID,ccspd.pcs_dte,ccspd.data_date,ccspd.account_id,ccspd.currency,ccspd.domestic_spending_amount_in_original_currency,ccspd.domestic_spending_amount_in_baht,ccspd.oversea_spending_amount_in_original_currency,"
            + " ccspd.oversea_spending_amount_in_baht,ccspd.cash_advance_amount_in_original_currency,ccspd.cash_advance_amount_in_baht,ccspd.freq,ccspd.revision,ccspd.upd_dte_tme,ccspd.cre_dte_tme,ccspd.user_id,ccspd.dept_code,ccspd.sys_id"
		    + " ,mfcw.display_name" 
			+ " ,web.OBJID ";
		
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

}
