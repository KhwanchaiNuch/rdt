package com.rdt.service;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.Period;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.regex.Pattern;
import java.util.Date;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.service.Process;
import com.google.gson.Gson;
import com.rdt.dao.Query;

public class ReportSubmissionService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");

	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String deptCodePerm, JSONObject objParam, String mx) {
		Map<String, String> map = new HashMap<String, String>();
		Map<String, List<String>> gen = generateQuerySearch(deptCodePerm, objParam);
		String state = "";
		String text = "";
		String sql = gen.get("sql").get(0);


		List<Map<String, String>> list = query.list(gen.get("params"), sql.toString());
		List<Map<String, String>> RESULT_SEARCH = new ArrayList<Map<String, String>>();
		for (Map<String, String> m : list) {
			map = new HashMap<String, String>();
			map.putAll(m);
			map.put("state", state);
			map.put("text", text);

			JSONObject jsonData = new JSONObject();
			jsonData.putAll(map);
			RESULT_SEARCH.add(jsonData);
		}
		//checkSearchResult(list);
		return RESULT_SEARCH;// Process.addAction(RESULT_SEARCH);
	}


	@SuppressWarnings("unchecked")
	public Object listCount(String perm, JSONObject objSearch, String mx) {

		 Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);
		 //String sql = "SELECT " + "COUNT(*) AS range FROM ( " + gen.get("sql").get(0) + " ) data ";
		 String sql = gen.get("sql").get(2);
		 System.out.println("=== listCount sql : " + sql);
		 List<Map<String, String>> list = query.list(gen.get("params"), sql.toString());
		 Double range = Double.parseDouble(list.get(0).get("range"));

		 int pageAmount = (int) Math.ceil(range / Double.parseDouble(mx));
		 if (pageAmount < 1)
			 pageAmount = 1;

		// System.out.println("=== countAll : " + range);
		// System.out.println("=== pageAmount : " + pageAmount);
		// System.out.println("");

		JSONObject json = new JSONObject();
		 json.put("countAll", range);
		 json.put("pageAmount", pageAmount);

		return json;
	}

	@SuppressWarnings("unchecked")
	private Map<String, List<String>> generateQuerySearch(String deptPerm, JSONObject objSearch) {
 		Map<String, List<String>> m = new HashMap<String, List<String>>();
		List<String> param = new ArrayList<String>();
 		List<String> listSql = new ArrayList<String>();

		String sql = "";
		String role = "";
		String pcsDate = "";
		String entityGroup = "";
		String showAll = "";
		String frequency = "";
		String status = "";
		if(Process.isNotNull(objSearch.get("role"))) role =  objSearch.get("role").toString();
		if(Process.isNotNull(objSearch.get("pcsDate"))) pcsDate = Process.toDateSqlFormat(objSearch.get("pcsDate").toString());
		if(Process.isNotNull(objSearch.get("showall"))) {  showAll = objSearch.get("showall").toString().toUpperCase();}
		if(Process.isNotNull(objSearch.get("entity"))) { entityGroup = objSearch.get("entity").toString();}
		if(Process.isNotNull(objSearch.get("frequency"))) { frequency = objSearch.get("frequency").toString();}
		if(Process.isNotNull(objSearch.get("status"))) { status = objSearch.get("status").toString();}
			/*try{
				JSONArray arrEntity= (JSONArray) objSearch.getOrDefault("entity", null);
				JSONObject objEntity = (JSONObject) arrEntity.get(0);
				Iterator<String> itr = objEntity.keySet().iterator();
				while (itr.hasNext()){
					String key = itr.next();
					if(!entityGroup.equals("")) entityGroup += ",";
					entityGroup += key;
				}
			}catch(Exception err) {}*/
		

		sql = "SELECT * FROM fnRDTReportSubmitStatus('" + role + "','" + entityGroup + "','" + pcsDate +"','" + frequency  +"','" + showAll +"','" + status + "')";
		objSearch.put("sql", sql);
		objSearch.put("entityGroup", entityGroup);
		objSearch.put("showAll", showAll);
		checkParam(objSearch);

		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", param);
		return m;
	}

    public void checkParam(JSONObject objSearch) {
		System.out.println("" );
		System.out.println("" );
		System.out.println("----------------------------------------------------------");
		System.out.println("=== Reports Submission === " );
		System.out.println("=== sql : " + (String) objSearch.get("sql"));
		System.out.println("" );
		System.out.println("=== pcsDate : " +  (String) objSearch.get("pcsDate"));
		System.out.println("=== role : " +  (String) objSearch.get("role"));
		System.out.println("=== entityGroup : " +  (String) objSearch.get("entityGroup"));
		System.out.println("=== Frequency : " +  (String) objSearch.get("freq"));
		System.out.println("=== showAll : " +  (String) objSearch.get("showAll"));
		System.out.println("----------------------------------------------------------");
		System.out.println("" );

    	//JSONArray objEntity= (JSONArray) objSearch.getOrDefault("entity", null);
//		System.out.println("=== entity : " +  (String) objSearch.get("entity")); //(String) objEntity.toJSONString());
//		System.out.println("=== showAll : " +  (String) objSearch.get("showall"));
//		System.out.println("=== JSONObject : " + objSearch.toJSONString());
    }

    public void checkSearchResult(List<Map<String, String>> list ) {
    	int record = list.size();
    	Boolean header = false;
		System.out.println("" );
		System.out.println("" );
		System.out.println("=== Reports Submission Search Results === " );
		System.out.println("=== record count : " +  record);

		if(list.size() > 0){
			Map<String, String> column  = list.get(0);
	        for(Map.Entry<String, String> entry : column.entrySet()){
	        	System.out.print(entry.getKey() + "	|	");
	        }
	        System.out.println("" );


			for (Map<String, String> m : list) {
	            for(Map.Entry<String, String> entry : m.entrySet()){
	            	System.out.print(m.get(entry.getKey())  + "	|	");
	            }
	            System.out.println("" );
			}
			System.out.println("----------------------------------------------------------");
			System.out.println("" );
		}
    }

}
