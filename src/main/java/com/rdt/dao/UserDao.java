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

public class UserDao implements Datasource{
    private JdbcTemplate jdbcTemplate;

    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }

    public List<Map<String,String>> getUserByUserId(final String userId){
        String sql = "select ra.ROLEACT_USERNAME as USERNAME, ra.ROLEACT_USERID as USERID"
        		+ ", ral.ROLE_ID as ROLE, rs.DEPARTMENT "
                + "from _ROLE_ACTUAL ra "
                + "left join _ROLE_ACTUAL_LIST ral on ra.ROLEACT_ID = ral.ROLEACT_ID "
                + "left join _ROLE_SETUP rs on ral.ROLE_ID = rs.ROLE_ID "
                + "where ra.ROLEACT_USERID = ?";

        List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {
                    ps.setString(1, userId);
                }
            },new ResultSetExtractor<List<Map<String, String>>>() {
                public List<Map<String, String>> extractData(ResultSet rs) throws SQLException {
                    List<Map<String, String>> l = new ArrayList<Map<String, String>>();
                    Map<String, String> map = new HashMap<String, String>();
                    while (rs.next()) {
                        map.put("username", rs.getString("USERNAME"));
                        map.put("userid", rs.getString("USERID"));
                        map.put("role", rs.getString("ROLE"));
                        map.put("section", rs.getString("DEPARTMENT"));
                        l.add(map);
                    }
                    return l;
                };
            });
        return data;
    }

}
