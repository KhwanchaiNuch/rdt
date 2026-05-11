package com.rdt.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.commons.codec.binary.Base64;
import org.apache.commons.codec.binary.StringUtils;
import org.codehaus.jackson.map.ObjectMapper;
import org.codehaus.jackson.type.TypeReference;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.model.ExcelOption;
import com.rdt.service.Action;
import com.rdt.service.ExcelBuilder;
import com.rdt.service.ExportDsService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RoleTableService;

@Controller
@RequestMapping(value = "/utilities")
public class ExportDsController {

	List<Map<String,String>> listRptName = new ArrayList<>();
	private RoleTableService roleService = new RoleTableService();
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
    @RequestMapping(value = "/exportexcel", method = RequestMethod.GET)
    public String export(Model model,HttpServletRequest req, HttpServletResponse res) throws Exception {
    	System.out.println("************** ExportDsController");
    	ExportDsService exp = new ExportDsService();
        Process.setPageResource();
        model.addAttribute("listDs",exp.listExportDs());
        List<Map<String, String>>  menuListExport = exp.listMenuExport((String) req.getSession().getAttribute("userRole"));
        model.addAttribute("menuesExport", menuListExport);
        return "export";
    }

    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/getRptName", method = RequestMethod.GET)
    public @ResponseBody String getRptName(HttpServletRequest req, HttpServletResponse res) throws Exception {
        ExportDsService exp = new ExportDsService();
        String userRole = (String)req.getSession().getAttribute("userRole");
        JSONObject json = new JSONObject();
        listRptName =  exp.listRptName(userRole);

        json.put("listRptName",listRptName);

        return json.toString();
    }

    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/getField", method = RequestMethod.GET)
    public @ResponseBody String getField( @RequestParam("rptId") String rptId,HttpServletRequest req, HttpServletResponse res) throws Exception {
        ExportDsService exp = new ExportDsService();
        JSONObject json = new JSONObject();

        json.put("fieldName", exp.listFieldName(rptId));
        return json.toString();
    }

//    @RequestMapping(value = "/export/exportfile", method = RequestMethod.POST, produces={"application/json; charset=UTF-8"})
//	public @ResponseBody String getDownloadFile(@RequestBody String parameter, HttpServletRequest request) throws Exception {


    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/exportfile", method = RequestMethod.GET, produces={"application/json; charset=UTF-8"})
	public @ResponseBody String getDownloadFile(@RequestParam("value") String parameter, HttpServletRequest request) throws Exception {
    	ExportDsService exportService = new ExportDsService();
    	Map<String,String> result=new HashMap<>();
		JSONObject json = new JSONObject();
		parameter = StringUtils.newStringUtf8(Base64.decodeBase64(parameter));

		JSONObject objParam= (JSONObject) new JSONParser().parse(parameter);
		//String perm = roleService.getDeptCode(role, "DEPT_CODE");
		String userRole = (String) request.getSession().getAttribute("userRole");
//		String role="'FSO_COMMSVC_GRP3_AP','IPI_PAYMENT_AP','FSO_TL_GRP3_AP','FIN_USER_AP','FSO_TL_GRP2_AP','FSO_TL_GRP1_AP','FSO_NEWACCT_GRP2_AP','FSO_NEWACCT_GRP1_AP','FSO_COMMSVC_GRP1_AP','FSO_COMMSVC_GRP2_AP','FSO_PAYMENT_GRP1_AP','IPI_TL_AP','IPI_COMMSVC_AP','SUPPORT_USER_AP','GMO_USER_AP','GMO_SUPER_USER_AP','FSO_PAYMENT_GRP2_AP','FSO_PAYMENT_GRP3_AP','GFC_USER'";
		String role = (String) request.getSession().getAttribute("userRole");
		objParam.put("userRole", role);
		result = exportService.generateExcel( objParam);
		String resultExport = result.get("msg");

		System.out.println("==== parameter :" +  parameter);
		System.out.println("==== result :" +  result);
		String msg = "";
		String RPTNAME = "";
		msg = result.get("msg");
    	if(!Process.isNullOrEmpty(result.get("dataSize"))) {
    		msg+= " total : "+result.get("dataSize")+" rows.";
    		RPTNAME = result.get("RPTNAME");
    	}

    	request.setAttribute("remark","EXPORT "+RPTNAME+" "+msg);
		
		
		try {
			//json.put("msg", msg);
			Map<String,String> props = new HashMap<>();
			props.put("dbName",  DB_NAME);
			props.put("menuGroup",  "UTILITIES");
			props.put("subMenu",  "Export Reports");
        	Logger.write(request, props, Action.EXPORT);
		
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
//		return json.toJSONString();

		return resultExport;
	}

   public @ResponseBody String getDownLoad2(
    		@RequestParam("RPTNAME") String RPTNAME,
    		@RequestParam("startDte") String startDte,
    		@RequestParam("endDte") String endDte,
    		@RequestParam("ds") String ds,
    		@RequestParam("group") String group,
    		HttpServletRequest req,
    		HttpServletResponse res) throws Exception {
    	 String userName = (String)req.getSession().getAttribute("userName");
         String userRole = (String)req.getSession().getAttribute("userRole");
         Logger.debug("-------------------------------------------");
    	 Logger.debug("Request User : "+userName+"("+userRole+") , IP : "+(String)req.getSession().getAttribute("ip"));
    	 ExportDsService exp = new ExportDsService();
    	String msg = "";
    	String SQLTEXT = "";
        String SORTING = "";
	    String condition = "";
	    String dsExport= ds;
	    if (group.equals("CONSO")) {
	    	if (!Process.isNullOrEmpty(startDte) && !Process.isNullOrEmpty(startDte)) {
		    	SQLTEXT += " SELECT dts, start_dte as [Data Set Date], end_dte, acc_type, bot_code, weight, cre_dte_tme, user_id,"
		    			+ "'"+group+"_GL_Mapping_' + CONVERT (VARCHAR(40), START_DTE) + '.xlsx' as file_name"
		    			+ " FROM CMD_GL_MAPPING"
		    			+ " WHERE"
		    			+ " DTS = '"+ds+"'"
		    			+ " AND  start_dte = '"+Process.toDateSqlFormat(startDte)+"' "
		    			+ " and end_dte = '"+Process.toDateSqlFormat(endDte)+"'";
		    }
	    } else {
	    	if (!Process.isNullOrEmpty(startDte) && !Process.isNullOrEmpty(startDte)) {
		    	SQLTEXT += " SELECT dts, start_dte as [Data Set Date], end_dte, acc_type, rpt_ccy, same_rpt_ccy_f, bot_code, weight, cre_dte_tme, user_id,"
		    			+ "'"+group+"_FI_GL_Mapping_' + CONVERT (VARCHAR(40), START_DTE) + '.xlsx' as file_name"
		    			+ " FROM MD_GL_MAPPING"
		    			+ " WHERE"
		    			+ " DTS = '"+ds+"'"
		    			+ " AND  start_dte = '"+Process.toDateSqlFormat(startDte)+"' "
		    			+ " and end_dte = '"+Process.toDateSqlFormat(endDte)+"'";
		    }
	    }


        String code = "";
    	System.out.println("--------loadFile---------");
    	  try{
		            Map<String,String> result=new HashMap<>();
//		            Map<String,String> props = Process.setProperties("", "", req);
		            Map<String,String> props = new HashMap<>();
		            if(!Process.isNullOrEmpty(SQLTEXT))
		            {
		            	System.out.println("tik test userRole="+userRole);
	            	    System.out.println("tik test RPTNAME="+RPTNAME);
	            	    System.out.println("tik test dsExport="+dsExport);
	            	    System.out.println("tik test SQLTEXT="+SQLTEXT);
	            	    System.out.println("tik test SORTING="+SORTING);
	            	    System.out.println("tik test condition="+condition);
	            	    System.out.println("tik test code="+code);


		            	result = exp.generateExcel2(userRole,RPTNAME,dsExport,SQLTEXT,SORTING,condition.toString(),code);
		            	msg = result.get("msg");
		            	if(!Process.isNullOrEmpty(result.get("dataSize"))) {
		            		msg+= " total : "+result.get("dataSize")+" rows.";
		            	}

		            	req.setAttribute("remark","EXPORT "+RPTNAME+" "+msg);
		            	props.put("dbName",  DB_NAME);
		            	Logger.write(req, props, Action.EXPORT);
            }

          }catch(ExceptionInInitializerError ex){
          	Logger.error(ex);
          	ex.printStackTrace();
          }

    	  JSONObject json = new JSONObject();
          json.put("msg", msg); //System.out.println("JSON : "+json.toString());

    	  return json.toString();
    }

    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/get-code", method = RequestMethod.GET)
    public @ResponseBody String getCode(Model model,HttpServletRequest req, HttpServletResponse res) throws Exception {
        ExportDsService exp = new ExportDsService();
        JSONObject json = new JSONObject();
        json.put("dsCode", exp.mapCodeExportDs());
        return json.toString();
    }

    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/code", method = RequestMethod.GET)
    public @ResponseBody String code(Model model,HttpServletRequest req, HttpServletResponse res,
            @RequestParam("ds") String ds,
            @RequestParam("date") String date) throws Exception {

        ExportDsService exp = new ExportDsService();
        JSONObject json = new JSONObject();
        json.put("codes", exp.listDeptCode(ds, date));
        return json.toString();
    }

    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/find", method = RequestMethod.GET)
    public @ResponseBody String find(Model model,HttpServletRequest req, HttpServletResponse res,
            @RequestParam("ds") String ds,
            @RequestParam("date") String date) throws Exception {

        ExportDsService exp = new ExportDsService();
        JSONObject json = new JSONObject();
        json.put("num", exp.chkData(ds, date));
        return json.toString();
    }

    @RequestMapping(value = "/export/{ds}", method = RequestMethod.GET)
    public void downloadDs(Model model,HttpServletRequest req, HttpServletResponse res,
            @PathVariable String ds,
            @RequestParam("date") String date,
            @RequestParam("code") String code) throws Exception {

        ExportDsService exp = new ExportDsService();
        exp.generateExcel(ds,date,code);
    }

    @RequestMapping(value = "/export/test", method = RequestMethod.GET)
    public void download(Model model,HttpServletRequest req, HttpServletResponse res) throws Exception {

        //set excel style
        ExcelOption e = new ExcelOption();
        e.setSheetName("TEST NAME");
//        e.setLockedColumn("HEAD 1");
        e.setBgHeaderColor(ExcelBuilder.RGB(255,230,102));
        e.setAlignRightColumn("HEAD 2,HEAD 4");
//        Map<String,XSSFColor> mc = new HashMap<String,XSSFColor>();
//        mc.put("HEAD 2", ExcelBuilder.RGB(205,255,255));
//        mc.put("HEAD 5", ExcelBuilder.RGB(255,0,255));
//        e.setBgInputColor(mc);
//        Map<String,String> hc = new HashMap<String,String>();
//        hc.put("HEAD 4", "input type varchar");
//        e.setInputComment(hc);
//        Map<Integer,Map<String,String>> dc = new HashMap<Integer,Map<String,String>>();
        Map<String,String> md = new HashMap<String,String>();
        md.put("HEAD 1","Please check HEAD 4 sjdhfskjdhfks dhfkjshdk fshkd hfjsdhf ksdhfhskdhfkjsd hfksdhfkjs hdkshjfhsdk hfsjkd hk");
        md.put("HEAD 4","Wrong type");
//        dc.put(1, md);
        md = new HashMap<String,String>();
        md.put("HEAD 1","");
        md.put("HEAD 2","Remove special character");
//        dc.put(3, md);
//        e.setDangerColumn(dc);
        List<Integer> hide = new ArrayList<Integer>();
        hide.add(1);
        e.setHideHeaderRowNumber(hide);
        e.setFreezeRow(2);
        //------------------//

        //set header column
        List<Map<String,String>> lh = new ArrayList<Map<String,String>>();
        Map<String,String> mh = new HashMap<String,String>();
        mh.put("1", "hide 1");
        mh.put("2", "hide 2");
        mh.put("3", "hide 3");
        mh.put("4", "hide 4");
        mh.put("5", "hide 5");
        lh.add(mh);
        Map<String,String> mh2 = new HashMap<String,String>();
        mh2.put("1", "HEAD 1");
        mh2.put("2", "HEAD 2");
        mh2.put("3", "HEAD 3333333333333333333333333333");
        mh2.put("4", "HEAD 4");
        mh2.put("5", "HEAD 5");
        lh.add(mh2);
        //------------------//

        //set data
        List<Map<String,String>> l = new ArrayList<Map<String,String>>();
        Map<String,String> m = new HashMap<String,String>();
        m.put("1", "aasdasdasdasdasdasdasdasdasd");
        m.put("2", "b");
        m.put("3", "c");
        m.put("4", "d");
        m.put("5", "e");
        l.add(m);
        m = new HashMap<String,String>();
        m.put("1", "aa");
        m.put("2", "bbbknbkknkkk");
        m.put("3", "cc");
        m.put("4", "dd");
        m.put("5", "ee");
        l.add(m);
        m = new HashMap<String,String>();
        m.put("1", "aaasdasda");
        m.put("2", "bbbknbkknkkasasdasasdk");
        m.put("3", "ccfgdfc");
        m.put("4", "dghjghjd");
        m.put("5", "esdfdse");
        l.add(m);
        //------------------//

        //pass parameter to export
        ExcelBuilder.CreateWorkbook(lh, l, e, "30/05/2017 test-file.");
    }


    /*Begin add report*/
    @SuppressWarnings({ "unused" })
    @RequestMapping(value = "/export/processing", method = RequestMethod.POST, produces={"application/json; charset=UTF-8"} )
    public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
    	//if(Process.isNullOrEmpty(props))props = Process.setProperties(DB_NAME, TABLE_NAME,request);
    //	Map<String,String> propSetting = Process.setProperties("", "", request);
    	Map<String,String> propSetting = new HashMap<String, String>();
    	propSetting.put("dbName", DB_NAME);
    	ExportDsService exp = new ExportDsService();
		final long start = System.nanoTime();
        ObjectMapper mapper = new ObjectMapper();
        JSONObject obj = (JSONObject) new JSONParser().parse(req);
        Map<String, String> menuValue = mapper.readValue(obj.get("menuValue").toString(), new TypeReference<Map<String, String>>(){});
        Map<String, String> HDRValue = mapper.readValue(obj.get("HDRValue").toString(), new TypeReference<Map<String, String>>(){});
        List<Map<String, String>> roleValue = mapper.readValue(obj.get("roleValue").toString(), new TypeReference<List<Map<String, String>>>(){});
        List<Map<String, String>> rptValue = mapper.readValue(obj.get("rptValue").toString(), new TypeReference<List<Map<String, String>>>(){});
        List<Map<String, String>> filterValue = mapper.readValue(obj.get("filterValue").toString(), new TypeReference<List<Map<String, String>>>(){});

        String  userName = (String) request.getSession().getAttribute("userName");
        String  ip = (String) request.getSession().getAttribute("ip");
        String mode = Action.UPDATE;
        String msg = "";
        String status = Action.SUCCESS;

                 String flag="";
                 try{
	                 if(obj.get("mode").equals("new"))
	                 {
	                	 Logger.debug("IP:"+ip+" - "+userName+" Add Setting Export Dataset '"+menuValue.get("name")+"'");
	                	 flag=exp.addSetting(userName,menuValue,roleValue,rptValue,filterValue);
	                 }
	                 else
	                 {
	                	 Logger.debug("IP:"+ip+" - "+userName+" Edit Setting Export Dataset '"+menuValue.get("name")+"'");
	                	 flag=exp.editSetting(userName,menuValue,roleValue,rptValue,filterValue,HDRValue);
	                 }

                 }catch(ExceptionInInitializerError ex){
                 	Logger.error(ex);
                 	ex.printStackTrace();
                 }

                 if(!flag.equals("ERROR")){
                	 if(obj.get("mode").equals("new"))
                	 {
                 	   mode = Action.INSERT;
                	 }
                	 else
                	 {
                		mode = Action.UPDATE;
                	 }
                	 Logger.write(request, propSetting, Action.EXPORT," Setting Export : "+menuValue.get("name"));
                     msg = "edit-data-success";
                }else{
                    msg = "exception.FAIL";
                    status = Action.FAIL;
                }
                if(status.equals(Action.SUCCESS)){

                }
        final long end = (System.nanoTime() - start) / 1000000;
        return Process.buildNotify(status, msg).toString();
    }
    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/getSetting", method = RequestMethod.GET)
    public @ResponseBody String getSetting(
    		@RequestParam("mode") String mode,
    		@RequestParam("dsName") String dsName,
    		HttpServletRequest req, HttpServletResponse res) throws Exception {
        ExportDsService exp = new ExportDsService();
        JSONObject json = new JSONObject();
        try{
		        List<Map<String,String>> listAllMenu = exp.getTableMenu();
		        json.put("listDept", exp.getDeptInCtrlRpt_Org());
		        json.put("dataMenu", listAllMenu);
		        if(mode.toLowerCase().equals("new"))
		        {
			        json.put("rptID", exp.getMaxRpt());
		        }
		        else{
		        	List<Map<String,String>> hdr=(List<Map<String,String>>) exp.getTableByName("_GEN_RPT_HDR", "WHERE RPT_NAME='"+dsName+"'");
		        	json.put("dataHDR", hdr.get(0));
		        	json.put("dataDTL", exp.getTableByName("_GEN_RPT_DTL","WHERE RPT_ID = '"+hdr.get(0).get("RPT_ID")+"'"));
		        	String idMenu="";
		        	for(Map<String,String> m:listAllMenu)
		        	{
		        		if(m.get("name").equals(dsName))
		        		{
		        			idMenu = m.get("id");
		        			break;
		        		}
		        	}
		        	List<Map<String,String>> config=(List<Map<String,String>>) exp.getTableByName("EXPORT_DS_CONFIG","WHERE  menu_id = '"+idMenu+"'");
		        	List<Map<String,String>> rpt=(List<Map<String,String>>) exp.getTableByName("REPORT_QUERY","WHERE RPT_ID LIKE '"+hdr.get(0).get("RPT_ID")+"%'");
		        	for(Map<String,String> m:rpt)
		        	{
		        		m.putAll(config.get(0));
		        	}
		        	json.put("dataRPT",rpt );
		        }

        }catch(ExceptionInInitializerError ex){
        	Logger.error(ex);
        	ex.printStackTrace();
        }

        return json.toString();
    }
    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/getListRole", method = RequestMethod.GET)
    public @ResponseBody String getListRole(@RequestParam("dsName") String dsName,HttpServletRequest req, HttpServletResponse res) throws Exception {
        ExportDsService exp = new ExportDsService();
        JSONObject json = new JSONObject();
        try{
        	json.put("dataRole", exp.getTableRoleByName(dsName));

        }catch(ExceptionInInitializerError ex){
        	Logger.error(ex);
        	ex.printStackTrace();
        }

        return json.toString();
    }
    @SuppressWarnings("unchecked")
    @RequestMapping(value = "/export/getAllRoleId", method = RequestMethod.GET)
    public @ResponseBody String getAllRoleId(HttpServletRequest req, HttpServletResponse res) throws Exception {
        ExportDsService exp = new ExportDsService();
        JSONObject json = new JSONObject();
        try{
        	json.put("ROLE_IDOp", exp.getTableRoleRoleId());

        }catch(ExceptionInInitializerError ex){
        	Logger.error(ex);
        	ex.printStackTrace();
        }

        return json.toString();
    }

    @RequestMapping(value = "/export/setLogTimeFromScript", method = RequestMethod.GET)
    public @ResponseBody String setLogTimeFromScript(@RequestParam("Time") String time, HttpServletRequest req, HttpServletResponse res) throws Exception {
    	Logger.debug("Finished view download export file : " + time);
    	String result = "success";
    	return result;
    }

    /*End add report*/
}
