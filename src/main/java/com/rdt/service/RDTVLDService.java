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

public class RDTVLDService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");
	private Query queryRDT = (Query) context.getBean("queryRDT");
	private final String TABLE_NAME = "RDT_VLD";
	
	@SuppressWarnings("unchecked")
	public JSONArray get(String role,String userName,JSONObject objReq) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String  group = (String) objReq.get("group");
		String  data_date = Process.toDateSqlFormat((String) objReq.get("data_date"));
		String  status = (String) objReq.get("status");
		String  frequency = (String) objReq.get("frequency");
		String sql = "SELECT * FROM [fnRDTApproveReport] ('"+role+"'  ,'"+group+"'  ,'"+data_date+"' ,'"+userName+"' ,'"+frequency+"')";
		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
	
	@SuppressWarnings("unchecked")
	public JSONObject getApproveGraph(String role,String page,String graphFreq) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		
		
		String sql = "SELECT * FROM [fnRDTApproveGraph] ('"+role+"'  ,'"+page+"'  ,'"+graphFreq+"')";
		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		JSONObject res = new JSONObject();	
		if(jsonArray.size() > 0) {res = (JSONObject) jsonArray.get(0);}

	    return res;
	}
	
	@SuppressWarnings("unchecked")
	public JSONObject getSUBMISSIONCONTROL(String data_date,String entity,String submitType) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();

		permList.add(Process.toDateSqlFormat(data_date).toString());
		permList.add(entity);
		permList.add(submitType);
		String sql = "SELECT *  FROM [dbo].[SUBMISSION_CONTROL] where data_date = ? and entity = ? and submit_type = ?";
		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);
		JSONObject res = new JSONObject();	
		if(jsonArray.size() > 0) {res = (JSONObject) jsonArray.get(0);}

	    return res;
	}
	public String Approve(Map<String, String> newValue, String permGrp,HttpServletRequest request,String tb) {

        String sql = "UPDATE dbo.SUBMISSION_CONTROL "
        		+ "SET remark = '"+newValue.get("remark")+"'"
        		+ ",state = 6 "
        		+ ",approve_userid = '"+newValue.get("userId")+"'"
        		+ ",approve_date = GETDATE() "
        		+ "WHERE entity = '"+newValue.get("entity")+"' "
        		+ "AND submit_type = '"+newValue.get("frequency")+"' "
        		+ "and data_date = '"+Process.toDateSqlFormat(newValue.get("data_date"))+"'";
        System.out.println("sql Approve : "+sql);
//        int result = queryRDT.execute(sql, newValue, "SUBMISSION_CONTROL", "Approve");
        String result = queryRDT.execute(sql);
        
        System.out.println("result Approve : "+result);
        return result;
    }
	
	

}
