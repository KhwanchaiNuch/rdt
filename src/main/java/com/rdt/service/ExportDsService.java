package com.rdt.service;

import java.io.IOException;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.text.DateFormat;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletResponse;

import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.streaming.SXSSFWorkbook;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.codehaus.jackson.map.ObjectMapper;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.json.simple.parser.ParseException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rdt.dao.ExportDsDao;
import com.rdt.dao.ExportMenuDao;
import com.rdt.dao.MenuDao;
import com.rdt.dao.Query;
import com.rdt.model.ExcelOption;
import com.rdt.model.Menu;
import com.rdt.model.RptSetup;
import com.rdt.service.RoleTableService;

public class ExportDsService {
	private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private ExportDsDao exp = (ExportDsDao)context.getBean("exportDsDao");
	private ExportMenuDao exm = (ExportMenuDao)context.getBean("exportMenuDao");
	private MenuDao menuDao = (MenuDao)context.getBean("menuDao");
	private RoleTableService roleService = new RoleTableService();
	public static Map<String, String> keyAllCellStyle = new HashMap<String,String>();
	private Query query = (Query)context.getBean("queryAF1");
	private Query queryRDT = (Query)context.getBean("queryRDT");

	private String DECIMAL = "decimal";
	private String INTEGER = "int";

	private final String ALL_DEPT_CODE = "All Dept Code";
	private final String PLEASE_SELECT = "Please Select";
	private final String NO_CODE = "No Code";
	List<Map<String,String>> listRptName = new ArrayList<>();

	public List<Map<String, String>> listMenuExport(String role){
		int no = 1;
		List<Menu> menuTemp = menuDao.listMenuExport(role);
		List<Map<String, String>> allUserMenuExport = new ArrayList<Map<String, String>>();
		for(Menu m : menuTemp){
			Boolean flag=true;
			for(int i=0;i<allUserMenuExport.size();i++) {
				if(allUserMenuExport.get(i).get("name").equals(m.getName()))
					flag=false;
			}

			if(flag) {
				Map<String,String> menuObj = new HashMap<String,String>();
				menuObj.put("no", String.valueOf(no));
				menuObj.put("name", m.getName());
				menuObj.put("fullname", m.getFullName());
				allUserMenuExport.add(menuObj);
				no++;
			}
		}
		//System.out.println("=== menuTemp.size() :" + menuTemp.size());
		//System.out.println("=== allUserMenuExport.size() :" + allUserMenuExport.size());

		return allUserMenuExport;
	}
	public List<String> listExportDs(){
		List<String> l = menuDao.listExportDs();
		l.add(0, PLEASE_SELECT);
		return l;
	}
	public boolean isSubQuery(String rptId){
		List<Map<String, String>> l = listSubQueryDs(rptId);
		if(l.size()>0)
			return true;
		return false;
	}
	public List<Map<String, String>> listSubQueryDs(String rptId){
		List<Map<String, String>> l = menuDao.listSubQuery(rptId);
		return l;
	}
	@SuppressWarnings("unchecked")
	public Map<String,String> mapCodeExportDs(){
		Map<String,String> m = menuDao.mapCodeExportDs();
		JSONObject jsonData = new JSONObject();
		jsonData.putAll( m );
		return jsonData;
	}


	public Map<String,String> chkVersion(String rpt,String ds){
		String sql="SELECT * FROM REPORT_QUERY where RPT_ID LIKE '"+rpt+"%' AND '"+ds+"' BETWEEN start_dte and end_dte";
		Map<String,String> m = Data.getByQuery(query, sql);
		return m;
	}


	public List<String> listDeptCode(String dsName, String dsDate){
		String viewName = menuDao.getExportDsByDsName(dsName);
		List<String> l = exp.listDeptCode(viewName, dsDate);
		l.add(0, ALL_DEPT_CODE);
		return l;
	}

	public String RoleDeptCode(String role,String dsName){
		String l = menuDao.getDeptCodeByDsName(role, dsName);
		return l;
	}
	public String getFCNByDsName(String role,String dsName){
		String l = menuDao.getFCNByDsName(role, dsName);
		return l;
	}

	public int chkData(String dsName, String dsDate){
		String viewName = menuDao.getExportDsByDsName(dsName);
		return exp.chkData(viewName, dsDate);
	}

	public String generateExcel(String dsName, String dsDate, String deptCode){
		String code = "";
		if(deptCode.equals(ALL_DEPT_CODE)){
			deptCode = null;
			code = deptCode;
			if(Process.isNullOrEmpty(code))
				code = "_ALL_DEPT";
		}else if(deptCode.equals(NO_CODE)){
			deptCode = null;
		}
		String fileName = "EXPORT_"+dsName+"_"+dsDate;
		fileName += code;
		String viewName = menuDao.getExportDsByDsName(dsName);
		if(Process.isNullOrEmpty(viewName))
			return "Data Set is wrong.";
		Map<String, List<Map<String,String>>> m = exp.generateDs(viewName, dsDate, deptCode);

		if(m.get("DATA").size() < 1)
			return "Data not found.";

		ExcelOption e = new ExcelOption();
		e.setSheetName(dsName);
		e.setBgHeaderColor(ExcelBuilder.RGB(220,220,220));
		e.setFreezeRow(1);
		List<Map<String,String>> type = m.get("HEADER_TYPE");
		Map<String,String> header = m.get("HEADER").get(0);
		List<String> alignRight = new ArrayList<String>();
		for(Map<String,String> mt : type){
			for(Map.Entry<String, String> entry : mt.entrySet()){
				if(entry.getValue().equals(DECIMAL) || entry.getValue().equals(INTEGER))
					alignRight.add(header.get(entry.getKey()));
			}
		}
		e.setAlignRightColumn(alignRight);

		String msg = ExcelBuilder.CreateWorkbook(m.get("HEADER"), m.get("DATA"), e, fileName);
		return msg;
	}



	@SuppressWarnings("unused")
	public Map<String,String> generateExcel2(String role,String dsName,String dsExport,String sql, String sorting,String condition,String code){
		Map<String,String> result=new HashMap<>();

		try {
			Logger.debug("role:"+role+";");
			Logger.debug("dsName:"+dsName+";");
			Logger.debug("dsExport:"+dsExport+";");
			Logger.debug("sql:"+sql+";");
			Logger.debug("sorting:"+sorting+";");
			Logger.debug("condition:"+condition+";");
			Logger.debug("code:"+code+";");
			Logger.debug("I. get CMF field name with getCmfExportDs()");
			Logger.debug("II. get Data with generateDs2()");
			Logger.debug("III. check data.size() condition");
			Logger.debug("IV. rebuild Header and Header Type");
			Logger.debug("V. rebuild Data");
			Logger.debug("VI. set ExcelOption");
			Logger.debug("VII. generate Excel");
			Logger.debug("Working Start . . .");

			final long start_log = System.nanoTime();
			String time = new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date());
			String fileName = "EXPORT_"+dsName+dsExport+"_"+time;
			String perm =RoleDeptCode(role,dsName);
			//String perm = roleService.getDeptCode(role.replace("'", ""), "DEPT_CODE");
			//System.out.println("perm : DEPT_CODE" + perm);
			//perm = roleService.getDeptCode(role.replace("'", ""), dsName);
			//System.out.println("perm : dsName" + perm);
			//perm = "GMO";

			String cmf_field_name = menuDao.getCmfExportDs(dsName);
			Logger.debug("I. ---Finished---");
			if(Process.isNullOrEmpty(cmf_field_name))cmf_field_name="";
			int start = 1;
			/*if(MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals("1")){
				if(!Process.isNullOrEmpty(cmf_field_name))
					start = 4;
			}else{
				if(!Process.isNullOrEmpty(cmf_field_name))
					start = 3;
			}*/

			Logger.debug("EXPROT : - ST01 - 1 : " + new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date()));
			Map<String, List<Map<String,String>>> m = exp.generateDs2(perm,sql,sorting,condition,code,cmf_field_name);
			Logger.debug("EXPROT : - EN01 - 1 : " + new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date()));

			final long end_qry = (System.nanoTime() - start_log) / 1000000;
			Logger.debug("Execute query time : "+(end_qry/1000)+" s "+(end_qry%1000.0)+" ms.");
			Logger.debug("II. ---Finished--- (Execute query time : "+(end_qry/1000)+" sec "+(end_qry%1000.0)+" ms.)");

			if(cmf_field_name.contains(","))
			{
				String []splitField = cmf_field_name.split(",") ;
				if(splitField.length>0)
				{
					cmf_field_name =splitField[0].toString().trim();
				}

			}
			String msg = "";

			if(m.get("DATA").size() < 1){
				msg = "Data not found.";
				Logger.debug("III. !!! Data not Found !!! (returned)");
			}else{
				Logger.debug("III. ---Finished--- (Data found : "+m.get("DATA").size()+" rows.)");

				Map<String,String> h = m.get("HEADER").get(0);
				Map<String,String> t = m.get("HEADER_TYPE").get(0);
				Map<String,String> re_h = new HashMap<String,String>();
				Map<String,String> re_t = new HashMap<String,String>();
				int re_i = 1;
				boolean set = false;
				int mark = 0;
				int cust_code_point = 0;
				int temp_point = -1;
				int data_end = 1;
				for(int i = start;i <= h.size();i++){
					String field_name = h.get(String.valueOf(i));
					String field_type = t.get(String.valueOf(i));
					if(!field_name.contains("temp")){
						//                       if(!field_name.equals("Cust Code") && MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals("1")){
						re_h.put(String.valueOf(re_i), field_name);
						re_t.put(String.valueOf(re_i), field_type);
						re_i++;
						//                         }else
						//                         cust_code_point = i;
					}else
						temp_point = i;
					/*if(MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals("1") && !Process.isNullOrEmpty(cmf_field_name)){
						if(i == start)Logger.debug("IV-I. isEnableBtnStgIntCustRel = 1 ||||| cmf_field_name != null");
						if(cmf_field_name.equals(field_name) && !set){
							mark = i;
							data_end = 3;
							for(int j = 1;j <= 3;j++){
								field_name = h.get(String.valueOf(j));
								if(field_name.equals("cmf_nbr"))
									field_name = "CMF CODE";
								else if(field_name.equals("cust_cd"))
									field_name = "Cust Code";
								else if(field_name.equals("fullname"))
									field_name = "Cust Name";
								re_h.put(String.valueOf(re_i), field_name);
								re_t.put(String.valueOf(re_i), t.get(String.valueOf(j)));
								re_i++;
							}
							set = true;
						}
					}*/
					/*if(MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals("0") && !Process.isNullOrEmpty(cmf_field_name)){
						if(i == start)Logger.debug("IV-II. isEnableBtnStgIntCustRel = 0 ||||| cmf_field_name != null");
						if(cmf_field_name.equals(field_name) && !set){
							mark = i;
							data_end = 2;
							for(int j = 1;j <= 2;j++){
								field_name = h.get(String.valueOf(j));
								if(field_name.equals("cust_cd"))
									field_name = "Cust Code";
								else if(field_name.equals("fullname"))
									field_name = "Cust Name";
								re_h.put(String.valueOf(re_i), field_name);
								re_t.put(String.valueOf(re_i), t.get(String.valueOf(j)));
								re_i++;
							}
							set = true;
						}
					}*/
				}
				Logger.debug("IV. ---Finished---");
				/*if(MdWebShowFieldGroupService.isEnableBtnStgIntCustRel().equals("0") && Process.isNullOrEmpty(cmf_field_name)){
					cust_code_point = -1;
					mark = -1;
				}*/
				List<Map<String,String>> l_h = new ArrayList<Map<String,String>>();
				List<Map<String,String>> l_t = new ArrayList<Map<String,String>>();
				List<Map<String,String>> l_d = new ArrayList<Map<String,String>>();
				List<Map<String,String>> data = m.get("DATA");

				Map<String,String> re_d = new HashMap<String,String>();
				for(Map<String,String> d : data){
					re_i = 1;
					set = false;
					re_d = new HashMap<String,String>();
					for(int i = start;i <= h.size();i++){
						if(i != temp_point){
							//                           if(i != cust_code_point){
							re_d.put(String.valueOf(re_i), d.get(String.valueOf(i)));
							re_i++;
							//                             }
						}
						if(i == mark && !set){
							for(int j = 1;j <= data_end;j++){
								re_d.put(String.valueOf(re_i), d.get(String.valueOf(j)));
								re_i++;
							}
							set = true;
						}
					}
					l_d.add(re_d);
				}
				Logger.debug("V. ---Finished---");
				l_h.add(re_h);
				l_t.add(re_t);
				m = new HashMap<String, List<Map<String,String>>>();
				m.put("HEADER", l_h);
				m.put("HEADER_TYPE", l_t);
				m.put("DATA", l_d);
	//			System.out.println(m);
				ExcelOption e = new ExcelOption();
				e.setSheetName(dsName);
				e.setDecimalPlacesColumn(exp.getConfigColumn(m.get("HEADER"),m.get("HEADER_TYPE")));
				e.setBgHeaderColor(ExcelBuilder.RGB(220,220,220));
				e.setFreezeRow(1);
				e.setBorder(false);
				List<Map<String,String>> type = m.get("HEADER_TYPE");
				Map<String,String> header = m.get("HEADER").get(0);
				List<String> alignRight = new ArrayList<String>();
				for(Map<String,String> mt : type){
					for(Map.Entry<String, String> entry : mt.entrySet()){
						if(entry.getValue().equals(DECIMAL) || entry.getValue().equals(INTEGER))
							alignRight.add(header.get(entry.getKey()));

					}
				}
				e.setAlignRightColumn(alignRight);
				Logger.debug("VI. ---Finished---");
				Logger.debug("EXPROT : - ST2 - CreateWorkbook : " + new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date()));
				boolean build = true;
				try{
					msg = ExcelBuilder.CreateWorkbook(m.get("HEADER"), m.get("DATA"), e, fileName);
				}catch(Exception err){
					build = false;
					Logger.debug("VII. !!! Failed !!! Please see your ERROR at error log.");
					Logger.error(err);
					System.out.println("=== Exception generateExcel2 ExcelBuilder :" + err.toString());
				}
				if(build)
					Logger.debug("VII. ---Finished--- ("+fileName+")");
				result.put("dataSize", String.valueOf(m.get("DATA").size()));

				Logger.debug("EXPROT : - EN2 - CreateWorkbook : " + new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date()));

			}
			System.out.println("==== Export Excel Result :" +  msg);
			result.put("msg", msg);
			result.put("fileName", fileName);
			final long end = (System.nanoTime() - start_log) / 1000000;
			Logger.debug("Working Finished (time "+((end/1000)/60)+" min "+((end/1000)%60)+" sec "+(end%1000.0)+" ms.)");
			Logger.debug("Working Finished (time "+((end/1000)/60)+" min "+((end/1000)%60)+" sec "+(end%1000.0)+" ms.)");
			Logger.debug("-------------------------------------------");
			return result;
		} catch(Exception err) {
			System.out.println("=== Exception generateExcel2 :" + err.toString());
			err.printStackTrace();
			//result.put("msg", "Internal Server Error!");
			result.put("msg", "Data not found");
			return result;
		}

	}




	private ExcelOption buildOption(String dsName,List<Map<String,String>> type,Map<String,String> header){
		ExcelOption e = new ExcelOption();
		e.setSheetName(dsName);
		e.setBgHeaderColor(ExcelBuilder.RGB(220,220,220));
		e.setFreezeRow(1);
		e.setBorder(false);
		List<String> alignRight = new ArrayList<String>();
		for(Map<String,String> mt : type){
			for(Map.Entry<String, String> entry : mt.entrySet()){
				if(entry.getValue().equals(DECIMAL) || entry.getValue().equals(INTEGER))
					alignRight.add(header.get(entry.getKey()));

			}
		}
		e.setAlignRightColumn(alignRight);
		return e;
	}

	//Create by toon
	public List<Map<String,String>> listRptName(String role){
		List<Map<String,String>> RESULT_SEARCH = new ArrayList<Map<String,String>>();
		List<Map<String,String>> listData = exm.listRptName(role);
		Map<String,String> mapDetail = new HashMap<String,String>();
		for(Map<String,String> m : listData){
			mapDetail = new HashMap<String,String>();
			mapDetail.put("RPTID", m.get("RPTID"));
			mapDetail.put("RPTNAME", m.get("RPTNAME"));
			mapDetail.put("RPT_FULLNAME", m.get("RPT_FULLNAME"));
			mapDetail.put("APPID", m.get("APPID"));
			mapDetail.put("ROLEID", m.get("ROLEID"));
			mapDetail.put("SQLTEXT", m.get("SQLTEXT"));
			mapDetail.put("SORTING", m.get("SORTING"));
			RESULT_SEARCH.add(mapDetail);
		}
		return RESULT_SEARCH;
	}

	public List<Map<String,String>> listFieldName(String rptId){
		List<Map<String,String>> RESULT_SEARCH = menuDao.listFieldName(rptId);
		return RESULT_SEARCH;
	}
	public void initialKey() {
		keyAllCellStyle = exp.getAllCellStyle();
	}
	public static CellStyle getStyle(XSSFWorkbook workbook, XSSFCellStyle cellStyle, String strCOL_NAME) {
		cellStyle = workbook.createCellStyle();

		for (Map.Entry<String, String> entry : keyAllCellStyle.entrySet()){
			if(strCOL_NAME.toLowerCase().indexOf(entry.getKey().toLowerCase()) >= 0){
				cellStyle.setDataFormat(workbook.createDataFormat().getFormat(entry.getValue()));
				break;
			}
		}

		return cellStyle;
	}
	public String addSetting(String userName, Map<String, String> menuValue,
			List<Map<String, String>> roleValue,
			List<Map<String, String>> rptValue,
			List<Map<String, String>> filterValue) {
		Map<String,String> menuId=new HashMap<>();
		int flag=0;
		String sqlTemplate="begin transaction\nbegin try\n";
		if(menuValue.get("ckUpdate").equals("0"))/*check for old data DMS_MENU  if 0 then insert if 1 update old row*/
			flag=query.insertByValue(menuValue,"DMS_MENU");
		else{
			flag=1;
			Map<String,String> tempMenu=new HashMap<>();
			tempMenu.putAll(menuValue);
			tempMenu.remove("id");
			sqlTemplate+=query.getSQLupdate(tempMenu,"DMS_MENU")+" WHERE id='"+menuValue.get("id")+"'"+"\n";
		}

		String nameRpt = menuValue.get("name");
		if(flag>0)
		{
			/*get id in DMS_MENU for create in table other*/
			menuId=Data.getByQuery(query, "SELECT id FROM DMS_MENU WHERE name = '"+menuValue.get("name")+"'");
			sqlTemplate+=" delete _ROLE_FUNCTION WHERE FCN_CODE='"+nameRpt+"' \n";
			Logger.debug("Add Setting Delete _ROLE_FUNCTION  delete _ROLE_FUNCTION WHERE FCN_CODE='"+nameRpt+"'");
			/*get string query insert _ROLE_FUNCTION*/
			for(Map<String, String> m:roleValue)
			{
				Logger.debug("Add Setting Add _ROLE_FUNCTION ROLE_ID: "+m.get("ROLE_ID"));
				sqlTemplate+=query.getSQLinsert(m,"_ROLE_FUNCTION")+"\n";
			}
			Map<String,String> _GEN_HDR = new HashMap<>();
			_GEN_HDR.put("RPT_ID", rptValue.get(0).get("RPT_ID"));
			_GEN_HDR.put("RPT_NAME",nameRpt);
			_GEN_HDR.put("ADV_CRIT", null);
			_GEN_HDR.put("CREATE_DATE", Process.toDateSqlFormat(Process.dateTimeNow()));
			_GEN_HDR.put("CREATE_BY", userName);
			_GEN_HDR.put("UPDATE_DATE", Process.toDateSqlFormat(Process.dateTimeNow()) );
			_GEN_HDR.put("UPDATE_BY", userName);
			/*get string query insert _GEN_RPT_HDR*/
			sqlTemplate+=query.getSQLinsert(_GEN_HDR,"_GEN_RPT_HDR")+"\n";
			/*get string query insert _GEN_RPT_DTL*/
			for(Map<String, String> m:filterValue)
			{
				m.put("TABLE_ID", menuId.get("id"));
				sqlTemplate+=query.getSQLinsert(m,"_GEN_RPT_DTL")+"\n";
			}
			String SQL_TEXT="";
			/*get string query insert REPORT_QUERY*/
			for(Map<String, String> m:rptValue)
			{
				SQL_TEXT=m.get("SQL_TEXT");
				SQL_TEXT=SQL_TEXT.replaceAll("'", "''");/*value string '...' can't insert to table new replace ''...'' can insert to table*/
				m.put("SQL_TEXT",SQL_TEXT);
				sqlTemplate+=query.getSQLinsert(m,"REPORT_QUERY")+"\n";
				m.put("view_name",nameRpt);
				m.put("menu_id",menuId.get("id"));
			}
			Map<String, String> m=rptValue.get(0);
			/*get string query insert EXPORT_DS_CONFIG*/
			sqlTemplate+=query.getSQLinsert(m,"EXPORT_DS_CONFIG")+"\n";
			sqlTemplate+="\ncommit transaction\nend try\nbegin catch\n\tPRINT 'ERROR Script'\n\trollback transaction\nend catch";
			/*execute sql string and return flag for check error*/
			flag = query.update(sqlTemplate);
			Logger.debug("sqlTemplate insert : "+sqlTemplate);
		}
		if(flag==0)
			return "ERROR";
		return "";
	}
	public String editSetting(String userName, Map<String, String> menuValue,
			List<Map<String, String>> roleValue,
			List<Map<String, String>> rptValue,
			List<Map<String, String>> filterValue, Map<String, String> HDRValue) {
		String sqlTemplate="begin transaction\nbegin try\n";
		Map<String,String> tempMenu=new HashMap<>();
		tempMenu.putAll(menuValue);
		tempMenu.remove("id");
		/*get string query update DMS_MENU*/
		sqlTemplate+=query.getSQLupdate(tempMenu,"DMS_MENU")+" WHERE id='"+menuValue.get("id")+"'"+"\n";
		sqlTemplate+=" delete _ROLE_FUNCTION WHERE FCN_CODE='"+menuValue.get("name")+"' \n";
		/*get string query insert _ROLE_FUNCTION*/
		for(Map<String, String> m:roleValue)
		{
			sqlTemplate+=query.getSQLinsert(m,"_ROLE_FUNCTION")+"\n";
		}
		/*get string query update _GEN_RPT_HDR*/
		tempMenu=new HashMap<>();
		tempMenu.putAll(HDRValue);
		tempMenu.remove("RPT_ID");
		sqlTemplate+=query.getSQLupdate(HDRValue,"_GEN_RPT_HDR")+" WHERE RPT_ID='"+HDRValue.get("RPT_ID")+"'"+"\n";
		sqlTemplate+=" delete _GEN_RPT_DTL WHERE RPT_ID ='"+HDRValue.get("RPT_ID")+"' \n";
		/*get string query insert _GEN_RPT_DTL*/
		for(Map<String, String> m:filterValue)
		{
			m.put("TABLE_ID", menuValue.get("id"));
			sqlTemplate+=query.getSQLinsert(m,"_GEN_RPT_DTL")+"\n";
		}

		String SQL_TEXT="";
		sqlTemplate+=" delete REPORT_QUERY WHERE RPT_ID ='"+HDRValue.get("RPT_ID")+"' \n";
		/*get string query insert REPORT_QUERY*/
		for(Map<String, String> m:rptValue)
		{
			SQL_TEXT=m.get("SQL_TEXT");
			SQL_TEXT=SQL_TEXT.replaceAll("'", "''");
			m.put("SQL_TEXT",SQL_TEXT);
			sqlTemplate+=query.getSQLinsert(m,"REPORT_QUERY")+"\n";
		}
		/*get string query update EXPORT_DS_CONFIG*/
		sqlTemplate+=query.getSQLupdate(rptValue.get(0),"EXPORT_DS_CONFIG")+" WHERE menu_id='"+menuValue.get("id")+"'"+"\n";

		sqlTemplate+="\ncommit transaction\nend try\nbegin catch\n\tPRINT 'ERROR Script'\n\trollback transaction\nend catch";
		Logger.debug("sqlTemplate update : "+sqlTemplate);
		int flag=0;
		flag = query.update(sqlTemplate);
		if(flag==0)
			return "ERROR";
		return "";
	}

	public String getMaxRpt() {
		Map<String,String> rpt_id=new HashMap<>();
		rpt_id=Data.getByQuery(query, "SELECT MAX(rpt_id) as rpt_id FROM REPORT_QUERY");
		String temp=rpt_id.get("rpt_id");
		if(!Process.isNullOrEmpty(temp))
		{
			temp=temp.replace("RPT_", "");
			int number = Integer.parseInt(temp);
			number++;
			temp="";
			int sizeNum = String.valueOf(number).length();

			for(int i=0;i<4-sizeNum;i++)
			{
				temp+="0";
			}
			temp="RPT_"+temp+String.valueOf(number);
		}
		return temp;
	}
	public List<Map<String,String>> getDeptInCtrlRpt_Org() {
		List<Map<String,String>> list=queryRDT.list("SELECT dept_code FROM CtrlRpt_Org");
		return list;
	}
	public List<Map<String,String>> getTableMenu() {
		String sqlText="SELECT menu.*,hdr.RPT_ID FROM DMS_MENU menu LEFT JOIN _GEN_RPT_HDR hdr on (menu.name=hdr.RPT_NAME)";
		List<Map<String,String>> m=query.list(sqlText);
		return m;
	}


	@SuppressWarnings("unchecked")
	public Map<String,String> generateExcel(JSONObject objParam) throws ParseException {

		Map<String,String> result = new HashMap<String,String>();
//		try {

			// --- Listing Report List For Export
			JSONObject objRptExport = (JSONObject) new JSONParser().parse((String) objParam.get("reportExport").toString());
			JSONObject objExportParam = new JSONObject();
			// Loop Report Export
			Iterator<String> itr = objRptExport.keySet().iterator();
			while (itr.hasNext()){
				String key = itr.next();

				// Get Report ID
				JSONObject objRptId = (JSONObject) new JSONParser().parse(objRptExport.get(key).toString());

				// Get Report Config
				objParam.put("RPTID",  (String) objRptId.get("reportID"));
				//objExportParam.put("userRole",  (String) objParam.get("userRole"));
				JSONObject objRptConfig = getReportConfig(objParam);

				// Get Export Dataset Date
				objParam.put("date1", (String) objParam.get("startDate"));
				objParam.put("date2", (String) objParam.get("endDate"));
				objParam.put("dsFieldname", (String) objRptConfig.get("SORTING"));
				System.out.println("==== objParam:" + objParam.toString());

				JSONObject objDsExport= getDsExport(objParam);

				//System.out.println("==== checkJSONObject: objExportParam ====");
				checkJSONObject(objDsExport);

				String userRole =  (String)objParam.get("userRole");
				String RPTNAME =  (String)objRptConfig.get("RPTNAME");
				String dsExport =  (String)objDsExport.get("dsExport");
				String SQLTEXT =  (String)objRptConfig.get("SQLTEXT");
				String SORTING =  (String)objRptConfig.get("SORTING");
				String condition =  (String)objDsExport.get("condition").toString();
				String code =  "NC";

				System.out.println("====  SQLTEXT: "+SQLTEXT);
				System.out.println("====  SORTING : "+SORTING);

				result = generateExcel2(userRole,RPTNAME,dsExport,SQLTEXT,SORTING,condition.toString(),code);
				//generateExcel2(role,dsName,dsExport,String sql, String sorting,String condition,String code){
				//Process.log(result);
				
				result.put("RPTNAME", RPTNAME);


			}

//			listFieldName((String) objRptId.get("reportID"));
//			List<Map<String,String>> fieldname = listFieldName((String) objRptId.get("reportID"));
//			checkSearchResult(fieldname);
//				System.out.println("=== RPTID : " +  (String) objParam.get("RPTID"));
//				System.out.println("===" + key + " : " +  (String) objRptExport.get(key));
//			System.out.println("==== objParam:" + objParam.toString());

//		}catch(Exception err) {
//		     System.out.println("==== Exception:" + err.toString());
//		}


		return result;
	}

	public Object getTableRoleByName(String dsName) {
		String sqlText="SELECT * FROM _ROLE_FUNCTION WHERE FCN_CODE='"+dsName+"'";
		List<Map<String,String>> m=query.list(sqlText);
		return m;
	}

	public Object getTableByName(String table,String condition) {
		String sqlText="SELECT * FROM "+table;
		if(!Process.isNullOrEmpty(condition)) sqlText+=" "+condition;
		Object m=query.list(sqlText);
		return m;
	}

	public Object getRptLAndConfig(String dsName) {
		String sqlText="SELECT * FROM _ROLE_FUNCTION WHERE FCN_CODE='"+dsName+"'";
		List<Map<String,String>> m=query.list(sqlText);
		return m;
	}

	public Object getTableRoleRoleId() {
		String sqlText="SELECT ROLE_ID FROM _ROLE_FUNCTION GROUP BY ROLE_ID ORDER BY ROLE_ID";
		List<Map<String,String>> m=query.list(sqlText);
		return m;
	}

    public void checkParam(JSONObject objSearch) {
    	//JSONArray objEntity= (JSONArray) objSearch.getOrDefault("entity", null);
		System.out.println("" );
		System.out.println("" );
		System.out.println("----------------------------------------------------------");
		System.out.println("=== Reports Validation === " );
		System.out.println("=== sql : " + (String) objSearch.get("sql"));
		System.out.println("" );
		System.out.println("=== pcsDate : " +  (String) objSearch.get("pcsDate"));
		System.out.println("=== role : " +  (String) objSearch.get("role"));
		System.out.println("=== entityGroup : " +  (String) objSearch.get("entityGroup"));
		System.out.println("=== showAll : " +  (String) objSearch.get("showAll"));
		//System.out.println("=== entity : " +  (String) objSearch.get("entity")); //(String) objEntity.toJSONString());
		//System.out.println("=== showAll : " +  (String) objSearch.get("showall"));
		//System.out.println("=== JSONObject : " + objSearch.toJSONString());
		//System.out.println("----------------------------------------------------------");
		//System.out.println("" );


    }

    public void checkJSONObject(JSONObject objEntity) {
		System.out.println("" );
		System.out.println("----------------------------------------------------------");
		System.out.println("=== JSONObject === " );
//		JSONArray arrEntity= (JSONArray) objSearch.getOrDefault("entity", null);
//		JSONObject objEntity = (JSONObject) arrEntity.get(0);
 		try{
				Iterator<String> itr = objEntity.keySet().iterator();
				while (itr.hasNext()){
					String key = itr.next();
					System.out.println("===" + key + " : " +  (String) objEntity.get(key).toString());

				}
			}catch(Exception err) {}
    }

    public void checkSearchResult(List<Map<String, String>> list ) {
    	int record = list.size();
    	Boolean header = false;
		System.out.println("" );
		System.out.println("" );
		System.out.println("=== record count : " +  record);

		if(list.size() > 0){
			Map<String, String> column  = list.get(0);
	        for(Map.Entry<String, String> entry : column.entrySet()){
	        	System.out.print(entry.getKey() + "	|	");
	        }
	        System.out.println("" );


			for (Map<String, String> m : list) {
	            for(Map.Entry<String, String> entry : m.entrySet()){
	            	System.out.print(m.get(entry.getKey())  + "	|	");
	            }
	            System.out.println("" );
			}
			System.out.println("----------------------------------------------------------");
			System.out.println("" );
		}

    }

    public JSONObject getDsExport(JSONObject objParam) {
    	//checkJSONObject(objParam);
    	JSONObject json = new JSONObject();
    	StringBuilder condition=new StringBuilder();
    	String date1 = (String)objParam.get("date1");
    	String date2 = (String)objParam.get("date2");
 		String fieldName = "DS."+ (String)objParam.get("dsFieldname");
 		String dsExport = "";
 		if(Process.isNotNull((String)objParam.get("condition"))) 	condition.append((String)objParam.get("condition").toString());
    	date1 = Process.toDateSqlFormat(date1);
		date2 = Process.toDateSqlFormat(date2);

		if(!Process.isNullOrEmpty(date1) && !Process.isNullOrEmpty(date2))  {
 			condition.append(" AND ("+fieldName+" BETWEEN '"+date1+"' AND '"+date2+"') ");
 			dsExport="_"+date1.replaceAll("-", "")+"-"+date2.replaceAll("-", "");
 		} else if(!Process.isNullOrEmpty(date1) && Process.isNullOrEmpty(date2)) {
 			condition.append(" AND ("+fieldName+" = '"+date1+"') ");
 			dsExport="_"+date1.replaceAll("-", "");
 		} else if(!Process.isNullOrEmpty(date2) && Process.isNullOrEmpty(date1)) {
 			condition.append(" AND ("+fieldName+" = '"+date2+"') ");
 			dsExport="_"+date2.replaceAll("-", "");
 		} else {
 			//dsExport="_"+date1.replaceAll("-", "");
 		}

		json.put("dsExport", dsExport);
		json.put("condition",condition);

		return json;
    }

    public JSONObject getReportConfig(JSONObject objParam) {
    	JSONObject json = new JSONObject();
    	String userRole = (String)objParam.get("userRole");
    	String RPTID = (String)objParam.get("RPTID");
 		String RPTNAME = "";
 		String SQLTEXT = "";
 		String SORTING = "";

		if (listRptName.size() == 0) {
			listRptName = listRptName(userRole);
		}

		for (Map<String, String> temp : listRptName) {
			if (temp.get("RPTID").equals(RPTID)) {
				RPTNAME = temp.get("RPTNAME");
				SQLTEXT = temp.get("SQLTEXT");
				SORTING = temp.get("SORTING");
				//System.out.println("===SQLTEXT : " + SQLTEXT);
				//System.out.println("===SORTING : " + SORTING);
			}
		}

		json.put("RPTNAME", RPTNAME);
		json.put("SQLTEXT", SQLTEXT);
		json.put("SORTING", SORTING);

		return json;
    }

}