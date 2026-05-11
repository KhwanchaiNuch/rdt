package com.rdt.mapper;

import java.sql.ResultSet;
import java.sql.SQLException;

import org.springframework.jdbc.core.RowMapper;

import com.rdt.model.MenuMain;

public class MenuMainMapper implements RowMapper<MenuMain>{

    @Override
    public MenuMain mapRow(ResultSet rs, int rowNum) throws SQLException {
    	MenuMain menuMain = new MenuMain();
    	menuMain.setId(rs.getInt("id"));
    	menuMain.setName(rs.getString("name"));
        return menuMain;
    }

}
