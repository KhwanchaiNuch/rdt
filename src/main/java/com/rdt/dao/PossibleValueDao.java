package com.rdt.dao;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ResultSetExtractor;

public class PossibleValueDao implements Datasource{
    private JdbcTemplate jdbcTemplate;
    
    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }

    public Map<String,List<String>> generatePossibleValue(){
        String sql = "select type as k,bot_code as v from MD_BOT_CLASS_VLD  ORDER BY k";
        Map<String, List<String>> data = jdbcTemplate.query(sql,new ResultSetExtractor<Map<String, List<String>>>() {
            public Map<String, List<String>> extractData(ResultSet rs) throws SQLException {
                Map<String, List<String>> map = new HashMap<String, List<String>>();
                List<String> list = new ArrayList<String>();
                boolean firstRound = true;
                String k_before = "";
                while (rs.next()) {
                    String k = rs.getString("k");
                    String v = rs.getString("v");
                    if(k.equals(k_before)){
                        if(list.contains(v)==false){
                            list.add(v);
                        }
                    }else{
                        if(firstRound){
                            list.add(v);
                            firstRound = false;
                        }else{
                            map.put(k_before, list);
                            list = new ArrayList<String>();
                            list.add(v);
                        }
                        k_before = k;
                    }
                }
                map.put(k_before, list);
                return map;
            };
        });
        return data;
    }
}
