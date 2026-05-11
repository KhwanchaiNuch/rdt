package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.AuditLogDtl;

public class LogDtlMapper implements RowMapper<AuditLogDtl>{

    @Override
    public AuditLogDtl mapRow(ResultSet rs, int rowNum) throws SQLException {
        AuditLogDtl result = new AuditLogDtl(
                rs.getString("LOG_ID"),
                rs.getInt("SEQ_NO"),
                rs.getInt("SEQ_FIELD"),
                rs.getString("FIELD_NAME"),
                rs.getString("OLD_VALUE"),
                rs.getString("NEW_VALUE"),
                rs.getString("CREATE_DATE"),
                rs.getString("CREATE_BY")
                );
        return result;
    }

}
