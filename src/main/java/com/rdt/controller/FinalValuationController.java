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
import com.rdt.service.FinalValuationService;
import com.rdt.service.RDTValuationService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;

@Controller
@RequestMapping(value = "/credit/collateral")
public class FinalValuationController {
	
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalValuationService Valuation = new FinalValuationService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTValuationService rdtValuationService = new RDTValuationService();

	private final String TABLE_NAME = "MD_Final_Valuation";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CollateralandGuarantor";
	private final String MENU = "val";	
	private final String fcnCode = "DER_VAL";	
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;	
	@RequestMapping(value = "/val", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTValuationController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);		
	
		return "finalVal";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/val/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTValuationController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		String perm = roleService.getDeptCode(role, "DER_VAL");

		try {
			json.put("range", Valuation.listCount(perm, objReq, max));
			json.put("data", Valuation.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTValuationController.props, Action.SEARCH,objReq.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/val/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String valuation_group_id = (String) objReq.get("valuation_group_id");
		String valuation_date = (String) objReq.get("valuation_date");
		String data_date = (String) objReq.get("data_date");
		try {
			if (valuation_group_id != "" && data_date != "" && valuation_group_id != null && data_date != null) {
				JSONArray valuation = rdtValuationService.getByValuationId(valuation_group_id, data_date,
						"MD_RDT_Valuation",valuation_date);
				if (valuation.size() > 0) {
					json.put("valuation", valuation.get(0));
				} else {
					json.put("valuation", new JSONObject());
				}
				
				JSONArray xarrFinalValuation = rdtValuationService.getByValuationId(valuation_group_id, data_date,"MD_Final_Valuation",valuation_date);				
				
				if (xarrFinalValuation.size() > 0) {
				json.put("finalValuation", xarrFinalValuation.get(0));			
				}else {
					json.put("finalValuation", new JSONObject());
				}
				
			} else {
				json.put("valuation", new JSONObject());
				json.put("finalValuation", new JSONObject());
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_VAL");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "VAL");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ VAL Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/val/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 json.put("rdt004",rdtClassification.getByClsID("004", dataSet));
		 	
		
	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", "DER_VAL");
			param.put("mode", "A");
			Boolean maintPerm = roleService.permission(param);
			json.put("permAdd", maintPerm);
			String permGrp = "";
			JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),fcnCode);
			if(permissionDeptCode.size() > 0) {
				JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
				permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
			};		

			json.put("permGrp", permGrp);
					
			String perm = roleService.getDeptCode(role, "DER_VAL");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"VAL","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
