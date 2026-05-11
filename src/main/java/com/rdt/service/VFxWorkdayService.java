package com.rdt.service;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.Query;

public class VFxWorkdayService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private Query query = (Query)context.getBean("queryRDT");
    
    private final String VIEW_NAME = "V_FX_WORKDAY";
    
    public Map<String, Date> findWorkingDay(String pcs_dte, String buy_ccy, String sell_ccy){

        if(pcs_dte.indexOf("/") > -1)
            pcs_dte = Process.toDateSqlFormat(pcs_dte);

        StringBuilder sql =new StringBuilder();
        sql.append("select top 1 * from "+VIEW_NAME+" where PCS_DTE = ? and buy_ccy = ? and sell_ccy = ?");

        List<String> params = new ArrayList<String>();
        params.add(pcs_dte);
        params.add(buy_ccy);
        params.add(sell_ccy);

        List<Map<String,String>> list = query.list(params, sql.toString()); 
        Map<String,Date> map = new HashMap<String,Date>(); 
        for(Map<String,String> m : list){
            try{
                SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd",new Locale("EN", "en"));
                Date WORKING_DAY_1 = sdf.parse(m.get("WORKING_DAY1"));
                Date WORKING_DAY_2 = sdf.parse(m.get("WORKING_DAY2"));
                map.put("WORKING_DAY_1", WORKING_DAY_1);
                map.put("WORKING_DAY_2", WORKING_DAY_2);
            }catch(Exception e){
                Logger.error(e);
            }
        }
        return map;
    }

}
