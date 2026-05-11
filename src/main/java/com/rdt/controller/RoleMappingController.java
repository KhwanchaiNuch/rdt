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
import com.rdt.service.LogService;

//import com.rdt.service.RDTClassificationService;
import com.rdt.service.RoleMappingService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
//import com.rdt.service.LogService;

@Controller
@RequestMapping(value = "/utilities/rolemapping")
public class RoleMappingController {
	@Value("${paginationInq.max}") private String max;
	static Map<String, String> props; @Value("${jdbc.schema.rdt}")private String DB_NAME;
	
	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	//private RDTClassificationService rdtClassification = new RDTClassificationService();	
	private RoleMappingService RoleMappingService = new RoleMappingService();	

	private final String TABLE_NAME = "_AF1_ROLE_MAP";
	private final String MAIN_MENU = "Utilities";
	private final String MENU_GROUP = "Utilities";
	private final String MENU = "rolemapping";
	private final String fcnCode = "Role Mapping";
	

	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String roleMapping(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
        props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "roleMapping";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		//String role = (String) request.getSession().getAttribute("userRole");
		//String perm = roleService.getDeptCode(role, fcnCode);

		try {
			//json.put("range", RoleMappingService.listCount(perm, objReq, max, request));
			//json.put("data", RoleMappingService.list(perm, objReq, max, request));
			json.put("range", RoleMappingService.listCount(objReq, max, request));
			json.put("data", RoleMappingService.list(objReq, max, request));			
			json.put("lang", SessionControl.USER_LANG);

			Logger.writeAF1(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		String role_user = (String) objReq.get("role_user");
		String objId = (String) objReq.get("OBJID");
		String eff_date = (String) objReq.get("eff_date");
		
		try {
			if (role_user != "" && eff_date != "" && role_user != null && eff_date != null) {
				JSONArray roleMapping = RoleMappingService.getById(role_user, eff_date,
						"_AF1_ROLE_MAP");
				if (roleMapping.size() > 0) {
					json.put("roleMapping", roleMapping.get(0));
				} else {
					json.put("roleMapping", new JSONObject());
				}
			} else {
				json.put("roleMapping", new JSONObject());								
			}			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			//Boolean maintPerm = roleService.permission(param);
			//json.put("permUpdate", maintPerm);
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));
	
			Logger.debug("+++++++++++ REV Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			//Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}	


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		//json.put("rdt042", rdtClassification.getByClsID("042", dataSet));
		json.put("roleMappingList", RoleMappingService.getRoleSetUp(dataSet));
		String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", fcnCode);
		param.put("mode", "A");
		//Boolean maintPerm = roleService.permission(param);
		//json.put("permAdd", maintPerm);
		//String permGrp = "";
		/*JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), fcnCode);
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}*/
		//if (permGrp == "") { permGrp = "GMO,TL"; }
		//json.put("permGrp", permGrp);
		//String perm = roleService.getDeptCode(role, fcnCode);
		//json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		//props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		//String permGrp = (String) request.getSession().getAttribute("userSection");
		String mode = Action.UPDATE;

		//String[] arrOfPermGrp = permGrp.split(",");
		//permGrp = arrOfPermGrp[0];
		String msg = "";
		String status = Action.SUCCESS;

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		json.put("status", Action.SUCCESS);
		json.put("msg", "");

		JSONObject roleMapping = new JSONObject();
		//JSONObject finalProductProgram = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();
		
		try { 
			roleMapping = (JSONObject) new JSONParser().parse(objReq.get("data").toString());		
			//finalProductProgram = (JSONObject) new JSONParser().parse(objReq.get("finalProductProgram").toString());

			String strProcessing = "";
			JSONArray mdrdtroleMapping = new JSONArray();	
			
			newValue = roleMapping;	
			
			String role_user = (String) roleMapping.get("role_user");
			String eff_date = (String) roleMapping.get("eff_date");		
			
			if (roleMapping.get("OBJID") == null || roleMapping.get("OBJID") == ""
					|| roleMapping.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtroleMapping = new JSONArray();

				mdrdtroleMapping = RoleMappingService.getById(role_user, eff_date,"_AF1_ROLE_MAP");

				if (mdrdtroleMapping.size() > 0) {
					status = Action.FAIL;
					msg = "An error Role Mapping Id.";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrProductProgram = RoleMappingService.getById(role_user, eff_date,"_AF1_ROLE_MAP");			
			if(arrProductProgram.size() > 0) {oldValue = (Map<String, String>) arrProductProgram.get(0);}

			// productProgram.put("pcs_dte", productProgram.get("data_date"));
			//productProgram.put("start_dte", productProgram.get("data_date"));
			//productProgram.put("end_dte", "31/12/9999");

			if (roleMapping.get("OBJID") != null && roleMapping.get("OBJID") != "" ) {		
				//strProcessing = RoleMappingService.edit(roleMapping, permGrp, request, "_AF1_ROLE_MAP");
				strProcessing = RoleMappingService.edit(roleMapping, request, "_AF1_ROLE_MAP");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT ;		
					strProcessing = RoleMappingService.add(roleMapping, request, "_AF1_ROLE_MAP");
				}
				else {
					mode = "COPY";
					//mode = Action.COPY;
					strProcessing = RoleMappingService.add(roleMapping, request, "_AF1_ROLE_MAP");
				}
				//strProcessing = RoleMappingService.add(roleMapping, permGrp, request, "_AF1_ROLE_MAP");
				
			}
			newValue.remove("dept_code");
			oldValue.remove("dept_code");
			Logger.writeAF1(request, newValue, oldValue, props, mode,"S");

			if (!strProcessing.equals("success")) {
				Logger.writeAF1(request, newValue, oldValue, props, mode,"F");

				json.put("status", Action.FAIL);
				json.put("msg", "An error Role Mapping data.");
				return json.toString();
			}
			String sql = "";
		
		} 
		catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			Logger.writeAF1(request, newValue, oldValue, props, mode,"F");
			return json.toString();
		}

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
				JSONArray arrayApplication = RoleMappingService.getByOBJID(objIDsArray[i], "_AF1_ROLE_MAP" + "");
				if (arrayApplication.size() > 0) {
					JSONObject obj = (JSONObject) arrayApplication.get(0);
					oldValue = obj;
					
					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					//Boolean maintPerm = roleService.permission(param);
					//if (maintPerm) {

						String role_user = (String) obj.get("role_user");
						String eff_date = Process.toDateSqlFormat((String) obj.get("eff_date"));

						//sql = RoleMappingService.scriptDelete("_AF1_ROLE_MAP", " WHERE role_user ='"+ role_user + "'" + "and eff_date = '" + eff_date + "'");
						sql = RoleMappingService.scriptDelete("_AF1_ROLE_MAP"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = RoleMappingService.runScriptDelete(sql, objIDsArray[i]);

						
						oldValue.remove("dept_code");
						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
							Logger.writeAF1(request, newValue, oldValue, props, mode,"S");

						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							Logger.writeAF1(request, newValue, oldValue, props, mode,"F");
							return json.toJSONString();
						}
					//} else {
					/*	flag = 0;
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						//Logger.write(request, newValue, oldValue, props, mode,"F");
						break;
					}*/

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
			json.put("data", RoleMappingService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
}
