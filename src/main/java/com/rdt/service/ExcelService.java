package com.rdt.service;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.DateUtil;
import org.json.simple.JSONObject;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rdt.dao.Query;
import com.rdt.model.ExcelOption;

public class ExcelService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private Query query = (Query)context.getBean("queryRDT");

    public static final String FILE_NAME_FORMAT_DATE = "yyyyMMdd";
    public static final String STATIC_FILE_NAME = "_Template_Import_for_";
    
    private String[] REMOVE_FIELD = {"OBJID","GRPHID","pcs_dte","cre_dte_tme","upd_dte_tme","user_id","dept_code","sys_id"};
    private String[] AUTO_FILED = {"pcs_dte","cre_dte_tme","user_id","dept_code","sys_id"};

    Map<String,String> MAP_OBJID = new HashMap<String,String>();
    List<String> DELETE_DATA = new ArrayList<String>();
    String KEY_FIELD = "";
    private Date javaDate= new Date();
    private DateFormat formatter = new SimpleDateFormat("MM/dd/yyyy");
    private Date actualDate = null;
    public String buildTemplate(String TYPE){

        ConfigTemplateService c = new ConfigTemplateService();
        MappingFieldService mp = new MappingFieldService();
        List<Map<String,String>> structure = c.getTemplateStructure(TYPE);
        Map<String,String> mapping_field = mp.getFields(TYPE);
        Map<String,String> sample_value = mp.getSampleValue(TYPE);
        Logger.debug(sample_value.toString());
        List<String> ordering_db_field = mp.listOrderingFields(TYPE);
//        Map<String,String> ordering_display_field = mp.getOrderingDisplayFields(TYPE);
        
        String FILE_NAME = FILE_NAME_FORMAT_DATE+STATIC_FILE_NAME+TYPE;
        int SHEET_AMOUNT = structure.size();
        String table_name = "";
        String fields = "";
        String sheet_name = "";
        ExcelOption e = new ExcelOption();
        List<List<Map<String,String>>> HEADERS = new ArrayList<List<Map<String,String>>>();
        List<List<Map<String,String>>> DATAS = new ArrayList<List<Map<String,String>>>();
        List<ExcelOption> OPTIONS = new ArrayList<ExcelOption>();
        int round = 1;
        String key_field = "";
        Map<String, String> main_map = new HashMap<String,String>();
        for(Map<String,String> m : structure){
            table_name = m.get("table_name");
            Map<String, String> meta = query.getMetaData(table_name); 
            fields = m.get("fields");
            Map<String, String> complete_structure = new HashMap<String, String>();
            if(fields.toLowerCase().contains("common")){
                for(String s : REMOVE_FIELD){
                    if(!Process.isNullOrEmpty(meta.get(s)))
                        meta.remove(s);
                }
                complete_structure.putAll(meta);
            }else{
                String[] split_field = fields.split(",");
                for(String s : split_field){
                    complete_structure.put(s, meta.get(s.toLowerCase()));
                }
            }
            if(round == 1){
                main_map.putAll(complete_structure);
                key_field = m.get("key_field");
                if(Process.isNullOrEmpty(main_map.get(key_field)))main_map.put(key_field, "varchar");
            }
            List<String> list_complete_structure = new ArrayList<String>();
            for(Map.Entry<String, String> entry : complete_structure.entrySet()){
                list_complete_structure.add(entry.getKey());
            }
            sheet_name = m.get("sheet_name");
            e = new ExcelOption();
            List<Integer> hide = new ArrayList<Integer>();
            hide.add(1);
            hide.add(2);
            e.setHideHeaderRowNumber(hide);
            e.setFreezeRow(3);
            e.setSheetName(sheet_name);
            e.setBgHeaderColor(ExcelBuilder.RGB(255,230,102));
            List<Map<String,String>> list_header = new ArrayList<Map<String,String>>();
            List<Map<String,String>> list_data = new ArrayList<Map<String,String>>();
            Map<String,String> map_db = new HashMap<String,String>();
            Map<String,String> map_dp = new HashMap<String,String>();
            Map<String,String> map_data = new HashMap<String,String>();
            int x = 1;
            if(round != 1){
                int index = 0;
                for(int i=1;i<=list_complete_structure.size();i++){
                    String field = list_complete_structure.get(i-1);
                    if(!Process.isNullOrEmpty(main_map.get(field)) && field.equals(key_field)){
                        map_db.put("1", field);
                        map_dp.put("1", mapping_field.get(field));
                        map_data.put("1", sample_value.get(field));
                        index=i;
                        x++;
                    }
                }
                list_complete_structure.remove(index-1);
            }
//            for(int i=1;i<=list_complete_structure.size();i++)
//            {
//                String field = list_complete_structure.get(i-1);
//                if(!Process.isNullOrEmpty(ordering_db_field.get(field))){
//                    int priority = Integer.parseInt(ordering_db_field.get(field));
//                    if(priority > x) priority = x;
//                    map_db.put(String.valueOf(priority), field);
//                    map_dp.put(String.valueOf(priority), mapping_field.get(field));
//                    map_data.put(String.valueOf(priority), sample_value.get(field));
//                    x++;
//                }
//            }
            for(int i=1;i<=ordering_db_field.size();i++)
            {
                for(int j=1;j<=list_complete_structure.size();j++)
                {
                    String field = list_complete_structure.get(j-1);
                    if(ordering_db_field.get(i-1).equals(list_complete_structure.get(j-1))){
                        map_db.put(String.valueOf(x), field);
                        map_dp.put(String.valueOf(x), mapping_field.get(field));
                        map_data.put(String.valueOf(x), sample_value.get(field));
                        x++;
                    }
                }
            }
            list_header.add(map_db);
            list_data.add(map_data);
            Map<String,String>map_tb = new HashMap<String,String>();
            map_tb.put("1",table_name);
            list_header.add(map_tb);
            list_header.add(map_dp);
            
            HEADERS.add(list_header);
            OPTIONS.add(e);
            DATAS.add(list_data);
            round++;
        }
        String msg = ExcelBuilder.CreateWorkbook(HEADERS, DATAS, OPTIONS, FILE_NAME, SHEET_AMOUNT);
        return msg;
    }
    
    public String generateInsertSql(String table_name,List<Map<String, String>> data, int sheet_no, String type, String pcs_dte){
        if(data.size()<=0) return "";
       
        	for(Map<String, String> m:data)
            {
            	m.remove("pcs_dte");
            	m.remove("key_name");
            }
       
        
        RequestAttributes requestAttributes = RequestContextHolder
                .currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        
        ConfigTemplateService c = new ConfigTemplateService();
        if(sheet_no == 1)
            KEY_FIELD = c.getKeyField(type, table_name);
        Map<String, String> meta = query.getMetaData(table_name); 
        StringBuilder sql = new StringBuilder();
        sql.append("INSERT INTO "+table_name+" ");
        sql.append("(OBJID,");
        if(sheet_no > 1){
            if(!Process.isNullOrEmpty(meta.get("arr_objid")))
                sql.append("arr_objid,");
        }
        Map<String, String> m = data.get(0);
        
        for(Map.Entry<String, String> entry : m.entrySet()){
        	if(!entry.getKey().equals("RefNo"))
        	{
	            sql.append(entry.getKey());
	            sql.append(", ");
        	}
        }
        int x = 0;
        for(String s : AUTO_FILED){
            if(!Process.isNullOrEmpty(meta.get(s))){
                if(x==0)
                    sql.append(s);
                else 
                    sql.append(","+s);
                x++;
            }
        }
        sql.append(") \nVALUES ");
        int j = 1;
        String val = "";
        String objid = "";
        Map<String, String> MAP_AUTO_FIELD = new HashMap<String, String>();
        MAP_AUTO_FIELD.put("pcs_dte", pcs_dte);
        MAP_AUTO_FIELD.put("cre_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
        MAP_AUTO_FIELD.put("user_id", (String) request.getSession().getAttribute("userName"));
        MAP_AUTO_FIELD.put("dept_code", (String) request.getSession().getAttribute("userSection"));
        MAP_AUTO_FIELD.put("sys_id", DefaultValue.SYSTEM+"-I");
        String[] key_field_list = KEY_FIELD.split(",");
      
        //String delete_condition = "";
        for(Map<String, String> d : data){
            objid = Process.generateToken();
            //delete_condition = "";
            sql.append("('"+objid+"', ");
            String key = "";
            for(String s : key_field_list){
                key += d.get(s);
            }
            if(sheet_no == 1){
               MAP_OBJID.put(key, objid);
                 /*delete_condition = "(";
                int y = 0;
                for(String s : key_field_list){
                    if(y==0)
                        delete_condition += s+" = '"+d.get(s)+"'";
                    else
                        delete_condition += ", "+s+" = '"+d.get(s)+"'";
                    y++;
                }
                delete_condition += ")";
                DELETE_DATA.add(delete_condition);*/
            }else{
                if(!Process.isNullOrEmpty(meta.get("arr_objid")))
                    sql.append("'"+MAP_OBJID.get(key)+"', ");
            }
            String keyType="";
            for(Map.Entry<String, String> entry : d.entrySet()){
            	if(!entry.getKey().equals("RefNo"))
            	{
	                val = entry.getValue();
	                if(!Process.isNullOrEmpty(val)){
	                    if((meta.get(entry.getKey())+"").equals("date") || (meta.get(entry.getKey())+"").equals("datetime"))
	                        val = Process.toDateSqlFormat(val);
	                    else  if("decimal,int".contains(meta.get(entry.getKey())+""))
	                    	val = val.replaceAll(",", "");
	                    val = "'"+val+"'";
	                }else
	                    val = null;
	                sql.append(val);
	                sql.append(", ");
            	}
            }
            x = 0;
            for(String s : AUTO_FILED){
                if(!Process.isNullOrEmpty(meta.get(s))){
                    if(x==0)
                        sql.append("'"+MAP_AUTO_FIELD.get(s)+"' ");
                    else
                        sql.append(",'"+MAP_AUTO_FIELD.get(s)+"' ");
                    x++;
                }
            }
            sql.append(") ");
            if(j<data.size())
                sql.append(",");
            sql.append("\n");
            j++;
        }
        /*  StringBuilder delete_sql = new StringBuilder();
        delete_sql.append("DELETE FROM "+table_name+" WHERE ");
        x = 0;
       for(String d : DELETE_DATA){
            if(x==0)
                delete_sql.append(d);
            else
                delete_sql.append(" AND "+d+" ");
            x++;
        }
        if(!Process.isNullOrEmpty(meta.get("sys_id"))){
            delete_sql.append(" AND sys_id = '"+MAP_AUTO_FIELD.get("sys_id")+"' ");
        }
        if(!Process.isNullOrEmpty(meta.get("pcs_dte"))){
            delete_sql.append(" AND pcs_dte = '"+pcs_dte+"' ");
        }
        delete_sql.append("\n");*/
        sql.append("\n");
        return /*delete_sql.toString() + */sql.toString();
    }
    
    public List<Map<String,String>> getConfigFieldList(String table_name, String type){
        
        List<Map<String,String>> l = query.getMetaDataMore(table_name);
        List<Map<String,String>> listConfig = new ArrayList<Map<String,String>>();
        Map<String,String> mapConfig = new HashMap<String,String>();
        String range = "";
        String scale = "";
        String isNull = "";
        String fieldName = "";
        String dataType = "";

        MappingFieldService mp = new MappingFieldService();
        Map<String,String> nullable_field = mp.getFieldsNullable(type);
        
        for(Map<String,String> m : l){
            mapConfig = new HashMap<String,String>();
            fieldName = m.get("COLUMN_NAME");
            dataType = m.get("DATA_TYPE");
            if(!Process.isNullOrEmpty(nullable_field.get(fieldName))){
                isNull = nullable_field.get(fieldName);
            }else isNull = "true";
            mapConfig.put("isNull", isNull);
            if(dataType.equals("int") || dataType.equals("decimal")){
                range = m.get("NUMERIC_PRECISION");
                scale = m.get("NUMERIC_SCALE");
            }else if(dataType.equals("varchar") || dataType.equals("char")){
                range = m.get("CHARACTER_MAXIMUM_LENGTH");
                scale = "0";
            }
            mapConfig.put("scale", scale);
            mapConfig.put("length", range);
            mapConfig.put("type", dataType);
            mapConfig.put("fieldName", fieldName);
            listConfig.add(mapConfig);
        }
        return listConfig;
    }
    
    public JSONObject checkConfigField(List<String> header,List<Map<String,String>> dataList,List<Map<String,String>> setFieldList,Map<String,String> mapping_field) {
        StringBuilder errorStr=new StringBuilder();
        Map<String,Map<String,String>> listError=new HashMap<>();
        for(int i=0;i<dataList.size();i++)//data
        {
            //List<String> tempErrField=new ArrayList<>();
            //List<String> tempErrcomment=new ArrayList<>();
            Map<String,String> rowObj=dataList.get(i);
            Map<String,String> mapError=new HashMap<>();
            for(int j=0;j<header.size();j++)//name of column for get index at column
            {
                String nameF = header.get(j);
                String colValue = rowObj.get(nameF);
                String commentErr="";
                for(int k=0;k<setFieldList.size();k++)//config of Field for validate
                {
                    Map<String,String> fields= setFieldList.get(k);
                    
                    if(fields.get("fieldName").equals(nameF))
                    {
                        
                        String typeF = fields.get("type");
                        if(typeF.equals("decimal"))
                        {
                            String regex = "^\\d{0,"+fields.get("length")+"}(\\.\\d{0,"+fields.get("scale")+"})?$|^\\-\\d{0,"+fields.get("length")+"}(\\.\\d{0,"+fields.get("scale")+"})?$"; /*pattern for defind length and scale*/
                            if(fields.get("scale").equals("0"))
                            {
                                regex = "^\\d{0,"+fields.get("length")+"}?$";   
                            }
                            if(!Process.isNullOrEmpty(colValue))
                            {
                                
                                   colValue = colValue.replaceAll(",", "").trim();
                                   if(!colValue.matches(regex))
                                   {
                                       errorStr.append("<tr><td>Cell [ <font color='red' style='font-weight: 700;'>"+Process.getExcelColumnName(j+1)+(i+4)+"</font> ] <b>"+mapping_field.get(header.get(j))+"</b> </td><td>Must enter only numbers not greater than "+fields.get("length")+" digit(s)");
                                       commentErr="Must enter only numbers not greater than "+fields.get("length")+" digit(s)";
                                       if(!fields.get("scale").equals("0") && !Process.isNullOrEmpty(fields.get("scale"))){
                                         errorStr.append(" and decimal not greater than "+fields.get("scale"));
                                        commentErr+=" and decimal not greater than "+fields.get("scale");
                                       }
                                       errorStr.append("</td></tr>");
                                       mapError.put(nameF, commentErr);
                                   }
                                   else if(fields.get("isNull").equals("false") && Double.parseDouble(colValue)<=0)
                                   {
                                      errorStr.append("<tr><td>Cell [ <font color='red' style='font-weight: 700;'>"+Process.getExcelColumnName(j+1)+(i+4)+"</font> ] <b>"+mapping_field.get(header.get(j))+"</b> </td><td>This cell is required and value number type not less than equal 0.</td></tr>");
                                      mapError.put(nameF, "This cell is required and value number type not less than equal 0.");
                                   }
                            }
                            else if(fields.get("isNull").equals("false"))
                            {
                                errorStr.append("<tr><td>Cell [ <font color='red' style='font-weight: 700;'>"+Process.getExcelColumnName(j+1)+(i+4)+"</font> ] <b>"+mapping_field.get(header.get(j))+"</b> </td><td>This cell is required and value number type not less than equal 0.</td></tr>");
                                mapError.put(nameF, "This cell is required and value number type not less than equal 0.");
                                   
                            }
                        }
                        else if(typeF.equals("varchar") || typeF.equals("string")){
                            if(!Process.isNullOrEmpty(colValue))
                            {
                                int lengthVal = colValue.trim().length();
                                int maxLength =Integer.parseInt(fields.get("length"));
                                if(lengthVal>maxLength)
                                {
                                    errorStr.append("<tr><td>Cell [ <font color='red' style='font-weight: 700;'>"+Process.getExcelColumnName(j+1)+(i+4)+"</font> ] <b>"+mapping_field.get(header.get(j))+"</b> </td><td>Text length must not exceed "+maxLength+" characters.</td></tr>");
                                    mapError.put(nameF,"Text length must not exceed "+maxLength+" characters.");
                                }
                            }
                            else if(fields.get("isNull").equals("false"))
                            {
                                errorStr.append("<tr><td>Cell [ <font color='red' style='font-weight: 700;'>"+Process.getExcelColumnName(j+1)+(i+4)+"</font> ] <b>"+mapping_field.get(header.get(j))+"</b> </td><td>This cell is required.</td></tr>");
                                mapError.put(nameF,"This cell is required.");
                            }
                        }
                        else if(typeF.equals("date")){
                            if(!Process.isNullOrEmpty(colValue))
                            {
                            	if(colValue.indexOf("/")<0)
                            	{
                            		   javaDate = DateUtil.getJavaDate((double) Double.parseDouble(colValue.trim()));
                            		   colValue = new SimpleDateFormat("MM/dd/yyyy").format(javaDate);
                            	}
                            	if(!Process.isDateFormat("dd/MM/yyyy", colValue.trim())){
                            		   if(!Process.isDateFormat("d/MM/yyyy", colValue.trim())){
                            			   colValue   = toDate(colValue.trim(),"d/MM/yyyy");
                            		   }
                            		   else if(!Process.isDateFormat("dd/M/yyyy", colValue.trim())){
                            			   colValue   = toDate(colValue.trim(),"dd/M/yyyy");
                            		   }
                            		   else if(!Process.isDateFormat("d/M/yyyy", colValue.trim())){
                            			   colValue   = toDate(colValue.trim(),"d/M/yyyy");
                            		   }
                            		   else if(!Process.isDateFormat("d/M/yy", colValue.trim())){
                            			   colValue   = toDate(colValue.trim(),"d/M/yy");
                            		   }
                            	}
                                if(!Process.isDateFormat("dd/MM/yyyy", colValue.trim()))
                                {
                                    errorStr.append("<tr><td>Cell [ <font color='red' style='font-weight: 700;'>"+Process.getExcelColumnName(j+1)+(i+4)+"</font> ] <b>"+mapping_field.get(header.get(j))+"</b> </td><td>Must enter the date format, such as 01/12/9999.</td></tr>");
                                    mapError.put(nameF,"Must enter the date format, such as 01/12/9999.");
                                }
                                
                            }
                            else if(fields.get("isNull").equals("false"))
                            {
                                errorStr.append("<tr><td>Cell [ <font color='red' style='font-weight: 700;'>"+Process.getExcelColumnName(j+1)+(i+4)+"</font> ] <b>"+mapping_field.get(header.get(j))+"</b> </td><td>This cell is required.</td></tr>");
                                mapError.put(nameF,"This cell is required.");
                            }
                        }
                        break;
                    }
                }
                
            }
            if(mapError.entrySet().size() > 0)
            {
                listError.put(String.valueOf(i+1), mapError);
            }
            
        }
            JSONObject obj=new JSONObject();
            obj.put("errorStr", errorStr);
            obj.put("listError", listError);
        return obj;
    }
    public String toDate(String d,String format){
    	try {
			   actualDate = new SimpleDateFormat(format).parse(d.trim()); 
			   d = new SimpleDateFormat("dd/MM/yyyy").format( actualDate );
	        }
	        catch ( Exception eee) {}
        return d;
    }
    public String execute(String sql){
    		sql="begin transaction begin try \n"+sql;
    		sql+="\nPRINT 'Run Script Success' commit transaction end try begin catch PRINT 'ERROR Script' rollback transaction end catch";
    	    System.out.println("runScript : "+sql);
    	    Logger.debug(sql);
    	   return query.execute(sql);
    }

}
