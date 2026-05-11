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

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RDTConfigService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	
	@SuppressWarnings("unchecked")
	public String getConfig(String rdtParam,String val1) throws org.json.simple.parser.ParseException  {
		String res = "=";
		try {

			List<String> permList = new ArrayList<String>();
			String sql = " SELECT * FROM RDT_Config a WHERE 1=1 ";
			
			if(rdtParam != "" && !rdtParam.isEmpty()) {
				sql += "AND  a.RDT_Param = ? ";
				permList.add(rdtParam);
			}
			
			if(val1 != "" && !val1.isEmpty()) {
				sql += "AND Val1 = ? ";
				permList.add(val1);
			}

			System.out.println("sql : "+sql);
			System.out.println("rdtParam : "+rdtParam);
			System.out.println("val1 : "+val1);
			List<Map<String,String>> results = query.list(permList,sql.toString()); 
			Gson gson = new Gson(); 
			String json = gson.toJson(results); 
	 
			JSONParser jsonParser = new JSONParser();
			JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
			
			if(jsonArray.size() > 0) {
				JSONObject obj = new JSONObject();
				obj = (JSONObject) jsonArray.get(0);
				res = obj.get("Val2").toString();
				
			}
			System.out.println("res : "+res);
		}catch (Exception e) {
			// TODO: handle exception
		}
	    return res;
	}
	
	@SuppressWarnings("unchecked")
	public String getConfigVal1(String rdtParam) throws org.json.simple.parser.ParseException  {
		String res = "";
		try {

			List<String> permList = new ArrayList<String>();
			String sql = " SELECT * FROM RDT_Config a WHERE 1=1 ";
			
			if(rdtParam != "" && !rdtParam.isEmpty()) {
				sql += "AND  a.RDT_Param = ? ";
				permList.add(rdtParam);
			}
			
		
			
			List<Map<String,String>> results = query.list(permList,sql.toString()); 
			Gson gson = new Gson(); 
			String json = gson.toJson(results); 
	 
			JSONParser jsonParser = new JSONParser();
			JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
			
			if(jsonArray.size() > 0) {
				JSONObject obj = new JSONObject();
				obj = (JSONObject) jsonArray.get(0);
				res = obj.get("Val1").toString();
				
			}
		}catch (Exception e) {
			// TODO: handle exception
		}
	    return res;
	}
	
	@SuppressWarnings("unchecked")
	public String getConfigRDTVLD(String abbr) throws org.json.simple.parser.ParseException  {
		String res = "";
		try {

			List<String> permList = new ArrayList<String>();
			String sql = " SELECT  top 1 VAL_TYPE,ID FROM RDT_VLD a WHERE 1=1 ";
			
			if(abbr != "" && !abbr.isEmpty()) {
				sql += "AND  a.ABBR = ? ";
				permList.add(abbr);
			}
			sql += " ORDER BY ID ";
			
			System.out.println("abbr RDT_VLD : "+abbr);
			System.out.println("sql RDT_VLD : "+sql);

			List<Map<String,String>> results = query.list(permList,sql.toString()); 
			Gson gson = new Gson(); 
			String json = gson.toJson(results); 
	 
			JSONParser jsonParser = new JSONParser();
			JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
			
			if(jsonArray.size() > 0) {
				JSONObject obj = new JSONObject();
				obj = (JSONObject) jsonArray.get(0);
				res = obj.get("VAL_TYPE").toString();
				
			}
		}catch (Exception e) {
			// TODO: handle exception
		}
	    return res;
	}
   
}
