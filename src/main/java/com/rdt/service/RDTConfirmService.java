package com.rdt.service;

import java.util.ArrayList;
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

public class RDTConfirmService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");
	private Query queryRDT = (Query) context.getBean("queryRDT");
	
	@SuppressWarnings("unchecked")
	public JSONArray get(String role,String userName,JSONObject objReq) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String  group = (String) objReq.get("group");
		String  data_date = Process.toDateSqlFormat((String) objReq.get("data_date"));
		String  status = (String) objReq.get("status");
		String  frequency = (String) objReq.get("frequency");
		status = "*";	
		String sql = "SELECT * FROM [getConfirmReports] ('"+role+"'  ,'"+data_date+"' ,'"+userName+"','"+group+"','"+status+"','"+frequency+"')";

		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
	@SuppressWarnings("unchecked")
	public List<Map<String,String>> get2(String role,String userName,JSONObject objReq) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String  group = (String) objReq.get("group");
		String  data_date = Process.toDateSqlFormat((String) objReq.get("data_date"));
		String  status = (String) objReq.get("status");
		String  frequency = (String) objReq.get("frequency");
		status = "*";	
		String sql = "SELECT * FROM [getConfirmReports] ('"+role+"'  ,'"+data_date+"' ,'"+userName+"','"+group+"','"+status+"','"+frequency+"')";

		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		

	    return results;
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
	public String Confirm(String ROLE_LIST,String ID_LIST,String PCS_DATE,String USER_ID,String ConfirmStatus,String Remark) {

		String sql = "EXEC ConfirmReports '"+ROLE_LIST+"','"+ID_LIST+"','"+PCS_DATE+"','"+USER_ID+"','"+ConfirmStatus+"','"+Remark+"',''";
		 System.out.println("sqle : "+sql);
		String result = queryRDT.execute(sql);
		 System.out.println("result : "+result);
        return result;
    }
	
	@SuppressWarnings("unchecked")
	public JSONArray getRemark(String dept_code,String data_date,String id) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();

		data_date = Process.toDateSqlFormat(data_date);		
		
		String sql = "select * from MD_RDT_Confirm_Reports where dept_code = '"+dept_code+"' and data_date = '"+data_date+"' and id ='"+id+"'";
		//String sql = "select top 1 * from MD_RDT_Confirm_Reports where remark <> ''";

		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}

}
