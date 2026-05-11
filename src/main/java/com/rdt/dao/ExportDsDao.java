package com.rdt.dao;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;

import javax.sql.DataSource;

import org.json.simple.JSONObject;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.PreparedStatementSetter;
import org.springframework.jdbc.core.ResultSetExtractor;

import com.rdt.service.Logger;
import com.rdt.service.MdWebShowFieldGroupService;
import com.rdt.service.Process;

public class ExportDsDao implements Datasource{
    private JdbcTemplate jdbcTemplate;

    @Override
    public void setDataSource(DataSource ds) {
        this.jdbcTemplate = new JdbcTemplate(ds);
    }

    public List<String> listDeptCode(final String viewName, final String dsDate){
        StringBuilder sql = new StringBuilder();
        sql.append("select distinct([Dept Code]) from "+viewName+" ");
        sql.append("where [Data Set Date] = ? ");
        List<String> result = jdbcTemplate.query(sql.toString(),
                new PreparedStatementSetter() {
                    @Override
                    public void setValues(PreparedStatement ps) throws SQLException {
                        ps.setString(1, dsDate);
                    }
                },
                new ResultSetExtractor<List<String>>() {
                    public List<String> extractData(ResultSet rs) throws SQLException {
                        List<String> result = new ArrayList<String>();
                        while (rs.next()) {
                            result.add(rs.getString(1));
                        }
                        return result;
                    };
                }
            );
        return result;
    }

    public int chkData(final String viewName, final String dsDate){
        StringBuilder sql = new StringBuilder();
        sql.append("select top 1 [Data Set Date] from "+viewName+" ");
        sql.append("where [Data Set Date] = ? ");
        int result = jdbcTemplate.query(sql.toString(),
                new PreparedStatementSetter() {
                    @Override
                    public void setValues(PreparedStatement ps) throws SQLException {
                        ps.setString(1, dsDate);
                    }
                },
                new ResultSetExtractor<Integer>() {
                    public Integer extractData(ResultSet rs) throws SQLException {
                        int size = 0;
                        while (rs.next()) {
                            size++;
                        }
                        return size;
                    };
                }
            );
        return result;
    }

    public Map<String, List<Map<String,String>>> generateDs(final String viewName, final String dsDate, final String deptCode){
        StringBuilder sql = new StringBuilder();
        sql.append("select * from "+viewName+" ");
        sql.append("where [Data Set Date] = ? ");
        if(!Process.isNullOrEmpty(deptCode))
            sql.append("AND [Dept Code] = ? ");

        Map<String, List<Map<String,String>>> data = jdbcTemplate.query(sql.toString(),
            new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {
                    ps.setString(1, dsDate);
                    if(!Process.isNullOrEmpty(deptCode))
                        ps.setString(2, deptCode);
                }
            },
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

    public Map<String, List<Map<String,String>>> generateDs2(final String perm ,final String sqlText,final String sorting, final String condition,final String code){
    	return generateDs2(perm ,sqlText,sorting,condition,code,null);
    }

    public Map<String, List<Map<String,String>>> generateDs2(final String perm , String sqlText,final String sorting, final String condition,final String code,String cmf_field){
    	List<String> perms = new ArrayList<String>();
    	final long start = System.nanoTime();
     	final String temp_cmf_field = cmf_field;
     	StringBuilder sql = new StringBuilder();

		if(perm.indexOf(",") > 0){ perms = Arrays.asList(perm.split(",")); } else { perms.add(perm); }
		final List<String> permList = perms;

    	if(code.length() == 1 || code.contains("NC"))
    	{
    		if(code.contains("NC"))
    		{
    			String dept="";
    			String temp=sqlText;
    			for(int i=0; i<permList.size(); i++){
    				dept+="'"+permList.get(i)+"'";
    				if(i<permList.size()-1)
    				{
    					dept+=",";
    				}
    			}
    			temp=temp.replace("markReplace", "dept_code in("+dept+") ");
    			sql.append(" SELECT addColumn DS.* FROM ("+temp+") AS DS addJoin ");
    		}
    		else
    		sql.append(" SELECT addColumn DS.* FROM ("+sqlText+") AS DS addJoin ");
    	}
    	else if(code.contains("VY"))//for ftx
    	{
    		if(!Process.isNullOrEmpty(cmf_field))
    		{
    			sqlText = sqlText.replace("SELECT", "SELECT addColumn ");
    		}
    		sql.append(sqlText+" AS DS ");
    		String date ;
    		if(condition.contains("BETWEEN")){
    			date = condition.substring(34,44);
    		}else{
    			date = condition.substring(28,38);
    		}
    		JSONObject yearly = new JSONObject();
    		yearly.put("yearly",MdWebShowFieldGroupService.canclTypesFTX2019Mapping(date));
    		if(((ArrayList<Map<String,String>>) yearly.get("yearly")).isEmpty()){

    		}else{
    			sql.append(" LEFT JOIN MD_BOT_Classification cancl ON (cancl.cls_code = DS.[Cancelation Reason Type] and DS.[Data Set Date] BETWEEN cancl.start_dte and cancl.end_dte) ");
    		}
    		sql.append(" addJoin ");

    	}
    	else
    	{
    		sql.append(" SELECT addColumn DS.* FROM ("+sqlText+") AS DS addJoin ");
    	}
    	//sql.append(" WHERE DS.[Data Set Date] IS NOT NULL ");
    	sql.append(" WHERE DS." + sorting + " IS NOT NULL ");
    	//////////// case cmf /////////////////
    	if(Process.isNullOrEmpty(cmf_field))
		{
//    		Logger.debug("--If Process.isNullOrEmpty(cmf_field) true--");
    		String tempSql=sql.toString();
    		tempSql=tempSql.replace("addColumn", "");
    		tempSql=tempSql.replace("addJoin", "");
    		sql = new StringBuilder();
    		sql.append(tempSql);
		}
    	else if(MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals("1"))
    	{
    		Logger.debug("--MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals('1') true--");
    		String tempSql=sql.toString();
    		//tempSql=tempSql.replace("addColumn", " DISTINCT ip.cust_cd,cmf.cmf_nbr,ip.fullname,");  //NUI MOVE IN TO CONDITION
    		if(!cmf_field.toLowerCase().contains("temp_custcode"))
    		{
    			Logger.debug("--!cmf_field.toLowerCase().contains('temp_custcode') true--");
    			tempSql=tempSql.replace("addColumn", " ip.cust_cd,cmf.cmf_nbr,ip.fullname,");
    		   /*tempSql=tempSql.replace("addJoin",
    				"LEFT JOIN MD_CMF_CIF cmf ON cmf.arr_nbr = DS.["+cmf_field+"]\n"+
    				"LEFT JOIN MD_AR_Rel_IP rel ON rel.arr_nbr = DS.["+cmf_field+"]\n"+
    				"LEFT JOIN V_IP_NAME ip on ip.cust_cd=rel.cust_cd and ip.pcs_dte=DS.[Data Set Date]");*/
    		   tempSql=tempSql.replace("addJoin",
       				"\nOUTER APPLY(SELECT top 1 * FROM MD_AR_Rel_IP  WHERE arr_nbr = DS.["+cmf_field+"] and ar_x_ip_typ='010001' ORDER BY cre_dte_tme DESC) as rel\n"+
       				"LEFT JOIN V_IP_NAME ip on ip.cust_cd=rel.cust_cd and ip.pcs_dte=DS.[Data Set Date]\n"+
       				//"LEFT JOIN MD_CMF_CIF cmf ON (cmf.arr_nbr = DS.["+cmf_field+"] and cmf.cif_nbr = ip.cust_cd)" //comment by toon
       				"OUTER APPLY(SELECT top 1 * FROM MD_CMF_CIF cm WHERE cm.arr_nbr = DS.["+cmf_field+"] and cm.cif_nbr = ip.cust_cd ORDER BY cm.cre_dte_tme DESC) as cmf"
    				);
    		}else
    		{
    			Logger.debug("--!cmf_field.toLowerCase().contains('temp_custcode') false--");
    			/*
    			 tempSql=tempSql.replace("addJoin",
    	    				"LEFT JOIN MD_CMF_CIF cmf ON cmf.cif_nbr = DS.["+cmf_field+"]\n"+
    	    				"LEFT JOIN V_IP_NAME ip on ip.cust_cd=DS.["+cmf_field+"] and ip.pcs_dte=DS.[Data Set Date]");
    	    				*/
    			String tempLeftjoin="";
    			tempLeftjoin="LEFT JOIN MD_CMF_CIF cmf ON cmf.cif_nbr = DS.["+cmf_field+"] ";
    			if(cmf_field.contains(","))
    			{
    				tempSql=tempSql.replace("addColumn", " ip.cust_cd,cmf.cmf_nbr,ip.fullname,");
    				String []splitField = cmf_field.split(",") ;
    				if(splitField.length>0)
    				{
        				cmf_field =splitField[0].toString().trim();
        				tempLeftjoin += "";
        				tempLeftjoin="OUTER APPLY(SELECT top 1 * FROM MD_CMF_CIF cm WHERE cm.cif_nbr = DS.["+cmf_field+"] AND cm.arr_nbr = DS.["+splitField[1].toString().trim()+"]  ORDER BY cm.cre_dte_tme DESC) as cmf ";
    				}

    			}
    			else
    			{
	    			tempSql=tempSql.replace("addColumn", " ip.cust_cd,"+
	    			"STUFF((SELECT DISTINCT ','+CAST( _cmf.cmf_nbr as VARCHAR(40)) FROM MD_CMF_CIF _cmf WHERE _cmf.cif_nbr =DS.["+cmf_field+"] FOR XML PATH('')),1,1,'') cmf_nbr,"+
	    			"ip.fullname,");
	    			tempLeftjoin="";
    			}
    			tempSql=tempSql.replace("addJoin",
    					"LEFT JOIN V_IP_NAME ip on ip.cust_cd=DS.["+cmf_field+"] and ip.pcs_dte=DS.[Data Set Date]\n"+tempLeftjoin
	    				);
    		}
    		sql = new StringBuilder();
    		sql.append(tempSql);
    	}
    	else
    	{
    		Logger.debug("--MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals('1') false--");
    		String tempSql=sql.toString();
    		tempSql=tempSql.replace("addColumn", " ip.cust_cd,ip.fullname,");
    		if(!cmf_field.toLowerCase().contains("temp_custcode"))
    		{
    		   tempSql=tempSql.replace("addJoin",
    				"OUTER APPLY(SELECT top 1 * FROM MD_AR_Rel_IP WHERE arr_nbr = DS.["+cmf_field+"]  and ar_x_ip_typ='010001'  ORDER BY cust_cd DESC) as rel \n"+
    				"LEFT JOIN V_IP_NAME ip on ip.cust_cd=rel.cust_cd and ip.pcs_dte=DS.[Data Set Date]");
    		}else
    		{
    			if(cmf_field.contains(","))
    			{
    				String []splitField = cmf_field.split(",") ;
    				if(splitField.length>0)
    				{
        				cmf_field =splitField[0].toString().trim();
    				}

    			}
    			 tempSql=tempSql.replace("addJoin","LEFT JOIN V_IP_NAME ip on ip.cust_cd=DS.["+cmf_field+"] and ip.pcs_dte=DS.[Data Set Date]");
    		}
    		sql = new StringBuilder();
    		sql.append(tempSql);
    	}
    	//////////////////////////////////////
    	/*String set="";
    	if(code.equals("Y"))
    	{
			 set = " AND DS.[DEPT CODE] IN(";
			for(int i=0; i<permList.size(); i++){
				set += " '"+permList.get(i)+"' ";
				if(i != permList.size()-1) set += ",";
			}
			set +=") ";
    	}*/

        sql.append(condition);
        /*if(code.equals("Y")|| code.equals("VY"))
    	{
			sql.append(" ORDER BY [Data Set Date]  ");
    	}
    	else
    	{
    		sql.append(" ORDER BY [Data Set Date]  ");
    	}*/

        if(!Process.isNullOrEmpty(sorting))
    	{
			sql.append(" ORDER BY "+sorting);
    	}
        Logger.debug("generateDs2 : "+sql);
        //Logger.debug("permList : "+permList);


        Logger.debug("EXPROT : - ST1 - query : " + new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date()));
        System.out.println("SQL EXPORT Show : "+sql.toString());

        Map<String, List<Map<String,String>>> data = jdbcTemplate.query(sql.toString(),
           /* new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {
                	 int i = 1;
                	 if(code.equals("Y")) { for(String p : filnalPermList){ps.setString(i, p);i++;}}
                }
            },*/
            new ResultSetExtractor<Map<String, List<Map<String,String>>>>() {
                public Map<String, List<Map<String,String>>> extractData(ResultSet rs) throws SQLException {
                    ResultSetMetaData rsmd = rs.getMetaData();
                    Map<String, List<Map<String,String>>> map = new HashMap<String, List<Map<String,String>>>();
                    List<Map<String,String>> lh = new ArrayList<Map<String,String>>();
                    Map<String,String> mh = new HashMap<String,String>();
                    List<Map<String,String>> lht = new ArrayList<Map<String,String>>();
                    Map<String,String> mht = new HashMap<String,String>();
                    int columnCount = rsmd.getColumnCount();
                    int indexDeptC=0;
                    int indexCMF=0;
                    for(int i = 1 ; i <= columnCount ; i++){
                        mh.put(String.valueOf(i), rsmd.getColumnName(i));
                        mht.put(String.valueOf(i), rsmd.getColumnTypeName(i));
                        if(rsmd.getColumnName(i).toUpperCase().equals("DEPT CODE"))
        				{
        					indexDeptC=i;
        				}
                        if(rsmd.getColumnName(i).toLowerCase().equals("cmf_nbr"))
                        {
                            indexCMF=i;
                        }
                    }
                    lh.add(mh);
                    lht.add(mht);
                    List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                    Map<String,String> m = new HashMap<String,String>();
                    int index = 0;
                    while (rs.next()) {
                        m = new HashMap<String,String>();
                        for(int i = 1 ; i <= columnCount ; i++){
                        	String value = rs.getString(i);
                        	if(Process.isValidDate("yyyy-MM-dd",value))
                        	{
                        		value = Process.toDateDisplayFormat(value);
                        	}
                            m.put(String.valueOf(i),value );
                        }
                    	Boolean flag=false;

                        if(code.equals("Y")|| code.equals("VY"))
                    	{
                        	for(int i=0; i<permList.size(); i++){
                				if(permList.get(i).equals(m.get(String.valueOf(indexDeptC))))
                				{
                					flag=true; break;
                				}
                			}
                        	if(flag) l.add(m);
                    	}
                        else
                        {
                        	l.add(m);
                        	flag=true;
                        }
                        /*if(MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals("1") &&
                            temp_cmf_field.toLowerCase().equals("temp_custcode")){
	                        if(validateRepeatRecord(indexCMF,index,l,m)){
	                            Map<String,String> mPrev = l.get(index-1);
	                            Map<String,String> mNow = l.get(index);
	                            String cmf = mPrev.get(String.valueOf(indexCMF))+","+mNow.get(String.valueOf(indexCMF));
	                            mPrev.put(String.valueOf(indexCMF), cmf);
	                            l.remove(index);
	                            l.remove(index-1);
	                            l.add(mPrev);
	                            index--;
                        	}
                        }
                        if(flag)*/ index++;

                    }
                    map.put("HEADER", lh);
                    map.put("HEADER_TYPE", lht);
                    map.put("DATA", l);
                    Logger.debug("l.size():"+l.size());

                    Logger.debug("EXPROT : - EN1 - query : " + new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date()));

                    return map;
                };
            }
        );

        final long end = (System.nanoTime() - start) / 1000000;
        return data;
    }

    private boolean validateRepeatRecord(int indexCMF,int index,List<Map<String,String>> l,Map<String,String> m){
    	//Logger.debug("validateRepeatRecord index:"+index+";");
    	//Logger.debug("validateRepeatRecord indexCMF:"+indexCMF+";");
    	//Logger.debug("validateRepeatRecord l.size():"+l.size()+";");
        if(indexCMF<1 || index-1<1 || l.size() <= 0) return false;
        Map<String,String> mPrev = new HashMap<String,String>();
        Map<String,String> mNow = new HashMap<String,String>();
        mPrev.putAll(l.get(index-1));
        mNow.putAll(m);
        mPrev.remove(String.valueOf(indexCMF));
        mNow.remove(String.valueOf(indexCMF));
        if(mPrev.equals(mNow))
            return true;
        return false;
    }


    public Map<String,String> getConfigColumn(List<Map<String,String>> ListName,List<Map<String,String>> ListType){
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT Exp_Cfg_Name as name,Exp_Criteria as criteria,Exp_Value as scale FROM MD_DSExport_Config ");
        List<Map<String,String>> data = new ArrayList<>();

        try{
        data=jdbcTemplate.query(sql.toString(),
            new PreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps) throws SQLException {}
            },
            new ResultSetExtractor<List<Map<String,String>>>() {
                public List<Map<String,String>> extractData(ResultSet rs) throws SQLException {
                    ResultSetMetaData rsmd = rs.getMetaData();
                    List<String> columnName = new ArrayList<String>();
                    int columnCount = rsmd.getColumnCount();
                    for(int i = 0; i < columnCount ; i++) columnName.add(rsmd.getColumnName(i+1));
                    List<Map<String,String>> l = new ArrayList<Map<String,String>>();
                    Map<String,String> m = new HashMap<String,String>();
                    while (rs.next()) {
                        m = new HashMap<String,String>();
                        for(int i = 0; i < columnCount ; i++) m.put(columnName.get(i) , rs.getString(i+1));
                        l.add(m);
                    }return  l;
                };
            }
        );
        }catch(Exception err){ Logger.debug(err.toString());}
        Map<String,String> typeDecimal=new HashMap<>();
        String fName="",fType="";
        for(int index=0; index<ListName.size(); index++)
        {
	        for(Entry<String, String> h:ListName.get(index).entrySet()){
	            fName=h.getValue();
	            fType=ListType.get(index).get(h.getKey());
	            if(fType.toUpperCase().equals("decimal".toUpperCase()))
		           	{
	            	    Map<String,String> ck=new HashMap<>();
	            	    for(int j=0;j<data.size();j++)
	            	    {
	            	    	    ck=data.get(j);
	            	    		if(fName.toUpperCase().contains(ck.get("criteria").toUpperCase()))
	        	           		{
	        	           			typeDecimal.put(String.valueOf(h.getKey()), ck.get("scale"));
	        	           			break;
	        	           		}
	        	           		else
	        	           		{
	        	           			typeDecimal.put(String.valueOf(h.getKey()), String.valueOf(2));
	        	           		}

	            	    }
	            	    for(int x=0;x<data.size();x++)
	            	    {
	            	    	ck=data.get(x);
	            	    	if(!Process.isNullOrEmpty(ck.get("name")))
	            	    	{
	            	    		if(fName.toUpperCase().equals(ck.get("name").toUpperCase()))
	            	    		{
	            	    			typeDecimal.put(String.valueOf(h.getKey()), ck.get("scale"));
		            	    		break;
	            	    		}
	            	    	}
	            	    }
	            	}
		     }
        }
        return typeDecimal;
    }

    public Map<String, String> getAllCellStyle() {
		String sql = "SELECT * FROM MD_Web_DSExport_Config";
        Map<String, String> data = jdbcTemplate.query(sql,new ResultSetExtractor<Map<String, String>>() {
            public Map<String, String> extractData(ResultSet rs) throws SQLException {
                Map<String, String> map = new HashMap<String, String>();
                while (rs.next()) {
                    map.put(rs.getString("condition"), rs.getString("condition_value"));
                }
                return map;
            };
        });
        return data;
	}

}