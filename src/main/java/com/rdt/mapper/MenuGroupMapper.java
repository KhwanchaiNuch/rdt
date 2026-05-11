package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.MenuGroup;

public class MenuGroupMapper implements RowMapper<MenuGroup>{

    @Override
    public MenuGroup mapRow(ResultSet rs, int rowNum) throws SQLException {
        MenuGroup menuGroup = new MenuGroup();
        menuGroup.setId(rs.getInt("id"));
        menuGroup.setName(rs.getString("name"));
        menuGroup.setMainId(rs.getInt("main_id"));

        return menuGroup;
    }

}
