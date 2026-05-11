package com.rdt.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.PossibleValueDao;

public class PossibleValue {
    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static PossibleValueDao pvDao = (PossibleValueDao)context.getBean("possibleValueDao");

    public static Map<String,List<String>> map = new HashMap<String,List<String>>();
    
    public static void setup(){
        map = pvDao.generatePossibleValue();
    }

}
