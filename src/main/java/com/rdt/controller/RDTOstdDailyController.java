package com.rdt.controller;

import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.service.Action;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTOstdDailyService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;
 

@Controller
@RequestMapping(value = "/maintenance/crd/outstandingdaily")
public class RDTOstdDailyController {

	@Value("${paginationInq.max}")
	private String max;
	//@Value("${jdbc.schema.rdt}")
	//private String DB_NAME;

	//private final String fcnCode = "Outstanding Daily";

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTOstdDailyService rdtOstdDailyService = new RDTOstdDailyService();

	private final String TABLE_NAME = "MD_RDT_Outstanding_Daily";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "OUTSTANDINGDAILY";
	private final String fcnCode = "Outstanding Daily";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
    
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtOstdDaily(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
        props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdOstdDaily";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtOstdDailyService.listCount(perm, objReq, max, request));
			json.put("data", rdtOstdDailyService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "ostdDaily/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String account_id = (String) objReq.get("account_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");


		try {
			if (account_id != "" && data_date != "" && account_id != null && data_date != null) {
				JSONArray ostdDaily = rdtOstdDailyService.getByAccountId(account_id, data_date,
						"MD_RDT_Outstanding_Daily");
				if (ostdDaily.size() > 0) {
					json.put("ostdDaily", ostdDaily.get(0));
				} else {
					json.put("ostdDaily", new JSONObject());
				}

				JSONArray arrFinalOstdDaily = rdtOstdDailyService.getByAccountId(account_id, data_date,
						"MD_Final_Outstanding_Daily");
				if (arrFinalOstdDaily.size() > 0) {
					json.put("finalOutstaningDaily", arrFinalOstdDaily.get(0));
				} else {
					json.put("finalOutstaningDaily", new JSONObject());
				}


				//json.put("listExpectedCreditLossDetail", rdtOstdMonthlyService.getByTransactionId(account_id, data_date,"MD_RDT_Expected_Credit_Loss_Detail"));
				 

			} else {
				json.put("ostdDaily", new JSONObject());
				json.put("finalOutstaningDaily", new JSONObject());
				//json.put("listExpectedCreditLossDetail", new JSONArray());
				  
				
			}
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "ostdDaily/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
 
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		  
		String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", fcnCode);
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), fcnCode);
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "ostdDaily/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String permGrp = (String) request.getSession().getAttribute("userSection");
		String mode = Action.UPDATE;

		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		String msg = "";
		String status = Action.SUCCESS;

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		json.put("status", Action.SUCCESS);
		json.put("msg", "");

		JSONObject ostdDaily = new JSONObject();
		JSONObject finalOutstaningDaily = new JSONObject();
		//JSONArray listExpectedCreditLossDetail = new JSONArray();

		//String data_type = objReq.get("data_type").toString();
		//System.out.println("data_type : "+data_type);
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>(); 

		try { 
			ostdDaily = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalOutstaningDaily = (JSONObject) new JSONParser().parse(objReq.get("finalOutstaningDaily").toString());
			//listExpectedCreditLossDetail = (JSONArray) new JSONParser().parse(objReq.get("listExpectedCreditLossDetail").toString());
		 	String strProcessing = "";
			JSONArray mdrdtostdMonthly = new JSONArray();

		 	newValue = ostdDaily;
		    
		    String account_id = (String) ostdDaily.get("account_id");
			String data_date = (String) ostdDaily.get("data_date");
			String debt_code = (String) ostdDaily.get("dept_code");
		 	 
			//String strProcessing = "";

			if (ostdDaily.get("OBJID") == null || ostdDaily.get("OBJID") == ""
					|| ostdDaily.get("OBJID").toString().isEmpty()) {

				JSONArray mdrdtostdDaily = new JSONArray();

				mdrdtostdDaily = rdtOstdDailyService.getByAccountId(account_id, data_date,
						"MD_RDT_Outstanding_Daily");

                //if(mdrdtostdDaily.size() > 0) {oldValue = (Map<String, String>) rdtOstdDailyService.getByAccountId(account_id, data_date,"MD_RDT_Outstanding_Daily").get(0);}

				if (mdrdtostdDaily.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

            JSONArray arrostdDaily = rdtOstdDailyService.getByAccountId(account_id, data_date,"MD_RDT_Outstanding_Daily"); 
            if(arrostdDaily.size() > 0) {oldValue = (Map<String, String>) rdtOstdDailyService.getByAccountId(account_id, data_date,"MD_RDT_Outstanding_Daily").get(0);}	

			ostdDaily.put("pcs_dte", ostdDaily.get("data_date"));
			ostdDaily.put("start_dte", ostdDaily.get("data_date"));
			ostdDaily.put("end_dte", "31/12/9999");

			if (ostdDaily.get("OBJID") != null && ostdDaily.get("OBJID") != "") { 

				JSONObject objmdrdtOstdDailyServiceFinal = new JSONObject();
				objmdrdtOstdDailyServiceFinal.put("OBJID", finalOutstaningDaily.get("OBJID"));
				objmdrdtOstdDailyServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtOstdDailyServiceFinal.put("dept_code", finalOutstaningDaily.get("dept_code"));
				rdtOstdDailyService.edit(objmdrdtOstdDailyServiceFinal, permGrp, request,"MD_Final_Outstanding_Daily");

				//strProcessing = rdtOstdDailyService.edit(ostdDaily, permGrp, request, "MD_RDT_Outstanding_Daily");
				strProcessing = rdtOstdDailyService.edit(ostdDaily, debt_code, request, "MD_RDT_Outstanding_Daily");
			} else {
			    
				 if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				 }else {
					mode = Action.COPY;
				 }
				//strProcessing = rdtOstdDailyService.add(ostdDaily, permGrp, request, "MD_RDT_Outstanding_Daily"); 
				strProcessing = rdtOstdDailyService.add(ostdDaily, debt_code, request, "MD_RDT_Outstanding_Daily");
			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Outstanding Daily data.");
				return json.toString();
			}
			//String sql = "";

		    if (json.get("status").equals(Action.SUCCESS)) {
		    	JSONArray mdrdtostdDaily2 = new JSONArray();
				mdrdtostdDaily2 = rdtOstdDailyService.getByAccountId(account_id,data_date,"MD_RDT_Outstanding_Daily");
  
				newValue = (JSONObject) mdrdtostdDaily2.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			} 
		 
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

//		if (json.get("status").equals(Action.SUCCESS)) {
//  		Logger.write(request, newValue, oldValue, props, mode);
//		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String remove(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = Process.getUserRole();
		String mode = Action.DELETE;
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String[] objIDsArray = objIds.split(",");
		String sql = "";
		int flag = 0;

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();		

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = rdtOstdDailyService.getByOBJID(objIDsArray[i], "MD_RDT_Outstanding_Daily" + "");
				if (arrayApplication.size() > 0) {
					JSONObject obj = (JSONObject) arrayApplication.get(0);
					oldValue = obj;

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {

						String account_id = (String) obj.get("account_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtOstdDailyService.scriptDelete("MD_RDT_Outstanding_Daily", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'");
						
						sql = rdtOstdDailyService.scriptDelete("MD_RDT_Outstanding_Daily"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtOstdDailyService.runScriptDelete(sql, objIDsArray[i]);
 

						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
							Logger.write(request, newValue, oldValue, props, mode,"S");
						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							Logger.write(request, newValue, oldValue, props, mode,"F");
							return json.toJSONString();
						}
					} else {
						flag = 0;
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						Logger.write(request, newValue, oldValue, props, mode,"F");
						break;
					}

				} else {
					json.put("status", Action.FAIL);
					json.put("msg", "An error not data select.");
					return json.toJSONString();
				}
			}
		} else {
			json.put("status", Action.FAIL);
			json.put("msg", "An error not data select.");
		}

		return json.toJSONString();
	}

	
}
