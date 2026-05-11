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
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTValuationService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/valuation")
public class RDTValuationController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTValuationService rdtValuationService = new RDTValuationService();

	private final String TABLE_NAME = "MD_RDT_Valuation";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "valuation";
	private final String fcnCode = "Valuation";
	
	static Map<String, String> props;	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtValuation(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);

		return "mdValuation";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "valuation/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtValuationService.listCount(perm, objReq, max, request));
			json.put("data", rdtValuationService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			//objReq.remove("page");
			//objReq.remove("management");
			Logger.write(request, props, Action.SEARCH,objReq.toString());


//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "valuation/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		
		  String valuation_group_id = (String) objReq.get("valuation_group_id"); 
		  String valuation_date = (String) objReq.get("valuation_date"); 
		  String data_date = (String) objReq.get("data_date");
		  String objId = (String) objReq.get("OBJID");
		  
		try {
			if (valuation_group_id != null && data_date != null ) {				
				JSONArray valuation = rdtValuationService.getByValuationId(valuation_group_id, data_date, "MD_RDT_Valuation",valuation_date);
				if (valuation.size() > 0) {
					json.put("valuation", valuation.get(0));
					
				} else {
					json.put("valuation", new JSONObject());
				}
				JSONArray arrFinalValuation =  rdtValuationService.getByValuationId(valuation_group_id, data_date, "MD_Final_Valuation",valuation_date);
				if (arrFinalValuation.size() > 0) {
					json.put("finalValuation", arrFinalValuation.get(0));
				} else {
					json.put("finalValuation", new JSONObject());
				}
			} else {
				json.put("valuation", new JSONObject());
				json.put("finalValuation", new JSONObject());
		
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

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		System.out.println("json1 : "+json);
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "valuation/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
		json.put("rdt004", rdtClassification.getByClsID("004", dataSet));
		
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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "valuation/json; charset=UTF-8" })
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

		JSONObject valuation = new JSONObject();
		JSONObject finalValuation = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			valuation = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalValuation = (JSONObject) new JSONParser().parse(objReq.get("finalValuation").toString());
			
			String strProcessing = "";
			JSONArray mdrdtValuation = new JSONArray();
			
			newValue = valuation;
			
			String valuation_group_id = (String) valuation.get("valuation_group_id");
			String valuation_date = (String) valuation.get("valuation_date"); 
			String data_date = (String) valuation.get("data_date");
			String dept_code = (String) valuation.get("dept_code");
			
			if (valuation.get("OBJID") == null || valuation.get("OBJID") == ""
					|| valuation.get("OBJID").toString().isEmpty()) {
				//JSONArray mdrdtvaluation = new JSONArray();
				
				mdrdtValuation = rdtValuationService.getByValuationId(valuation_group_id, data_date,"MD_RDT_Valuation",valuation_date);
								
				if (mdrdtValuation.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrValuation = rdtValuationService.getByValuationId(valuation_group_id, data_date,"MD_RDT_Valuation",valuation_date);			
			if(arrValuation.size() > 0) {oldValue = (Map<String, String>) rdtValuationService.getByValuationId(valuation_group_id, data_date,"MD_RDT_Valuation",valuation_date).get(0);}
	
			valuation.put("pcs_dte", valuation.get("data_date"));
			valuation.put("start_dte", valuation.get("data_date"));
			valuation.put("end_dte", "31/12/9999");

			if (valuation.get("OBJID") != null && valuation.get("OBJID") != "") {
				JSONObject objValuationServiceFinal = new JSONObject();				
				objValuationServiceFinal.put("OBJID", finalValuation.get("OBJID"));
				objValuationServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objValuationServiceFinal.put("dept_code", finalValuation.get("dept_code"));
				rdtValuationService.edit(objValuationServiceFinal, permGrp, request,"MD_Final_Valuation");

				
				strProcessing = rdtValuationService.edit(valuation, dept_code, request, "MD_RDT_Valuation");
			} else {
				if(objReq.get("mode").toString().equals("add")) {				
					mode = Action.INSERT;
				}else {
					mode = Action.COPY;					
				}				
				strProcessing = rdtValuationService.add(valuation, dept_code, request, "MD_RDT_Valuation");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Valuation data.");
				return json.toString();
			}

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtValuation = rdtValuationService.getByValuationId(valuation_group_id, data_date,"MD_RDT_Valuation",valuation_date);
				if(mdrdtValuation != null) {
					newValue = (JSONObject) mdrdtValuation.get(0);

				}
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				//Logger.write(request, newValue, oldValue, props, mode,"F");
			}		
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

//		if (json.get("status").equals(Action.SUCCESS)) {
////		Logger.write(request, newValue, oldValue, props, mode);
//		}

		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "valuation/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtValuationService.getByOBJID(objIDsArray[i]);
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

						String valuation_group_id = (String) obj.get("valuation_group_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtValuationService.scriptDelete("MD_RDT_Valuation", " WHERE valuation_group_id ='"
//								+ valuation_group_id + "'" + "and valuation_date = '" + data_date + "'");
						sql = rdtValuationService.scriptDelete("MD_RDT_Valuation"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtValuationService.runScriptDelete(sql, objIDsArray[i]);

//						sql = rdtValuationService.scriptDelete("MD_RDT_Valuation", " WHERE valuation_group_id ='"
//								+ valuation_group_id + "'" + "and valuation_date = '" + data_date + "'");
//						rdtValuationService.runScriptDelete(sql, objIDsArray[i]);
//
//						sql = rdtValuationService.scriptDelete("MD_RDT_Valuation", " WHERE valuation_group_id ='"
//								+ valuation_group_id + "'" + "and valuation_date = '" + data_date + "'");
//						rdtValuationService.runScriptDelete(sql, objIDsArray[i]);
//
//						sql = rdtValuationService.scriptDelete("MD_RDT_Valuation", " WHERE valuation_group_id ='"
//								+ valuation_group_id + "'" + "and valuation_date = '" + data_date + "'");
//						rdtValuationService.runScriptDelete(sql, objIDsArray[i]);

						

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
			json.put("data", rdtValuationService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}

	
}
