package com.rdt.service;

import java.util.List;
import java.util.Map;

//import org.apache.tomcat.util.codec.binary.Base64;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.util.Base64Utils;

import com.rdt.dao.UserDao;

public class User {

    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static UserDao userDao = (UserDao)context.getBean("user");

    public static List<Map<String, String>> getUserByUserId(String userId){
        return userDao.getUserByUserId(userId);
    }

    public static String encode(String userId){
//      return new String(Base64.encodeBase64(userId.getBytes()));
      return new String(Base64Utils.encode(userId.getBytes()));
    }

    public static String decode(String userId){
//      return new String(Base64.decodeBase64(userId));
      return new String(Base64Utils.decode(userId.getBytes()));
    }

}
