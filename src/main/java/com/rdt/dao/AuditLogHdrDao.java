package com.rdt.dao;

import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.List;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;

import com.rdt.mapper.LogHdrMapper;
import com.rdt.model.AuditLogHdr;

public class AuditLogHdrDao implements Datasource{
    private JdbcTemplate jdbcTemplate;
    
    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }
    private String getDatabaseName() {
        try {
            return this.jdbcTemplate.getDataSource().getConnection().getCatalog();
        } catch (SQLException e) {
            e.printStackTrace();
            throw new RuntimeException("Unable to fetch database name", e);
        }
    }
    
    public int insert(final AuditLogHdr log){
    	System.out.println("log.getDepartment() : "+log.getDepartment());
        //final String dbName = getDatabaseName(); // ดึง databaseName

    	
        String sql = "INSERT INTO _AUDIT_LOG_HDR (log_id,log_type,client_ip,main_menu,sub_menu,log_action,db_name,table_name,log_status,create_date,create_by,key_value,ref,remark,department) "
                + "VALUES(?,?,?,?,?,?,?,?,?,GETDATE(),?,?,?,?,?)";
        int result = jdbcTemplate.update(sql, new PreparedStatementSetter(){
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, log.getLogId());
                ps.setString(2, log.getLogType());
                ps.setString(3, log.getClientIp());
                ps.setString(4, log.getMainMenu());
                ps.setString(5, log.getSubMenu());
                ps.setString(6, log.getLogAction());
                ps.setString(7, log.getDbName());
                ps.setString(8, log.getTableName());
                ps.setString(9, log.getLogStatus());
                ps.setString(10, log.getCreateBy());
                ps.setString(11, log.getKeyValue());
                ps.setString(12, log.getRef());
                ps.setString(13,  log.getRemark());
                ps.setString(14, log.getDepartment());
            }
        });
        return result;
    }
    
    public List<AuditLogHdr> countLog(final String ref){
        String sql = "SELECT * FROM _AUDIT_LOG_HDR WHERE ref = ? order by log_id desc";
//        System.out.println("SQL HISTORY : "+sql);
//        System.out.println("ref : "+ref);
        List<AuditLogHdr> result = jdbcTemplate.query(sql, new PreparedStatementSetter(){
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, ref);
            }
        }, new LogHdrMapper());
        return result;
    }
    
    public List<AuditLogHdr> countLogAudit(final String logid){
        String sql = "SELECT * FROM _AUDIT_LOG_HDR WHERE log_id = ?";
//        System.out.println("SQL HISTORY : "+sql);
//        System.out.println("ref : "+ref);
        List<AuditLogHdr> result = jdbcTemplate.query(sql, new PreparedStatementSetter(){
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, logid);
            }
        }, new LogHdrMapper());
//        System.out.println("result : "+result);
        return result;
    }

}
