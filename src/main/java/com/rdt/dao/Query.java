package com.rdt.dao;

import java.lang.reflect.Field;
import java.math.BigDecimal;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.sql.Types;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.sql.Connection;

import javax.sql.DataSource;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.transaction.annotation.Transactional;

import com.rdt.service.Action;
import com.rdt.service.Logger;
import com.rdt.service.Process;

public class Query {



    private JdbcTemplate jdbcTemplate;

    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }

	private final String INSERT = "insert";
	private final String UPDATE = "update";

    public Map<String, List<Map<String,String>>> columnList(PreparedStatementSetter pss, String sql){
        Map<String, List<Map<String,String>>> data = jdbcTemplate.query(sql,pss,
            new ResultSetExtractor<Map<String, List<Map<String,String>>>>() {
                public Map<String, List<Map<String,String>>> extractData(ResultSet rs) throws SQLException {
                    ResultSetMetaData rsmd = rs.getMetaData();
                    Map<String, List<Map<String,String>>> map = new HashMap<String, List<Map<String,String>>>();
                    List<Map<String,String>> lh = new ArrayList<Map<String,String>>();
                    Map<String,String> mh = new HashMap<String,String>();
                    List<Map<String,String>> lht = new ArrayList<Map<String,String>>();
                    Map<String,String> mht = new HashMap<String,String>();
                    int columnCount = rsmd.getColumnCount();
                    for(int i = 1 ; i <= columnCount ; i++){
                        mh.put(String.valueOf(i), rsmd.getColumnName(i));
                        mht.put(String.valueOf(i), rsmd.getColumnTypeName(i));
                    }
                    lh.add(mh);
                    lht.add(mht);
                    List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                    Map<String,String> m = new HashMap<String,String>();
                    while (rs.next()) {
                        m = new HashMap<String,String>();
                        for(int i = 1 ; i <= columnCount ; i++){
                            m.put(String.valueOf(i), rs.getString(i));
                        }
                        l.add(m);
                    }
                    map.put("HEADER", lh);
                    map.put("HEADER_TYPE", lht);
                    map.put("DATA", l);
                    return map;
                };
            }
        );
        return data;
    }

    public List<Map<String,String>> getColumnOption(final String table){
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT ");
        sql.append(" c.name as fieldName, ");
        sql.append(" t.name as type, ");
        sql.append(" (case when t.name='decimal' then c.precision else c.max_length end) as length, ");
        sql.append(" c.scale as scale ");
        sql.append(" FROM SYS.COLUMNS c ");
        sql.append(" JOIN SYS.TYPES t ON(c.user_type_id=t.user_type_id) ");
        sql.append(" WHERE c.object_id = object_id('dbo."+table+"') ");
        List<Map<String,String>> data = jdbcTemplate.query(sql.toString(),
            new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {}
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
//                            if(columnName.get(i).equals("fieldName"))
//                            {
//                                m.put(columnName.get(i) ,Process.convertFieldDBtoDisplay(rs.getString(i+1)) );
//                            }
//                            else
//                            {
                                m.put(columnName.get(i) , rs.getString(i+1));
//                            }
                        }
                        l.add(m);
                    }
                    return  l;
                };
            }
        );
        return data;
    }

    public Map<String,String> getMetaData(String tableName){

        String sql = "select * from INFORMATION_SCHEMA.COLUMNS where TABLE_NAME = '"+tableName+"'";

            Map<String,String> data = jdbcTemplate.query(sql.toString(),
                    new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {

                }
            },
            new ResultSetExtractor<Map<String,String>>() {
                public Map<String,String> extractData(ResultSet rs) throws SQLException {
                    Map<String,String> m = new HashMap<String,String>();
                    while (rs.next()) {
                        m.put(rs.getString("COLUMN_NAME"),rs.getString("DATA_TYPE"));
                    }
                    return m;
                };
            }
            );
            return data;
    }

    public Map<String,String> getMetaDataMaxLength(String tableName){

        String sql = "select * from INFORMATION_SCHEMA.COLUMNS where TABLE_NAME = '"+tableName+"'";

            Map<String,String> data = jdbcTemplate.query(sql.toString(),
                    new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {

                }
            },
            new ResultSetExtractor<Map<String,String>>() {
                public Map<String,String> extractData(ResultSet rs) throws SQLException {
                    Map<String,String> m = new HashMap<String,String>();
                    while (rs.next()) {
                        m.put(rs.getString("COLUMN_NAME"),rs.getString("CHARACTER_MAXIMUM_LENGTH"));
                    }
                    return m;
                };
            }
            );
            return data;
    }

    public List<Map<String,String>> getMetaDataMore(String tableName){

        String sql = "select * from INFORMATION_SCHEMA.COLUMNS where TABLE_NAME = '"+tableName+"'";

        PreparedStatementSetter pss=  new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {

            }
        };
        return list(pss, sql);
    }

	public Object infoDetailFieldDefault(String table) {

	    	Map<String,String> map = getMetaData(table);
	       	Map<String,String> RESULT_FIELD =new HashMap<String,String>();
	       for(Entry<String, String> m : map.entrySet()){
	    	   RESULT_FIELD.put(m.getKey(), null);
	       }
	       return RESULT_FIELD;
	}

    public List<Map<String,String>> list(final List<String> params, final String sql){
        PreparedStatementSetter pss=  new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                int i = 1;
                for(String v : params){
                    ps.setString(i, v);
                    i++;
                }
            }
        };
        return list(pss, sql);
    }

	public List<Map<String,String>> list(String sql){
        return list(new PreparedStatementSetter() {
			@Override
			public void setValues(PreparedStatement arg0) throws SQLException {

			}
		}, sql);
    }

	@Transactional
	public List<Map<String,String>> list(PreparedStatementSetter pss, String sql){
        List<Map<String,String>> data = jdbcTemplate.query(sql, pss, new ResultSetExtractor<List<Map<String,String>>>() {
			public List<Map<String,String>> extractData(ResultSet rs) throws SQLException {
            	List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                Map<String, String> m = new HashMap<String, String>();
                ResultSetMetaData rsmd = rs.getMetaData();
                int columnCount = rsmd.getColumnCount();
                while (rs.next()) {
                	m = new HashMap<String, String>();
                    for(int i = 1 ; i <= columnCount ; i++){
                    	String val = rs.getString(i);
                    	if(val != null){
	                    	if(rsmd.getColumnName(i).toLowerCase().indexOf("date") > 0 || rsmd.getColumnName(i).toLowerCase().indexOf("dte") > 0 || rsmd.getColumnName(i).toLowerCase().indexOf("expire") > 0 || rsmd.getColumnName(i).toLowerCase().indexOf("PCS_DT") > 0){
	                    		/*String[] valSplit = val.split("-");
	                    		if(valSplit.length == 3)
	                    			val = valSplit[2]+"/"+valSplit[1]+"/"+valSplit[0];*///error and bug

	                    		val = Process.toDateDisplayFormat(val);
	                    	}
                    	}
                    	if(val == null) {val = "";}
                    	m.put(rsmd.getColumnName(i),val);
                    }
                    l.add(m);
                }
                return l;
            };
        });
        return data;
    }

    public int insert(final Map<String,String> obj,String tableName){
        final Map<String,String> meta = getMetaData(tableName);
        Logger.debug("Query.insert meta:"+meta+";");
        Logger.debug("Query.insert obj:"+obj+";");
//        System.out.println("Query.insert meta:"+meta+";");
//        System.out.println("Query.insert obj:"+obj+";");
//        System.out.println("meta.size():"+meta.size()+";");
//        System.out.println("obj.entrySet():"+obj.entrySet().size()+";");
        String sqlStr = "INSERT dbo."+tableName+"(";
        String sqlVal = "VALUES(";
        int i = 0;
        for(Map.Entry<String, String> m : obj.entrySet()){
//        	System.out.println("m.getKey() >> "+m.getKey());
            if(meta.get(m.getKey()) != null){
                sqlStr += m.getKey();
                sqlVal += "?";
                if(i != obj.size()-1){
                    sqlStr += ",";
                    sqlVal += ",";
                }else{
                    sqlStr += ")";
                    sqlVal += ")";
                }
            }
            i++;
        }
        if(sqlStr.endsWith(",")){
        	sqlStr = sqlStr.substring(0, sqlStr.length()-1) + ")";
        	sqlVal = sqlVal.substring(0, sqlVal.length()-1) + ")";
        }else if(!sqlStr.endsWith(")")){
        	sqlStr += ")";
        	sqlVal += ")";
        }
        String sql = sqlStr+sqlVal;
        
        System.out.println("sql add : "+sql);
        int result = execute(sql, obj, tableName, INSERT);
        System.out.println("result add : "+result);

        return result;
    }

    public int insertByValue(final Map<String,String> obj,String tableName){
        final Map<String,String> meta = getMetaData(tableName);
        String sqlStr = "INSERT dbo."+tableName+"(";
        String sqlVal = "VALUES(";
        int i = 0;
        int count =0;
        for(Map.Entry<String, String> m : obj.entrySet()){
        	if(meta.get(m.getKey()) != null)
        	{
        		count++;
        	}
        }
        for(Map.Entry<String, String> m : obj.entrySet()){
            if(meta.get(m.getKey()) != null){
                sqlStr += m.getKey();
                sqlVal += "'"+m.getValue()+"'";
                if(i != count-1){
                    sqlStr += ",";
                    sqlVal += ",";
                }else{
                    sqlStr += ") ";
                    sqlVal += ") ";
                }
                i++;
            }
        }
        String sql = sqlStr+sqlVal;

        int result = update(sql);//execute(sql, obj, tableName, INSERT);

        return result;
    }
    public String getSQLupdate(final Map<String,String> obj,String tableName){
        final Map<String,String> meta = getMetaData(tableName);
        /*String sqlStr = "UPDATE dbo."+tableName+" SET ";
        int i = 0;
        for(Map.Entry<String, String> m : obj.entrySet()){
            if(meta.get(m.getKey()) != null){
            	 if(i != 0){
 	                sqlStr += ",";
 	            }
	            sqlStr += m.getKey();
	            sqlStr += "=?";

	            i++;
            }
        }
        sqlStr += " WHERE objid = ?";*/
        String sqlStr = "UPDATE dbo."+tableName+" ";
        String sqlVal = " SET ";
        int i = 0;
        int count =0;
        for(Map.Entry<String, String> m : obj.entrySet()){
        	if(meta.get(m.getKey()) != null)
        	{
        		count++;
        	}
        }
        String value="";
        for(Map.Entry<String, String> m : obj.entrySet()){
            if(meta.get(m.getKey()) != null){
            	sqlVal += m.getKey();
                if(m.getValue() == null)
                	sqlVal += "=null";
                else
                {
                	value=m.getValue();
                	if(("date,datetime").indexOf(meta.get(m.getKey()).toLowerCase())>=0){
                        value ="='"+Process.toDateSqlFormat(value)+"'";
                    }
                	else if(meta.get(m.getKey()).toLowerCase().contains("decimal")){
                		value ="='"+new BigDecimal(value)+"'";
                    }
                	else{
                		value ="='"+value+"'";
                    }
                	sqlVal +=value ;
                }
                if(i != count-1){
                    sqlVal += ",";
                }
                i++;
            }
        }
        String sql = sqlStr+sqlVal;
        return sql;
    }
    public String getSQLinsert(final Map<String,String> obj,String tableName){
        final Map<String,String> meta = getMetaData(tableName);
        String sqlStr = "INSERT dbo."+tableName+"(";
        String sqlVal = "VALUES(";
        int i = 0;
        int count =0;
        for(Map.Entry<String, String> m : obj.entrySet()){
        	if(meta.get(m.getKey()) != null)
        	{
        		count++;
        	}
        }
        String value="";
        for(Map.Entry<String, String> m : obj.entrySet()){
            if(meta.get(m.getKey()) != null){
                sqlStr += m.getKey();
                if(m.getValue() == null)
                	sqlVal += "null";
                else
                {
                	value=m.getValue();
                	if(("date,datetime").indexOf(meta.get(m.getKey()).toLowerCase())>=0){
                        value ="'"+Process.toDateSqlFormat(value)+"'";
                    }
                	else if(meta.get(m.getKey()).toLowerCase().contains("decimal")){
                		value ="'"+new BigDecimal(value)+"'";
                    }
                	else{
                		value ="'"+value+"'";
                    }
                	sqlVal +=value ;
                }
                if(i != count-1){
                    sqlStr += ",";
                    sqlVal += ",";
                }else{
                    sqlStr += ") ";
                    sqlVal += ") ";
                }
                i++;
            }
        }
        String sql = sqlStr+sqlVal;
        return sql;
    }

    @SuppressWarnings("rawtypes")
    public int insert(final Object obj){
        Class c = obj.getClass();
    	String sqlStr = "INSERT INTO "+c.getSimpleName()+"(";
    	String sqlVal = "VALUES(";
        final Field[] fields = c.getDeclaredFields();
        for (int i = 0; i < fields.length; i++) {
            String columnName = fields[i].getName() ;
        	sqlStr += columnName;
            sqlVal += "?";
            if(i != fields.length-1){
                sqlStr += ",";
                sqlVal += ",";
            }else{
                sqlStr += ") ";
                sqlVal += ") ";
            }
        }
        String sql = sqlStr+sqlVal;

        int result = execute(sql, obj, INSERT, new ArrayList<String>());

        return result;
    }

    @SuppressWarnings("rawtypes")
    public int insertAll(final String tableName, final List list){
    	String sqlStr = "INSERT INTO "+tableName+"(";
    	String sqlVal = "VALUES ";
    	boolean setHeader = false;
    	int j = 0;
    	for(Object obj : list){
	        Class c = obj.getClass();
	        final Field[] fields = c.getDeclaredFields();
	        sqlVal += "(";
	        for (int i = 0; i < fields.length; i++) {
	            String columnName = fields[i].getName() ;
	            if(setHeader == false) sqlStr += columnName;
	            sqlVal += "?";
	            if(i != fields.length-1){
	            	if(setHeader == false) sqlStr += ",";
	                sqlVal += ",";
	            }else{
	            	if(setHeader == false) sqlStr += ") ";
	                sqlVal += ")";
	            }
	        }
	        setHeader = true;
	        if(j != list.size()-1) sqlVal += ", ";
	        j++;
    	}

        String sql = sqlStr+sqlVal;

        int result = executeAll(sql, list);

        return result;
    }

    public int update(final Map<String,String> obj,String tableName){
    	final Map<String,String> meta = getMetaData(tableName);
        String sqlStr = "UPDATE dbo."+tableName+" SET ";
        int i = 0;
        for(Map.Entry<String, String> m : obj.entrySet()){
            if(meta.get(m.getKey()) != null){
            	 if(i != 0){
 	                sqlStr += ",";
 	            }
	            sqlStr += m.getKey();
	            sqlStr += "=?";
	            i++;
            }
        }
        sqlStr += " WHERE objid = ?";
        String sql = sqlStr;
        int result = execute(sql, obj, tableName, UPDATE);

        return result;
    }
    public int updateUser(final Map<String,String> obj,String tableName){
    	final Map<String,String> meta = getMetaData(tableName);
        String sqlStr = "UPDATE dbo."+tableName+" SET ";
        int i = 0;
        for(Map.Entry<String, String> m : obj.entrySet()){
            if(meta.get(m.getKey()) != null){
            	 if(i != 0){
 	                sqlStr += ",";
 	            }
	            sqlStr += m.getKey();
	            sqlStr += "=?";
	            i++;
            }
        }
        sqlStr += " WHERE userid = ?";
        String sql = sqlStr;
        int result = execute(sql, obj, tableName, UPDATE);

        return result;
    }
	public int updateByKey(Map<String, String> obj, String tableName, String key) {
    	final Map<String,String> meta = getMetaData(tableName);
        String sqlStr = "UPDATE dbo."+tableName+" SET ";
        int i = 0;
        for(Map.Entry<String, String> m : obj.entrySet()){
            if(meta.get(m.getKey()) != null){
            	if(i != 0){
 	                sqlStr += ",";
 	            }
	            sqlStr += m.getKey();
	            sqlStr += "=?";
	            i++;
            }
        }
        sqlStr += " WHERE "+key+" = ?";
        String sql = sqlStr;
        
        System.out.println("sql update : "+sql);
  
        int result = executeBykey(sql, obj, tableName, "updateByKey",key);
        System.out.println("obj update : "+obj);
        System.out.println("result update : "+result);
        return result;
    }


    public int update(String sql){

        try{
     	   jdbcTemplate.update(sql, new PreparedStatementSetter(){
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {
                }
            });
            return 1;
        }catch(Exception err)
        {
     	   return 0;
        }

     }

    public int deleteRecord(String sql, String mainObjId){
    	   int rows = 0;
    	   Object[] params = { mainObjId };
    	   System.out.println("params : "+params);
    	   String strArray[] = sql.split("\n");
    	   for(int i=1; i < strArray.length; i++){
   			 System.out.println("strArray : "+strArray[i]);
   		     rows = jdbcTemplate.update(strArray[i]);
   			}
    	   System.out.println("rows : "+rows);
          return rows;
    }
//    @SuppressWarnings("rawtypes")
    public int update(final Object obj, final String fieldName, final String fieldValue){
//        Class c = obj.getClass();
//    	String sqlStr = "UPDATE "+c.getSimpleName()+" SET ";
//        final Field[] fields = c.getDeclaredFields();
//        for (int i = 0; i < fields.length; i++) {
//        	String columnName = fields[i].getName() ;
//        	sqlStr += columnName;
//        	sqlStr += "=?";
//        	if(i != fields.length-1){
//        		sqlStr += ",";
//        	}
//        }
//        sqlStr += " WHERE "+fieldName+" = ?";
//        String sql = sqlStr;

//        int result = execute(jdbcTemplate, sql, obj, UPDATE, fieldValue);

    	List<String> fieldNames = new ArrayList<String>();
    	List<String> fieldValues = new ArrayList<String>();
    	fieldNames.add(fieldName);
    	fieldValues.add(fieldValue);
        return update(obj,fieldNames,fieldValues);
//        return result;
    }

    @SuppressWarnings("rawtypes")
    public int update(final Object obj, final List<String> fieldNames, final List<String> fieldValues){
        Class c = obj.getClass();
    	String sqlStr = "UPDATE "+c.getSimpleName()+" SET ";
        final Field[] fields = c.getDeclaredFields();
        for (int i = 0; i < fields.length; i++) {
//            try {
//                boolean go = true;
//            	fields[i].setAccessible(true);
            	String columnName = fields[i].getName() ;
//				Object value = fields[i].get(obj);
//                if (value != null) {
//                	if(value.getClass() == java.lang.Integer.class)
//                        if(Integer.parseInt(value.toString()) == 0)
//                        	go = false;
//                    if(go){
			        	sqlStr += columnName;
			            sqlStr += "=?";
			            if(i != fields.length-1){
			                sqlStr += ",";
			            }
//                    }
//                }
//			} catch (IllegalArgumentException | IllegalAccessException e) {
//				e.printStackTrace();
//			}
        }
        sqlStr += " WHERE 1=1 ";
        for(String f : fieldNames){
        	sqlStr += "AND "+f+" = ? ";
        }
        String sql = sqlStr;

        int result = execute(sql, obj, UPDATE, fieldValues);

        return result;
    }

    public int count(PreparedStatementSetter pss,String tableName,String where){
    	String sql = "SELECT COUNT(*) AS C FROM "+tableName+" "+where;
    	int result = jdbcTemplate.query(sql,pss,new ResultSetExtractor<Integer>(){
			@Override
			public Integer extractData(ResultSet rs) throws SQLException{
				int c = 0;
				while(rs.next())
					c = rs.getInt("C");
				return c;
			}
    	});
		return result;
    }

    public int count(final List<String> params, final String tableName,final String where){
        PreparedStatementSetter pss=  new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                int i = 1;
                for(String v : params){
                    ps.setString(i, v);
                    i++;
                }
            }
        };
        return count(pss, tableName, where);
    }

    public int countAll(String tableName){
    	String sql = "SELECT COUNT(*) AS C FROM "+tableName;
    	int result = jdbcTemplate.query(sql,new ResultSetExtractor<Integer>(){
			@Override
			public Integer extractData(ResultSet rs) throws SQLException{
				int c = 0;
				while(rs.next())
					c = rs.getInt("C");
				return c;
			}
    	});
		return result;
    }

    public int delete(final String tableName,final String fieldName,final String fieldValue){
    	String sql = "DELETE FROM "+tableName+" WHERE "+fieldName+" = ?";
    	int result = jdbcTemplate.update(sql,new PreparedStatementSetter() {
    		@Override
    		public void setValues(PreparedStatement ps) throws SQLException {
    			ps.setString(1, fieldValue);
    		}
    	});
    	return result;
    }

    public int delete(final String tableName,final Map<String,String> where){
        String sql = "DELETE FROM "+tableName+" WHERE ";
        String conditions = "";
        int i = 1;
        for(Map.Entry<String, String> m : where.entrySet()){
            conditions += " "+m.getKey()+" = ? ";
            if(i<where.size())
                conditions += " and ";
        }
        sql += conditions;
        //System.out.println("Query.delete() = " + sql);
        int result = jdbcTemplate.update(sql,new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                int j = 1;
                for(Map.Entry<String, String> m : where.entrySet()){
                    ps.setString(j, m.getValue());
                    j++;
                }
            }
        });
        return result;
    }
    @Transactional
    public int execute(final String sql, final Map<String,String> data, final String tableName, final String t){
        final Map<String,String> meta = getMetaData(tableName);
        int result = jdbcTemplate.update(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                int i = 0;
                for(Map.Entry<String, String> m : data.entrySet()){
                    if(meta.get(m.getKey()) != null){
                    	String type = meta.get(m.getKey());
	                    String value = m.getValue();


	                    if(!Process.isNullOrEmpty(value)){
	                    	if(("date,datetime").indexOf(type)>=0){
	                            ps.setString(i+1, Process.toDateSqlFormat(value));
	                        }
                             if(("varchar").indexOf(type)>=0){
                                 ps.setString(i+1, value);
                             }
	                        if(type.contains("decimal")){
	                            ps.setBigDecimal(i+1, new BigDecimal(value));
	                        }
	                        if(type.contains("int")){
	                            ps.setInt(i+1, Integer.parseInt(value));
	                        }
	                        if(("nvarchar").indexOf(type)>=0){
	                        	 ps.setString(i+1, value);
	                        }
	                    }else{
	                    	if(("date,datetime").indexOf(type)>=0){
	                            ps.setString(i+1, null);
	                        }else{
	                        	 ps.setNull(i+1, java.sql.Types.NULL);
	                        }
	                    }
//	                    if(i==meta.size()-1){
//	                        if(t.equals("update")){
//	                            String objid = data.get("OBJID");
//	                            ps.setString(i+2, objid);
//	                        }
//	                    }
	                    i++;
                    }
                }
                if(t.equals("update")){
                    String objid = data.get("OBJID");
                    ps.setString(i+1, objid);
                }
                if(t.equals("updateByKey")){
                	String objid = data.get("OBJID");
                }
            }
        });
        return result;
    }
    @Transactional
    public int executeBykey(final String sql, final Map<String,String> data, final String tableName, final String t ,final String key){
        final Map<String,String> meta = getMetaData(tableName);
        int result = jdbcTemplate.update(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
                int i = 0;
                for(Map.Entry<String, String> m : data.entrySet()){
                    if(meta.get(m.getKey()) != null){
                    	String type = meta.get(m.getKey());
	                    String value = m.getValue();


	                    if(!Process.isNullOrEmpty(value)){
	                    	if(("date,datetime").indexOf(type)>=0){
	                            ps.setString(i+1, Process.toDateSqlFormat(value));
	                        }
                             if(("varchar").indexOf(type)>=0){
                                 ps.setString(i+1, value);
                             }
	                        if(type.contains("decimal")){
	                            ps.setBigDecimal(i+1, new BigDecimal(value));
	                        }
	                        if(type.contains("int")){
	                            ps.setInt(i+1, Integer.parseInt(value));
	                        }
	                        if(("nvarchar").indexOf(type)>=0){
	                        	 ps.setString(i+1, value);
	                        }
	                    }else{
	                    	if(("date,datetime").indexOf(type)>=0){
	                            ps.setString(i+1, null);
	                        }else{
	                        	 ps.setNull(i+1, java.sql.Types.NULL);
	                        }
	                    }
//	                    if(i==meta.size()-1){
//	                        if(t.equals("update")){
//	                            String objid = data.get("OBJID");
//	                            ps.setString(i+2, objid);
//	                        }
//	                    }
	                    i++;
                    }
                }
                if(t.equals("updateByKey")){
                	String keyV = data.get(key);
                	 ps.setString(i+1, keyV);
                }
            }
        });
        return result;
    }
	@SuppressWarnings("rawtypes")
	@Transactional
    private int execute(final String sql, final Object obj, final String type, final List<String> vals){
        Class c = obj.getClass();
        final Field[] fields = c.getDeclaredFields();
        int result = -1;
//        if(type.equals(INSERT)){
	        result = jdbcTemplate.update(sql, new PreparedStatementSetter() {
	            @Override
	            public void setValues(PreparedStatement ps) throws SQLException {
	                for (int i = 0; i < fields.length; i++) {
	                    fields[i].setAccessible(true);
	                    try {
	                        Object value = fields[i].get(obj);
	                        if (value != null) {
	                            if (value.getClass() == java.lang.String.class) {
	                            	if(value.toString().equals(""))
	                            		ps.setNull(i+1, java.sql.Types.NULL);
	                            	else
	                            		ps.setString(i+1, value.toString());
	                            }else if(value.getClass() == java.math.BigDecimal.class){
	                                ps.setBigDecimal(i+1, new BigDecimal(value.toString()));
	                            }else if(value.getClass() == java.lang.Integer.class){
	                                ps.setInt(i+1, Integer.parseInt(value.toString()));
	                            }else if(value.getClass() == java.lang.Double.class){
	                                ps.setDouble(i+1, Double.parseDouble(value.toString()));
	                            }
	                        }else{
	                            ps.setNull(i+1, java.sql.Types.NULL);
	                        }
	                    } catch (IllegalArgumentException | IllegalAccessException e) {
	                        e.printStackTrace();
	                    }
	                    if(type.equals(UPDATE)){
		                    if(i==fields.length-1){
		                    	int x=i+2;
		                        for(String v : vals){
		                        	ps.setString(x, v);
		                        	x++;
		                        }
		                    }
	                    }
	                }
	            }
	        });
//        }
//        else{
//        	result = jdbcTemplate.update(sql, new PreparedStatementSetter() {
//	            @Override
//	            public void setValues(PreparedStatement ps) throws SQLException {
//	            	int x = 1;
//	                for (int i = 0; i < fields.length; i++) {
//	                    fields[i].setAccessible(true);
//	                    try {
//	                        Object value = fields[i].get(obj);
//	                        if (value != null) {
//	                            if (value.getClass() == java.lang.String.class) {
//	                            	if(!value.toString().equals("")){
//	                            		ps.setString(x, value.toString());
//	            	                    x++;
//	                            	}
//	                            }else if(value.getClass() == java.math.BigDecimal.class){
//	                            	if(new BigDecimal(value.toString()) != new BigDecimal("0")){
//		                                ps.setBigDecimal(x, new BigDecimal(value.toString()));
//		        	                    x++;
//	                            	}
//	                            }else if(value.getClass() == java.lang.Integer.class){
//	                            	if(Integer.parseInt(value.toString()) != 0){
//		                                ps.setInt(x, Integer.parseInt(value.toString()));
//		        	                    x++;
//	                            	}
//	                            }else if(value.getClass() == java.lang.Double.class){
//	                            	if(Double.parseDouble(value.toString()) != 0){
//		                                ps.setDouble(x, Double.parseDouble(value.toString()));
//		        	                    x++;
//	                            	}
//	                            }
//	                        }
//	                    } catch (IllegalArgumentException | IllegalAccessException e) {
//	                        e.printStackTrace();
//	                    }
//	                    if(i==fields.length-1){
//	                        for(String v : vals){
//	                        	ps.setString(x, v);
//	                        	x++;
//	                        }
//	                    }
//	                }
//	            }
//	        });
//        }
        return result;
    }
	@Transactional
    public String execute(final String sql){
        String msg = "";
        try{
            jdbcTemplate.execute(sql);
        }catch(Exception e){
            msg = e.getMessage();
        }
        return msg;
    }

	@SuppressWarnings("rawtypes")
	@Transactional
    private int executeAll(final String sql, final List list){
        int result = jdbcTemplate.update(sql, new PreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps) throws SQLException {
            	int j = 0;
            	for(Object obj : list){
	                Class c = obj.getClass();
	                final Field[] fields = c.getDeclaredFields();
	                for (int i = 0; i < fields.length; i++) {
	                    fields[i].setAccessible(true);
	                    try {
	                        Object value = fields[i].get(obj);
	                        if (value != null) {
	                            if (value.getClass() == java.lang.String.class) {
	                            	if(value.toString().equals(""))
	                            		ps.setNull(j+1, java.sql.Types.NULL);
	                            	else
	                                ps.setString(j+1, value.toString());
	                            }else if(value.getClass() == java.math.BigDecimal.class){
	                                ps.setBigDecimal(j+1, new BigDecimal(value.toString()));
	                            }else if(value.getClass() == java.lang.Integer.class){
	                                ps.setInt(j+1, Integer.parseInt(value.toString()));
	                            }else if(value.getClass() == java.lang.Double.class){
	                                ps.setDouble(j+1, Double.parseDouble(value.toString()));
	                            }
	                        }else{
	                            ps.setNull(j+1, java.sql.Types.NULL);
	                        }
	                    } catch (IllegalArgumentException | IllegalAccessException e) {
	                        e.printStackTrace();
	                    }
	                    j++;
	                }


            	}
            }
        });
        return result;
    }


	

}
