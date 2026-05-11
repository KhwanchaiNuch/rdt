package com.rdt.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.MdBotClassificationDao;

public class KeyMapping {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private MdBotClassificationDao clsImpl = (MdBotClassificationDao)context.getBean("mdBotClassificationDao");
    
    public static Map<String, String> key = new HashMap<String,String>();
    public static Map<String,Map<String,Map<String,String>>> keyPeriod = new HashMap<String,Map<String,Map<String,String>>>();
    
    public void initialKey(){
        key = clsImpl.getKeyData();
        initialKeyPeriod();
    }
    
    public void initialKeyPeriod(){
        List<Map<String,String>> l = clsImpl.getKeyDataPeriod();
        if(!l.isEmpty()){
            Map<String,Map<String,Map<String,String>>> firstLvl = new HashMap<String,Map<String,Map<String,String>>>();
            Map<String,Map<String,String>> secondLvl = new HashMap<String,Map<String,String>>();
            Map<String,String> thirdLvl = new HashMap<String,String>();
            String iPrev = "";
            String tPrev = "";
            for(Map<String,String> row : l){
                if(!iPrev.equals(row.get("i"))){
                    secondLvl = new HashMap<String,Map<String,String>>();
                    thirdLvl = new HashMap<String,String>();
                }
                if(!tPrev.equals(row.get("t"))){
                    thirdLvl = new HashMap<String,String>();
                }
                thirdLvl.put(row.get("c"), row.get("d"));
                secondLvl.put(row.get("t"), thirdLvl);
                firstLvl.put(row.get("i"), secondLvl);
                iPrev = row.get("i");
                tPrev = row.get("t");
            }
            keyPeriod.putAll(firstLvl);
        }else{
            keyPeriod = new HashMap<String,Map<String,Map<String,String>>>();
        }
    }
}
