package com.rdt.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.ErrMsgDao;

public class ErrorMsg {
    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static ErrMsgDao errDao = (ErrMsgDao)context.getBean("errMsgDao");

    public static Map<String,String> EN = new HashMap<String,String>();
    public static Map<String,String> TH = new HashMap<String,String>();
    
    public static void generateErrorMsg(){
        EN = errDao.generateErrorMsg(SessionControl.EN);
        TH = errDao.generateErrorMsg(SessionControl.TH);
    }
    
    public static String getMessage(String code){
        String msg = code + " : " + EN.get(code);
        if(Process.isNullOrEmpty( EN.get(code))) msg=null;
        if(SessionControl.USER_LANG.equals(SessionControl.TH)){
            msg = code + " : " + TH.get(code);
            if(Process.isNullOrEmpty( TH.get(code))) msg=null;
        }
        return msg;
    }

}
