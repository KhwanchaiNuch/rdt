package com.rdt.dao;

import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;

import com.rdt.field.DisplayDb;
import com.rdt.field.MdWebShowFieldGroupField;
import com.rdt.mapper.MdWebShowFieldGroupMapper;
import com.rdt.service.Logger;

public class MdWebShowFieldGroupDao implements Datasource{
	
	private JdbcTemplate jdbcTemplate;
	public static final String TABLE_NAME = "MD_WEB_SHOWFIELD_GROUP";
	
	@Override
	public void setDataSource(DataSource ds) {
		this.jdbcTemplate = new JdbcTemplate(ds);
	}
	
	public Map<String, String> getDetailByObjId(final String objid) {
		Map<String, String> mapReturn = new HashMap<String, String>();
		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.OBJID)+" = ?";
		List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, objid);
            }
        }, new MdWebShowFieldGroupMapper());
        
        if(!data.isEmpty()){
        	mapReturn = data.get(0);
        }
		return mapReturn;
	}
	
	public List<Map<String, String>> getDetailByDataset(final String dataset, final String productTyp) {
		List<Map<String, String>> listMapReturn = new ArrayList<Map<String, String>>();
		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.DATASET)+" = ?";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.PRODUCT_TYPE)+" = ?";
		List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, dataset);
                ps.setString(2, productTyp);
            }
        }, new MdWebShowFieldGroupMapper());
        
        if(!data.isEmpty()){
        	return data;
        }else{
        	return listMapReturn;
        }
	}

	public String getIsEnableBtnStgIntCustRel() {
		String strReturn = "0";
		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.DATASET)+" = 'ALL'";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.PRODUCT_TYPE)+" = 'ALL'";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.CONDITION_FIELD)+" = 'CUST_CD_BTN'";
		List<Map<String, String>> data = jdbcTemplate.query(sql, new MdWebShowFieldGroupMapper());
        if(!data.isEmpty()){
        	strReturn = data.get(0).get(MdWebShowFieldGroupField.VALIDATE_FIELD);
        }
		return strReturn;
	}

	public List<Map<String, String>> getDetailByDatasetAndProductTyp(final String dataset, final String productTyp, final String pcsDte) {
		System.out.println("dataset productTyp pcsDte >> "+dataset+" "+productTyp+" "+pcsDte);
		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.DATASET)+" = ?";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.PRODUCT_TYPE)+" = ?";
		sql += " AND ? BETWEEN "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.START_DTE);
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.END_DTE);
		System.out.println("sql >>>"+sql);
		List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, dataset);
                ps.setString(2, productTyp);
                ps.setString(3, pcsDte);
            }
        }, new MdWebShowFieldGroupMapper());
        
        if(!data.isEmpty()){
        	return data;
        }else{
        	return new ArrayList<Map<String, String>>();
        }
	}

	public List<Map<String, String>> getDetailByDatasetAndConditionField(final String dataset, final String conditionField, final String pcsDte) {
		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.DATASET)+" = ?";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.CONDITION_FIELD)+" = ?";
		sql += " AND ? BETWEEN "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.START_DTE);
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.END_DTE);
		//Logger.debug("-- getDetailByDatasetAndConditionField sql");
		//Logger.debug(sql);
		List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, dataset);
                ps.setString(2, conditionField);
                ps.setString(3, pcsDte);
            }
        }, new MdWebShowFieldGroupMapper());
        
        if(!data.isEmpty()){
        	return data;
        }else{
        	return new ArrayList<Map<String, String>>();
        }
	}
	
	public List<Map<String, String>> getValidateFieldByDatasetAndConditionField(final String dataset, final String productTyp, final String condition) {
		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.DATASET)+" = ?";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.PRODUCT_TYPE)+" = ?";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.CONDITION_FIELD)+" = ?";
		Logger.debug("--getValidateFieldByDatasetAndConditionField");
		Logger.debug(sql);
		Logger.debug("dataset:"+dataset);
		Logger.debug("productTyp:"+productTyp);
		Logger.debug("condition:"+condition);
		List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, dataset);
                ps.setString(2, productTyp);
                ps.setString(3, condition);
            }
        }, new MdWebShowFieldGroupMapper());
        
        if(!data.isEmpty()){
        	return data;
        }else{
        	return new ArrayList<Map<String, String>>();
        }
	}
	
	
	public List<Map<String, String>> getDetailByDatasetAndPcsDte(final String dataset, final String pcsDte) {
		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.DATASET)+" = ?";
		sql += " AND ? BETWEEN "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.START_DTE);
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.END_DTE);
		List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, dataset);
                ps.setString(2, pcsDte);
            }
        }, new MdWebShowFieldGroupMapper());
        
        if(!data.isEmpty()){
        	return data;
        }else{
        	return new ArrayList<Map<String, String>>();
        }
	}

	public List<Map<String, String>> getDsFxaBranchNumber(final String dataset,
			final String productTyp, final String dataSetDate) {

		String sql = "SELECT * FROM "+TABLE_NAME;
		sql += " WHERE "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.DATASET)+" = ?";
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.PRODUCT_TYPE)+" = ?";
		sql += " AND ? BETWEEN "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.START_DTE);
		sql += " AND "+DisplayDb.mdWebShowFieldGroup.get(MdWebShowFieldGroupField.END_DTE);
		/*System.out.println("sql : " + sql);
		System.out.println("dataset : " + dataset);
		System.out.println("dataSetDate : " + dataSetDate);*/
		List<Map<String, String>> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, dataset);
                ps.setString(2, productTyp);
                ps.setString(3, dataSetDate);
            }
        }, new MdWebShowFieldGroupMapper());
        
        if(!data.isEmpty()){
        	return data;
        }else{
        	return new ArrayList<Map<String, String>>();
        }
	}
	
}
