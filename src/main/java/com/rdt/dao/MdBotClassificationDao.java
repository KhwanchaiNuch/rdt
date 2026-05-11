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
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.rdt.mapper.MdBotClassificationMapper;
import com.rdt.model.MdBotClassification;
import com.rdt.service.Process;

@Repository
@Transactional
public class MdBotClassificationDao implements Datasource{
    private JdbcTemplate jdbcTemplateObject;
    private String clsId = "";
    private String dts = "";
    private String orgTp = "";

    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplateObject = new JdbcTemplate(ds);
    }

    public Map<String, String> getKeyData() {
        String sql = "select "
                + "coalesce(cls_id,'')+'|'+"
                + "coalesce(cls_code,'')"
                + " as k,"
                + "description as v "
                + "from dbo.MD_BOT_Classification where dts = 'DMS' and start_dte < end_dte order by cls_code";
        Map<String, String> data = jdbcTemplateObject.query(sql,new ResultSetExtractor<Map<String, String>>() {
            public Map<String, String> extractData(ResultSet rs) throws SQLException {
                Map<String, String> map = new HashMap<String, String>();
                while (rs.next()) {
                    String k = rs.getString("k");
                    String v = rs.getString("v");
                    map.put(k, v);
                }
                return map;
            };
        });
        return data;
    }

    public List<Map<String,String>> getKeyDataPeriod() {
        String sql = "select "
                + " coalesce(cls_id,'')+'|' as i"
                + " ,coalesce(cls_code,'') as c "
                + " ,description as d"
                + " ,convert(nvarchar(MAX), start_dte, 103)+'-'+convert(nvarchar(MAX), end_dte, 103) as t"
                + " from dbo.MD_BOT_Classification "
                + " where dts = 'DMS' and start_dte < end_dte "
                + " order by i,start_dte,c";
        List<Map<String,String>> data = jdbcTemplateObject.query(sql,new ResultSetExtractor<List<Map<String,String>>>() {
            public List<Map<String,String>> extractData(ResultSet rs) throws SQLException {
                List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                Map<String, String> m = new HashMap<String, String>();
                ResultSetMetaData rsmd = rs.getMetaData();
                int columnCount = rsmd.getColumnCount();
                while (rs.next()) {
                    m = new HashMap<String, String>();
                    for(int i = 1 ; i <= columnCount ; i++){
                        String val = rs.getString(i);
                        m.put(rsmd.getColumnName(i),val);
                    }
                    l.add(m);
                }
                return l;
            };
        });
        return data;
    }

    public List<MdBotClassification> list(String by){
        setCode(by);
        String sql = "SELECT dbo.MD_BOT_Classification.* "
                + "FROM dbo.MD_BOT_Classification "
                + "WHERE dbo.MD_BOT_Classification.cls_id " + clsId + " "
                + "AND dbo.MD_BOT_Classification.dts " + dts + " "
                + "AND dbo.MD_BOT_Classification.org_tp " + orgTp;
        List<MdBotClassification> data = jdbcTemplateObject.query(sql, new MdBotClassificationMapper());
        return data;
    }

    private void setCode(String by){
        if(by.equals("arr_type")){
            clsId = "= '005'";
            dts = "= 'FXA'";
            orgTp = "is null";
        }else if(by.equals("ip_type")){
            clsId = "= '099'";
            dts = "is null";
            orgTp = "is null";
        }else if(by.equals("leg_type")){
            clsId = "= '062'";
            dts = "is null";
            orgTp = "is null";
        }else if(by.equals("setup_type")){
            clsId = "= '087'";
            dts = "is null";
            orgTp = "is null";
        }else if(by.equals("purpose_code")){
            clsId = "= '097'";
            dts = "is null";
            orgTp = "is null";
        }else if(by.equals("obj_type")){
            clsId = "= '068'";
            dts = "is null";
            orgTp = "is null";
        }
    }

	public List<MdBotClassification> getListByClsId(final String clsId) {
		String sql = "SELECT * FROM MD_BOT_Classification WHERE dts = 'DMS' AND cls_id = ?";
		List<MdBotClassification> data = jdbcTemplateObject.query(sql, new PreparedStatementSetter() {
	        @Override
	        public void setValues(PreparedStatement ps) throws SQLException {
	        	ps.setString(1, clsId);
	        }
	    }, new MdBotClassificationMapper());
		return data;
	}

	
	public List<Map<String,String>> getKeyDataPeriodAMLO() {
        String sql = "select  "
        		+ "coalesce(type,'')+'|' as i "
        		+ ",coalesce(bot_code,'') as c  "
        		+ ",description as d "
        		+ ",convert(nvarchar(MAX), start_dte, 103)+'-'+convert(nvarchar(MAX), end_dte, 103) as t "
        		+ "from dbo.AMLO_Mapping_Code  "
        		+ "where start_dte < end_dte  "
        		+ "order by i,start_dte,c ";
        List<Map<String,String>> data = jdbcTemplateObject.query(sql,new ResultSetExtractor<List<Map<String,String>>>() {
            public List<Map<String,String>> extractData(ResultSet rs) throws SQLException {
                List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                Map<String, String> m = new HashMap<String, String>();
                ResultSetMetaData rsmd = rs.getMetaData();
                int columnCount = rsmd.getColumnCount();
                while (rs.next()) {
                    m = new HashMap<String, String>();
                    for(int i = 1 ; i <= columnCount ; i++){
                        String val = rs.getString(i);
                        m.put(rsmd.getColumnName(i),val);
                    }
                    l.add(m);
                }
                return l;
            };
        });
        return data;
    }

}
