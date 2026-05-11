package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.MenuDao;
import com.rdt.model.Menu;
import com.rdt.model.MenuGroup;
import com.rdt.model.MenuMain;

public class MenuService {
    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static MenuDao menuDao = (MenuDao)context.getBean("menuDao");
    @SuppressWarnings("rawtypes")
    private static List allGroup = new ArrayList();
    @SuppressWarnings("rawtypes")
    private static List allMenu = new ArrayList();

    public static Map<String,String> menuNav = new HashMap<String,String>();
    
    private static String[] sort = {"Fast","FM","FI","FI Consol","D-SIBs","DF","Other","Others","DMM","AMLO","Non-DMS"};
    
    @SuppressWarnings("rawtypes")
    public static List getAllGroup(){
        return allGroup;
    }
    @SuppressWarnings("rawtypes")
    public static List getAllMenu(){
        return allMenu;
    }
    
    @SuppressWarnings({ "unchecked", "rawtypes" })
    public static void setupMenu(){
        allGroup = new ArrayList();
        allMenu = new ArrayList();
        List<MenuGroup> menuGroupList = menuDao.listMenuGroup();
        List<Menu> menuList = menuDao.listMenu();
        List<Map<String,String>> groups = new ArrayList();
        for(MenuGroup mg : menuGroupList){
            Map<String,String> groupObj = new HashMap<String,String>();
            groupObj.put("id", String.valueOf(mg.getId()));
            groupObj.put("name", mg.getName());
            groupObj.put("mainId", String.valueOf(mg.getMainId()));;
            for(Menu m : menuList){
                if(m.getGroupId() == mg.getId()){
                    Map<String,String> menuObj = new HashMap<String,String>();
                    menuObj.put("id", String.valueOf(m.getId()));
                    menuObj.put("name", m.getName());
                    menuObj.put("fullname", m.getFullName());
                    menuObj.put("url", m.getUrl());
                    menuObj.put("groupId", String.valueOf(m.getGroupId()));
                    allMenu.add(menuObj);
                }
            }
            groups.add(groupObj);
        }
//        for(int i = 0 ; i < sort.length ; i++){
            for(Map<String,String> m : groups){
//                if(sort[i].equals(m.get("name"))){
                    allGroup.add(m);
//                }
            }
//        }
        menuNav = menuDao.generateMenuMap();
    }
    
    public static void setUserMenu(HttpServletRequest req){
        HttpSession session = req.getSession();
        List<MenuMain> menuMainList = menuDao.listMenuMain();
        List<MenuGroup> menuGroupList = menuDao.listMenuGroup();
        List<Menu> menuList = menuDao.listMenu((String) session.getAttribute("userRole"));
        List<Map<String, String>> allUserMenu = new ArrayList<Map<String, String>>();
        List<Map<String, String>> allGroupMenu = new ArrayList<Map<String, String>>();
        List<Map<String, String>> allMainMenu = new ArrayList<Map<String, String>>();
        List<Map<String,String>> groups = new ArrayList<Map<String, String>>();
        for(MenuGroup mg : menuGroupList){
            Map<String,String> groupObj = new HashMap<String,String>();
            int size = 0;
            groupObj.put("id", String.valueOf(mg.getId()));
            groupObj.put("name", mg.getName());
            groupObj.put("mainId", String.valueOf(mg.getMainId()));
            for(Menu m : menuList){
                if(m.getGroupId() == mg.getId()){
                    Map<String,String> menuObj = new HashMap<String,String>();
                    menuObj.put("id", String.valueOf(m.getId()));
                    menuObj.put("name", m.getName());
                    menuObj.put("fullname", m.getFullName());
                    menuObj.put("url", m.getUrl());
                    menuObj.put("groupId", String.valueOf(m.getGroupId()));
                    size++;
                    allUserMenu.add(menuObj);
                }
            }
            
            groupObj.put("size", String.valueOf(size));
            groups.add(groupObj);
        }

        for(Map<String,String> m : groups){
                allGroupMenu.add(m);
        }
        
        for(MenuMain m : menuMainList){
        	Map<String,String> obj = new HashMap<String,String>();
        	obj.put("id", String.valueOf(m.getId()));
        	obj.put("name", m.getName());
        	allMainMenu.add(obj);
        }
        
        session.setAttribute("menuMain", allMainMenu);
        session.setAttribute("menuGroups", allGroupMenu);
        session.setAttribute("menues", allUserMenu);
        System.out.println("+++++++allMainMenu+++++++++");
        System.out.println(allMainMenu);
        System.out.println("+++++++allGroupMenu+++++++++");
        System.out.println(allGroupMenu);
        System.out.println("+++++++allUserMenu+++++++++");
        System.out.println(allUserMenu);
    }
    
    public static void clearUserMenu(HttpServletRequest req){
        HttpSession session = req.getSession();
        session.setAttribute("menuGroups", "");
        session.setAttribute("menues", "");
    }
    
    public static String getGroupAndName(String ds){
        List<String> l = menuDao.getMenuGroup(ds);
        String result = null;
        if(l.size()>0)
            result = l.get(0);
        return result;
    }

}