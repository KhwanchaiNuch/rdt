package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.jdbc.core.JdbcTemplate;

import com.rdt.dao.RptSetupDao;
import com.rdt.mapper.RptSetupMapper;
import com.rdt.model.RptSetup;

public class ReportListService {
    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static RptSetupDao rptSetupDao = (RptSetupDao)context.getBean("rptSetupDao");

    public static List<RptSetup> listByDate(String type, String date){
        List<RptSetup> results = rptSetupDao.listByDate(type,date); 
        return results;
    }
    
    public static Map<String,List<RptSetup>> GenerateMapLevel(String type,int level){
        Map<String,List<RptSetup>> mapResults = new HashMap<String,List<RptSetup>>();
        for(int i=level;i>=0;i--){
            List<RptSetup> list = rptSetupDao.listByLevel(type, i);
            mapResults.put(String.valueOf(i), list);
        }
        return mapResults;
    }
    
    public static Map<String,List<RptSetup>> GenerateMapLevelByDate(String type,int level,String date){
        Map<String,List<RptSetup>> mapResults = new HashMap<String,List<RptSetup>>();
        for(int i=level;i>=0;i--){
            List<RptSetup> list = rptSetupDao.listByLevelAndDate(type, i, date);
            mapResults.put(String.valueOf(i), list);
        }
        return mapResults;
    }
}
