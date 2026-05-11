package com.rdt.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.ConfigDao;

public class Configuration {

    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static ConfigDao configDao = (ConfigDao)context.getBean("config");
    
    static Map<String,String> config = new HashMap<String,String>();
    
    public static void setup(){
        config = new HashMap<String,String>();
        config = configDao.listConfig();
//        System.out.println("config : "+config);
    }
    
    public static String getConfig(String key){
        return config.get(key);
    }

}
