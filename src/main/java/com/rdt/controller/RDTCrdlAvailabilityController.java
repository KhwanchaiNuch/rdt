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
import com.rdt.service.RDTCrdlAvailabilityService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;
 

@Controller                  
@RequestMapping(value = "/maintenance/crd/creditlineavailability")
public class RDTCrdlAvailabilityController {

	@Value("${paginationInq.max}")
	private String max;
	//@Value("${jdbc.schema.rdt}")
	//private String DB_NAME;

	//private final String fcnCode = "CREDIT LINE AVAILABILITY";

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTCrdlAvailabilityService rdtCrdlAvailabilityService = new RDTCrdlAvailabilityService();

	private final String TABLE_NAME = "MD_RDT_Credit_Line_Availability";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "CREDITLINEAVAILABILITY";
	private final String fcnCode = "Credit Line Availability";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
    
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtCrdAvailability(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
    	props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdCrdlAvailability";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "crdlAvailability/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtCrdlAvailabilityService.listCount(perm, objReq, max, request));
			json.put("data", rdtCrdlAvailabilityService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "crdlAvailability/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String credit_line_id = (String) objReq.get("credit_line_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");	

		try {
			if (credit_line_id != "" && data_date != "" && credit_line_id != null && data_date != null) {
				JSONArray crdlAvailability = rdtCrdlAvailabilityService.getByCreditLineID(credit_line_id, data_date,
						"MD_RDT_Credit_Line_Availability");
				if (crdlAvailability.size() > 0) {
					json.put("crdlAvailability", crdlAvailability.get(0));
				} else {
					json.put("crdlAvailability", new JSONObject());
				}
				JSONArray arrFinalcrdlAvailability = rdtCrdlAvailabilityService.getByCreditLineID(credit_line_id, data_date,
						"MD_Final_Credit_Line_Availability");
				if (arrFinalcrdlAvailability.size() > 0) {
					json.put("finalcrdlAvailability", arrFinalcrdlAvailability.get(0));
				} else {
					json.put("finalcrdlAvailability", new JSONObject());
				}
				 

			} else {
				json.put("crdlAvailability", new JSONObject());
	            json.put("finalcrdlAvailability", new JSONObject());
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "crdlAvailability/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 
		json.put("rdt019", rdtClassification.getByClsID("019", dataSet));	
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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "crdlAvailability/json; charset=UTF-8" })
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

		JSONObject crdlAvailability = new JSONObject();
		JSONObject finalcrdlAvailability = new JSONObject();

		//JSONArray listExpectedCreditLossDetail = new JSONArray();
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();		 

		try { 
			crdlAvailability = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
 			finalcrdlAvailability = (JSONObject) new JSONParser().parse(objReq.get("finalcrdlAvailability").toString());
			  
			String strProcessing = "";
			String strProcessingF = "";
			JSONArray mdrdtcrdlAvailability = new JSONArray();

			newValue = crdlAvailability;

			String credit_line_id = (String) crdlAvailability.get("credit_line_id");
			String data_date = (String) crdlAvailability.get("data_date");
			String dept_code = (String) crdlAvailability.get("dept_code");

			if (crdlAvailability.get("OBJID") == null || crdlAvailability.get("OBJID") == ""
					|| crdlAvailability.get("OBJID").toString().isEmpty()) {
 

				JSONArray mdcrdlAvailability = new JSONArray();

				mdcrdlAvailability = rdtCrdlAvailabilityService.getByCreditLineID(credit_line_id, data_date,
						"MD_RDT_Credit_Line_Availability");

				if (mdcrdlAvailability.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

 			JSONArray arrcrdlAvailability = rdtCrdlAvailabilityService.getByCreditLineID(credit_line_id, data_date,"MD_RDT_Credit_Line_Availability"); 
            if(arrcrdlAvailability.size() > 0) {oldValue = (Map<String, String>) rdtCrdlAvailabilityService.getByCreditLineID(credit_line_id, data_date,"MD_RDT_Credit_Line_Availability").get(0);}	

			crdlAvailability.put("pcs_dte", crdlAvailability.get("data_date"));
			crdlAvailability.put("start_dte", crdlAvailability.get("data_date"));
			crdlAvailability.put("end_dte", "31/12/9999");

			if (crdlAvailability.get("OBJID") != null && crdlAvailability.get("OBJID") != "") {

				JSONObject objmdrdtcrdlAvailabilityFinal = new JSONObject();
				objmdrdtcrdlAvailabilityFinal.put("OBJID", finalcrdlAvailability.get("OBJID"));
				objmdrdtcrdlAvailabilityFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtcrdlAvailabilityFinal.put("dept_code", finalcrdlAvailability.get("dept_code"));
				strProcessingF = rdtCrdlAvailabilityService.edit(objmdrdtcrdlAvailabilityFinal, permGrp, request,"MD_Final_Credit_Line_Availability");
 
				strProcessing = rdtCrdlAvailabilityService.edit(crdlAvailability, dept_code, request, "MD_RDT_Credit_Line_Availability");
			} else {

				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				 }else {
					mode = Action.COPY;
				 }

				strProcessing = rdtCrdlAvailabilityService.add(crdlAvailability, dept_code, request, "MD_RDT_Credit_Line_Availability");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Outstanding Monthly data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
		    	JSONArray mdrdtcrdlAvailability2 = new JSONArray();
		    	 
				mdrdtcrdlAvailability2 = rdtCrdlAvailabilityService.getByCreditLineID(credit_line_id,data_date,"MD_RDT_Credit_Line_Availability");
  
				newValue = (JSONObject) mdrdtcrdlAvailability2.get(0);
				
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
////		Logger.write(request, newValue, oldValue, props, mode);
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
				JSONArray arrayApplication = rdtCrdlAvailabilityService.getByOBJID(objIDsArray[i], "MD_RDT_Credit_Line_Availability" + "");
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

						String credit_line_id = (String) obj.get("credit_line_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtCrdlAvailabilityService.scriptDelete("MD_RDT_Credit_Line_Availability", " WHERE credit_line_id ='"
//								+ credit_line_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtCrdlAvailabilityService.scriptDelete("MD_RDT_Credit_Line_Availability"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtCrdlAvailabilityService.runScriptDelete(sql, objIDsArray[i]);
 
 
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
