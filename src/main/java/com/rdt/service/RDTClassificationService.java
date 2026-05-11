package com.rdt.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.json.simple.JSONArray;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RDTClassificationService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	
	private final String TABLE_NAME = "MD_RDT_Classification";
	
	@SuppressWarnings("unchecked")
	public JSONArray getByClsID(String cls_id,String pcs_dte) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT cls_code,description FROM "+TABLE_NAME+" WHERE 1=1 AND org_tp = 'Y' ";
		if(!Process.isNullOrEmpty(cls_id)) {
			sql += "AND cls_id = ? ";
			permList.add(cls_id);
		}
		if(!Process.isNullOrEmpty(pcs_dte)) {
			sql += "AND ? BETWEEN start_dte AND end_dte ";
			permList.add(Process.toDateSqlFormat(pcs_dte));
		}
		
		sql += "ORDER BY cls_code";

		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
	
	@SuppressWarnings("unchecked")
	public JSONArray getByClsName(String cls_name ,String pcs_dte) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT cls_code,description FROM "+TABLE_NAME+" WHERE 1=1 AND org_tp = 'Y' ";
		if(!Process.isNullOrEmpty(cls_name)) {
			sql += "AND cls_name = ? ";
			permList.add(cls_name);
		}
		if(!Process.isNullOrEmpty(pcs_dte)) {
			sql += "AND ? BETWEEN start_dte AND end_dte ";
			permList.add(Process.toDateSqlFormat(pcs_dte));
		}
		
		sql += "ORDER BY cls_code";

		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}

}
