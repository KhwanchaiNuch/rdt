package com.rdt.dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.jdbc.core.simple.SimpleJdbcCall;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;

import com.rdt.mapper.RoleFunctionMapper;
import com.rdt.mapper.RoleTableMapper;
import com.rdt.model.RoleFunction;
import com.rdt.model.RoleTable;

public class RoleTableDao implements Datasource{
    private JdbcTemplate jdbcTemplate;
    private SimpleJdbcCall simpleJdbcCall;


    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
        this.simpleJdbcCall = new SimpleJdbcCall(ds);
    }

    public List<RoleTable> list(final String roleId,final String tableId){
        String sql = "select * from _role_table where role_id = ? and table_id = ?";
        List<RoleTable> data = jdbcTemplate.query(sql, new PreparedStatementSetter(){
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, roleId);
                ps.setString(2, tableId);
            }

        }, new RoleTableMapper());

        return data;
    }

    public List<RoleFunction> list(final String appId, final String roleId,final String fcnCode){
        String sql = "select * from _role_function where app_id = ? and role_id = ? and fcn_code = ?";
        sql = "select * from _role_function where app_id = ? and role_id in (" + roleId + ")  and fcn_code = ? ORDER BY FCN_PERMISSION";
        //System.out.println("******* Role Table.list( ) sql = " + sql);

        List<RoleFunction> data = jdbcTemplate.query(sql, new PreparedStatementSetter(){
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, appId);
//                ps.setString(2, roleId);
//                ps.setString(3, fcnCode);
              ps.setString(2, fcnCode);
            }

        }, new RoleFunctionMapper());

        return data;
    }

    public List<Map<String, String>> maintenancePerm(final String roleId, final String fcnCode,final String deptCode){
        String sql = "select * from getMaintPermission(?,?,?,?)";

        List<Map<String, String>> data = jdbcTemplate.query(sql.toString(), new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
              ps.setString(1, roleId);
              ps.setString(2, fcnCode);
              ps.setString(3, deptCode);
            }
        }, new ResultSetExtractor<List<Map<String, String>>>() {
            public List<Map<String, String>> extractData(ResultSet rs) throws SQLException {
                List<Map<String, String>> l = new ArrayList<Map<String, String>>();
                Map<String, String> map = new HashMap<String, String>();
                int i = 0;
                String id = "";
                while (rs.next()) {
                	id = String.valueOf(i++);
                	ResultSetMetaData rsmd = rs.getMetaData();
                	int columnCount = rsmd.getColumnCount();

                    for (int j = 1; j <= columnCount; j++ ) {
	                      String fieldname = rsmd.getColumnLabel(j);
	                      map.put(fieldname , rs.getString(fieldname));
	                 }

                    l.add(map);
                }
                return l;
            }
        });


        return data;
    }

    public List<Map<String, String>> maintenancePerm(Map<String,String> param){
    	final String roleId = param.get("roleId").replace("'", "");
    	final String fcnCode = param.get("fcnCode");
    	final String deptCode = param.get("deptCode");
    	final String mode = param.get("mode");
    
    	String sql = "select * from getMaintPermission(?,?,?,?)";
    	

        List<Map<String, String>> data = jdbcTemplate.query(sql.toString(), new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
              ps.setString(1, roleId);
              ps.setString(2, fcnCode);
              ps.setString(3, deptCode);
              ps.setString(4, mode);
            }
        }, new ResultSetExtractor<List<Map<String, String>>>() {
            public List<Map<String, String>> extractData(ResultSet rs) throws SQLException {
                List<Map<String, String>> l = new ArrayList<Map<String, String>>();
                Map<String, String> map = new HashMap<String, String>();
                int i = 0;
                String id = "";
                while (rs.next()) {
                	id = String.valueOf(i++);
                	ResultSetMetaData rsmd = rs.getMetaData();
                	int columnCount = rsmd.getColumnCount();

                    for (int j = 1; j <= columnCount; j++ ) {
	                      String fieldname = rsmd.getColumnLabel(j);
	                      map.put(fieldname , rs.getString(fieldname));
	                 }

                    l.add(map);
                }
                return l;
            }
        });

        return data;
    }

    public List<Map<String, String>> searchPerm(final String roleId, final String fcnCode){
        String sql = "select * from getSearchPermission(?,?)";

        List<Map<String, String>> data = jdbcTemplate.query(sql.toString(), new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
              ps.setString(1, roleId);
              ps.setString(2, fcnCode);
            }
        }, new ResultSetExtractor<List<Map<String, String>>>() {
            public List<Map<String, String>> extractData(ResultSet rs) throws SQLException {
                List<Map<String, String>> l = new ArrayList<Map<String, String>>();
                Map<String, String> map = new HashMap<String, String>();
                int i = 0;
                String id = "";
                while (rs.next()) {
                	id = String.valueOf(i++);
                	ResultSetMetaData rsmd = rs.getMetaData();
                	int columnCount = rsmd.getColumnCount();

                    for (int j = 1; j <= columnCount; j++ ) {
	                      String fieldname = rsmd.getColumnLabel(j);
	                      map.put(fieldname , rs.getString(fieldname));
	                 }

                    l.add(map);
                }
                return l;
            }
        });


        return data;
    }
    
    
   
}
