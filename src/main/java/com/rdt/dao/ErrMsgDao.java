package com.rdt.dao;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ResultSetExtractor;

import com.rdt.service.SessionControl;

public class ErrMsgDao implements Datasource{
    private JdbcTemplate jdbcTemplate;
    
    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }
    
    public Map<String,String> generateErrorMsg(String lang){
        String field = "error_description";
        if(lang.equals(SessionControl.TH)){
            field += "_th";
        }
        String sql = "select error_code as k,"+field+" as v from MD_ERR_MSG";
        Map<String, String> data = jdbcTemplate.query(sql,new ResultSetExtractor<Map<String, String>>() {
            public Map<String, String> extractData(ResultSet rs) throws SQLException {
                Map<String, String> map = new HashMap<String, String>();
                while (rs.next()) {
                    String k = rs.getString("k");
                    String v = rs.getString("v");
                    map.put(k, v);
                }
                return map;
            };
        });
        return data;
    }

}
