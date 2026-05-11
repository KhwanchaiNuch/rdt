package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RDTLockReportService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query queryRDT = (Query) context.getBean("queryRDT");
	
	public JSONArray get(String role,String userName,JSONObject objReq) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String  group = (String) objReq.get("group");
		String  data_date = Process.toDateSqlFormat((String) objReq.get("data_date"));
		String  frequency = (String) objReq.get("frequency");
		String sql = "SELECT * FROM [fnRDTLockReport] ('"+role+"'  ,'"+data_date+"'  ,'"+group+"' ,'"+frequency+"')";
		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
	

	
	public String Confirm(String ID_LIST,String PCS_DATE,String USER_ID,String STATUS,String Remark) {

		String sql = "EXEC LockReport '"+ID_LIST+"','"+PCS_DATE+"','"+STATUS+"','"+USER_ID+"','"+Remark+"',''";
		 System.out.println("sqle : "+sql);
		String result = queryRDT.execute(sql);
		 System.out.println("result : "+result);
        return result;
    }

}
