package com.rdt.service;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONObject;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import org.json.simple.JSONArray;

import org.json.simple.parser.JSONParser;
import org.json.simple.parser.ParseException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;
import com.rdt.service.Configuration;
public class AuditLogHDRService {
 	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
 	private Query query = (Query) context.getBean("queryAF1");
 	private RoleTableService roleService = new RoleTableService();
 	private final String TABLE_NAME = "_AUDIT_LOG_HDR";
 	@SuppressWarnings("unchecked")
	public String save(JSONObject newValue, JSONObject oldValue, HttpServletRequest request,String tb) {
		 
		 
		return tb;
		 
		
 	}
 	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list( JSONObject objSearch, String mx, HttpServletRequest req) throws ParseException {

		System.out.println(objSearch);

		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) {
			page = 1;
		}

		int end = page * max;

		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(objSearch);

		String sql = "SELECT * FROM (" + "SELECT ROW_NUMBER () OVER (ORDER BY data.CREATE_DATE DESC ) AS r,* FROM ("
				+ gen.get("sql").get(0) + ") data " + ") elem " + "WHERE elem.r BETWEEN " + sta + " AND " + end;

//		sql = gen.get("sql").get(0);

		List<Map<String, String>> list = query.list(gen.get("params"), sql.toString());

		List<Map<String, String>> RESULT_SEARCH = new ArrayList<Map<String, String>>();
		Map<String, String> map = new HashMap<String, String>();
		
		String SECRET_PATH = "";
		Configuration.setup();
		SECRET_PATH = Configuration.getConfig("initial_path");
		if (!SECRET_PATH.endsWith("/"))
			SECRET_PATH += "/";
		
		System.out.println("SECRET_PATH : "+SECRET_PATH);
		
		for (Map<String, String> m : list) {
			map = new HashMap<String, String>();
			map.putAll(m);
			
			
			map.put("REMARK", map.get("REMARK").replaceAll(SECRET_PATH, ""));
						
			JSONObject jsonData = new JSONObject();
			jsonData.putAll(map);
			RESULT_SEARCH.add(jsonData);
		}

		return RESULT_SEARCH;// Process.addAction(RESULT_SEARCH);

	}
 	@SuppressWarnings("unchecked")
	public Object listCount(JSONObject objSearch, String mx, HttpServletRequest req) throws ParseException {

		Map<String, List<String>> gen = generateQuerySearch(objSearch);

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
	public Map<String, List<String>> generateQuerySearch(JSONObject objSearch) throws org.json.simple.parser.ParseException  {
		Map<String, List<String>> m = new HashMap<String, List<String>>();
		List<String> params = new ArrayList<String>();
		List<String> listSql = new ArrayList<String>();
//		String sql = "select a.CREATE_DATE,a.CREATE_BY,a.LOG_ACTION,a.MAIN_MENU ,a.SUB_MENU  ,\r\n"
//				+ "case \r\n"
//				+ "when a.MAIN_MENU  is not null  and a.SUB_MENU is null then a.MAIN_MENU  \r\n"
//				+ "when a.MAIN_MENU  is null  and a.SUB_MENU is not null then a.SUB_MENU  \r\n"
//				+ " when a.MAIN_MENU  is not null  and a.SUB_MENU is not null then a.MAIN_MENU + a.SUB_MENU  else 'Blank'  end as  MainSub,\r\n"
//				+ "case \r\n"
//				+ "when a.REMARK is not null then a.REMARK  else ISNULL(a.DB_NAME + ' ' + a.TABLE_NAME,'') \r\n"
//				+ "end  as Tablename,a.CLIENT_IP as Ipaddress,a.LOG_ID,a.DB_NAME, a.TABLE_NAME\r\n"
//				+ "from _AUDIT_LOG_HDR as a WHERE 1=1" ;	
		
		String sql = "select a.* \r\n"
				+ "from _AUDIT_LOG_HDR as a WHERE 1=1" ;
		

		System.out.println("objSearch.get(\"MainSub\") : "+objSearch.get("MainSub"));
		if (objSearch.get("MainSub") != "" && objSearch.get("MainSub") != null
				&& !objSearch.get("MainSub").toString().isEmpty()) {			
			if(objSearch.get("MainSub").equals("PORTAL")) {
				sql += " and MAIN_MENU like '%" + objSearch.get("MainSub").toString() + "%' ";
			}else if(objSearch.get("MainSub").equals("AF1")) {
				sql += " and MAIN_MENU in ('Job Scheduler','Process Automation','Access Rights','AF1','UTILITIES') ";
			}else if(objSearch.get("MainSub").equals("Data Correction")) {
				sql += " and MAIN_MENU NOT IN ('Job Scheduler','Process Automation','Access Rights','AF1','PORTAL','File Management')  \r\n"
						+ "and (DB_NAME NOT IN ('RDT_BOFA','APC_BOFA') or (LOG_ACTION = 'SEARCH' and DB_NAME is NULL) or  MAIN_MENU = 'DMM Data Model Management And Export') ";
			
			}else if(objSearch.get("MainSub").equals("File Management")) {
				sql += " and MAIN_MENU in ('File Management') ";
			}else if(objSearch.get("MainSub").equals("RDT")) {
				sql += " and DB_NAME like 'RDT%' ";
			}else if(objSearch.get("MainSub").equals("API")) {
				sql += " and DB_NAME like 'APC%' ";
			}
			
		
		}
		if (objSearch.get("LOG_ACTION") != "" && objSearch.get("LOG_ACTION") != null
				&& !objSearch.get("LOG_ACTION").toString().isEmpty()) {
			sql += " and LOG_ACTION like '%" + objSearch.get("LOG_ACTION").toString() + "%' ";
		
		}
		if (objSearch.get("CREATE_DATE") != "" && objSearch.get("CREATE_DATE") != null
				&& !objSearch.get("CREATE_DATE").toString().isEmpty()) {
			{
				String _sqlDate = Process.toDateSqlFormat(objSearch.get("CREATE_DATE").toString());
				if (_sqlDate != null) {
					sql += " and  CREATE_DATE >= ? ";
					params.add(_sqlDate);
				}
			}
		}
		if (objSearch.get("DATE_TO") != "" && objSearch.get("DATE_TO") != null
				&& !objSearch.get("DATE_TO").toString().isEmpty()) {
			sql += " and  CREATE_DATE <= ? ";
			params.add(Process.toDateSqlFormat(objSearch.get("DATE_TO").toString()) + " 23:59:59");
		}
		if (objSearch.get("CRATE_BY") != "" && objSearch.get("CREATE_BY") != null
				&& !objSearch.get("CREATE_BY").toString().isEmpty()) {
			sql += " and CREATE_BY like '%" + objSearch.get("CREATE_BY").toString() + "%' ";
		}
		
		
		String PROP_VALUE = getSYSTEMCONFIG();
		if(PROP_VALUE != null && PROP_VALUE != "") {
			sql += " and  CREATE_DATE >= ? ";
			params.add(PROP_VALUE + " 00:00:00");
		}
		
		
		
		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", params);
		return m;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getByLogId(String log_id,String create_date) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME+" WHERE 1=1 ";

		sql += "AND LOG_ID = ? ";
		permList.add(log_id);

		/*
		 * sql += "AND CREATE_DATE = ? "; permList.add(create_date);
		 */
		System.out.println("sql : "+sql);
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		
		System.out.println(jsonArray);
	    return jsonArray;
	}
	
	@SuppressWarnings("unchecked")
	public String getSYSTEMCONFIG() throws org.json.simple.parser.ParseException {
	    List<String> permList = new ArrayList<String>();
	    
	    // แก้ไข SQL Query เพื่อดึงเฉพาะค่า PROP_VALUE
	    String sql = "SELECT PROP_VALUE FROM _SYSTEM_CONFIG WHERE PROP_KEY = 'AUDIT_LOG'";

	    // ตรวจสอบ SQL Query
	    System.out.println("sql : " + sql);

	    // ดึงข้อมูลจากฐานข้อมูล
	    List<Map<String, String>> results = query.list(permList, sql.toString());

	    // ตรวจสอบว่ามีผลลัพธ์หรือไม่
	    if (!results.isEmpty()) {
	        // ดึงค่า PROP_VALUE จากผลลัพธ์แรก
	        String propValue = results.get(0).get("PROP_VALUE");
	        
	        // แสดงผลค่า PROP_VALUE
	        System.out.println("PROP_VALUE : " + propValue);
	        
	        // ส่งคืนค่า PROP_VALUE
	        return propValue;
	    } else {
	        // หากไม่มีผลลัพธ์ ส่งคืนค่าว่าง
	        return "";
	    }
	}

}

	 	