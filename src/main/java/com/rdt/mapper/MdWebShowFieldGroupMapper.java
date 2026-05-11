package com.rdt.mapper;

import java.lang.reflect.Field;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.field.DisplayDb;
import com.rdt.field.MdWebShowFieldGroupField;
import com.rdt.model.MdWebShowFieldGroup;

public class MdWebShowFieldGroupMapper implements RowMapper<Map<String,String>>{

	@SuppressWarnings("rawtypes")
	@Override
	public Map<String, String> mapRow(ResultSet rs, int rowNum) throws SQLException {
		Map<String, String> result = new LinkedHashMap<String, String>();
		Class c = MdWebShowFieldGroup.class;
		Field[] fields = c.getDeclaredFields();
	    String strFieldName = "";
	    for (int i = 0; i < fields.length; i++) {
	    	strFieldName = fields[i].getName();
	    	strFieldName = MdWebShowFieldGroupField.PREFIX_TABLE+strFieldName.substring(0, 1).toUpperCase()+strFieldName.substring(1);
	    	result.put(strFieldName, rs.getString(DisplayDb.mdWebShowFieldGroup.get(strFieldName)));
	    }
		return result;
	}

}
