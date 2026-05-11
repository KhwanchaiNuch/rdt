package com.rdt.dao;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;

import com.rdt.mapper.MdReasonMapper;

public class MdReasonDao {
	private JdbcTemplate jdbcTemplate;
	 public List<Map<String, String>> getReason(){
		    StringBuilder sql=new StringBuilder();
		    sql.append(" SELECT ");
		    sql.append(" Reason.Reason_Code, ");
		    sql.append(" Reason.Description ");
		    sql.append(" FROM ");
		    sql.append(" dbo.MD_Web_Reason Reason");
		    sql.append(" ORDER BY ");
		    sql.append(" Reason.List_Order_by ASC ");
		    try{
		    	List<Map<String, String>> data= jdbcTemplate.query(sql.toString(), new MdReasonMapper());
		    	return data;
		    }catch(Exception err){
		    	return new ArrayList<Map<String,String>>();
		    }
	    }
	 
		public void setDataSource(DataSource ds) {
			this.jdbcTemplate = new JdbcTemplate(ds);
		}

}
