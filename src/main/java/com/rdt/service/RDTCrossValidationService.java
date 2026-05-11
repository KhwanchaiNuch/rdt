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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.google.gson.Gson;
import com.rdt.dao.Query;

public class RDTCrossValidationService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");
	private Query queryRDT = (Query) context.getBean("queryRDT");
	
	private final String TABLE_NAME = "MD_RDT_XValidation_Result";
	
	@SuppressWarnings("unchecked")
	public JSONArray get(JSONObject objReq) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		String  freq = (String) objReq.get("freq");
		String  pcs_dte = Process.toDateSqlFormat((String) objReq.get("pcs_dte"));
		String  Val_status = (String) objReq.get("Val_status");
		
		String sql = "SELECT * FROM (SELECT ROW_NUMBER () OVER (ORDER BY data.rule_id  ) AS r,* \r\n"
				+ "FROM (SELECT * FROM MD_RDT_XValidation_Result )data )elem ";
		sql += "where 1=1";
		if (objReq.get("freq") != "" && objReq.get("freq") != null
				&& !objReq.get("freq").toString().isEmpty()) {
			sql += " and freq = '" + objReq.get("freq").toString() + "' ";
		
		}
		if (objReq.get("pcs_dte") != "" && objReq.get("pcs_dte") != null
				&& !objReq.get("pcs_dte").toString().isEmpty()) {
			sql += " and  pcs_dte = ? ";
			permList.add(Process.toDateSqlFormat(objReq.get("pcs_dte").toString()));
		}
		if (objReq.get("Val_status") != "" && objReq.get("Val_status") != null
				&& !objReq.get("Val_status").toString().isEmpty()) {
			sql += " and  Val_status = ? ";
			permList.add(objReq.get("Val_status").toString());
		}
		
		
		System.out.println("sql : "+sql);
		List<Map<String,String>> results = queryRDT.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
	@SuppressWarnings("unchecked")
	public JSONArray getRevlidate(JSONObject objReq) throws org.json.simple.parser.ParseException  {
		List<String> permList = new ArrayList<String>();
		
		
		String sql = "SELECT b.GRAPH_ID, b.EXEC_GRAPH_NAME FROM [_GRAPH_PERMISSION] A, [_GRAPH_HDR] b ";
		
		sql += "where page = 'XVAL'";
		if (objReq.get("Type") != "" && objReq.get("Type") != null
				&& !objReq.get("Type").toString().isEmpty()) {
			sql += " and Type = '" + objReq.get("Type").toString() + "' ";
		
		}
		sql  += " and a.GRAPH_LIST = b.GRAPH_ID";
		System.out.println("sql : "+sql);
		List<Map<String,String>> results = query.list(permList,sql.toString()); 
		Gson gson = new Gson(); 
		String json = gson.toJson(results); 
 
		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

	    return jsonArray;
	}
	
}
