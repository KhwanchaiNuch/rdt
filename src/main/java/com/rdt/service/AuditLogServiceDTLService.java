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

public class AuditLogServiceDTLService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");
	private RoleTableService roleService = new RoleTableService();

	private final String TABLE_NAME = "_AUDIT_LOG_DTL";

	
    
    @SuppressWarnings("unchecked")
    public JSONArray getByLogId(String log_id,String create_date) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT ROW_NUMBER () OVER (ORDER BY CREATE_DATE DESC  ) AS r, * FROM "+TABLE_NAME+" WHERE 1=1 ";

		sql += "AND LOG_ID = ? ";
		sql += "ORDER BY FIELD_NAME ASC";
		permList.add(log_id);
		/*
		 * sql += "AND CREATE_DATE = ? ";
		 * permList.add(Process.toDateSqlFormat(create_date));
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
	public JSONArray getByOBJID(String objid) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT ROW_NUMBER () OVER (ORDER BY CREATE_DATE DESC  ) AS r,SELECT * FROM "+TABLE_NAME+" WHERE 1=1 ";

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
