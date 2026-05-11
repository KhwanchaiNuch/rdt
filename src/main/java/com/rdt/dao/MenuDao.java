package com.rdt.dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;
import org.springframework.jdbc.core.ResultSetExtractor;

import com.rdt.mapper.ListRptNameMapper;
import com.rdt.mapper.MenuGroupMapper;
import com.rdt.mapper.MenuMainMapper;
import com.rdt.mapper.MenuMapper;
import com.rdt.model.Menu;
import com.rdt.model.MenuGroup;
import com.rdt.model.MenuMain;
import com.rdt.service.Logger;
import com.rdt.service.Process;

public class MenuDao implements Datasource{
    private JdbcTemplate jdbcTemplate;

    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }

    public String getExportDsByDsName(final String dsName){
        String sql = "select ex.view_name from EXPORT_DS_CONFIG ex "
                    + "left join DMS_MENU m on m.id = ex.menu_id "
                    + "where m.name = ?";
        String result = jdbcTemplate.query(sql,
            new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {
                    ps.setString(1, dsName);
                }
            },
            new ResultSetExtractor<String>() {
                public String extractData(ResultSet rs) throws SQLException {
                    String viewName = "";
                    while (rs.next()) {
                        viewName = rs.getString("view_name") == null ? "" : rs.getString("view_name");
                    }
                    return viewName;
                };
            }
        );
        return result;
    }

    public String getDeptCodeByDsName(final String role,final String dsName){
        String sql = "select ex.READ_GRP from _ROLE_FUNCTION ex "
        			+ "where (ex.APP_ID = 'RDT' AND ex.ROLE_ID in (" + role + ")  AND ex.FCN_CODE = ? )";
        try{
		        String result = jdbcTemplate.query(sql,
		            new PreparedStatementSetter() {
		                @Override
		                public void setValues(PreparedStatement ps) throws SQLException {
		                    //ps.setString(1, role);
		                    //ps.setString(2, dsName);
		                    ps.setString(1, dsName);
		                }
		            },
		            new ResultSetExtractor<String>() {
		                public String extractData(ResultSet rs) throws SQLException {
		                    String viewName = "";
		                    while (rs.next()) {
		                        viewName = rs.getString("READ_GRP") == null ? "" : rs.getString("READ_GRP");
		                    }
		                    return viewName;
		                };
		            }
		        );
		        return result;
        }catch(Exception err){
        	return "";
        }
    }
    public String getFCNByDsName(final String role,final String dsName){
        String sql = "select ex.FCN_PERMISSION from _ROLE_FUNCTION ex "
        			+ "where (ex.APP_ID = 'RDT' AND ex.ROLE_ID in (" + role + ")  AND ex.FCN_CODE = ? )";
        try{
		        String result = jdbcTemplate.query(sql,
		            new PreparedStatementSetter() {
		                @Override
		                public void setValues(PreparedStatement ps) throws SQLException {
		                    //ps.setString(1, role);
		                    //ps.setString(2, dsName);
		                    ps.setString(1, dsName);
		                }
		            },
		            new ResultSetExtractor<String>() {
		                public String extractData(ResultSet rs) throws SQLException {
		                    String viewName = "";
		                    while (rs.next()) {
		                        viewName = rs.getString("FCN_PERMISSION") == null ? "" : rs.getString("FCN_PERMISSION");
		                    }
		                    return viewName;
		                };
		            }
		        );
		        return result;
        }catch(Exception err){
        	return "";
        }
    }

    public List<String> listExportDs(){
        String sql = "select m.name from DMS_MENU m "
                    + "left join EXPORT_DS_CONFIG ex on m.id = ex.menu_id "
                    + "where ex.view_name is not null";
        List<String> result = jdbcTemplate.query(sql,
            new ResultSetExtractor<List<String>>() {
                public List<String> extractData(ResultSet rs) throws SQLException {
                    List<String> ds = new ArrayList<String>();
                    while (rs.next()) {
                        ds.add(rs.getString("name"));
                    }
                    return ds;
                };
            }
        );
        return result;
    }

    public List<Map<String,String>> listSubQuery(final String rptId){
        String sql = "select * from REPORT_QUERY "
                    + "where RPT_ID like ?";
        List<Map<String,String>> result = jdbcTemplate.query(sql,new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                ps.setString(1, rptId+"|%");
            }},
            new ResultSetExtractor<List<Map<String,String>>>() {
                public List<Map<String,String>> extractData(ResultSet rs) throws SQLException {
                    Map<String,String> m = new HashMap<String,String>();
                    List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                    while (rs.next()) {
                        m = new HashMap<String,String>();
                        m.put("RPT_ID", rs.getString("RPT_ID"));
                        m.put("SQL_TEXT", rs.getString("SQL_TEXT"));
                        m.put("SORTING", rs.getString("SORTING"));
                        l.add(m);
                    }
                    return l;
                };
            }
        );
        return result;
    }

    public Map<String,String> mapCodeExportDs(){
        String sql = "select m.name, ex.has_code from DMS_MENU m "
                    + "left join EXPORT_DS_CONFIG ex on m.id = ex.menu_id "
                    + "where ex.view_name is not null";
        Map<String,String> result = jdbcTemplate.query(sql,
            new ResultSetExtractor<Map<String,String>>() {
                public Map<String,String> extractData(ResultSet rs) throws SQLException {
                    Map<String,String> m = new HashMap<String,String>();
                    while (rs.next()) {
                        m.put(rs.getString("name"), rs.getString("has_code"));
                    }
                    return m;
                };
            }
        );
        return result;
    }

    public String getCmfExportDs(String name){
        String sql = "select m.name, ex.cmf_field from DMS_MENU m "
                    + "left join EXPORT_DS_CONFIG ex on m.id = ex.menu_id "
                    + "where m.name = '"+name+"'";
        String result = jdbcTemplate.query(sql,
            new ResultSetExtractor<String>() {
                public String extractData(ResultSet rs) throws SQLException {
                    String cmf = null;
                    while (rs.next()) {
                        cmf = rs.getString("cmf_field");
                    }
                    return cmf;
                };
            }
        );
        return result;
    }

    public List<Menu> listMenu(){
        String sql = "select distinct m.*,mg.name as group_name from DMS_MENU m "
                    + "left join DMS_MENU_GROUP mg on m.group_id = mg.id "
                    + "where m.active = 1 and mg.active = 1 "
                    + "order by m.group_id, m.priority";
        List<Menu> result = jdbcTemplate.query(sql, new MenuMapper());
        return result;
    }

    public List<Menu> listMenu(String role){
        String sql = "select distinct  m.*,mg.name as group_name ,mm.name as main_name from RDT_MENU m "
        		+ "left join RDT_MENU_GROUP mg on m.group_id = mg.id "
        		+ "left join RDT_MAIN_MENU mm on mg.main_id = mm.id  "
        		+ "left join _ROLE_FUNCTION ro on ro.FCN_CODE = m.name "
        		+ "where ro.app_id = 'RDT' and m.active = '1' "
                + "and ro.role_id in ("+role+") "
        		+ "order by m.id";
        List<Menu> result = jdbcTemplate.query(sql, new MenuMapper());
    	return result;
    }

    public List<Menu> listMenuExport(String role){
        String sql = "select distinct m.*,mg.name as group_name from DMS_MENU m "
                    + "left join DMS_MENU_GROUP mg on m.group_id = mg.id "
                    + "left join _ROLE_FUNCTION ro on ro.FCN_CODE = m.name "
                    + "left join EXPORT_DS_CONFIG conf on conf.menu_id = m.id "
                    + "where ro.app_id = 'RDT' and m.active = '1' "
                    + "and ro.role_id in ("+role+") "
                    + "order by m.id";
        List<Menu> result = jdbcTemplate.query(sql, new MenuMapper());
        return result;
    }

    public List<MenuGroup> listMenuGroup(){
        String sql = "select *  from RDT_MENU_GROUP mg "
        		+ "where mg.active = 1 "
        		+ "order by mg.priority";
        List<MenuGroup> result = jdbcTemplate.query(sql, new MenuGroupMapper());
        return result;
    }
    public List<MenuMain> listMenuMain(){
        String sql = "select *  from RDT_MAIN_MENU mg "
        		+ "where mg.active = 1 "
        		+ "order by mg.id";
        List<MenuMain> result = jdbcTemplate.query(sql, new MenuMainMapper());
        return result;
    }


    public Map<String,String> generateMenuMap(){
        String sql = "select menu.url, menu_group.fullname + '/' + menu.name as nav from DMS_MENU menu "
                    + "left join DMS_MENU_GROUP menu_group on menu.group_id = menu_group.id";
        Map<String, String> data = jdbcTemplate.query(sql,new ResultSetExtractor<Map<String, String>>() {
            public Map<String, String> extractData(ResultSet rs) throws SQLException {
                Map<String, String> map = new HashMap<String, String>();
                while (rs.next()) {
                    String k = rs.getString("url");
                    String v = rs.getString("nav");
                    map.put(k, v);
                }
                return map;
            };
        });
        return data;
    }

    public List<String> getMenuGroup(final String ds){
        String sql = " select menu_group.fullname as g, menu.name as n from DMS_MENU menu "
                    + " left join DMS_MENU_GROUP menu_group on menu.group_id = menu_group.id "
                    + " where menu.name = ? ";
        List<String> data = jdbcTemplate.query(sql, new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {
                    int i = 1;
                    if(!Process.isNullOrEmpty(ds))     { ps.setString(i, ds); i++;}
                }
            },new ResultSetExtractor<List<String>>() {
            public List<String> extractData(ResultSet rs) throws SQLException {
                List<String> l = new ArrayList<String>();
                while (rs.next()) {
                    l.add(rs.getString("g")+"|"+rs.getString("n"));
                }
                return l;
            };
        });
        return data;
    }
    public List<Map<String, String>> listRptName(final String Role){
		
        StringBuilder sql=new StringBuilder();

        sql.append(" SELECT RPT_ID, ");
        sql.append("        RPT_NAME, ");
        sql.append("        APP_ID, ");
        sql.append("        ROLE_ID, ");
        sql.append("        SQL_TEXT, ");
        sql.append("        SORTING ");
        sql.append(" FROM ");
        sql.append("   (SELECT hdr.RPT_ID, ");
        sql.append("           hdr.RPT_NAME, ");
        sql.append("           CAST(role.APP_ID AS VARCHAR(MAX)) AS APP_ID, ");
        sql.append("           CAST(role.ROLE_ID AS VARCHAR(MAX)) AS ROLE_ID, ");
        sql.append("           CAST(query.SQL_TEXT AS VARCHAR(MAX)) AS SQL_TEXT, ");
        sql.append("           CAST(query.SORTING AS VARCHAR(MAX)) AS SORTING, ");
        sql.append("           RANK() OVER(PARTITION BY hdr.RPT_ID, role.APP_ID ");
        sql.append("                       ORDER BY role.ROLE_ID) SEQ ");
        sql.append("    FROM dbo._GEN_RPT_HDR AS hdr ");
        sql.append("    INNER JOIN dbo._ROLE_FUNCTION AS ROLE ON hdr.RPT_NAME = role.FCN_CODE ");
        sql.append("    INNER JOIN dbo.REPORT_QUERY AS query ON query.RPT_ID = hdr.RPT_ID ");
        sql.append("    LEFT JOIN DMS_MENU AS menu ON (menu.name = hdr.RPT_NAME) ");
        sql.append("    WHERE query.SQL_TEXT IS NOT NULL ");
        sql.append("      AND role.APP_ID = 'RDT' ");
        if(!Process.isNullOrEmpty(Role))     {
        	sql.append(" AND role.ROLE_ID in (" + Role  + ") ");
        }
        sql.append("      AND menu.active = '1' ) SQ ");
        sql.append(" WHERE SQ.SEQ = 1           ");


        Logger.debug(sql.toString());
   	    List<Map<String, String>> data = new ArrayList<>();
			data = jdbcTemplate.query(sql.toString(), new PreparedStatementSetter() {
             @Override
             public void setValues(PreparedStatement ps) throws SQLException {
            	 int i = 1;
             }
         }, new ListRptNameMapper());

        return data;
    }


	public List<Map<String,String>> listFieldName(final String rptId){
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT ");
        sql.append(" dtl.SEQ_NO ");
        sql.append(",dtl.COLUMN_NAME ");
        sql.append(",dtl.LABEL_COLUMN ");
        sql.append(",dtl.DATA_TYPE  ");
        sql.append(",dtl.SEARCH_CRIT  ");
        sql.append(" FROM dbo._GEN_RPT_DTL AS dtl ");
        sql.append(" WHERE dtl.RPT_ID = ? ORDER BY dtl.SEQ_NO ASC ");
        List<Map<String,String>> data = jdbcTemplate.query(sql.toString(),
            new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {
                    ps.setString(1, rptId);
                }
            },
            new ResultSetExtractor<List<Map<String,String>>>() {
                public List<Map<String,String>> extractData(ResultSet rs) throws SQLException {
                    ResultSetMetaData rsmd = rs.getMetaData();
                    List<String> columnName = new ArrayList<String>();
                    int columnCount = rsmd.getColumnCount();
                    for(int i = 0; i < columnCount ; i++){
                    	columnName.add(rsmd.getColumnName(i+1));
                    }
                    List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                    Map<String,String> m = new HashMap<String,String>();
                    while (rs.next()) {
                        m = new HashMap<String,String>();
                        for(int i = 0; i < columnCount ; i++){
                        	m.put(columnName.get(i), rs.getString(i+1));
                        }
                        l.add(m);
                    }
                    return  l;
                };
            }
        );
        return data;
    }

	

}