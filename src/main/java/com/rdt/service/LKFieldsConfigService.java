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

public class LKFieldsConfigService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryRDT");
	private final String TABLE_NAME = "LK_Fields_Config";

	public JSONArray getLK(String fcn_code, String data_date) throws org.json.simple.parser.ParseException {
		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM " + TABLE_NAME + " WHERE active = 1 ";

		sql += "AND fcn_code = ? ";
		permList.add(fcn_code);

		if (data_date != null) {
			sql += "AND ? between start_dte and end_dte ";
			permList.add(Process.toDateSqlFormat(data_date));
		}
		sql += "order by priority ";

		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson();
		String json = gson.toJson(results);

		JSONParser jsonParser = new JSONParser();
		JSONArray jsonArray = (JSONArray) jsonParser.parse(json);

		return jsonArray;
	}

}
