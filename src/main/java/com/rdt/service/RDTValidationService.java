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

public class RDTValidationService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	
	private final String TABLE_NAME = "MD_RDT_Validation_Result";
	
	@SuppressWarnings("unchecked")
	public JSONArray getById(String id,String pcs_dte ,String data_entity) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM "+TABLE_NAME+" WHERE 1=1 ";
		if(!Process.isNullOrEmpty(id)) {
			sql += "AND id = ? ";
			permList.add(id);
		}
		if(!Process.isNullOrEmpty(pcs_dte)) {
			sql += "AND pcs_dte = ? ";
			permList.add(Process.toDateSqlFormat(pcs_dte));
		}
		if(!Process.isNullOrEmpty(data_entity)) {
			sql += "AND data_entity = ?";
			permList.add(data_entity);
		}	

		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}

}
