package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.RptSetup;

public class RptSetupMapper implements RowMapper<RptSetup>{

    @Override
    public RptSetup mapRow(ResultSet rs, int rowNum) throws SQLException {
        RptSetup rpt = new RptSetup();
        rpt.setId(rs.getInt("id"));
        rpt.setCode(rs.getString("code"));
        rpt.setDescription(rs.getString("description"));
        rpt.setType(rs.getString("type"));
        rpt.setLevel(rs.getInt("level"));
        rpt.setParent(rs.getInt("parent"));
        rpt.setPlus(rs.getString("plus"));
        rpt.setMinus(rs.getString("minus"));
        rpt.setMultiply(rs.getString("multiply"));
        rpt.setHighlight(rs.getString("highlight"));
        rpt.setView(rs.getBoolean("view"));
        
        return rpt;
    }

}
