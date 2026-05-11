package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.jdbc.core.RowMapper;

public class ListRptNameMapper implements RowMapper<Map<String, String>>{

    public Map<String, String> mapRow(ResultSet rs, int rowNum) throws SQLException {
        Map<String, String> result = new LinkedHashMap<String, String>();
        result.put("RPTID", rs.getString("RPT_ID"));
        result.put("RPTNAME", rs.getString("RPT_NAME"));
        result.put("APPID", rs.getString("APP_ID"));
        result.put("ROLEID", rs.getString("ROLE_ID"));
        result.put("SQLTEXT", rs.getString("SQL_TEXT"));
        result.put("SORTING", rs.getString("SORTING"));
        result.put("RPT_FULLNAME", rs.getString("RPT_FULLNAME"));
        return result;
    }

}
