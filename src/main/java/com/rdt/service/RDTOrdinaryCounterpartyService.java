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

public class RDTOrdinaryCounterpartyService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private RoleTableService roleService = new RoleTableService();

	private final String TABLE_NAME_MANAGMENT = "MD_RDT_Ordinary_Counterparty";

	
    
    @SuppressWarnings("unchecked")
	public JSONArray getByCounterpartyId(String counterparty_id,String data_date) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME_MANAGMENT+" WHERE 1=1 ";

		sql += "AND counterparty_id = ? ";
		permList.add(counterparty_id);

		//sql += "AND FORMAT(data_date,'yyyy-MM') = LEFT(?,7) ";
		sql += "AND data_date = ? ";
		permList.add(Process.toDateSqlFormat(data_date));
		
		System.out.println("sql : "+sql);
		System.out.println("permList : "+permList);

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
		String sql = " SELECT * FROM "+TABLE_NAME_MANAGMENT+" WHERE 1=1 ";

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
