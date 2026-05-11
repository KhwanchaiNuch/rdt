package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.simple.JSONObject;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.ShowFieldDao;

public class ShowField {
    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static ShowFieldDao dao = (ShowFieldDao)context.getBean("showFieldDao");
    
    @SuppressWarnings("rawtypes")
    private static Map<String,List> HEADER = new HashMap<String,List>();
    @SuppressWarnings("rawtypes")
    private static Map<String,Map> BODY = new HashMap<String,Map>();
    
    @SuppressWarnings({ "unchecked", "rawtypes" })
    public static List getHeader(String dataset){
        List<JSONObject> list = HEADER.get(dataset.toUpperCase());
        return list;
    }
    @SuppressWarnings({ "unchecked", "rawtypes" })
    public static Map getBody(String dataset){
        Map map = BODY.get(dataset.toUpperCase());
        JSONObject json = new JSONObject();
        json.putAll( map );
        return json;
    }
    
    @SuppressWarnings({ "rawtypes", "unchecked" })
    public static void setup(){
        HEADER = new HashMap<String,List>();
        BODY = new HashMap<String,Map>();
        List<String> dataset = dao.listAllDataset();
        List<Map<String,String>> list = dao.list();
        for(String d : dataset){
            HEADER.put(d.toUpperCase(), new ArrayList());
            BODY.put(d.toUpperCase(), new HashMap());
        }
        String prevCls = "";
        try{
        	prevCls = list.get(0).get("clsCode");
        }catch(NullPointerException e){
        	prevCls = "";
        }

        String ds = list.get(0).get("dataSet");
        String prevDs = list.get(0).get("dataSet");
        String cls = "";
        List<String> showFields = new ArrayList<String>();
        for(Map<String,String> m : list){
            String level = m.get("level");
            if(!Process.isNullOrEmpty(level)){
                int l = Integer.parseInt(level);
                try{
                	cls = m.get("clsCode");
                }catch(NullPointerException e){
                	cls = "";
                }

                if(!prevCls.equals(cls) || !prevDs.equals(ds)){
//                if(!prevDs.equals(ds)){
                    BODY.get(ds).put(prevCls, showFields);
                    showFields = new ArrayList<String>();
                }
                if(l == 1){
                    HEADER.get(ds).add(m);
                }else if(l == 2){
                    String fieldName = m.get("fieldName") == null ? "" : m.get("fieldName");
                    String []arrTemp= fieldName.split("_");
                    String newTemp = "";
                    for(int j=0;j< arrTemp.length;j++){
                        if (j == 0) newTemp += arrTemp[j];
                        else newTemp += String.valueOf(arrTemp[j].charAt(0)).toUpperCase() + arrTemp[j].substring(1);
                    }
                    if(newTemp!=""){
                        showFields.add(newTemp);
                    }else{
                        showFields.add(fieldName);
                    }
                    prevCls = cls;
                }
            }
            prevDs = ds;
            ds = m.get("dataSet");
        }
        BODY.get(ds).put(prevCls, showFields);
    }
}
