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
import com.rdt.service.FinalInterestIntrvService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTInterestReferenceValueService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
 

@Controller
@RequestMapping(value = "/credit/interest")
public class FinalInterestIntrvController {
	
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private FinalInterestIntrvService InterestIntrv = new FinalInterestIntrvService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService(); 
	private RDTInterestReferenceValueService rdtInterestReferenceValueService = new RDTInterestReferenceValueService();	

	private final String TABLE_NAME = "MD_Final_Interest_Reference_Value";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "INTEREST";
	private final String MENU = "INTRV";

	private final String fcnCode = "DER_INTRV";
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;	
	@RequestMapping(value = "/intrv", method = RequestMethod.GET)
	public String InterestIntrvFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
			RDTInterestReferenceValueController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);				

		return "finalIntrv";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/intrv/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTInterestReferenceValueController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_INTRV");

		try {
			json.put("range", InterestIntrv.listCount(perm, objReq, max));
			json.put("data", InterestIntrv.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTInterestReferenceValueController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/intrv/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String reference_rate_id = (String) objReq.get("reference_rate_id");
		String data_date = (String) objReq.get("data_date");	
		String effective_date = (String) objReq.get("effective_date");
		String freq = (String) objReq.get("freq");	
		
		try {
			if (reference_rate_id != "" && data_date != "" && reference_rate_id != null && data_date != null) {
				JSONArray InterestReferenceValue = rdtInterestReferenceValueService.getByReferenceRateId(reference_rate_id, data_date,
						"MD_RDT_Interest_Reference_Value",effective_date,freq);
					if (InterestReferenceValue.size() > 0) {
					json.put("InterestReferenceValue", InterestReferenceValue.get(0));
					} else {
					json.put("InterestReferenceValue", new JSONObject());
					}
				
					JSONArray xarrFinalInterestReferenceValue = rdtInterestReferenceValueService.getByReferenceRateId(reference_rate_id, data_date,"MD_Final_Interest_Reference_Value",effective_date,freq);				
					
					if (xarrFinalInterestReferenceValue.size() > 0) {
					json.put("finalInterestReferenceValue", xarrFinalInterestReferenceValue.get(0));			
					}else {
						json.put("finalInterestReferenceValue", new JSONObject());
					}
					
					
				} else {
				json.put("InterestInterestReferenceValue", new JSONObject());
				json.put("finalInterestInterestReferenceValue", new JSONObject());
				}	
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_INTRV");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "INTRV");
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
	@RequestMapping(value = "/intrv/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("fq") String frequenCy,@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("Frequency",frequenCy);

		json.put("rdt037", rdtClassification.getByClsID("037", dataSet));
		json.put("rdt059", rdtClassification.getByClsID("059", dataSet));
		//json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		//json.put("rdt037",rdtClassification.getByClsID("037", dataSet));
		//json.put("rdt058",rdtClassification.getByClsID("058", dataSet));
		//json.put("rdt040",rdtClassification.getByClsID("040", dataSet));
		//json.put("rdt055",rdtClassification.getByClsID("055", dataSet));
		//json.put("rdt057",rdtClassification.getByClsID("057", dataSet));
		//json.put("rdt058",rdtClassification.getByClsID("058", dataSet));
		//json.put("rdtAPPS_09",rdtClassification.getByClsID("APPS_09", dataSet));
		//json.put("rdtINTP_11",rdtClassification.getByClsID("INTP_11", dataSet));
		//json.put("rdtINTP_14",rdtClassification.getByClsID("INTP_14", dataSet));

        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_INTRV");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_INTRV");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, "DER_INTRV");
		json.put("perm", perm);
		json.put("role", role);
		 
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"INTRV",frequenCy));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
