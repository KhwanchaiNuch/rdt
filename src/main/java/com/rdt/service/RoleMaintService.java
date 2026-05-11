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

public class RoleMaintService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private Query queryAf1 = (Query)context.getBean("queryAF1");
//    private Query queryRDT = (Query)context.getBean("queryRDT");

    public Map<String,List<String>> listShowField(String TABLE_NAME){

        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        
//        Map<String,String> metaData = queryRDT.getMetaData(TABLE_NAME);

        StringBuilder sql =new StringBuilder();
        sql.append(" select * from _ROLE_MAINT where id in ( select maint.id from _ROLE_MAINT maint left join _ROLE_FUNCTION func ");
        sql.append(" on func.ROLE_ID = maint.role_name and func.FCN_CODE = maint.ds_name where func.ROLE_ID = ?) ");

        List<String> params = new ArrayList<String>();
        params.add((String) request.getSession().getAttribute("userRole"));
//        params.add("AF1_SUPER");
        List<Map<String,String>> list = queryAf1.list(params, sql.toString()); 
        List<String> showFields = new ArrayList<String>();
        List<String> showGroups = new ArrayList<String>();
        for(Map<String,String> m : list){
            showGroups.add(m.get("ds_name"));
            if(m.get("table_name").equals(TABLE_NAME.toUpperCase())){
                String[] h = m.get("show_field").split(",");
                for(String s : h){
                    if(!showFields.contains(s)){
                        showFields.add(s);
                    }
                }
            }
        }
        Map<String,List<String>> m = new HashMap<String,List<String>>();
        m.put("fields", showFields);
        m.put("groups", showGroups);
//        String field_name = null;
//        String field_type = null;
//        Map<String,String> field = new HashMap<String,String>();
//        List<Map<String,String>> l = new ArrayList<Map<String,String>>();
//        for(Map.Entry<String, String> m : metaData.entrySet()){
//            field = new HashMap<String,String>();
//            field_name = m.getKey();
//            field_type = m.getValue();
//            if(!hideFields.contains(field_name)){
//                field.put("field", field_name);
//                field.put("name", field_name);
//                field.put("type", field_type);
//                l.add(field);
//            }
//        }
//        Logger.debug(l);
        
        return m;
    }

}
