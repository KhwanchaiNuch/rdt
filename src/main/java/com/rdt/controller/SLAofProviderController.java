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
import com.rdt.service.SLAofProviderService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTGuarantororEndorserService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;
 

@Controller
public class SLAofProviderController {

	@Value("${paginationInq.max}")
	private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private SLAofProviderService service = new SLAofProviderService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();

	private String fcnCode = "SLA OF PROVIDER";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;

	@RequestMapping(value = "/servicequality/mkc/slap", method = RequestMethod.GET)
	public String mdFinal(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
 		
 		props = Process.setProperties(DB_NAME, "MD_RDT_SLA_of_Provider", "FINAL", "ServiceQuality",
				"SLAP", req);
		return "mdFinalSLAofProvider";
	}
	@RequestMapping(value = "/maintenance/mkc/slap", method = RequestMethod.GET)
	public String mdMaintenance(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
 		props = Process.setProperties(DB_NAME, "MD_RDT_SLA_of_Provider", "MAINTENANCE", "mkc",
				"SLAP", req);
		return "mdRDTSLAofProvider";
	}
	

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/maintenance/mkc/slap/search", method = RequestMethod.POST, produces = { "guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {

		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		if(objReq.get("pageType").toString().equals("maintenance")) {
			props = Process.setProperties(DB_NAME, "MD_RDT_SLA_of_Provider", "MAINTENANCE", "mkc",
					"SLAP", request);
		}else {
			props = Process.setProperties(DB_NAME, "MD_RDT_SLA_of_Provider", "FINAL", "ServiceQuality",
					"SLAP", request);
		}
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", service.listCount(perm, objReq, max, request));
			json.put("data", service.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/maintenance/mkc/slap/detail", method = RequestMethod.POST, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		String service_type_by_sla = (String) objReq.get("service_type_by_sla");
		String complaint_channel = (String) objReq.get("complaint_channel");
		try {
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			
			JSONArray data = new JSONArray();
			data = service.getData(service_type_by_sla, data_date,"MD_RDT_SLA_of_Provider",complaint_channel);
			if(data.size() > 0) {
				json.put("dataMaintenance", data.get(0));
			}
			
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/maintenance/mkc/slap/getList", method = RequestMethod.GET, produces = { "guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
        
        json.put("rdt066",rdtClassification.getByClsID("066", dataSet)); 
        json.put("rdt062",rdtClassification.getByClsID("062", dataSet));
        json.put("rdt059",rdtClassification.getByClsID("059", dataSet));
        json.put("rdtSLAP07",rdtClassification.getByClsID("SLAP_07", dataSet));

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
	
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"BAD","Q"));

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/maintenance/mkc/slap/processing", method = RequestMethod.POST, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, "MD_RDT_SLA_of_Provider", "MAINTENANCE", "SLAP",
				"SLAofProvider", request);
		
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

		JSONObject obj = new JSONObject();

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		try {
			obj = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			newValue = obj;
			if (obj.get("OBJID") == null || obj.get("OBJID") == ""
					|| obj.get("OBJID").toString().isEmpty()) {

				String service_type_by_sla = (String) obj.get("service_type_by_sla");
				String complaint_channel = (String) obj.get("complaint_channel");
				String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));
				
				JSONArray dataOldValue = new JSONArray();
				dataOldValue = service.getData(service_type_by_sla, data_date,"MD_RDT_SLA_of_Provider",complaint_channel);
				if (dataOldValue.size() > 0) {
					oldValue = (Map<String, String>) dataOldValue.get(0);
				}
				
				JSONArray data = new JSONArray();
				data = service.getData(service_type_by_sla, data_date,"MD_RDT_SLA_of_Provider",complaint_channel);
				if (data.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			String strProcessing = "";

			obj.put("pcs_dte", obj.get("data_date"));
			obj.put("start_dte", obj.get("data_date"));
			obj.put("end_dte", "31/12/9999");

			if (obj.get("OBJID") != null && obj.get("OBJID") != "") {

				strProcessing = service.edit(obj, obj.get("dept_code").toString(),request,"MD_RDT_SLA_of_Provider");
			} else {

				if (objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				} else {
					mode = Action.COPY;
				}
				strProcessing = service.add(obj, obj.get("dept_code").toString(), request,"MD_RDT_SLA_of_Provider");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error data.");
				return json.toString();
			}
			
			System.out.println("oldValue : "+oldValue);
			System.out.println("newValue : "+newValue);
			
			if (json.get("status").equals(Action.SUCCESS)) {
				
				Logger.write(request, newValue, oldValue, props, mode, "S");
			} else {
				Logger.write(request, newValue, oldValue, props, mode, "F");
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
	@RequestMapping(value = "/maintenance/mkc/slap/remove", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String remove(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = Process.getUserRole();
		String mode = Action.DELETE;
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String pageType = (String) objReq.get("pageType");
		String[] objIDsArray = objIds.split(",");
		String sql = "";
		int flag = 0;

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = new JSONArray();
				if(pageType.equals("maintenance")) {
					arrayApplication = service.getByOBJID(objIDsArray[i],"MD_RDT_SLA_of_Provider" + "");
				}else {
					arrayApplication = service.getByOBJID(objIDsArray[i],"MD_Final_SLA_of_Provider" + "");

				}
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
						if(pageType.equals("maintenance")) {
							sql = service.scriptDelete("MD_RDT_SLA_of_Provider",
								" WHERE OBJID ='" + objIDsArray[i] + "'");
						}else {
							sql = service.scriptDelete("MD_Final_SLA_of_Provider",
									" WHERE OBJID ='" + objIDsArray[i] + "'");
						}
						flag = service.runScriptDelete(sql, objIDsArray[i]);

						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
							Logger.write(request, newValue, oldValue, props, mode, "S");
						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							Logger.write(request, newValue, oldValue, props, mode, "F");
							return json.toJSONString();
						}
					} else {
						flag = 0;
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						Logger.write(request, newValue, oldValue, props, mode, "F");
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
