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

public class FinalRelationshipToReporterService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");

	private final String TABLE_NAME_FINAL = "MD_Final_Relationship_to_Reporter";
	private final String TABLE_NAME_MANAGMENT = "MD_RDT_Relationship_to_Reporter";
	private final String TABLE_NAME_COUNTERPARTYNAME = "MD_RDT_Ordinary_Counterparty";
	private final String TABLE_NAME_MANAGMENT1 = "MD_RDT_Ordinary_Counterparty";
	private final String TABLE_NAME_MANAGMENT2 = "MD_RDT_Juristic_Counterparty";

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

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.counterparty_id,data.relationship_to_reporter_type ) AS r,* FROM ("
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


		String sql = "SELECT  rtr.GRPHID,rtr.OBJID,rtr.pcs_dte,rtr.data_date,rtr.counterparty_id,rtr.relationship_to_reporter_type,\r\n"
				+ "      rtr.freq,rtr.revision,rtr.upd_dte_tme,rtr.cre_dte_tme,rtr.user_id,rtr.dept_code,rtr.sys_id"; 
		
		sql += ",coalesce(o.display_name,j.display_name) AS display_name_rdt ";
		sql += ",coalesce(o.OBJID,j.OBJID) AS OBJID_MN ";
		sql += ",COUNT(vld.OBJID) AS validation ";
		sql += " FROM " + tb + " rtr ";
	
		sql += "LEFT JOIN MD_RDT_Validation_Result vld on ("
				+ "CONCAT(rtr.counterparty_id,'|',rtr.relationship_to_reporter_type) = vld.id "
				+ "and rtr.data_date = vld.pcs_dte "
				+ "and vld.data_entity = 'Relationship_to_Reporter') ";
	//	sql += "LEFT JOIN "+TABLE_NAME_COUNTERPARTYNAME+" mn on (rtr.counterparty_id = mn.counterparty_id and rtr.data_date between mn.start_dte and mn.end_dte) ";
		
		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT1+" o on (rtr.counterparty_id = o.counterparty_id and o.data_date = (select max(data_date) from "+TABLE_NAME_MANAGMENT1+" where counterparty_id = o.counterparty_id and data_date = (select max(data_date) from MD_RDT_Ordinary_Counterparty o2 where o2.data_date <= o.data_date and o2.counterparty_id = o.counterparty_id))) ";
		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT2+" j on (rtr.counterparty_id = j.counterparty_id and j.data_date = (select max(data_date) from "+TABLE_NAME_MANAGMENT2+" where counterparty_id = j.counterparty_id and data_date = (select max(data_date) from MD_RDT_Juristic_Counterparty j2 where j2.data_date <= j.data_date and j2.counterparty_id = j.counterparty_id))) ";
//		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT1+" o on (rtr.counterparty_id = o.counterparty_id and o.data_date = (select max(data_date) from MD_RDT_Ordinary_Counterparty where counterparty_id = o.counterparty_id)) ";
//		sql += "LEFT JOIN "+TABLE_NAME_MANAGMENT2+" j on (rtr.counterparty_id = j.counterparty_id and j.data_date = (select max(data_date) from MD_RDT_Juristic_Counterparty where counterparty_id = j.counterparty_id)) ";

		//sql += " WHERE 1 = 1 ";
		sql += " WHERE rtr.revision = (select max(revision) from "+tb+" rev2 where rtr.pcs_dte = rev2.pcs_dte) ";

		if (perm.contains("EMPTY") && permList.size() == 1) {
			sql += " and ( rtr.dept_code is null or rtr.dept_code ='' ) ";
	
		} else if (!perm.contains("EMPTY")) {
			sql += " and rtr.dept_code in (" + set + ") ";
		}
		if(!objSearch.get("dept_code").toString().equals("All")) {
			sql += " and rtr.dept_code = ? ";
			params.add(objSearch.get("dept_code").toString());
		}

		

		if(objSearch.get("data_date") != "" && objSearch.get("data_date") != null) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("data_date").toString());
				if (_sqlDate != null) {
					sql += " and  rtr.pcs_dte = ? ";
					params.add(_sqlDate);
				}
			}
		}
		//if(objSearch.get("customer_name").toString() != "" && objSearch.get("customer_name").toString() != null && !objSearch.get("customer_name").toString().isEmpty() ) {
		//	sql += " and mn.display_name like '%" + objSearch.get("customer_name").toString() + "%' ";
		//}
		if(objSearch.get("relationship_to_reporter_type").toString() != "" && objSearch.get("relationship_to_reporter_type").toString() != null && !objSearch.get("relationship_to_reporter_type").toString().isEmpty()) {
			sql += " and rtr.relationship_to_reporter_type like '%" + objSearch.get("relationship_to_reporter_type").toString() + "%' ";
		}		
		if(objSearch.get("counterparty_id").toString() != "" && objSearch.get("counterparty_id").toString() != null && !objSearch.get("counterparty_id").toString().isEmpty()) {
			sql += " and rtr.counterparty_id like '%" + objSearch.get("counterparty_id").toString() + "%' ";
		}
		if(objSearch.get("validation_status").equals("error")) {
			sql += " and rtr.upd_dte_tme IS NULL ";
		}
		if(objSearch.get("validation_status").equals("fixing")) {
			sql += " and rtr.upd_dte_tme IS NOT NULL ";
		}
			
		//sql += " GROUP BY ocp.GRPHID,ocp.OBJID,ocp.pcs_dte,ocp.data_date,ocp.counterparty_id,ocp.counterparty_type,ocp.title_thai,ocp.registered_business_name_thai, "
		//	+ "  ocp.title_english,ocp.registered_business_name_english,ocp.registered_country,ocp.nationality_of_headquarter,ocp.juristic_date,ocp.primary_business_type, "
		//	+ "  ocp.boi_flag,ocp.upd_dte_tme,ocp.cre_dte_tme,ocp.user_id,ocp.dept_code,ocp.sys_id,ISNULL(mn.display_name,''),mn.OBJID ";
        //sql += " GROUP BY plp.GRPHID,plp.OBJID,plp.pcs_dte,plp.data_date,plp.counterparty_id,plp.counterparty_type,plp.title_thai,plp.first_name_thai,plp.middle_name_thai, "
		//	+ "  ocp.last_name_thai,ocp.title_english,ocp.first_name_english,ocp.middle_name_english,ocp.last_name_english,ocp.country_of_residence, "
		//	+ "  ocp.nationality,ocp.birthdate,ocp.freq,ocp.revision,ocp.upd_dte_tme,ocp.cre_dte_tme,ocp.user_id,ocp.dept_code,ocp.sys_id,ISNULL(mn.display_name,''),mn.OBJID" ;
        sql += " GROUP BY rtr.GRPHID,rtr.OBJID,rtr.pcs_dte,rtr.data_date,rtr.counterparty_id,rtr.relationship_to_reporter_type, " 
            +  "  rtr.freq,rtr.revision,rtr.upd_dte_tme,rtr.cre_dte_tme,rtr.user_id,rtr.dept_code,rtr.sys_id,  " 
            +  "  coalesce(o.display_name,j.display_name),coalesce(o.OBJID,j.OBJID)";

         
		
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
		System.out.println("relationship_to_reporter_type : "+objSearch.get("relationship_to_reporter_type"));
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
