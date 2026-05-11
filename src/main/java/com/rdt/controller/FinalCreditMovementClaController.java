package com.rdt.controller;

import java.util.HashMap;
import java.util.List;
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
import com.rdt.service.FinalCreditMovementClaService;
import com.rdt.service.RDTCrdlAvailabilityService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService; 
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService; 
import com.rdt.service.Process; 

@Controller
@RequestMapping(value = "/credit/creditmovement")
public class FinalCreditMovementClaController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditMovementClaService CreditMovementCla = new FinalCreditMovementClaService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTCrdlAvailabilityService rdtCrdlAvailabilityService = new RDTCrdlAvailabilityService();

	private final String TABLE_NAME = "MD_Final_Credit_Line_Availability";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "creditmovement";
	private final String MENU = "CLA";

    private final String fcnCode = "DER_CLA";
    
    @Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/cla", method = RequestMethod.GET)
	public String creditMovementClaFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTOstdDailyController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "finalCla";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cla/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
  		RDTOstdDailyController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_CLA");

		try {
			json.put("range", CreditMovementCla.listCount(perm, objReq, max));
			json.put("data", CreditMovementCla.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTOstdDailyController.props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cla/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String credit_line_id = (String) objReq.get("credit_line_id");
		String data_date = (String) objReq.get("data_date");

		try {
			if (credit_line_id != "" && data_date != "" && credit_line_id != null && data_date != null) {
				JSONArray arrcrdlAvailability = rdtCrdlAvailabilityService.getByCreditLineID(credit_line_id, data_date,
						"MD_RDT_Credit_Line_Availability");
				if (arrcrdlAvailability.size() > 0) {
					json.put("crdlAvailability", arrcrdlAvailability.get(0));
				} else {
					json.put("crdlAvailability", new JSONObject());
				}
  

			} else {
				json.put("crdlAvailability", new JSONObject());
	 
				
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_CLA");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "CLA");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ app Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cla/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		//json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		json.put("rdt019",rdtClassification.getByClsID("019", dataSet));
		json.put("rdt020",rdtClassification.getByClsID("020", dataSet));
		//json.put("rdt040",rdtClassification.getByClsID("040", dataSet));
		//json.put("rdt055",rdtClassification.getByClsID("055", dataSet));
		//json.put("rdt057",rdtClassification.getByClsID("057", dataSet));
		//json.put("rdt058",rdtClassification.getByClsID("058", dataSet));
		//json.put("rdtAPPS_09",rdtClassification.getByClsID("APPS_09", dataSet));

        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_CLA");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_CLA");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "TL";
		}
		json.put("permGrp", permGrp);				
		String perm = roleService.getDeptCode(role, "DER_CLA");
		json.put("perm", perm);
		
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"CLA","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
