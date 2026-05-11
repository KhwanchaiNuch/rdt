package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rdt.dao.Query;

public class Data {
    private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private static Query DATA_QRY = (Query)context.getBean("queryRDT");

    public static String ReOrderDeletedItem(String table_name, String deleted_obj, String item_no, boolean item_condition){
        String msg = null;
        List<String> params = new ArrayList<String>();
        String sql = "select * from "+table_name+" where objid = '"+deleted_obj+"' ";
        List<Map<String,String>> listArr = DATA_QRY.list(params, sql);
        if(listArr.size()>0){
            sql = "select * from "+table_name+" where arr_nbr = ? ";
            params.add(listArr.get(0).get("arr_nbr"));
            if(item_condition){
                sql += " and item_no ";
                if(Process.isNullOrEmpty(item_no)){
                    sql += " is null ";
                }else{
                    sql += " = ? ";
                    params.add(item_no);
                }
            }
            sql += " order by start_dte ";
            List<Map<String,String>> list = DATA_QRY.list(params, sql);
            if(list.size()>1){
                String update = "update top(1) "+table_name+" set ";
                for(int i=0;i<list.size();i++){
                    if(list.get(i).get("OBJID").equals(deleted_obj)){
                        if(i>0){
                            update += "end_dte = '"+Process.toDateSqlFormat(list.get(i).get("end_dte"))+"' where OBJID = '"+list.get(i-1).get("OBJID")+"' ";
                        }else{
                            update += "start_dte = '"+Process.toDateSqlFormat(list.get(i).get("start_dte"))+"' where OBJID = '"+list.get(i+1).get("OBJID")+"' ";
                        }
                        break;
                    }
                }
                System.out.println(update);
                msg = DATA_QRY.execute(update);
            }else{
                msg = "Can't reorder because data has one record.";
            }
        }else{
            msg = "Data not found.";
        }
        return msg;
    }

    public static Map<String,String> get(Query query, String table_name, String objid){

        String sql = "select * from "+table_name+" where OBJID = ?";
        List<String> params = new ArrayList<String>();
        params.add(objid);

        List<Map<String,String>> list = query.list(params, sql);

        Map<String, String> map = new HashMap<String, String>();
        for(Map<String, String> m : list){
            map.putAll(m);
        }

        return map;
    }

    public static Map<String,String> get(Query query, String select, String table_name, String join, String objid){

        String sql = "select "+select+" from "+table_name+" "+join+" where "+table_name+".OBJID = ?";
        List<String> params = new ArrayList<String>();
        params.add(objid);

        List<Map<String,String>> list = query.list(params, sql);

        Map<String, String> map = new HashMap<String, String>();
        for(Map<String, String> m : list){
            map.putAll(m);
        }

        return map;
    }
    public static Map<String,String> getByQuery(Query query, String select){
        List<Map<String,String>> list = query.list(select);
        Map<String, String> map = new HashMap<String, String>();
        for(Map<String, String> m : list){
            map.putAll(m);
        }
        return map;
    }

    @SuppressWarnings("rawtypes")
	public static Object getExchRate(String date,int point){
    	date=Process.toDateSqlFormat(date);
    	String sqlTxt = "SELECT * from V_EXCH_RATE WHERE eff_dte='"+date+"'";
        List<Map<String,String>> list = DATA_QRY.list(sqlTxt);
        System.out.println("list.size() : "+list.size());
        if(list.size()==0){
        	 sqlTxt = "SELECT top 1 eff_dte from V_EXCH_RATE order by eff_dte desc ";
        	 Map<String,String> t=Data.getByQuery(DATA_QRY,sqlTxt);
        	 System.out.println("t : "+t);
        	 sqlTxt = "SELECT * from V_EXCH_RATE WHERE eff_dte='"+Process.toDateSqlFormat(t.get("eff_dte"))+"'";
        	 list = DATA_QRY.list(sqlTxt);
        }
        System.out.println("list : "+list);
        Map<String,Map> data =new HashMap<>();
        for(Map<String,String> m : list){
        	m.put("per_thb", Process.toDecimalFormatRound(m.get("per_thb"), point));
        	m.put("per_usd", Process.toDecimalFormatRound(m.get("per_usd"), point));
        	data.put(m.get("ccy_id"), m);
        }
        return data;
    }

    public static String add(Query query, String table_name, Map<String, String> newValue) {

        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();

        Map<String, String> m = new HashMap<String, String>();
        String dept_code = "DEPT_CODE";
        m.putAll(newValue);
        String objid = Process.generateToken();
        m.put("OBJID", objid);
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", null);
        m.put("cre_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
        if(!Process.isNullOrEmpty((String) request.getSession().getAttribute("userSection"))){
        	dept_code = (String) request.getSession().getAttribute("userSection");
        }
        if(Process.isNullOrEmpty(dept_code) && !Process.isNullOrEmpty((String) request.getSession().getAttribute("maintenanceGrp")) ){
        	dept_code = (String) request.getSession().getAttribute("maintenanceGrp");
        }
        m.put("dept_code", dept_code);
        //m.put("dept_code", (String) request.getSession().getAttribute("userSection"));
        m.put("sys_id", "RDT");

        m.put("pcs_dte", Process.toDateSqlFormat(newValue.get("pcs_dte")));
        /*if (newValue.get("dts").equals("FCP")){
        	m.put("gl_bal", newValue.get("fcp_amt"));
        	m.put("adj_amt", newValue.get("fcp_amt"));}*/

        System.out.println("m : "+m);

        int flag = 0;
        flag = query.insert(m, table_name);
        if(flag==1)
            return objid;

        return Action.FAIL;
    }

    public static String add(Query query, String table_name, Map<String, String> newValue, String permGrp) {

        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        Logger.debug("Data.add newValue:"+newValue+";");
        Map<String, String> m = new HashMap<String, String>();
        m.putAll(newValue);
        m.put("OBJID", Process.generateToken());
        m.put("GRPHID", "");
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", null);
        m.put("cre_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
        m.put("dept_code", (String) request.getSession().getAttribute("userSection"));
        m.put("sys_id", "RDT");
        Logger.debug("Data.add m:"+m+";");
        int flag = 0;
        flag = query.insert(m, table_name);
        if(flag==1)
            return Action.SUCCESS;

        return Action.FAIL;
    }

    public static String edit(Query query, String table_name, Map<String, String> newValue) {

        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();

        Map<String, String> m = new HashMap<String, String>();
        m.putAll(newValue);
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));

        int flag = 0;
        flag = query.update(m, table_name);
        if(flag==1)
            return Action.SUCCESS;

        return Action.FAIL;
    }

    public static String edit(Query query, String table_name, Map<String, String> newValue, String permGrp) {

        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();

        Map<String, String> m = new HashMap<String, String>();
        m.putAll(newValue);
        m.put("user_id", (String) request.getSession().getAttribute("userName"));
        m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
        if(!Process.isNullOrEmpty(m.get("sys_id")))
    		m.put("sys_id", m.get("sys_id"));
  		else
  			m.put("sys_id", "RDT");

        m.put("pcs_dte", Process.toDateSqlFormat(newValue.get("pcs_dte")));
//        m.put("adj_amt", newValue.get("fcp_amt"));
//        m.put("gl_bal", newValue.get("fcp_amt"));
        int flag = 0;
        flag = query.update(m, table_name);
        if(flag==1)
            return Action.SUCCESS;

        return Action.FAIL;
    }

    public static String delete(Query query, String table_name, Map<String, String> conditions) {

        int flag = query.delete(table_name, conditions);
        if(flag==1)
            return Action.SUCCESS;

        return Action.FAIL;
    }

    public static void convertForLog(Map<String, String> value)
    {
        String []oldName = {"OBJID","pcs_dte","cre_dte_tme","upd_dte_tme","user_id","dept_code"};
        String []newName = {"objId","pcsDte","creDteTme","updDteTme","userId","deptCode"};
        String tempVal = "";
        for(int i=0;i<oldName.length;i++)
        {
            tempVal = value.get(oldName[i]);
            value.put(newName[i], tempVal);
            value.remove(oldName[i]);
        }
        for(Map.Entry<String, String> m : value.entrySet()){
            if(m.getKey().toUpperCase().contains("AMT") || m.getKey().toUpperCase().contains("AMOUNT")){
                String val = Process.toDecimalFormatRound(m.getValue(), Process.AMOUNT_POINT);
                value.put(m.getKey(), val);
            }
        }
    }
}