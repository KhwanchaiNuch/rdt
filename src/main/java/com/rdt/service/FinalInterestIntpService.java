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

public class FinalInterestIntpService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Interest_Plan";
	private final String TABLE_NAME_FORNAME1 = "MD_Final_Credit_Account";  
	private final String TABLE_NAME_FORNAME2 = "MD_Final_Counterparty_WEB";  
	private final String TABLE_NAME_RDT   = "MD_RDT_Interest_Plan";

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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.data_date DESC,data.interest_rate_effective_date,data.interest_rate_end_date ) AS r,* FROM ("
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


		String sql = "SELECT  intp.billing_interest_flag,intp.GRPHID,intp.OBJID,intp.pcs_dte,intp.data_date,intp.account_id,intp.interest_rate_effective_date,intp.interest_rate_end_date,intp.tier_by_balance_threshold,intp.reference_rate_id,intp.interest_calculation,\r\n"
                  +  "  intp.other_interest_calculation_description,intp.margin_or_interest_rate,intp.whole_amount_interest_calculation_flag,intp.fixed_rate_quoted_from_reference_rate_id,intp.fixed_rate_quoted_from_reference_rate_margin,"
                  +  "  intp.flat_rate_flag,intp.freq,intp.revision,intp.upd_dte_tme,intp.cre_dte_tme,intp.user_id,intp.dept_code,intp.sys_id ";
		sql += ",mfcw.display_name AS display_name_rdt ";
		sql += ",web.OBJID AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
		sql += " FROM " + tb + " intp ";
		sql += "LEFT JOIN "+TABLE_NAME_FORNAME1+" mfca on (intp.account_id = mfca.account_id ";
		sql += "   and mfca.pcs_dte = (select max(mfcaa.pcs_dte) from "+TABLE_NAME_FORNAME1+" mfcaa where mfcaa.account_id = mfca.account_id)) ";
		sql += "LEFT JOIN "+TABLE_NAME_FORNAME2+" mfcw on (mfca.entity_id = mfcw.entity_id) ";
		sql += "LEFT JOIN "+TABLE_NAME_RDT+" web on ("
				+ "web.account_id = intp.account_id "
				+ "and web.reference_rate_id = intp.reference_rate_id  "
				+ "and web.interest_rate_effective_date = intp.interest_rate_effective_date "
				+ "and web.tier_by_balance_threshold =  intp.tier_by_balance_threshold "
				+ "and web.reference_rate_id =  intp.reference_rate_id "
				+ "and web.billing_interest_flag =  intp.billing_interest_flag ";
		sql +=           "   and web.pcs_dte = ( select max(b.pcs_dte) from "+TABLE_NAME_RDT+" b where "
				+ "b.account_id = intp.account_id "
				+ "and b.reference_rate_id = intp.reference_rate_id "
				+ "and b.interest_rate_effective_date = intp.interest_rate_effective_date "
				+ "and b.tier_by_balance_threshold =  intp.tier_by_balance_threshold "
				+ "and b.reference_rate_id =  intp.reference_rate_id "
				+ "and b.billing_interest_flag =  intp.billing_interest_flag "
				+ "and b.pcs_dte <= intp.pcs_dte) " ; 
		sql += " ) ";		
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on ( CONCAT(intp.account_id,'|',intp.interest_rate_effective_date,'|',intp.tier_by_balance_threshold,'|',intp.reference_rate_id,'|',intp.billing_interest_flag) = vld.id and intp.data_date = vld.pcs_dte and vld.data_entity = 'Interest_Plan_"+objSearch.get("Frequency")+"' ) ";	
		 
		//sql += " WHERE 1 = 1 ";
		sql += " WHERE intp.revision = (select max(revision) from "+tb+" rev2 where intp.pcs_dte = rev2.pcs_dte) ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( intp.dept_code is null or intp.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and intp.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and intp.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  intp.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}	
		if(objSearch.get("account_id").toString() != "" && objSearch.get("account_id").toString() != null && !objSearch.get("account_id").toString().isEmpty()) {
			sql += " and intp.account_id like '%" + objSearch.get("account_id").toString() + "%' ";
		}
		
		if(objSearch.get("reference_rate_id").toString() != "" && objSearch.get("reference_rate_id").toString() != null && !objSearch.get("reference_rate_id").toString().isEmpty() ) { 
		   sql += " and intp.reference_rate_id like '%" + objSearch.get("reference_rate_id").toString() + "%' "; 
		}

		if(objSearch.get("validation_status").equals("error")) {
			sql += " and intp.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and intp.upd_dte_tme IS NOT NULL ";
		}
		if(objSearch.get("Frequency").equals("D")) {
			sql += " and intp.freq = 'D' ";
		}		
		if(objSearch.get("Frequency").equals("M")) {
			sql += " and intp.freq = 'M' ";
		}		
			
		sql += " GROUP BY intp.billing_interest_flag,intp.GRPHID,intp.OBJID,intp.pcs_dte,intp.data_date,intp.account_id,intp.interest_rate_effective_date,intp.interest_rate_end_date,intp.tier_by_balance_threshold,intp.reference_rate_id,intp.interest_calculation,"
            + " intp.other_interest_calculation_description,intp.margin_or_interest_rate,intp.whole_amount_interest_calculation_flag,intp.fixed_rate_quoted_from_reference_rate_id,intp.fixed_rate_quoted_from_reference_rate_margin,"
            + " intp.flat_rate_flag,intp.freq,intp.revision,intp.upd_dte_tme,intp.cre_dte_tme,intp.user_id,intp.dept_code,intp.sys_id"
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
