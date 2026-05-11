package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.Menu;

public class MenuMapper implements RowMapper<Menu>{

    @Override
    public Menu mapRow(ResultSet rs, int rowNum) throws SQLException {
        Menu menu = new Menu();
        menu.setId(rs.getInt("id"));
        menu.setName(rs.getString("name"));
        menu.setFullName(rs.getString("full_name"));
        menu.setUrl(rs.getString("url"));
        menu.setGroupId(rs.getInt("group_id"));
        menu.setGroupName(rs.getString("group_name"));
        return menu;
    }

}
