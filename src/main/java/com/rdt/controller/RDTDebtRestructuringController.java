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

import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.Action;
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.RDTDebtRestructuringService;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTDebtRestructuringMethodService;
//import com.rdt.utils.Debugger;

@Controller
@RequestMapping(value = "/maintenance/crd")
public class RDTDebtRestructuringController {

	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTDebtRestructuringService debtRestructuringService = new RDTDebtRestructuringService();
	private RDTDebtRestructuringMethodService debtRestructuringMethodService = new RDTDebtRestructuringMethodService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();

	private final String TABLE_NAME = "MD_RDT_Debt_Restructuring";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "debtrestructuring";
	private final String fcnCode = "Debt Restructuring";
	//private Map<String, String> props;
	static Map<String, String> props;
	@Value("${jdbc.schema.rdt}")private String DB_NAME;
	
	@RequestMapping(value = "debtrestructuring", method = RequestMethod.GET)
	public String mdrdtJuristicCounterpartyServiceManagement(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdDebtRestructuring";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dr/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", debtRestructuringService.listCount(perm, objReq, max,request));
			json.put("data", debtRestructuringService.list(perm, objReq, max,request));
			json.put("lang", SessionControl.USER_LANG);
			//objReq.remove("management");
			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dr/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();	
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");
				
		
		try {
			if (account_id != "" && data_date != "" && account_id != null && data_date != null) {
				
				JSONArray debtRestructuring = debtRestructuringService.getByDebtRestructuringId(account_id, data_date,"MD_RDT_Debt_Restructuring");				
				if (debtRestructuring.size() > 0){
					json.put("debtRestructuring", debtRestructuring.get(0));	
					} 
				else {
					json.put("debtRestructuring", new JSONObject());
					}	
				
				JSONArray arrFinalDebtRestructuring =  debtRestructuringService.getByDebtRestructuringId(account_id, data_date, "MD_Final_Debt_Restructuring");
				if (arrFinalDebtRestructuring.size() > 0){
					json.put("finalDebtRestructuring", arrFinalDebtRestructuring.get(0));
					} 
				else {
					json.put("finalDebtRestructuring", new JSONObject());
					}	
				json.put("debtRestructuringMethod", debtRestructuringMethodService.getByDebtRestructuringMethodId(account_id, data_date, "MD_RDT_Debt_Restructuring_Method"));
				json.put("finalDebtRestructuringMethod", debtRestructuringMethodService.getByDebtRestructuringMethodId(account_id, data_date, "MD_Final_Debt_Restructuring_Method"));

			} 		
			else {
				json.put("debtRestructuring", new JSONObject());
				json.put("finalDebtRestructuring", new JSONObject());
				json.put("finalDebtRestructuringMethod", new JSONObject());
				json.put("debtRestructuringMethod", debtRestructuringMethodService.getByDebtRestructuringMethodId(account_id,data_date,"MD_RDT_Debt_Restructuring_Method"));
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
		
			Logger.debug("+++++++++++ Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
			
			
			
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dr/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		json.put("rdt025",rdtClassification.getByClsID("025", dataSet));
		json.put("rdt026",rdtClassification.getByClsID("026", dataSet));
		
		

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
		System.out.println("role : "+role);
		System.out.println("deptCode : "+deptCode);
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),fcnCode);
		if(permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		};
//		
//		String permGrp = (String) req.getSession().getAttribute("maintenanceGrp");
		
		if (permGrp == "") { permGrp = "GMO,TL"; }		 
		json.put("permGrp", permGrp);		
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);
		
//		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"JCP"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/debtrestructuring/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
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

		JSONObject debtRestructuring = new JSONObject();
		JSONObject finalDebtRestructuring = new JSONObject();
		JSONArray listdebtRestructuringMethod = new JSONArray();
		
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		
		 try { 
			 debtRestructuring = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			 finalDebtRestructuring = (JSONObject) new JSONParser().parse(objReq.get("finalDebtRestructuring").toString());
			 listdebtRestructuringMethod = (JSONArray) new JSONParser().parse(objReq.get("listdebtRestructuringMethod").toString());
			 
			String strProcessing = "";
			JSONArray mdrdtDebtRestructuring = new JSONArray();	
	
			newValue = debtRestructuring;

			String account_id = (String) debtRestructuring.get("account_id");
			String data_date = (String) debtRestructuring.get("data_date");
			String dept_code = (String) debtRestructuring.get("dept_code");
			
			if(debtRestructuring.get("OBJID") == null || debtRestructuring.get("OBJID") == "" 
					|| debtRestructuring.get("OBJID").toString().isEmpty() ) {
				//JSONArray mdrdtDebtorGroupArray = new JSONArray();
			
				mdrdtDebtRestructuring = debtRestructuringService.getByDebtRestructuringId(account_id, data_date, "MD_RDT_Debt_Restructuring");
			
				if(mdrdtDebtRestructuring.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrDebtRestructuring = debtRestructuringService.getByDebtRestructuringId(account_id, data_date,"MD_RDT_Debt_Restructuring");			
			if(arrDebtRestructuring.size() > 0) {oldValue = (Map<String, String>) debtRestructuringService.getByDebtRestructuringId(account_id, data_date,"MD_RDT_Debt_Restructuring").get(0);}
				
			debtRestructuring.put("pcs_dte",debtRestructuring.get("data_date"));
			debtRestructuring.put("start_dte",debtRestructuring.get("data_date"));
			debtRestructuring.put("end_dte","31/12/9999");
			
			if (debtRestructuring.get("OBJID") != null && debtRestructuring.get("OBJID") != "") {

				JSONObject objDebtRestructuringServiceFinal = new JSONObject();				
				objDebtRestructuringServiceFinal.put("OBJID", finalDebtRestructuring.get("OBJID"));
				objDebtRestructuringServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objDebtRestructuringServiceFinal.put("dept_code", finalDebtRestructuring.get("dept_code"));
				debtRestructuringService.edit(objDebtRestructuringServiceFinal, permGrp, request,"MD_Final_Debt_Restructuring");

				
				strProcessing = debtRestructuringService.edit(debtRestructuring, permGrp, request, "MD_RDT_Debt_Restructuring");						
			
			}else {
				
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = debtRestructuringService.add(debtRestructuring, dept_code, request, "MD_RDT_Debt_Restructuring");				
			}
					
			if(!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Debtor Group data.");
				return json.toString();
			}				
			String sql = "";
			System.out.print("+++++List Ctdg+++++ : "+listdebtRestructuringMethod.size());
			if(strProcessing.equals("success") ) {
				if(listdebtRestructuringMethod.size() > 0) {
					for(int i = 0 ;i < listdebtRestructuringMethod.size(); i++) {
						JSONObject obj = new JSONObject();
						obj = (JSONObject) new JSONParser().parse(listdebtRestructuringMethod.get(i).toString());
						obj.put("account_id",debtRestructuring.get("account_id"));
						obj.put("pcs_dte",obj.get("data_date"));
						obj.put("start_dte",obj.get("data_date"));
						obj.put("end_dte","31/12/9999");
						//obj.put("dept_code",obj.get("dept_code"));
						obj.put("dept_code",permGrp);
						if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
							strProcessing = debtRestructuringService.edit(obj, permGrp, request, "MD_RDT_Debt_Restructuring_Method");
						}else {
							strProcessing = debtRestructuringService.add(obj, permGrp, request, "MD_RDT_Debt_Restructuring_Method");
						}
						if(!strProcessing.equals("success")) {
							json.put("status", Action.FAIL);
							json.put("msg", "An error Debt Restructuring Method data.");
							return json.toString();
						}
					}
	
				}else {
					//data_date = Process.toDateSqlFormat((String) debtRestructuring.get("data_date"));
					sql = debtRestructuringService.scriptDelete("MD_RDT_Debt_Restructuring_Method", " WHERE account_id ='" + debtRestructuring.get("account_id") + "'" );
					debtRestructuringService.runScriptDelete(sql,debtRestructuring.get("account_id").toString());
				}
			}	
			
			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtDebtRestructuring = debtRestructuringService.getByDebtRestructuringId(account_id, data_date, "MD_RDT_Debt_Restructuring");
				
				newValue = (JSONObject) mdrdtDebtRestructuring.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}				
			
			
		}catch(Exception ex){ 
			json.put("status", Action.FAIL); 
			json.put("msg","Please try again"); 
			return json.toString(); 
		}
			 			
		if(json.get("status").equals(Action.SUCCESS)) {
//			Logger.write(request, newValue, oldValue, props, mode);
		}
		
		System.out.println(json.toString());
		return json.toString();
		
	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dr/remove", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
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
		
		if(objIDsArray.length > 0) {
			for(int i=0 ; i < objIDsArray.length; i++) {				
				JSONArray arrayDebtorGroup = debtRestructuringService.getByOBJID(objIDsArray[i]);	
				if(arrayDebtorGroup.size() > 0) {
					JSONObject obj = (JSONObject) arrayDebtorGroup.get(0);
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
											
//						sql = debtRestructuringService.scriptDelete("MD_RDT_Debt_Restructuring", " WHERE account_id ='"
//								+ account_id + "'" + " and data_date = '" + data_date + "'");
						
						sql = debtRestructuringService.scriptDelete("MD_RDT_Debt_Restructuring"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = debtRestructuringService.runScriptDelete(sql, objIDsArray[i]);


						sql = debtRestructuringService.scriptDelete("MD_RDT_Debt_Restructuring_Method", " WHERE account_id ='"
								+ account_id + "'" + " and data_date = '" + data_date + "'");
						debtRestructuringService.runScriptDelete(sql, objIDsArray[i]);

						if (flag > 0) {
							json.put("status",Action.SUCCESS);
							json.put("msg","Success");
							Logger.write(request, newValue, oldValue, props, mode,"S");

						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							Logger.write(request, newValue, oldValue, props, mode,"F");
							return json.toJSONString();
						}
					}else {
						flag = 0;		
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						Logger.write(request, newValue, oldValue, props, mode,"F");
						break;
					}
					
				}else {
					json.put("status", Action.FAIL);
					json.put("msg", "An error not data select.");
					return json.toJSONString();
				}
			}
				
		}else {
			json.put("status", Action.FAIL);
			json.put("msg", "An error not data select.");
		}
//		json = service.refreshData(graphIDsArray,processDate, userId, role, page);
		
		
		return json.toJSONString();
	}
	

}