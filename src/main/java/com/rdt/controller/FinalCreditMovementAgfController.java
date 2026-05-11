package com.rdt.controller;

import java.util.HashMap;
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
import com.rdt.service.FinalCreditMovementAgfService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService; 
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
import com.rdt.service.RDTAggregatedFlowService;
import com.rdt.service.RoleFunctionService;
 

@Controller
@RequestMapping(value = "/credit/creditmovement")
public class FinalCreditMovementAgfController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditMovementAgfService CreditMovementAgf = new FinalCreditMovementAgfService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTAggregatedFlowService rdtAggregatedFlowService = new RDTAggregatedFlowService();

	private final String TABLE_NAME = "MD_Final_Aggregated_Flow";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CREDITMOVEMENT";
	private final String MENU = "AGF";
	private final String fcnCode = "DER_AGF";	

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "/agf", method = RequestMethod.GET)
	public String creditMovementAgfFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTAggregatedFlowController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);		
		
		return "finalAgf";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/agf/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTAggregatedFlowController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_AGF");

		try {
			json.put("range", CreditMovementAgf.listCount(perm, objReq, max));
			json.put("data", CreditMovementAgf.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTAggregatedFlowController.props, Action.SEARCH,objReq.toString());			
			//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/agf/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");
		String movement_type = (String) objReq.get("movement_type");

		try {

			if (objId != null ) {
				JSONArray arraggregatedFlow = rdtAggregatedFlowService.getByAgfAccountId(account_id,data_date,movement_type, "MD_Final_Aggregated_Flow");
				if (arraggregatedFlow.size() > 0) {
					json.put("aggregatedFlow", arraggregatedFlow.get(0));
					
				} else {
					json.put("aggregatedFlow", new JSONObject());
				}
				JSONArray xarrFinalAggregatedFlow = rdtAggregatedFlowService.getByAgfAccountId(account_id, data_date, movement_type, "MD_Final_Aggregated_Flow");
				if (xarrFinalAggregatedFlow.size() > 0) {
					json.put("finalAggregatedFlow", xarrFinalAggregatedFlow.get(0));
				} else {
					json.put("finalAggregatedFlow", new JSONObject());
				}
			} else {
				json.put("aggregatedFlow", new JSONObject());
				json.put("finalAggregatedFlow", new JSONObject());
			}

			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_AGF");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "AGF");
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
	@RequestMapping(value = "/agf/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		//json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		//json.put("rdt019",rdtClassification.getByClsID("019", dataSet));
		json.put("rdt042",rdtClassification.getByClsID("042", dataSet));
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
		param.put("fcnCode", "DER_AGF");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_AGF");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, "DER_AGF");
		json.put("perm", perm);
		json.put("role", role);
		 
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"AGF","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
