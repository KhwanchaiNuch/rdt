package com.rdt.dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;
import org.springframework.jdbc.core.ResultSetExtractor;

import com.rdt.service.Process;

public class ShowFieldDao implements Datasource{
    private JdbcTemplate jdbcTemplate;
    
    @Override
    public void setDataSource(DataSource ds) {
        // TODO Auto-generated method stub
        this.jdbcTemplate = new JdbcTemplate(ds);
    }
    
    public List<String> listAllDataset(){
        StringBuilder sql=new StringBuilder();
        sql.append("select distinct(dataset) from MD_WEB_SHOWFIELD_GROUP");
        List<String> result = jdbcTemplate.query(sql.toString(),new ResultSetExtractor<List<String>>(){
            public List<String> extractData(ResultSet rs) throws SQLException {
                List<String> dataset = new ArrayList<String>();
                while (rs.next()) {
                    dataset.add(rs.getString("dataset"));
                }
                
                return dataset;
            };
        });
        return result;
    }
    
    public List<Map<String,String>> list(){
        StringBuilder sql=new StringBuilder();
        sql.append("select * from MD_WEB_SHOWFIELD_GROUP grp ");
        sql.append("left join MD_WEB_SHOWFIELD_CLS cls on grp.objid = cls.group_objid ");
        sql.append("left join MD_WEB_SHOWFIELD_VLD vld on cls.objid = vld.cls_objid ");
//        sql.append("where grp.dataset = ? and grp.level = ? ");
        List<Map<String,String>> result = jdbcTemplate.query(sql.toString(), 
//        new PreparedStatementSetter() {
//            @Override
//            public void setValues(PreparedStatement ps) throws SQLException {
//                ps.setString(1, dataset);
//                ps.setInt(2, level);
//            }
//        },
        new ResultSetExtractor<List<Map<String,String>>>(){
            public List<Map<String,String>> extractData(ResultSet rs) throws SQLException {
                List<Map<String,String>> list = new ArrayList<Map<String,String>>();
                Map<String,String> map = new HashMap<String,String>();
                String level=null;
                while (rs.next()) {
                    map = new HashMap<String,String>();
                    map.put("dataSet",rs.getString("dataset"));
                    map.put("productType",  rs.getString("product_type"));
                    map.put("conditionField",  rs.getString("condition_field"));
                    map.put("validateField",  rs.getString("validate_field"));
                    level= rs.getString("level");
                    if(Process.isNullOrEmpty(level))level="0";
                    map.put("level",  level);
                    map.put("clsCode",  rs.getString("cls_code"));
                    map.put("condition",  rs.getString("condition"));
                    map.put("fieldName",  rs.getString("show_field"));
                    list.add(map);
                }
                return list;
            };
        });
        return result;
    }

}
