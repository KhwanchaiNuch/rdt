package com.rdt.validation;

import java.lang.reflect.Method;
import java.math.BigDecimal;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

import com.rdt.field.DisplayField;
import com.rdt.service.ErrorMsg;
import com.rdt.service.Process;

public class Validation {

    private static String formatDisplay = "dd/MM/yyyy";
    private static String formatSql = "yyyy-MM-dd";
    private static SimpleDateFormat sdf = new SimpleDateFormat(formatDisplay);
    private static String PACKAGE = "com.dms.validation.";

    @SuppressWarnings("unchecked")
    public static List<Map<String, String>> adding(List<Map<String, String>> value, String class_name, String type){
        Class<?> cl;
        List<Map<String, String>> adding_list = new ArrayList<Map<String, String>>();
        try {
            cl = Class.forName(PACKAGE+class_name);
            Method method = cl.getMethod("run", List.class, String.class);
            Object return_obj = method.invoke(cl.newInstance(), value, type);
            adding_list = (List<Map<String, String>>) return_obj;
            return adding_list;
        } catch (Exception e1) {
            e1.printStackTrace();
        }
        return adding_list;
    }

    @SuppressWarnings("unchecked")
    public static List<Map<String, String>> addingRel(List<Map<String, String>> value, String class_name, String type,List<Map<String, String>> mainData){
        Class<?> cl;
        List<Map<String, String>> adding_list = new ArrayList<Map<String, String>>();
        try {
            cl = Class.forName(PACKAGE+class_name);
            Method method = cl.getMethod("run", List.class, String.class, List.class);
            Object return_obj = method.invoke(cl.newInstance(), value, type,mainData);
            adding_list = (List<Map<String, String>>) return_obj;
            return adding_list;
        } catch (Exception e1) {
            e1.printStackTrace();
        }
        return adding_list;
    }
    
    public static String Test(List<Map<String, String>> main_value,List<Map<String, String>> value, String class_name, String type){
        Class<?> cl;
        String return_msg = null;
        try {
        	if(!Process.isNullOrEmpty(class_name))
        	{
	            cl = Class.forName(PACKAGE+class_name);
	            Method method = cl.getMethod("run", List.class,List.class, String.class, String.class);
	            Object return_obj = method.invoke(cl.newInstance(), main_value, value, class_name,type);
	            return_msg = (String) return_obj;
            if(return_msg.equals("")) return_msg = null;
        	}
        } catch (Exception e1) {
            e1.printStackTrace();
        }
        return return_msg;
    }

    public static String Test(Map<String, String> value, Class<?> cl){
        String return_msg = null;
        try {
            Method method = cl.getMethod("run", Map.class);
            Object return_obj = method.invoke(cl.newInstance(), value);
            return_msg = (String) return_obj;
            System.out.println("return_msg : "+return_msg);
            if(return_msg.equals("")) return_msg = null;
        }catch (Exception e) {
            e.printStackTrace();
         }
        return return_msg;
    }
    
    public static String Test(List<Map<String, String>> value, Class<?> cl){
        String return_msg = "";
        for(Map<String, String> m : value){
            return_msg += Test(m, cl);
        }
        return return_msg;
    }
    
    public static String Mandatory(Map<String, String> value, List<String> required){
        String return_msg = null;
        for(String field_name : required){
            String field_value = value.get(field_name);
            if(Process.isNullOrEmpty(field_value)){
                return_msg = "REQUIRED : "+DisplayField.field.get(field_name);
                break;
            }
        }
        return return_msg;
    }
    
    public static String inList(List<String> list, String type_id, String param, String msg_code){
        String error_msg = "";
        if(!Process.isNullOrEmpty(type_id)){
            if(list.contains(type_id)){
                if(Process.isNullOrEmpty(param)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            }
        }else{
            if(!Process.isNullOrEmpty(param)){
                error_msg = ErrorMsg.getMessage(msg_code);
                if(Process.isNullOrEmpty(error_msg)){
                    error_msg = msg_code;
                }
            }
        }
        return error_msg;
    }
    
    public static String inListNot(List<String> list, String type_id, String param, String msg_code){
        String error_msg = "";
        if(!Process.isNullOrEmpty(type_id)){
            if(list.contains(type_id)){
                if(!Process.isNullOrEmpty(param)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            }
        }
        return error_msg;
    }
    
    public static String notList(List<String> list, String type_id,String param, String msg_code) {
    	String error_msg = "";
        if(!Process.isNullOrEmpty(type_id)){
            if(!list.contains(type_id)){
                if(!Process.isNullOrEmpty(param)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            }
        }
        return error_msg;
	}
    
    
    
    
    
    public static String inTwoListCompareV1_V2(List<String> listDB, List<String> listCK, String v1,String v2, String msg_code){
        String error_msg = "";
        	Boolean flag=true;
        	for(int i=0;i<listDB.size();i++)
        	{
        		for(int j=0;j<listCK.size();j++)
            	{
            		if(!listCK.get(j).equals(listDB.get(i)))
            			{
            			  flag=false;
            			  break;
            			}
            	}
        		if(!flag) break;
        	}
            if(flag){
                if(!v1.equals(v2)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            }
        return error_msg;
    }
    
    public static String compareDataHasAndNot(String has, String not, String msg_code){
        String error_msg = "";
        if(!Process.isNullOrEmpty(has)){
            if(!Process.isNullOrEmpty(not)){
                error_msg = ErrorMsg.getMessage(msg_code);
                if(Process.isNullOrEmpty(error_msg)){
                    error_msg = msg_code;
                }
            }
        }
        return error_msg;
    }
    public static String compareDataNotAndNot(String not1, String not2, String msg_code){
        String error_msg = "";
        if(Process.isNullOrEmpty(not1)){
            if(!Process.isNullOrEmpty(not2)){
                error_msg = ErrorMsg.getMessage(msg_code);
                if(Process.isNullOrEmpty(error_msg)){
                    error_msg = msg_code;
                }
            }
        }
        return error_msg;
    }
    public static String compareDataHasAndHas(String h1, String h2, String msg_code){
        String error_msg = "";
        if(!Process.isNullOrEmpty(h1)){
            if(Process.isNullOrEmpty(h2)){
                error_msg = ErrorMsg.getMessage(msg_code);
                if(Process.isNullOrEmpty(error_msg)){
                    error_msg = msg_code;
                }
            }
        }
        return error_msg;
    }
    
    public static String compareDate(String date_more, String date_less, String msg_code){
        String error_msg = "";
        if(!Process.isNullOrEmpty(date_more) && !Process.isNullOrEmpty(date_less)){
            try {
                Date m = sdf.parse(date_more);
                Date l = sdf.parse(date_less);
                if(l.before(m)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
        return error_msg;
    }
    
    public static String LessThanEqualDate(String date1, String date2, String msg_code){//check  date_more <= date_less
        String error_msg = "";
        if(!Process.isNullOrEmpty(date1) && !Process.isNullOrEmpty(date2)){
            try {
                Date m = sdf.parse(date1);
                Date l = sdf.parse(date2);
                if(m.after(l)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
        return error_msg;
    }
    
    public static String MoreThanEqualDate(String date1, String date2, String msg_code){//check  date_more >= date_less
        String error_msg = "";
        if(!Process.isNullOrEmpty(date1) && !Process.isNullOrEmpty(date2)){
            try {
                Date m = sdf.parse(date1);
                Date l = sdf.parse(date2);
                if(m.before(l)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
        return error_msg;
    }
    public static String EqualDate(String date1, String date2, String msg_code){//check  date_more == date_less
        String error_msg = "";
        if(!Process.isNullOrEmpty(date1) && !Process.isNullOrEmpty(date2)){
            try {
                Date m = sdf.parse(date1);
                Date l = sdf.parse(date2);
                if(m.equals(l)){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
        return error_msg;
    }
    
    
    
    public static Boolean isMoreThanDate(String date1, String date2){//check  date1 > date2
    	  if(!Process.isNullOrEmpty(date1) && !Process.isNullOrEmpty(date2)){
            try {
                Date m = sdf.parse(date1);
                Date l = sdf.parse(date2);
                if(m.after(l)){
                	return true;
                }
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
        return false;
    }
    
    public static Boolean isLessThanDate(String date1, String date2){//check  date1 < date2
  	  if(!Process.isNullOrEmpty(date1) && !Process.isNullOrEmpty(date2)){
          try {
              Date m = sdf.parse(date1);
              Date l = sdf.parse(date2);
              if(m.before(l)){
              	return true;
              }
          } catch (ParseException e) {
              e.printStackTrace();
          }
      }
      return false;
  }
    public static Boolean isEqualDate(String date1, String date2){//check  date1 == date2
    	  if(!Process.isNullOrEmpty(date1) && !Process.isNullOrEmpty(date2)){
            try {
                Date m = sdf.parse(date1);
                Date l = sdf.parse(date2);
                if(m.equals(l)){
                	return true;
                }
            } catch (ParseException e) {
                e.printStackTrace();
            }
        }
        return false;
    }
    
    public static String MoreThanAmt(String val1, String val2, String msg_code){
        String error_msg = "";
        if(!Process.isNullOrEmpty(val1)){
            try {
            	BigDecimal amount = new BigDecimal(val1.replaceAll(",", ""));
            	BigDecimal amount2 = new BigDecimal(val2.replaceAll(",", ""));
                if(amount.compareTo(amount2) <= 0 ){
                    error_msg = ErrorMsg.getMessage(msg_code);
                    if(Process.isNullOrEmpty(error_msg)){
                        error_msg = msg_code;
                    }
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        else
        {
        	error_msg = ErrorMsg.getMessage(msg_code);
        	 if(Process.isNullOrEmpty(error_msg)){
                 error_msg = msg_code;
             }
        }
        return error_msg;
    }
    
    public static Boolean isMoreThanAmt(String val1, String val2){
        String error_msg = "";
        if(!Process.isNullOrEmpty(val1)){
            try {
            	BigDecimal amount = new BigDecimal(val1.replaceAll(",", ""));
            	BigDecimal amount2 = new BigDecimal(val2.replaceAll(",", ""));
            	
                if(amount.compareTo(amount2) >= 0 ){
                    return true;
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
		return false;
    }
    
    public static Boolean isLessThanAmt(String val1, String val2){
        String error_msg = "";
        if(!Process.isNullOrEmpty(val1)){
            try {
            	BigDecimal amount = new BigDecimal(val1.replaceAll(",", ""));
            	BigDecimal amount2 = new BigDecimal(val2.replaceAll(",", ""));
            	
                if(amount.compareTo(amount2) <= 0 ){
                    return true;
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
		return false;
    }

	
}
