package com.rdt.dao;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;

import com.rdt.mapper.RptSetupMapper;
import com.rdt.model.RptSetup;

public class RptSetupDao implements Datasource{
    private JdbcTemplate jdbcTemplate;
    
    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }
    
    public List<RptSetup> list(final String type){
        String sql = "select * from RPT_SETUP where type = '"+type+"'";
        List<RptSetup> results = jdbcTemplate.query(sql, new RptSetupMapper());
        return results;
    }
    
    public List<RptSetup> listByDate(String type, String date){
        String sql = "select * from RPT_SETUP where type = '"+type+"' AND '"+date+"' BETWEEN start_dte and end_dte";
//        System.out.println("sql >>> "+sql);
        List<RptSetup> results = jdbcTemplate.query(sql, new RptSetupMapper());
        return results;
    }
    
    public List<RptSetup> listByLevel(final String type, final int lvl){
        String sql = "select * from RPT_SETUP where type = '"+type+"' and level = "+lvl;
        List<RptSetup> results = jdbcTemplate.query(sql, new RptSetupMapper());
        return results;
    }
    
    public List<RptSetup> listByLevelAndDate(final String type, final int lvl, final String date){
        String sql = "select * from RPT_SETUP where type = '"+type+"' and level = "+lvl+" AND '"+date+"' BETWEEN start_dte and end_dte";
        List<RptSetup> results = jdbcTemplate.query(sql, new RptSetupMapper());
        return results;
    }
//    @SuppressWarnings("deprecation")
//    public int maxLevel(final String type){
//        String sql = "select max(level) as level from RPT_SETUP where type = '"+type+"'";
//        int results = jdbcTemplate.queryForInt(sql);
//        return results;
//    }
    


}
