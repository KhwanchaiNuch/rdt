package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.jdbc.core.RowMapper;

public class MdReasonMapper implements RowMapper<Map<String,String>>{

	@Override
	public Map<String, String> mapRow(ResultSet rs, int rowNum) throws SQLException {
        Map<String, String> result = new LinkedHashMap<String, String>();
        result.put("key", rs.getString("Reason_Code"));
        result.put("value", rs.getString("Description"));
       return result;
	}

}
