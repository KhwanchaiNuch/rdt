package com.rdt.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.AuditLogDtlDao;
import com.rdt.dao.AuditLogHdrDao;
import com.rdt.field.DisplayField;
import com.rdt.model.AuditLogDtl;
import com.rdt.model.AuditLogHdr;

public class LogService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private AuditLogHdrDao logHdrDao = (AuditLogHdrDao)context.getBean("logHdrDao");
    private AuditLogDtlDao logDtlDao = (AuditLogDtlDao)context.getBean("logDtlDao");

    @SuppressWarnings("unchecked")
    public JSONArray countHistory(String ref){
        JSONArray array = new JSONArray();
        JSONObject obj = new JSONObject();
        List<AuditLogHdr> logs = logHdrDao.countLog(ref);
        int i = logs.size();

        for(AuditLogHdr l : logs){
            obj = new JSONObject();
            obj.put("key", l.getLogId());
            obj.put("value", i);
            array.add(obj);
            i--;
        }

        return array;
    }

    @SuppressWarnings("unchecked")
    public JSONArray countHistoryAudit(String logid){
        JSONArray array = new JSONArray();
        JSONObject obj = new JSONObject();

        List<AuditLogHdr> logs = logHdrDao.countLogAudit(logid);
//        System.out.println("logs :"+logs);
        int i = logs.size();

        for(AuditLogHdr l : logs){
            obj = new JSONObject();
            obj.put("key", l.getLogId());
            obj.put("value", i);
            array.add(obj);
            i--;
        }

        return array;
    }

    @SuppressWarnings("unchecked")
    public JSONObject getHistory(String id){
        JSONArray array = new JSONArray();
        JSONObject obj = new JSONObject();
        JSONObject objHdr = new JSONObject();

        List<AuditLogDtl> logs = logDtlDao.getLog(id);
        String createByNewValue = "", createByOldValue = "";
        String createDateNewValue = "", createDateOldValue = "";
        for(AuditLogDtl l : logs){
            String side = "l";
            obj = new JSONObject();
            if(("User Id ").equals(l.getFieldName())){
                createByNewValue = l.getNewValue();
                createByOldValue = l.getOldValue();
            }else if(("Upd Dte Tme ").equals(l.getFieldName())){
                createDateNewValue = l.getNewValue();
                createDateOldValue = l.getOldValue();
            }else if(!("OBJID ").equals(l.getFieldName())){
                obj.put("field", l.getFieldName());
                obj.put("newValue", l.getNewValue());
                obj.put("oldValue", l.getOldValue());
                obj.put("side", side);

                array.add(obj);
            }
        }
        objHdr.put("titleNewValue", "("+createDateNewValue+" BY "+createByNewValue+")");
        objHdr.put("titleOldValue", "("+createDateOldValue+" BY "+createByOldValue+")");
        obj = new JSONObject();
        obj.put("header", objHdr);
        obj.put("body", array);

        return obj;
    }

    public Map<String, String> getLogSwap(String objid){
        return logDtlDao.getLogSwap(objid);
    }

}

