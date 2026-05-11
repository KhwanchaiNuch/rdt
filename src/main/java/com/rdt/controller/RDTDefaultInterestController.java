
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
import com.rdt.service.RDTDefaultInterestService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/defaultinterest")
public class RDTDefaultInterestController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTDefaultInterestService rdtDefaultInterestService = new RDTDefaultInterestService();

	private final String TABLE_NAME = "MD_RDT_Default_Interest";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "defaultinterest";
	private final String fcnCode = "Default Interest";

	static Map<String, String> props;
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtDefaultInterestFlow(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdDefaultInterest";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "defaultinterest/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtDefaultInterestService.listCount(perm, objReq, max, request));
			json.put("data", rdtDefaultInterestService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			//objReq.remove("page");
			//objReq.remove("management");
			Logger.write(request, props, Action.SEARCH,objReq.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "defaultinterest/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		
		String objId = (String) objReq.get("OBJID");
		

		try {
			if (account_id != null && data_date != null) {
				JSONArray defaultInterest = rdtDefaultInterestService.getByDEFIid(account_id, data_date,"MD_RDT_Default_Interest");
				if (defaultInterest.size() > 0) {
					json.put("defaultInterest", defaultInterest.get(0));	
				} else {
					json.put("defaultInterest", new JSONObject());
				}
				JSONArray arrFinalDefaultInterest =  rdtDefaultInterestService.getByDEFIid(account_id, data_date, "MD_Final_Default_Interest");
				if (arrFinalDefaultInterest.size() > 0) {
					json.put("finalDefaultInterest", arrFinalDefaultInterest.get(0));
				} else {
					json.put("finalDefaultInterest", new JSONObject());
				}
				
			} else {
				json.put("defaultInterest", new JSONObject());
				json.put("finalDefaultInterest", new JSONObject());		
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "defaultinterest/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
		 	

		String deptCode = (String) req.getSession().getAttribute("userSection");
		System.out.println("Dept : " + deptCode);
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
		
		if (permGrp == "") { permGrp = "TL"; }
		 
		json.put("permGrp", permGrp);
		System.out.println("Perm GRP : " + permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		System.out.println("Perm Get Dept : " + perm);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

		
		
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "defaultinterest/json; charset=UTF-8" })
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

		JSONObject defaultInterest = new JSONObject();
		JSONObject finalDefaultInterest = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			defaultInterest = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalDefaultInterest = (JSONObject) new JSONParser().parse(objReq.get("finalDefaultInterest").toString());		

			String strProcessing = "";
			JSONArray mdrdtdefaultInterest = new JSONArray();	
			
			newValue = defaultInterest;	
			
			String account_id = (String) defaultInterest.get("account_id");
			String data_date = (String) defaultInterest.get("data_date");
			String dept_code = (String) defaultInterest.get("dept_code");
			
			if (defaultInterest.get("OBJID") == null || defaultInterest.get("OBJID") == ""
					|| defaultInterest.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtdefaultInterest = new JSONArray();

				mdrdtdefaultInterest = rdtDefaultInterestService.getByDEFIid(account_id, data_date,"MD_RDT_Default_Interest");

				if (mdrdtdefaultInterest.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrdefaultInterest = rdtDefaultInterestService.getByDEFIid(account_id, data_date,"MD_RDT_Default_Interest");			
			if(arrdefaultInterest.size() > 0) {oldValue = (Map<String, String>) rdtDefaultInterestService.getByDEFIid(account_id, data_date,"MD_RDT_Default_Interest").get(0);}
			
			defaultInterest.put("pcs_dte", defaultInterest.get("data_date"));
			defaultInterest.put("start_dte", defaultInterest.get("data_date"));
			defaultInterest.put("end_dte", "31/12/9999");

			if (defaultInterest.get("OBJID") != null && defaultInterest.get("OBJID") != "") {
				JSONObject objmdrdtDefaultInterestServiceFinal = new JSONObject();
				objmdrdtDefaultInterestServiceFinal.put("OBJID", finalDefaultInterest.get("OBJID"));
				objmdrdtDefaultInterestServiceFinal.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtDefaultInterestServiceFinal.put("dept_code", finalDefaultInterest.get("dept_code"));
				rdtDefaultInterestService.edit(objmdrdtDefaultInterestServiceFinal, permGrp, request,"MD_Final_Default_Interest");

				strProcessing = rdtDefaultInterestService.edit(defaultInterest, dept_code, request, "MD_RDT_Default_Interest");
			} 
			else {
				if(objReq.get("mode").toString().equals("add")) {									
				mode = Action.INSERT;
				}else {
					mode = Action.COPY;					
				}				
				strProcessing = rdtDefaultInterestService.add(defaultInterest, dept_code, request, "MD_RDT_Default_Interest");
			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Default Interest Flow data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtdefaultInterest =  rdtDefaultInterestService.getByDEFIid(account_id, data_date,"MD_RDT_Default_Interest");
				
				newValue = (JSONObject) mdrdtdefaultInterest.get(0);
				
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
				JSONArray arrayApplication = rdtDefaultInterestService.getByOBJID(objIDsArray[i]);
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

//						sql = rdtDefaultInterestService.scriptDelete("MD_RDT_Default_Interest", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'");
						
						sql = rdtDefaultInterestService.scriptDelete("MD_RDT_Default_Interest"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtDefaultInterestService.runScriptDelete(sql, objIDsArray[i]);

/*						sql = rdtDefaultInterestService.scriptDelete("MD_RDT_Default_Interest", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'");
						rdtDefaultInterestService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtDefaultInterestService.scriptDelete("MD_RDT_Default_Interest", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'");
						rdtDefaultInterestService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtDefaultInterestService.scriptDelete("MD_RDT_Default_Interest", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'");
						rdtDefaultInterestService.runScriptDelete(sql, objIDsArray[i]);*/

						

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
			json.put("data", rdtDefaultInterestService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	
}
