package com.rdt.service;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

public class SessionControl {
    
    public static final String EN = "en";
    public static final String TH = "th";
    
    public static final String DEFAULT_LANG = EN;
    public static String USER_LANG = "";

    public static void setup(HttpServletRequest req){
        setLang(req, DEFAULT_LANG);
        UserInfo.setInfo(req);
        MenuService.setUserMenu(req);
    }
    
    public static void setLang(HttpServletRequest req, String lang){
        HttpSession session = req.getSession();
        USER_LANG = lang;
        session.setAttribute("lang", lang);
    }
    
    public static void continueSessionLang(HttpServletRequest req){
        USER_LANG = DEFAULT_LANG;
        setLang(req, USER_LANG);
    }

    public static void switchLang(HttpServletRequest req, String lang){
        if(lang.equals(DEFAULT_LANG)){lang=TH;}
        else{lang=DEFAULT_LANG;}
        setLang(req, lang);
    }
}
