package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.RoleTable;

public class RoleTableMapper implements RowMapper<RoleTable>{

    @Override
    public RoleTable mapRow(ResultSet rs, int rowNum) throws SQLException {
        RoleTable data = new RoleTable(
                rs.getString("ROLE_ID"),
                rs.getString("TABLE_ID"),
                rs.getString("PERMISSION_TYPE"),
                rs.getString("READ_GRP"),
                rs.getString("MAINTENANCE_GRP"));
        return data;
    }

}
