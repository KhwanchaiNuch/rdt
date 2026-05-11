package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.simple.JSONObject;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.Query;

public class SuperService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private Query query = (Query)context.getBean("queryRDT");
    
    @SuppressWarnings("unchecked")
    public JSONObject x(String sql){
        List<Map<String,String>> LM = new ArrayList<Map<String,String>>();
        LM = query.list(sql);
        boolean buildH = true;
        Map<String,String> H = new HashMap<String,String>();
        Map<String,String> D = new HashMap<String,String>();
        List<List<Map<String,String>>> LDD = new ArrayList<List<Map<String,String>>>();
        List<Map<String,String>> LD = new ArrayList<Map<String,String>>();
        List<String> LH = new ArrayList<String>();
        for(Map<String,String> m : LM){
            LD = new ArrayList<Map<String,String>>();
            for(Map.Entry<String, String> entry : m.entrySet()){
                D = new HashMap<String,String>();
                if(buildH)
                    LH.add(entry.getKey());
                String val = entry.getValue();
                if(Process.isNullOrEmpty(val))
                    val = "";
                D.put("key",val);
                D.put("title",entry.getKey());
                LD.add(D);
            }
            buildH = false;
            LDD.add(LD);
        }
        JSONObject j = new JSONObject();
        j.put("HEAD", LH);
        j.put("DATA", LDD);
        return j;
    }

}
