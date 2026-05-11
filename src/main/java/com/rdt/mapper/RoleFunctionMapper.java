package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.RoleFunction;

public class RoleFunctionMapper implements RowMapper<RoleFunction>{

    @Override
    public RoleFunction mapRow(ResultSet rs, int arg1) throws SQLException {
        RoleFunction rf = new RoleFunction();
        rf.setAppId(rs.getString("app_id"));
        rf.setRoleId(rs.getString("role_id"));
        rf.setFcnCode(rs.getString("fcn_code"));
        rf.setFcnPermission(rs.getString("fcn_permission"));
        rf.setReadGrp(rs.getString("read_grp"));
        rf.setMaintenanceGrp(rs.getString("maintenance_grp"));
        rf.setCreateDate(rs.getString("create_date"));
        rf.setCreateBy(rs.getString("create_by"));
        return rf;
    }

}
