package com.rdt.service;

import java.io.BufferedWriter;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URI;
import java.net.URL;
//import java.net.http.HttpClient;
//import java.net.http.HttpRequest;
//import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.json.simple.parser.ParseException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RoleFunctionService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");


	public JSONArray getPermissionDeptCode(String roleId,String fcnCode ) throws ParseException {
		List<String> permList = new ArrayList<String>();
//		String sql = "  SELECT * FROM [_ROLE_FUNCTION] WHERE APP_ID = 'RDT' AND ROLE_ID = ? AND FCN_CODE = ?";
		String sql = "  SELECT * FROM [getDeptCode] (? ,?)";
		
		System.out.println("roleId : "+roleId);
		System.out.println("fcnCode : "+fcnCode);
		permList.add(roleId);
		permList.add(fcnCode);
		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		return jsonArray;

	}
	
	public JSONArray getPermissionDeptCodeReadGrp(String roleId,String fcnCode ) throws ParseException {
		List<String> permList = new ArrayList<String>();
//		String sql = "  SELECT * FROM [_ROLE_FUNCTION] WHERE APP_ID = 'RDT' AND ROLE_ID = ? AND FCN_CODE = ?";
		String sql = "  SELECT * FROM [getDeptCodeReadGrp] (? ,?)";
		
		System.out.println("roleId : "+roleId);
		System.out.println("fcnCode : "+fcnCode);
		permList.add(roleId);
		permList.add(fcnCode);
		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		return jsonArray;

	}



	
}
