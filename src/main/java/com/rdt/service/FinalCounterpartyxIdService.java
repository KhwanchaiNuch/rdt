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

public class FinalCounterpartyxIdService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Counterparty_x_Id";
	private final String TABLE_NAME_MANAGMENT1 = "MD_RDT_Ordinary_Counterparty";
	private final String TABLE_NAME_MANAGMENT2 = "MD_RDT_Juristic_Counterparty";

	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String perm, JSONObject objSearch, String mx) {

		System.out.println("++objSearch++"+objSearch);

		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) {
			page = 1;
		}
		
		int end = page * max;
	
		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.counterparty_id ) AS r,* FROM ("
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


		String sql = "SELECT  cpid.freq,cpid.GRPHID,cpid.OBJID,cpid.pcs_dte,cpid.data_date,cpid.counterparty_id,cpid.identification_type,cpid.identification_number,cpid.identification_type_country,\r\n"
				+ "  cpid.branch_fi_code,cpid.upd_dte_tme,cpid.cre_dte_tme,cpid.user_id,cpid.dept_code,cpid.sys_id,cpid.adjust_flag,\r\n"
				+ "  case when coalesce(o.OBJID,'')<>'' then 'Ordinary' when coalesce(j.OBJID,'')<>'' then 'Juristic' end as data_type";
				
		sql += ",coalesce(o.display_name,j.display_name) AS display_name_rdt ";
		sql += ",coalesce(o.OBJID,j.OBJID) AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
	
		sql += " FROM " + tb + " cpid ";
	
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on (vld.data_entity = 'Counterparty_x_Id' and cpid.counterparty_id = vld.id and cpid.data_date = vld.pcs_dte) ";
		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT1+" o on (cpid.counterparty_id = o.counterparty_id and cpid.data_date >= (select max(data_date) from MD_RDT_Ordinary_Counterparty where counterparty_id = o.counterparty_id and data_date = (select max(data_date) from MD_RDT_Ordinary_Counterparty o2 where o2.data_date <= o.data_date and o2.counterparty_id = o.counterparty_id))) ";
		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT2+" j on (cpid.counterparty_id = j.counterparty_id and cpid.data_date >= (select max(data_date) from MD_RDT_Juristic_Counterparty where counterparty_id = j.counterparty_id and data_date = (select max(data_date) from MD_RDT_Juristic_Counterparty j2 where j2.data_date <= j.data_date and j2.counterparty_id = j.counterparty_id))) ";
		
		//		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT1+" o on (cpid.counterparty_id = o.counterparty_id and o.data_date = (select max(data_date) from MD_RDT_Ordinary_Counterparty where counterparty_id = o.counterparty_id)) ";
//		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT2+" j on (cpid.counterparty_id = j.counterparty_id and j.data_date = (select max(data_date) from MD_RDT_Juristic_Counterparty where counterparty_id = j.counterparty_id)) ";
//		//sql += " WHERE 1 = 1 and cpid.data_date = ( select max(c.data_date) from "+ tb +" c where c.counterparty_id = cpid.counterparty_id and c.data_date <= cpid.data_date)";
		sql += " WHERE cpid.revision = (select max(revision) from "+tb+" rev2 where cpid.pcs_dte = rev2.pcs_dte and cpid.freq = rev2.freq) ";
	 
		
		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( cpid.dept_code is null or cpid.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and cpid.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and cpid.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  cpid.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}
		
		if(objSearch.get("identification_type").toString() != "" && objSearch.get("identification_type").toString() != null && !objSearch.get("identification_type").toString().isEmpty() ) { 
		   sql += " and cpid.identification_type like '%" + objSearch.get("identification_type").toString() + "%' "; 
		}
		
		if(objSearch.get("counterparty_id").toString() != "" && objSearch.get("counterparty_id").toString() != null && !objSearch.get("counterparty_id").toString().isEmpty()) {
			sql += " and cpid.counterparty_id like '%" + objSearch.get("counterparty_id").toString() + "%' ";
		}		
		
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and cpid.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and cpid.upd_dte_tme IS NOT NULL ";
		}

		
		
		sql += " GROUP BY cpid.freq,cpid.GRPHID,cpid.OBJID,cpid.pcs_dte,cpid.data_date,cpid.counterparty_id,cpid.identification_type,cpid.identification_number,cpid.identification_type_country, "
			+ "  cpid.branch_fi_code,cpid.upd_dte_tme,cpid.cre_dte_tme,cpid.user_id,cpid.dept_code,cpid.sys_id,cpid.adjust_flag,coalesce(o.display_name,j.display_name),coalesce(o.OBJID,j.OBJID),o.OBJID,j.OBJID ";
		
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
		System.out.println("identification_type : "+objSearch.get("identification_type"));
		System.out.println("counterparty_id : "+objSearch.get("counterparty_id"));
		System.out.println(sql);
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	

    
   
    
	@SuppressWarnings("unchecked")
	public JSONArray getByCounterpartyId(String counterparty_id,String pcs_dte) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME_FINAL+" WHERE 1=1 ";

		sql += "AND counterparty_id = ? ";
		permList.add(counterparty_id);
		
		sql += "AND pcs_dte = ? ";
		permList.add(Process.toDateSqlFormat(pcs_dte));
	
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}

}
