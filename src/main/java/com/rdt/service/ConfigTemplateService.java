package com.rdt.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.Query;

public class ConfigTemplateService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private Query query = (Query)context.getBean("queryAF1");

    private final String TABLE_NAME = "CONFIG_TEMPLATE";
    
    public List<Map<String,String>> getTemplateStructure(String TITLE){
        
        String sql = "select * from "+TABLE_NAME+" where title = ? and active = 1 order by priority";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);

        System.out.println(">>>> ConfigTemplateService getTemplateStructure sql <<<<");
        System.out.println("sql:"+sql+";");
        System.out.println("params.add(TITLE):"+TITLE+";");
        
        List<Map<String,String>> list = query.list(params, sql.toString()); 
        return list;
    }
    
    public String getAddingFieldClass(String type,String sheet_name,String table_name){
        
        String sql = "select * from "+TABLE_NAME+" where title = ? and sheet_name = ? and table_name = ? and active = 1";
        
        List<String> params = new ArrayList<String>();
        params.add(type);
        params.add(sheet_name);
        params.add(table_name);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        String class_name = null;
        for(Map<String,String> m : list){
            class_name = m.get("auto_field_class");
        }
        return class_name;
    }
    
    public String getValidationClass(String type,String table_name){
        
        String sql = "select * from "+TABLE_NAME+" where title = ? and table_name = ? and active = 1";
        
        List<String> params = new ArrayList<String>();
        params.add(type);
        params.add(table_name);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        String class_name = null;
        for(Map<String,String> m : list){
            class_name = m.get("validation_class");
        }
        return class_name;
    }
    
    public String getKeyField(String TITLE, String TABLE){
        
        String sql = "select * from "+TABLE_NAME+" where title = ? and table_name = ? and active = 1";
        
        List<String> params = new ArrayList<String>();
        params.add(TITLE);
        params.add(TABLE);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        String key = "";
        if(list.size()>0){
            key = list.get(0).get("key_field");
        }
        return key;
    }

}
