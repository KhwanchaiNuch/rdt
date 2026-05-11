package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.MdBotClassification;

public class MdBotClassificationMapper implements RowMapper<MdBotClassification>{
    @Override
    public MdBotClassification mapRow(ResultSet rs, int rowNum) throws SQLException {
        MdBotClassification data = new MdBotClassification(
                rs.getString("OBJID"),
                rs.getDate("start_dte"),
                rs.getDate("end_dte"),
                rs.getString("cls_id"),
                rs.getString("dts"),
                rs.getString("cls_code"),
                rs.getString("fix_code"),
                rs.getString("description"),
                rs.getString("alt_desc"),
                rs.getString("org_tp"),
                rs.getInt("GRPHID")
                );
        return data;
    }

}
