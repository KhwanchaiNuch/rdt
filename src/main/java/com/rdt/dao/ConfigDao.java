package com.rdt.dao;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ResultSetExtractor;

public class ConfigDao {
    private JdbcTemplate jdbcTemplate;
    
    public void setDataSource(DataSource dataSource) {
        this.jdbcTemplate = new JdbcTemplate(dataSource);
    }
    
    public Map<String,String> listConfig(){
        String sql = "select * from _CONFIGURATION ";
        Map<String, String> data = jdbcTemplate.query(sql,new ResultSetExtractor<Map<String, String>>() {
            public Map<String, String> extractData(ResultSet rs) throws SQLException {
                Map<String, String> map = new HashMap<String, String>();
                while (rs.next()) {
                    String k = rs.getString("KEY");
                    String v = rs.getString("VALUE");
                    map.put(k.toLowerCase(), v);
                }
                return map;
            };
        });
        return data;
    }
}
