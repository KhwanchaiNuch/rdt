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
import com.rdt.service.FinalRiskAssessmentService;
import com.rdt.service.RDTRiskAssessmentService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTReviewService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/review")
public class FinalRiskAssessmentController {
	
	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private FinalRiskAssessmentService RiskAssessment = new FinalRiskAssessmentService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTRiskAssessmentService rdtRiskAssessmentService = new RDTRiskAssessmentService();

	private final String TABLE_NAME = "MD_Final_Risk_Assessment";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "Review";
	private final String MENU = "RSK";
	private final String fcnCode = "DER_RSK";	
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "/rsk", method = RequestMethod.GET)
	public String RiskAssessmentFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTRiskAssessmentController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);			

		return "finalRsk";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rsk/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTRiskAssessmentController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_RSK");

		try {
			json.put("range", RiskAssessment.listCount(perm, objReq, max));
			json.put("data", RiskAssessment.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTRiskAssessmentController.props, Action.SEARCH,objReq.toString());	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rsk/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String reference_id = (String) objReq.get("reference_id");
		String data_date = (String) objReq.get("data_date");	
		String reference_type = (String) objReq.get("reference_type");
		String risk_measurement = (String) objReq.get("risk_measurement");
		String risk_assessment_date = (String) objReq.get("risk_assessment_date");
		String model_reference = (String) objReq.get("model_reference");
		
		String objId = (String) objReq.get("OBJID");
		
		try {
			if (reference_id != "" && data_date != "" && reference_id != null && data_date != null) {
				JSONArray riskAssessment = rdtRiskAssessmentService.getByRskReferenceId(reference_id, reference_type, risk_measurement, risk_assessment_date,"MD_RDT_Risk_Assessment",data_date,model_reference);
				if (riskAssessment.size() > 0) {
					json.put("riskAssessment", riskAssessment.get(0));
				} else {
					json.put("riskAssessment", new JSONObject());
				}
				JSONArray xarrFinalRiskAssessment = rdtRiskAssessmentService.getByRskReferenceId(reference_id, reference_type, risk_measurement, risk_assessment_date,"MD_Final_Risk_Assessment",data_date,model_reference);
				if (xarrFinalRiskAssessment.size() > 0) {
					json.put("FinalRiskAssessment", xarrFinalRiskAssessment.get(0));
				} else {
					json.put("FinalRiskAssessment", new JSONObject());
				}				
			} else {
				json.put("riskAssessment", new JSONObject());
				json.put("FinalRiskAssessment", new JSONObject());
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_RSK");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "RSK");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ RSK Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rsk/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 json.put("rdt050",rdtClassification.getByClsID("050", dataSet)); 
		 json.put("rdt054",rdtClassification.getByClsID("054", dataSet)); 		 	
		
	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", "DER_RSK");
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
					
			String perm = roleService.getDeptCode(role, "DER_RSK");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"RSK","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
