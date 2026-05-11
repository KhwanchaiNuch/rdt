package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.AuditLogHdr;

public class LogHdrMapper implements RowMapper<AuditLogHdr>{

    @Override
    public AuditLogHdr mapRow(ResultSet rs, int rowNum) throws SQLException {
        AuditLogHdr result = new AuditLogHdr(
                rs.getString("LOG_ID"),
                rs.getString("LOG_TYPE"),
                rs.getString("CLIENT_IP"),
                rs.getString("MAIN_MENU"),
                rs.getString("SUB_MENU"),
                rs.getString("LOG_ACTION"),
                rs.getString("DB_NAME"),
                rs.getString("TABLE_NAME"),
                rs.getString("LOG_STATUS"),
                rs.getString("CREATE_DATE"),
                rs.getString("CREATE_BY"),
                rs.getString("KEY_VALUE"),
                rs.getString("REF"),
                rs.getString("REMARK")
                );
        return result;
    }

}
