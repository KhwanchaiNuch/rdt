package com.rdt.service;


import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.text.NumberFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Properties;
import java.util.UUID;
import java.util.Map.Entry;
import java.util.regex.Pattern;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.stereotype.Service;
import org.springframework.ui.Model;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rdt.dao.MdBotClassificationDao;
import com.rdt.dao.MenuDao;
import com.rdt.dao.Query;
import com.rdt.field.DisplayField;
import com.rdt.field.DisplayFieldSmall;
import com.rdt.model.RoleFunction;

@Service
public class Process {
    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static MdBotClassificationDao clsImpl = (MdBotClassificationDao)context.getBean("mdBotClassificationDao");
    private static Map<String,Map<String,Map<String,String>>> keyPeriod = new HashMap<String,Map<String,Map<String,String>>>();


    private static Query queryRDT = (Query)context.getBean("queryRDT");
    private static Query queryAF1 = (Query)context.getBean("queryAF1");

    public static final String SCHEMA_RDT = "RDT";
    public static final String SCHEMA_AF1 = "AF1";
    public static final String SCHEMA_STG = "STG";

    public static final int RATE_POINT = 5;
    public static final int AMOUNT_POINT = 2;
    public static final int SIX_POINT = 6;

    private static String nowToIdFormat = "yyMMddHHmmssSSS";
    private static String fullNowToIdFormat = "yyyyMMdd_HHmmss";

    public static boolean isNullOrEmpty(Object text){
        if(text != null){
            text = text.toString().trim();
            if(!text.toString().isEmpty() && !text.toString().equals("undefined") && !text.toString().equals("null")){
                return false;
            }
        }
        return true;
    }

    public static boolean isNotNull(Object text){
        if(text != null){
            text = text.toString().trim();
            if(!text.toString().isEmpty() && !text.toString().equals("undefined") && !text.toString().equals("null")){
                return true;
            }
        }
        return false;
    }

    public static String dateNow(){
        SimpleDateFormat sdfDate = new SimpleDateFormat("dd/MM/yyyy", new Locale("EN","en"));
        Date now = new Date();
        String strDate = sdfDate.format(now);
        return strDate;
    }

    public static String dateNow(String dateFormat){
        SimpleDateFormat sdfDate = new SimpleDateFormat(dateFormat, new Locale("EN","en"));
        Date now = new Date();
        String strDate = sdfDate.format(now);
        return strDate;
    }
    public static String dateTimeNow(){
        SimpleDateFormat sdfDate = new SimpleDateFormat("dd/MM/yyyy HH:mm:ss", new Locale("EN","en"));
        Date now = new Date();
        String strDate = sdfDate.format(now);
        return strDate;
    }

    @SuppressWarnings("unused")
	public static boolean isValidDate(String dateFromat, String dateToValidate) {
    	if(dateToValidate == null){
			return false;
		}
		SimpleDateFormat sdf = new SimpleDateFormat(dateFromat);
		sdf.setLenient(false);
		try {
			Date date = sdf.parse(dateToValidate);
			String testDate = toDateDisplayFormat(dateToValidate);
		} catch (Exception e) {
			return false;
		}
		return true;
    }

    public static void setPageResource(){
        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        HttpSession session = request.getSession(true);
        String uri = request.getRequestURI();
        String[] uriSplit = uri.split("/");
        if(uriSplit.length >= 4){
            if(uriSplit[3].indexOf("?")>0)
                uriSplit[3] = uriSplit[3].substring(0,uriSplit[3].indexOf("?"));
            String nav = MenuService.menuNav.get(uriSplit[2]+"/"+uriSplit[3]);
            if(nav != null){
                String[] navSplit = nav.split("/");
                request.setAttribute("MAIN_MENU", "Home");
                request.setAttribute("GROUP_MENU", navSplit[0]);
                request.setAttribute("SUB_MENU", navSplit[1]);
                request.setAttribute("menuList", Process.setMenues("Home", navSplit[0], navSplit[1]));
                Logger.push("using menu Home/"+navSplit[0]+"/"+navSplit[1]);
                RoleTableService roleService = new RoleTableService();
                RoleFunction role = roleService.getRole((String) request.getSession().getAttribute("userRole"), navSplit[1]);
                String perm = role.getFcnPermission() == null ? "" : role.getFcnPermission();
                request.setAttribute("fullControl", perm.equals("F") ? true : false);
//                String mGrp = role.getMaintenanceGrp() == null ? "" : role.getMaintenanceGrp();
//                List<String> mList = Arrays.asList(mGrp.split(","));
//                request.getSession().setAttribute("controlGroup", mList);
                request.getSession().setAttribute("readGrp", role.getReadGrp() == null ? "" : role.getReadGrp());
                request.getSession().setAttribute("maintenanceGrp", (String) request.getSession().getAttribute("userSection"));
                request.setAttribute("display", DisplayField.field);
                request.setAttribute("displaySmall", DisplayFieldSmall.field);
                request.setAttribute("reasonList", getReason());
                request.setAttribute("reasonString", getReasonString());
            }
        }
    }

    public static String getReadGrp(){
        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        String readGrp = "";
        String uri = request.getRequestURI();
        String[] uriSplit = uri.split("/");
        if(uriSplit.length >= 4){
            if(uriSplit[3].indexOf("?")>0)
                uriSplit[3] = uriSplit[3].substring(0,uriSplit[3].indexOf("?"));
            String nav = MenuService.menuNav.get(uriSplit[2]+"/"+uriSplit[3]);
            if(nav != null){
                String[] navSplit = nav.split("/");
                RoleTableService roleService = new RoleTableService();
                RoleFunction role = roleService.getRole((String) request.getSession().getAttribute("userRole"), navSplit[1]);
                readGrp = role.getReadGrp() == null ? "" : role.getReadGrp();
            }
        }
        System.out.println("==== Process getReadGrp" + readGrp);
        return readGrp;
    }

    public static String getReadGrp(String ds){
        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        String readGrp = "";
        String uri = request.getRequestURI();
        String[] uriSplit = uri.split("/");
        if(uriSplit.length >= 4){
            if(uriSplit[3].indexOf("?")>0)
                uriSplit[3] = uriSplit[3].substring(0,uriSplit[3].indexOf("?"));
            String nav = MenuService.menuNav.get(uriSplit[2]+"/"+uriSplit[3]);
            if(nav != null){
                RoleTableService roleService = new RoleTableService();
                RoleFunction role = roleService.getRole((String) request.getSession().getAttribute("userRole"), ds);
                readGrp = role.getReadGrp() == null ? "" : role.getReadGrp();
            }
        }

        System.out.println("==== Process getReadGrp" + readGrp);
        return readGrp;
    }

    public static String toDateDisplayFormat(String dateString){
        if(!isNullOrEmpty(dateString) && dateString.indexOf("-") > 0){
            if(dateString.length() > 10){
                String[] arrDteTme = dateString.split(" ");
                dateString = arrDteTme[0];
                String[] arr = dateString.split("-");
                String time = arrDteTme[1].substring(0, arrDteTme[1].indexOf(".") > 0 ? arrDteTme[1].indexOf(".") : arrDteTme[1].length());
                return arr[2]+"/"+arr[1]+"/"+arr[0]+" "+time;
            }else{
                String[] arr = dateString.split("-");
                return arr[2]+"/"+arr[1]+"/"+arr[0];
            }
        }
        return dateString;
    }

    public static String toDateSqlFormat(String dateString){
    	if(isNullOrEmpty(dateString))return null;
        if(!isNullOrEmpty(dateString) && dateString.indexOf("/") > 0){
            String timePart = "";
            String datePart = dateString;
            if(dateString.length() > 10){
                String[] arrDteTme = dateString.split(" ");
                datePart = arrDteTme[0];
                if(arrDteTme.length > 1) timePart = " " + arrDteTme[1];
            }
            // Strict validation: reject invalid dates like 31/06/2024
            try {
                SimpleDateFormat in = new SimpleDateFormat("dd/MM/yyyy");
                in.setLenient(false);
                Date d = in.parse(datePart);
                SimpleDateFormat out = new SimpleDateFormat("yyyy-MM-dd");
                return out.format(d) + timePart;
            } catch (Exception e) {
                Logger.error(new Exception("toDateSqlFormat invalid date: '" + dateString + "' - " + e.getMessage()));
                return null;
            }
        }
        return dateString;
    }
    public static String toDecimalFormat(String numberToFormat, int numberOfPoint){

//        if(!isNullOrEmpty(numberToFormat)){
//
//            String format = "#,##0.";
//            for(int i=1; i<=numberOfPoint; i++){
//                format += "0";
//            }
//            if(numberOfPoint == 0){
//                format = "#,##0";
//            }
//            BigDecimal amount = new BigDecimal(numberToFormat.replaceAll(",", ""));
//            DecimalFormat formatter = new DecimalFormat(format);
//            return formatter.format(amount);
//        }
    	try{
	    	if(!isNullOrEmpty(numberToFormat)){
	            BigDecimal amount = new BigDecimal(numberToFormat.replaceAll(Pattern.quote(","), ""));
	            amount = amount.setScale(numberOfPoint);
	            return toDecimalFormatAuto(amount.toString());
	    	}
	    	return numberToFormat;
		}catch(Exception err){
			Logger.error(err);
			return numberToFormat;
		}

    }

    public static String toDecimalFormatRound(String numberToFormat, int numberOfPoint)
    {
    	try{
		    	if(!isNullOrEmpty(numberToFormat)){
		            BigDecimal amount = new BigDecimal(numberToFormat.replaceAll(Pattern.quote(","), ""));
		            amount = amount.setScale(numberOfPoint,BigDecimal.ROUND_HALF_UP);
		            return amount.toString();
		    	}
	    	return numberToFormat;
    	}catch(Exception err){
    		Logger.error(err);
    		return numberToFormat;
    	}
    }
    public static String toDecimalFormatRound2(String numberToFormat, int numberOfPoint)
    {
    	try{
		    	if(!isNullOrEmpty(numberToFormat)){
		            BigDecimal amount = new BigDecimal(numberToFormat.replaceAll(Pattern.quote(","), ""));
		            amount = amount.setScale(numberOfPoint,BigDecimal.ROUND_DOWN);
		            return amount.toString();
		    	}
	    	return numberToFormat;
    	}catch(Exception err){
    		Logger.error(err);
    		return numberToFormat;
    	}
    }
    public static String toDecimalFormatRate(String numberToFormat, int numberOfPoint){

      if(!isNullOrEmpty(numberToFormat)){

         String format = "#,##0.";
          for(int i=1; i<=numberOfPoint; i++){
              format += "0";
          }
          if(numberOfPoint == 0){
              format = "#,##0";
         }
          BigDecimal amount = new BigDecimal(numberToFormat.replaceAll(",", ""));
          DecimalFormat formatter = new DecimalFormat(format);
          return formatter.format(amount);
     }
      return numberToFormat;
  }
    public static String toDecimalFormatRateUP(String numberToFormat, int numberOfPoint){

        if(!isNullOrEmpty(numberToFormat)){

           String format = "#,##0.";
            for(int i=1; i<=numberOfPoint; i++){
                format += "0";
            }
            if(numberOfPoint == 0){
                format = "#,##0";
           }
            BigDecimal amount = new BigDecimal(numberToFormat.replaceAll(",", ""));


            DecimalFormat formatter = new DecimalFormat(format);
            return formatter.format(amount.setScale(numberOfPoint+1, BigDecimal.ROUND_HALF_EVEN));
       }
        return numberToFormat;
    }
    public static String toDecimalFormatRoundNonComma(String numberToFormat, int numberOfPoint)
    {
        if(!isNullOrEmpty(numberToFormat)){
                        numberToFormat = numberToFormat.replaceAll(Pattern.quote(","), "");
                        String format = "###0.";
                        for(int i=1; i<=numberOfPoint; i++){
                            format += "0";
                        }
                        if(numberOfPoint == 0){
                        format = "###0";
                    }
                        BigDecimal amount = new BigDecimal(numberToFormat);
                        DecimalFormat formatter = new DecimalFormat(format);
                        return formatter.format(amount);
        }
        return numberToFormat;
    }

    public static String toDecimalFormat(String numberToFormat){
        if(!isNullOrEmpty(numberToFormat)){
            String format = "#,###";
            BigDecimal amount = new BigDecimal(numberToFormat);
            DecimalFormat formatter = new DecimalFormat(format);
            return formatter.format(amount);
        }
        return numberToFormat;
    }

    public static String toDecimalFormatAuto(String numberToFormat){
   	    String value="";
        if(!isNullOrEmpty(numberToFormat)){
        	    numberToFormat = numberToFormat.replaceAll(Pattern.quote(","), "");
        	    String []temp = numberToFormat.split(Pattern.quote("."));
	            BigDecimal amount = new BigDecimal(temp[0]);
	            NumberFormat formatter = NumberFormat.getInstance();
	            value=formatter.format(amount);
	            if(temp.length>1)
	        	{
	            	if(temp[1].length() == 13){
	            		value+="."+temp[1].substring(0, 6);
	            	}else{
	            		value+="."+temp[1];
	            	}
	        	}
	            if(temp[0].equals("-0")){
	            	System.out.println("-----value------");
	            	System.out.println(value);
	            	value = "-"+value;
	            	System.out.println(value);
	            }
        }
        return value;
    }
    public static String DecimalFormatNotZoro(String value,int point)
	{
		if(!isNullOrEmpty(value))
		{
			String format = "#,##0.00";
	        for(int i=0; i < point-2; i++){
	            format += "#";
	        }

	        BigDecimal amount = new BigDecimal(value.replaceAll(",", ""));
	        DecimalFormat formatter = new DecimalFormat(format);
	        return formatter.format(amount);
		}
		return value;
	}


    public static String DecimalFormatFixed(String value,int point)
	{
		if(!isNullOrEmpty(value))
		{
			    if(value.contains("."))
			    {
					    String[] temp = value.split(Pattern.quote("."));
					    if(temp.length>0)
					    {
						      if(temp[1].length()>=point)
						      {
						        temp[1] = temp[1].substring(0,point);
						        value = temp[0]+"."+temp[1];
						      }
					    }
			    }
		}
		return value;
	}

    public static BigDecimal toBigDecimal(String str){
        if(!isNullOrEmpty(str)) return new BigDecimal(str.replaceAll(",", ""));
        return new BigDecimal(0);
    }

    public static String getNowTypeId(){
        SimpleDateFormat df = new SimpleDateFormat(nowToIdFormat);
        Date now = new Date();
        return df.format(now);
    }

    public static String getFullNowTypeId(){
        SimpleDateFormat df = new SimpleDateFormat(fullNowToIdFormat);
        Date now = new Date();
        return df.format(now);
    }

    public static Map<String, String> setProperties(String ds){
        String menu = MenuService.getGroupAndName(ds);
        String menuGroup = "";
        String subMenu = "";
        if(menu!=null){
            String[] s = menu.split(Pattern.quote("|"));
            menuGroup = s[0];
            subMenu = s[1];
        }
        Map<String, String> m = new HashMap<String,String>();
        m.put("dbName", "");
        m.put("tableName", "");
        m.put("mainMenu", "Home");
        m.put("menuGroup", menuGroup);
        m.put("subMenu", subMenu);
        return m;
    }

    public static Map<String, String> setProperties(String dbName, String tableName,String ds){
        String menu = MenuService.getGroupAndName(ds);
        String menuGroup = "";
        String subMenu = "";
        if(menu!=null){
            String[] s = menu.split(Pattern.quote("|"));
            menuGroup = s[0];
            subMenu = s[1];
        }
        Map<String, String> m = new HashMap<String,String>();
        m.put("dbName", dbName);
        m.put("tableName", tableName);
        m.put("mainMenu", "Home");
        m.put("menuGroup", menuGroup);
        m.put("subMenu", subMenu);
        return m;
    }
    public static Map<String, String> setProperties(
            String dbName, String tableName,String mainMenu,String menuGroup,String subMenu, HttpServletRequest req){
        boolean isSetPageResource = false;

        Map<String, String> m = new HashMap<String,String>();
        m.put("dbName", dbName);
        m.put("tableName", tableName);
        m.put("mainMenu", "Home");
        m.put("menuGroup", menuGroup);
        m.put("subMenu", subMenu);
        if(req.getAttribute("isSetPageResource") != null){
            boolean chk = (boolean) req.getAttribute("isSetPageResource");
            if(!chk){
                setPageResource();
                isSetPageResource = true;
            }
        }else{
            setPageResource();
            isSetPageResource = true;
        }
        req.setAttribute("isSetPageResource", isSetPageResource);
        return m;
    }
    public static List<String> setMenues(String mainMenu,String menuGroup,String subMenu){
        List<String> l = new ArrayList<String>();
        l.add(mainMenu);
        l.add(menuGroup);
        l.add(subMenu);
        return l;
    }
    public static List<String> setMenues(HttpServletRequest req){
        List<String> l = new ArrayList<String>();
        l.add((String) req.getSession().getAttribute("MAIN_MENU"));
        l.add((String) req.getSession().getAttribute("GROUP_MENU"));
        l.add((String) req.getSession().getAttribute("SUB_MENU"));
        return l;
    }

//    public static Map<String, String> setAction(String action){
//        Map<String, String> m = new HashMap<String,String>();
//        m.put("action", action);
//        return m;
//    }
//
//    public static Map<String, String> setActionKeyValue(String action, String keyValue){
//        Map<String, String> m = new HashMap<String,String>();
//        m.put("action", action);
//        m.put("keyValue", keyValue);
//        return m;
//    }
//
//    public static Map<String, String> setActionKeyValue(String action, String text1, String text2){
//        Map<String, String> m = new HashMap<String,String>();
//        m.put("action", action);
//        m.put("keyValue", text1 + "|" + text2);
//        return m;
//    }

    public static String setKeyValue(String text1,String text2){
        return text1+"|"+text2;
    }

    @SuppressWarnings("rawtypes")
    public static Map<String,Map<String,String>> integrateObjectFromMap(Class c, Map<String,String> m){
        Map<String,Map<String,String>> results = new HashMap<String,Map<String,String>>();
        Map<String,String> object = new HashMap<String,String>();
        Map<String,String> out = new HashMap<String,String>();
        Map<String,String> other = new HashMap<String,String>();
        Field[] fields = c.getDeclaredFields();
        boolean find = false;
        int compareRound = 0;
        for(Map.Entry<String, String> entry : m.entrySet()){
            find = false;
            for (int i = 0; i < fields.length; i++) {
                if(!m.containsKey(fields[i].getName()) && compareRound < fields.length){
                    other.put(fields[i].getName(), null);
                    compareRound++;
                }
                if(entry.getKey().equals(fields[i].getName())){
                    object.put(entry.getKey(), entry.getValue());
                    find = true;
                    break;
                }
            }
            if(!find){
            	String key = entry.getKey();
            	String value = entry.getValue();
                out.put(key, value);
            }
        }
        results.put("object", object);
        results.put("out", out);
        results.put("other", other);
        return results;
    }

    public static String generateToken(){
        String uuid = UUID.randomUUID().toString().toUpperCase();
//        String now = getNowTypeId();
//        uuid += "-"+now;
        return uuid;
    }

    @SuppressWarnings("unchecked")
    public static JSONObject buildNotify(String status, String message) throws Exception{
        Properties prop = new Properties();
        InputStream input = null;
        JSONObject obj = new JSONObject();
        String fileName = SessionControl.EN;
        String fileType = ".properties";
        if(SessionControl.USER_LANG.equals(SessionControl.TH)){ fileName = SessionControl.TH; }
        ClassLoader loader = Thread.currentThread().getContextClassLoader();
        input = loader.getResourceAsStream("/"+fileName+fileType);
        prop.load(input);
        String type = "success";
        String icon = "<span class='mif-checkmark'></span>";
        if(status.equals(Action.FAIL)){
            type = "alert";
            icon = "<span class='mif-notification'></span>";
        }
        obj.put("caption", prop.getProperty("exception."+status));
        obj.put("content", (prop.getProperty(message)==null ? message : prop.getProperty(message))+" ");
        obj.put("type", type);
        obj.put("icon", icon);
        return obj;
    }

    public static String replaceNull(String text){
        if(text == null || text.equals("")){
            return "-";
        }
        return text;
    }

    @SuppressWarnings("unchecked")
    public static JSONArray setJsonArray(Map<String, String> map){
        JSONArray array = new JSONArray();
        for(Map.Entry<String, String> entry : map.entrySet()){
            JSONObject json = new JSONObject();
            json.put("key", entry.getKey());
            json.put("value", entry.getValue());
            array.add(json);
        }
        return array;
    }

    public static List<Map<String,String>> getReason(){
    	MdReasonService Reason=new MdReasonService();
        return Reason.listReason();
    }

    @SuppressWarnings("unchecked")
	public static JSONArray getReasonString(){
    	MdReasonService Reason=new MdReasonService();
    	List<Map<String,String>> temp=Reason.listReason();
    	JSONArray array = new JSONArray();
        for(Map<String,String> v : temp){
            JSONObject json = new JSONObject();
            json.put("key", v.get("key"));
            json.put("value",  v.get("value"));
            array.add(json);
        }
        return array;
    }

    public static <K, V extends Comparable<? super V>> Map<K, V> sortByKey( Map<K, V> map ){
        List<Map.Entry<K, V>> list = new LinkedList<>( map.entrySet() );
        Collections.sort( list, new Comparator<Map.Entry<K, V>>() {
            @Override
            public int compare( Map.Entry<K, V> o1, Map.Entry<K, V> o2 )
            {
                return ( (String) o1.getKey() ).compareTo( (String) o2.getKey() );
            }
        } );

        Map<K, V> result = new LinkedHashMap<>();
        for (Map.Entry<K, V> entry : list) {
            result.put( entry.getKey(), entry.getValue() );
        }
        return result;
    }

    public static String toThai(String word){
        String utf8 = "";
        if(!isNullOrEmpty(word)){
            try {
                utf8 = new String(word.getBytes("iso-8859-1"),"UTF-8");
            } catch (UnsupportedEncodingException e) {
                e.printStackTrace();
                return "";
            }
        }
        return utf8;
    }

    @SuppressWarnings("unchecked")
    public static List<Map<String,String>> addAction(List<Map<String,String>> l){
        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        HttpSession session = request.getSession(true);
        String uri = request.getRequestURI();
        String[] uriSplit = uri.split("/");
        if(uriSplit[3].indexOf("?")>0)
            uriSplit[3] = uriSplit[3].substring(0,uriSplit[3].indexOf("?"));
        String nav = MenuService.menuNav.get(uriSplit[2]+"/"+uriSplit[3]);
        String[] navSplit = nav.split("/");
        RoleTableService roleService = new RoleTableService();
        RoleFunction role = roleService.getRole((String) request.getSession().getAttribute("userRole"), navSplit[1]);
        String perm = role.getFcnPermission() == null ? "" : role.getFcnPermission();
        String mGrp = role.getMaintenanceGrp() == null ? "" : role.getMaintenanceGrp();
        if(!isNullOrEmpty(mGrp))
            mGrp = mGrp.toUpperCase();
        List<String> controlGroup = Arrays.asList(mGrp.split(","));
//        List<String> controlGroup = (List<String>) session.getAttribute("controlGroup");
        boolean fullControl = perm.equals("F") ? true : false;
        List<Map<String,String>> result = new ArrayList<Map<String,String>>();
        List<Map<String,String>> temp =new ArrayList<>();
        temp.addAll(l);
        Map<String,String> t =new HashMap<String,String>();
        for(int i=0;i<temp.size();i++){
        	t = new HashMap<String,String>();
        	t.putAll(temp.get(i));
        	for(Map.Entry<String, String> o : t.entrySet())
        	{
        		if(o.getKey().toString().toLowerCase().contains("deptcode") ||
        		   o.getKey().toString().toLowerCase().contains("dept_code")	||
        		   o.getKey().toString().toLowerCase().contains("permgrp")
        		)
        		{
        			temp.get(i).put("deptCode", o.getValue());
        		}
        	}

        }
        for(Map<String,String> m : temp){
            String code = "";
            if(Process.isNullOrEmpty(m.get("deptCode"))){
                code = m.get("permGrp") == null ? m.get("dept_code") : m.get("permGrp");
            }else{
                code = m.get("deptCode");
            }
            if(Process.isNullOrEmpty(code))code="";
            String action = "false";
            if(controlGroup.contains(code.toUpperCase()) && fullControl){
                action = "true";
            }
            m.put("action", action);
            result.add(m);
        }
        return result;
    }

    public static Map<String,String> convertQuarter(String year, String quarter){
        Map<String,String> m = new HashMap<String,String>();
        int y = 0;
        int q = 0;
        try{
            y = Integer.parseInt(year);
            q = Integer.parseInt(quarter);
        }catch(Exception e){
            Logger.debug("Error convert Year & Quarter with exception : ");
            Logger.debug(e.toString());
            m.put("start", "");
            m.put("end", "");
        }
        String sd = "01", ed = "31";
        String sm = "", em = "";
        switch(q){
            case 1 :
                sm = "01"; em = "03"; break;
            case 2 :
                ed = "30";
                sm = "04"; em = "06"; break;
            case 3 :
                ed = "30";
                sm = "07"; em = "09"; break;
            case 4 :
                sm = "10"; em = "12"; break;
            default : break;
        }
        String start = String.valueOf(y) + "-" + sm + "-" + sd;
        String end = String.valueOf(y) + "-" + em + "-" + ed;
        m.put("start", start);
        m.put("end", end);
        return m;
    }
    public static String join(String delimiter, CharSequence... elements) {
    	ArrayList<String> temp=new ArrayList<>();
        for (CharSequence cs: elements) {
        	temp.add(cs.toString());
        }
        String join="";
        for(int i=0;i<temp.size();i++)
        {
        	join+=temp.get(i);
        	if(i!=temp.size()-1)
        	{
        		join+=delimiter;
        	}
        }
        return join;
    }
    public static int getExcelColumnNumber(String name) {
        int number = 0;
        for (int i = 0; i < name.length(); i++) {
            number = number * 26 + (name.charAt(i) - ('A' - 1));
        }
        return number;
    }

    public static String getExcelColumnName(int number) {
        StringBuilder sb = new StringBuilder();
        while (number-- > 0) {
            sb.append((char)('A' + (number % 26)));
            number /= 26;
        }
        return sb.reverse().toString();
    }
    public static boolean isDateFormat(String format, String value) {
        Date date = null;
        try {
            SimpleDateFormat sdf = new SimpleDateFormat(format);
            date = sdf.parse(value);
            if (!value.equals(sdf.format(date))) {
                date = null;
            }
        } catch (Exception ex) {
            ex.printStackTrace();
        }
        return date != null;
    }

    public static List<Map<String,String>> getListDeptCode(HttpServletRequest req)
    {
    	List<Map<String,String>>  typeList=new ArrayList<>();
		Map<String,String> map=new HashMap<>();
    	String perm=(String)((HttpServletRequest) req).getSession().getAttribute("readGrp");
    	List<String> permList = new ArrayList<String>();
		if(perm.indexOf(",") > 0){ permList = Arrays.asList(perm.split(",")); }
		else { permList.add(perm); }
		for(int i=0; i<permList.size(); i++){
			map=new HashMap<>();
	    	map.put("key",permList.get(i));
	    	map.put("value", permList.get(i));
	    	typeList.add(map);
		}
		return typeList;
    }

    public static String getCallerClassName() {
        StackTraceElement[] stElements = Thread.currentThread().getStackTrace();
        String callerClassName = null;
        for (int i=1; i<stElements.length; i++) {
            StackTraceElement ste = stElements[i];
            if (!ste.getClassName().equals(Process.class.getName())&& ste.getClassName().indexOf("java.lang.Thread")!=0) {
                if (callerClassName==null) {
                    callerClassName = ste.getClassName();
                } else if (!callerClassName.equals(ste.getClassName())) {
                    return ste.getClassName()+"("+ste.getLineNumber()+")";
                }
            }
        }
        return null;
     }


    public static void addDesOfOldAuto(Map<String,String> oldValue){
    	String tempValue = "";
        for(Entry<String, String> temp :oldValue.entrySet())
        {
        	if(!Process.isNullOrEmpty(oldValue.get(temp.getKey()+"Id")))
        	{
        		tempValue = oldValue.get(temp.getKey()+"Id");
        		if(!Process.isNullOrEmpty(tempValue))tempValue+=" - "+oldValue.get(temp.getKey());
        		oldValue.put(temp.getKey(),tempValue);
        	}
        }
    }

    @SuppressWarnings("unchecked")
	public static JSONObject jsonArrayTojsonObjet(JSONArray list)//for JSONArray of dropdown
    {
    	JSONObject obj=new JSONObject();
		 String key ="",value="";
		 for(int i=0;i<list.size();i++)
		 {
			 key = (String)((JSONObject)list.get(i)).get("key");
			 value = (String)((JSONObject)list.get(i)).get("value");
			 try{
				 value = value.replace(" | ", " - ");
			 }
			 catch(Exception err){}
			 obj.put(key.toString(), value);
		 }
		 return obj;
    }
    public static String convertFieldDBtoDisplay(String fieldName)//for JSONArray of dropdown
    {
    	if(!isNullOrEmpty(fieldName)){
    		String []arrTemp= fieldName.split("_");
        	String newTemp = "";
        	for(int j=0;j< arrTemp.length;j++)
        	{
        		if (j == 0)
        			newTemp += arrTemp[j];
        		else
        			newTemp += String.valueOf(arrTemp[j].charAt(0)).toUpperCase() + arrTemp[j].substring(1);
        	}
        	if(newTemp!="")
        	{
        		fieldName = newTemp;
        	}
    	}
       return fieldName;
    }

    public static int delete(String schema,String table,String field_name,String field_value){
        int r = 0;
        switch(schema){
            case SCHEMA_RDT : r = queryRDT.delete(table, field_name, field_value);break;
            case SCHEMA_AF1 : r = queryAF1.delete(table, field_name, field_value);break;
        }
        return r;
    }

    public static String buildValidateMsg(List<String> list){
        String msg = "";
        for(String s : list){
            if(!isNullOrEmpty(s))
                msg += s+"<br/><br/>";
        }
        return msg;
    }
    public static String buildValidateMsg_td(List<String> list){
        String msg = "";
        for(String s : list){
            if(!isNullOrEmpty(s))
                msg += "<tr>"+s+"</tr>";
        }
        return msg;
    }

    private static Map<String,Map<String,String>> makeOptionPeriod(String CODE, String DATE){
        Map<String,String> options = new HashMap<String,String>();
        Map<String,String> descriptions = new HashMap<String,String>();
        //Map<String,Map<String,Map<String,String>>> allKeys = KeyMapping.keyPeriod;
        Map<String,Map<String,Map<String,String>>> allKeys = getKeyPeriod();
        //System.out.println("=============== Key = " + CODE + "=======================");

        if(allKeys.get(CODE) != null && !isNullOrEmpty(DATE)){
            Map<String,Map<String,String>> key = allKeys.get(CODE);
            try{
            for(Map.Entry<String, Map<String,String>> entry : key.entrySet()){
                if(DATE.indexOf("/")>-1) DATE = toDateSqlFormat(DATE);
                if(DATE.indexOf("-")<0) DATE = DATE.substring(0,4) + "-" + DATE.substring(4,6) + "-" + DATE.substring(6);
                String[] datePeriod = entry.getKey().split(Pattern.quote("-"));
                SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy", new Locale("EN","en"));
                Date startDate = sdf.parse(datePeriod[0]);
                Date endDate = sdf.parse(datePeriod[1]);
                Date pcsDate = sdf.parse(toDateDisplayFormat(DATE));

               if((pcsDate.after(startDate) && pcsDate.before(endDate)) || pcsDate.equals(startDate) || pcsDate.equals(endDate)){
                    Map<String,String> value = entry.getValue();
                    for(Map.Entry<String, String> m : value.entrySet()){
                    	String opt = (Process.isNotNull(m.getValue())) ? m.getKey()+" - "+m.getValue() : m.getKey();
                    	options.put(m.getKey(), opt);
                    	//options.put(m.getKey(), m.getKey()+" - "+m.getValue());
                        descriptions.put(m.getKey(), m.getValue());
                        //System.out.println(m.getKey()+" - "+m.getValue());
                    }
               }
               //     System.out.println("======================================");
            }
            }catch(Exception e){ Logger.error(e); }
        }
        Map<String,Map<String,String>> map = new HashMap<String,Map<String,String>>();
        map.put("opt", options);
        map.put("des", descriptions);
        return map;
    }

    private static Map<String,Map<String,String>> makeOptionPeriod(String CODE, String DATE,Map<String,Map<String,Map<String,String>>> allKeys){
        Map<String,String> options = new HashMap<String,String>();
        Map<String,String> descriptions = new HashMap<String,String>();
        //System.out.println("CODE="+CODE);
        //System.out.println("DATE="+DATE);

        if(allKeys.get(CODE) != null && !isNullOrEmpty(DATE)){
            Map<String,Map<String,String>> key = allKeys.get(CODE);
            //System.out.println("allKeys=>key===>"+key.size());
            try{
            for(Map.Entry<String, Map<String,String>> entry : key.entrySet()){
                if(DATE.indexOf("/")>-1) DATE = toDateSqlFormat(DATE);
                if(DATE.indexOf("-")<0) DATE = DATE.substring(0,4) + "-" + DATE.substring(4,6) + "-" + DATE.substring(6);
                String[] datePeriod = entry.getKey().split(Pattern.quote("-"));
                SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy", new Locale("EN","en"));
                Date startDate = sdf.parse(datePeriod[0]);
                Date endDate = sdf.parse(datePeriod[1]);
                Date pcsDate = sdf.parse(toDateDisplayFormat(DATE));
                if((pcsDate.after(startDate) && pcsDate.before(endDate)) || pcsDate.equals(startDate) || pcsDate.equals(endDate)){
                    Map<String,String> value = entry.getValue();
                    System.out.println("value=>"+value.size());
                    for(Map.Entry<String, String> m : value.entrySet()){
                        options.put(m.getKey(), m.getKey()+" - "+m.getValue());
                        descriptions.put(m.getKey(), m.getValue());
                    }
                }
            }
            }catch(Exception e){ Logger.error(e); }
        }
        Map<String,Map<String,String>> map = new HashMap<String,Map<String,String>>();
        map.put("opt", options);
        map.put("des", descriptions);
        return map;
    }

	@SuppressWarnings("unchecked")
    public static Map<String,Map<String,Map<String,String>>>  getKeyPeriod(){
		if(keyPeriod.size() <= 0) {
			keyPeriod = initialKeyPeriod();
		}



		return keyPeriod;
	}

    public static Map<String,Map<String,Map<String,String>>>  initialKeyPeriod(){
    	Map<String,Map<String,Map<String,String>>> keyPeriod = new HashMap<String,Map<String,Map<String,String>>>();

        List<Map<String,String>> l = clsImpl.getKeyDataPeriod();
        System.out.println("getKeyDataPeriod="+l.size());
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

        return keyPeriod;
    }

    public static JSONArray getOptionPeriod(String CODE, String DATE){
        return setJsonArray(sortByKey(makeOptionPeriod(CODE, DATE).get("opt")));
    }

    public static JSONArray getOptionPeriod(String CODE, String DATE,Map<String,Map<String,Map<String,String>>> allKeys){
        return setJsonArray(sortByKey(makeOptionPeriod(CODE, DATE,allKeys).get("opt")));
    }

    @SuppressWarnings("unchecked")
	public static JSONArray getOptionPeriodUnion(String code, String DATE){
    	Map<String, String> temp=new HashMap<>();
    	try{
    		if(code.contains("|"))
    			{
    			   code=code.replaceAll(Pattern.quote("|"), "");
    			}
    		String []listCode=code.split(",");
    		temp = makeOptionPeriod(listCode[0]+"|", DATE).get("opt");
    		Map<String, String> mapTemp;
    		for(int i=1; i<listCode.length; i++){
    			mapTemp = new HashMap<>();
    			mapTemp = makeOptionPeriod(listCode[i]+"|", DATE).get("opt");
    			for(Entry<String, String> m:mapTemp.entrySet()){
    				temp.put(m.getKey(), m.getValue());
    			}
    		}
    		return setJsonArray(sortByKey(temp));
    	}catch(Exception err){
    		Logger.debug(err.toString());
    	}
        return new JSONArray();
    }
    public static JSONObject getOptionPeriodUnionObj(String CODE, String DATE){
        return jsonArrayTojsonObjet(getOptionPeriodUnion(CODE,DATE));
    }

    @SuppressWarnings("unchecked")
    public static JSONArray getOptionPeriodNg(String CODE, String DATE){
        JSONArray arr = new JSONArray();
        Map<String,String> m = sortByKey(makeOptionPeriod(CODE, DATE).get("opt"));
        JSONObject obj = new JSONObject();
//        obj.put("key", null);
//        obj.put("value", "Select");
//        arr.add(obj);
        for(Map.Entry<String, String> entry : m.entrySet()){
            obj = new JSONObject();
            obj.put("key", entry.getKey());
            obj.put("value", entry.getValue());
            arr.add(obj);
        }
        return arr;
    }

    public static JSONObject getOptionPeriodObj(String CODE, String DATE){
        return jsonArrayTojsonObjet(setJsonArray(sortByKey(makeOptionPeriod(CODE, DATE).get("opt"))));
    }

    public static String getDescriptionPeriod(String CODE, String DATE, String KEY){
        return makeOptionPeriod(CODE, DATE).get("des").get(KEY);
    }

    public static String getDescriptionPeriod(String CODE, String DATE, String KEY,Map<String,Map<String,Map<String,String>>> allKeys){
        return makeOptionPeriod(CODE, DATE,allKeys).get("des").get(KEY);
    }

    public static String getFullDescriptionPeriod(String CODE, String DATE, String KEY){
        return KEY + " - " + makeOptionPeriod(CODE, DATE).get("des").get(KEY);
    }

	@SuppressWarnings("unchecked")
	public static Object getPageAmount(double range, String max) {
		int pageAmount = (int) Math.ceil(range/Double.parseDouble(max));
        if(pageAmount < 1) pageAmount = 1;
        JSONObject json = new JSONObject();
        json.put("countAll", range);
        json.put("pageAmount", pageAmount);
        return json;
	}

	@SuppressWarnings("unchecked")
	public static List<Map<String, String>> AddFlagNewChange(List<Map<String, String>> listData, List<Map<String, String>> RESULT_SEARCH) {
		RESULT_SEARCH = new ArrayList<Map<String,String>>();
		Map<String,String> mapData = new HashMap<String,String>();
		JSONObject jsonData = new JSONObject();
		String createDate = "";
        String updateDate = "";
        String state = "";
        String text = "";
		for(Map<String,String> m : listData){
			mapData = new HashMap<String,String>();
			mapData.putAll(m);
			createDate = Process.toDateDisplayFormat(m.get("cre_dte_tme"));
            updateDate = Process.toDateDisplayFormat(m.get("upd_dte_tme"));
            state = "n";
            text = "";
            if(updateDate != null){ state = "c"; }
            if(state.equals("n")){
            	text = createDate + " --- " + m.get("user_id");
            }else{
            	text = updateDate + " --- " + m.get("user_id");
            }

            if(Process.isNullOrEmpty(m.get("user_id"))){
            	switch(state){
                case "c" :
                	text = updateDate;
                	break;
                case "n" :
                	text = createDate;
                	break;
                }
            }

            mapData.put("state", state);
            mapData.put("text", text);
            jsonData = new JSONObject();
            jsonData.putAll( mapData );
            RESULT_SEARCH.add(jsonData);
		}
		return RESULT_SEARCH;
	}

	@SuppressWarnings("unchecked")
	public static void  log(String msg) {
		System.out.println("====" + msg);
	}

    public static String getUserRole(){
        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        String userRole = (String) request.getSession().getAttribute("userRole");

        return userRole;
    }

    
    public static Map<String, List<String>> generateDeptSqlParameter(String perm) {
		Map<String, List<String>> m = new HashMap<String, List<String>>();
    	List<String> params = new ArrayList<String>();
    	List<String> permList = new ArrayList<String>();
    	List<String> prepareList = new ArrayList<String>();
		String prepare = "";
		
		if (perm.indexOf(",") > 0) {
			permList = Arrays.asList(perm.split(","));
		} else {
			permList.add(perm);
		}
		
		if (!perm.contains("EMPTY")){
			for (int i = 0; i < permList.size(); i++) {
				params.add(permList.get(i));
				prepare += "?";
			if (i != permList.size() - 1) prepare += ",";
			}
		}			
		
		prepareList.add(prepare);
		m.put("prepare", prepareList);
		m.put("params", params);
		return m;
    }

 
}
