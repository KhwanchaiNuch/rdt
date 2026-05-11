package com.rdt.service;

import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.codehaus.jackson.map.ObjectMapper;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;


import com.rdt.dao.MdReasonDao;


public class MdReasonService {
	
	private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private  MdReasonDao reasonDao = (MdReasonDao)context.getBean("mdReasonDao");


    @SuppressWarnings("unchecked")
    public List<Map<String,String>> listReason(){
        
        List<Map<String,String>> listData = reasonDao.getReason();
        return listData;
    }
}
