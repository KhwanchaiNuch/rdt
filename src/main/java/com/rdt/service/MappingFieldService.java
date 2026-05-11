package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.Query;

public class MappingFieldService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private Query query = (Query)context.getBean("queryAF1");

    private final String TABLE_NAME = "MAPPING_FIELD";
    
    public Map<String,String> getFields(String TITLE){
        
        String sql = "select * from "+TABLE_NAME+" where type = ? and active = 1";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);
        
        List<Map<String,String>> list = query.list(params, sql.toString()); 
        Map<String, String> mp = new HashMap<String, String>();
        for(Map<String,String> m : list){
            mp.put(m.get("db_name"), m.get("display_name"));
        }
        return mp;
    }
    
    public Map<String,String> getFieldsNullable(String TITLE){
        
        String sql = "select * from "+TABLE_NAME+" where type = ? and active = 1";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        Map<String, String> mp = new HashMap<String, String>();
        for(Map<String,String> m : list){
            mp.put(m.get("db_name").toLowerCase(), m.get("nullable").toLowerCase());
        }
        return mp;
    }
    
    public Map<String,String> getOrderingDBFields(String TITLE){
        
        String sql = "select * from "+TABLE_NAME+" where type = ? and active = 1 order by priority";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        Map<String, String> mp = new HashMap<String, String>();
        for(Map<String,String> m : list){
            mp.put(m.get("db_name"), m.get("priority"));
        }
        return mp;
    }
    public List<String> listOrderingFields(String TITLE){
        
        String sql = "select * from "+TABLE_NAME+" where type = ? and active = 1 order by priority";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        List<String> l = new ArrayList<String>();
        for(Map<String,String> m : list){
            l.add(m.get("db_name"));
        }
        return l;
    }
    
    public Map<String,String> getOrderingDisplayFields(String TITLE){
        
        String sql = "select * from "+TABLE_NAME+" where type = ? and active = 1 order by priority";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        Map<String, String> mp = new HashMap<String, String>();
        for(Map<String,String> m : list){
            mp.put(m.get("display_name"), m.get("priority"));
        }
        return mp;
    }
    
    public Map<String,String> getSampleValue(String TITLE){
        
        String sql = "select * from "+TABLE_NAME+" where type = ? and active = 1 order by priority";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        Map<String, String> mp = new HashMap<String, String>();
        for(Map<String,String> m : list){
            mp.put(m.get("db_name"), m.get("sample_value"));
        }
        return mp;
    }

}
