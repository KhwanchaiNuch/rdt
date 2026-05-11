package com.rdt.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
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

import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.google.gson.Gson;
import com.rdt.service.Action;
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.RDTLegalOperationService;
import com.rdt.service.RDTClassificationService;
//import com.rdt.utils.Debugger;

@Controller
@RequestMapping(value = "/maintenance/crd/legaloperation")
public class RDTLegalOperationController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTLegalOperationService rdtLegalOperationService = new RDTLegalOperationService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();

	private final String TABLE_NAME = "MD_RDT_Legal_Operation";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "legaloperation";	
	private final String fcnCode = "LEGAL OPERATIONS";
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtLegalOperation(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdLegalOperation";
	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "legaloperation/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtLegalOperationService.listCount(perm, objReq, max, request));
			json.put("data", rdtLegalOperationService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "legaloperation/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		
		  String account_id = (String) objReq.get("account_id"); 
		  String legal_operation_date = (String) objReq.get("legal_operation_date");
		  String legal_operation_status = (String) objReq.get("legal_operation_status");
		  String data_date = (String) objReq.get("data_date");
 
		String objId = (String) objReq.get("OBJID");


		try {
			if (account_id != null && legal_operation_date != null && legal_operation_status != null ) {
				
				
				JSONArray legalOperation = rdtLegalOperationService.getByLopId(account_id, legal_operation_date,legal_operation_status,data_date,"MD_RDT_Legal_Operation");
				if (legalOperation.size() > 0) {
					json.put("legalOperation", legalOperation.get(0));				
				} else {
					json.put("legalOperation", new JSONObject());
				}

				JSONArray arrFinalLegalOperation =  rdtLegalOperationService.getByLopId(account_id, legal_operation_date,legal_operation_status,data_date, "MD_Final_Legal_Operation");
				if (arrFinalLegalOperation.size() > 0) {
					json.put("finalLegalOperation", arrFinalLegalOperation.get(0));
				} else {
					json.put("finalLegalOperation", new JSONObject());
				}				
			} else {
				json.put("legalOperation", new JSONObject());
				json.put("finalLegalOperation", new JSONObject());

				
			}
			System.out.println("objReq : "+objReq);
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

			Logger.debug("+++++++++++ LOP Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
			
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		System.out.println("json1 : "+json);
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "legaloperation/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
		json.put("rdt039", rdtClassification.getByClsID("039", dataSet));
		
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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "legaloperation/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String permGrp = (String) request.getSession().getAttribute("userSection");
		String mode = Action.UPDATE;

		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		String msg = "";
		String status = Action.SUCCESS;
		System.out.println("REQ DATA  : " + req);
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("OBJ REQ DATA  : " + objReq.toJSONString());
		json.put("status", Action.SUCCESS);
		json.put("msg", "");

		JSONObject legalOperation = new JSONObject();
		JSONObject finalLegalOperation = new JSONObject();
		
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			legalOperation = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalLegalOperation = (JSONObject) new JSONParser().parse(objReq.get("finalLegalOperation").toString());
			
			String strProcessing = "";
			JSONArray mdrdtLegalOperation = new JSONArray();
			
			newValue = legalOperation;

			String account_id = (String) legalOperation.get("account_id");
			String legal_operation_date = (String) legalOperation.get("legal_operation_date");
			String legal_operation_status = (String) legalOperation.get("legal_operation_status");
			String data_date = (String) legalOperation.get("data_date");
			String dept_code = (String) legalOperation.get("dept_code");
			String objid = (String) legalOperation.get("OBJID");
			
			if (legalOperation.get("OBJID") == null || legalOperation.get("OBJID") == ""
					|| legalOperation.get("OBJID").toString().isEmpty()) {
							
				//JSONArray mdrdtlegalOperation = new JSONArray();
				
				mdrdtLegalOperation = rdtLegalOperationService.getByLopId(account_id, legal_operation_date,legal_operation_status,data_date,"MD_RDT_Legal_Operation");
				
				
				if (mdrdtLegalOperation.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			} 
			//JSONArray arrLegalOperation = rdtLegalOperationService.getByLopId(account_id, legal_operation_date,legal_operation_status,data_date,"MD_RDT_Legal_Operation");			
			JSONArray arrLegalOperation = rdtLegalOperationService.getByOBJID(objid);
			System.out.println("DATAforOldValue  : " + arrLegalOperation);
			//if(arrLegalOperation.size() > 0) {oldValue = (Map<String, String>) rdtLegalOperationService.getByLopId(account_id, legal_operation_date,legal_operation_status,data_date,"MD_RDT_Legal_Operation").get(0);}
			if(arrLegalOperation.size() > 0) {oldValue = (Map<String, String>) rdtLegalOperationService.getByOBJID(objid).get(0);}
			
			legalOperation.put("pcs_dte", legalOperation.get("data_date"));
			legalOperation.put("start_dte", legalOperation.get("data_date"));
			legalOperation.put("end_dte", "31/12/9999");

			if (legalOperation.get("OBJID") != null && legalOperation.get("OBJID") != "") {

				JSONObject objLegalOperationServiceFinal = new JSONObject();				
				objLegalOperationServiceFinal.put("OBJID", finalLegalOperation.get("OBJID"));
				objLegalOperationServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objLegalOperationServiceFinal.put("dept_code", finalLegalOperation.get("dept_code"));
				rdtLegalOperationService.edit(objLegalOperationServiceFinal, permGrp, request,"MD_Final_Legal_Operation");
				
				strProcessing = rdtLegalOperationService.edit(legalOperation, dept_code, request, "MD_RDT_Legal_Operation");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtLegalOperationService.add(legalOperation, dept_code, request, "MD_RDT_Legal_Operation");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Legal Operation data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtLegalOperation = rdtLegalOperationService.getByLopId(account_id, legal_operation_date,legal_operation_status,data_date,"MD_RDT_Legal_Operation");
				
				newValue = (JSONObject) mdrdtLegalOperation.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}
			
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "legaloperation/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtLegalOperationService.getByOBJID(objIDsArray[i]);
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
						String legal_operation_date = Process.toDateSqlFormat((String) obj.get("legal_operation_date"));
						String legal_operation_status = (String) obj.get("legal_operation_status");
						
//						sql = rdtLegalOperationService.scriptDelete("MD_RDT_Legal_Operation", " WHERE account_id ='"
//								+ account_id + "'" + "and legal_operation_date = '" + legal_operation_date + "'" + "and legal_operation_status = '" + legal_operation_status + "'");
						sql = rdtLegalOperationService.scriptDelete("MD_RDT_Legal_Operation"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtLegalOperationService.runScriptDelete(sql, objIDsArray[i]);

					
						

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

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getdatalist", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String data = (String) objReq.get("data");
		try {
			json.put("data", rdtLegalOperationService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	
}
