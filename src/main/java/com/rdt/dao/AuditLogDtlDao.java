package com.rdt.dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;
import org.springframework.jdbc.core.ResultSetExtractor;

import com.rdt.mapper.LogDtlMapper;
import com.rdt.model.AuditLogDtl;

public class AuditLogDtlDao implements Datasource{
    private JdbcTemplate jdbcTemplate;
    
    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }
   
    
    public int insert(final List<AuditLogDtl> l){
    	System.out.println("l.size()");
    	System.out.println(l.size());

        
        String sql = "INSERT INTO _AUDIT_LOG_DTL (log_id,seq_no,seq_field,field_name,old_value,new_value,create_date,create_by) VALUES ";
        for(int i=0;i<l.size();i++){
            sql += "(?,?,?,?,?,?,?,?)";
            if(i != l.size()-1){
                sql += ", ";
            }
        }
        int result = jdbcTemplate.update(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                int j = 0;
                for(AuditLogDtl log : l){
                    ps.setString(j+1, log.getLogId());
                    ps.setInt(j+2, log.getSeqNo());
                    ps.setInt(j+3, log.getSeqField());
                    ps.setString(j+4, log.getFieldName());
                    ps.setString(j+5, log.getOldValue());
                    ps.setString(j+6, log.getNewValue());
                    ps.setString(j+7, log.getCreateDate());
                    ps.setString(j+8, log.getCreateBy());
                    j += 8;
                }
            }
        });
        return result;
    }
    
    public List<AuditLogDtl> getLog(final String id){
        String sql = "SELECT LOG_ID,SEQ_NO,SEQ_FIELD,FIELD_NAME,COALESCE(NEW_VALUE,'') AS NEW_VALUE,"
                + "COALESCE(OLD_VALUE,'') AS OLD_VALUE,CREATE_DATE,CREATE_BY FROM _AUDIT_LOG_DTL WHERE log_id = ? ORDER BY FIELD_NAME";
        System.out.println("sql :"+sql);
        List<AuditLogDtl> result = jdbcTemplate.query(sql, new PreparedStatementSetter(){
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1,id);
            }
            
        }, new LogDtlMapper());
        
        return result;
    }
    
    public Map<String, String> getLogSwap(final String objid){
        String sql = " select top 1 * from ( " 
                        +" select * from ( "
                        +" select top 1 ref as objid, coalesce( "
                        +" substring((case when NEW_VALUE like '018106%' or NEW_VALUE like '018107%' then OLD_VALUE end), 0, charindex('-', NEW_VALUE)-1), "
                        +" substring((case when OLD_VALUE like '018106%' or OLD_VALUE like '018107%' then NEW_VALUE end), 0, charindex('-', OLD_VALUE)-1) "
                        +" ) as type from _AUDIT_LOG_HDR hdr  "
                        +" left join _AUDIT_LOG_DTL dtl on hdr.LOG_ID = dtl.LOG_ID and dtl.FIELD_NAME = 'FX Arrangement Type'  "
                        +" where hdr.LOG_ACTION = 'update (swap)'  "
                        +" and hdr.ref = (  "
                        +" select REPLACE(REPLACE(ref, ?, ''), ',', '') from _AUDIT_LOG_HDR  "
                        +" where LOG_ACTION = 'insert (swap)' and ref like ? )  "
                        +" order by hdr.create_date "
                        +" ) as a "
                        +" union all "
                        +" select REPLACE(REPLACE(ref, ?, ''), ',', '') as objid, null as type from _AUDIT_LOG_HDR " 
                        +" where LOG_ACTION = 'insert (swap)' and ref like ? "
                        +" ) as b ";

        Map<String, String> result = jdbcTemplate.query(sql, new PreparedStatementSetter(){
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1,objid);
                ps.setString(2,"%"+objid+"%");
                ps.setString(3,objid);
                ps.setString(4,"%"+objid+"%");
            }
            
        }, new ResultSetExtractor<Map<String, String>>() {
            public Map<String, String> extractData(ResultSet rs) throws SQLException {
                Map<String, String> map = new HashMap<String, String>();
                while (rs.next()) {
                    String k = rs.getString("objid");
                    String v = rs.getString("type");
                    map.put("objid", k);
                    map.put("type", v);
                }
                return map;
            }
        });
        
        return result;
    }
}
