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
import com.rdt.service.FinalAdvanceAmountService;
import com.rdt.service.RDTAdvanceAmountService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/review")
public class FinalAdvanceAmountController {
	
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalAdvanceAmountService fnAdvanceAmount = new FinalAdvanceAmountService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTAdvanceAmountService rdtAdvanceAmountService = new RDTAdvanceAmountService();

	private final String TABLE_NAME = "MD_Final_Advance_Amount";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "Review";
	private final String MENU = "AA";
	private final String fcnCode = "DER_AA";	
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "/aa", method = RequestMethod.GET)
	public String RiskAssessmentFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTAdvanceAmountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);		

		return "finalAa";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/aa/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTAdvanceAmountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");		
		String perm = roleService.getDeptCode(role, "DER_AA");

		try {
			json.put("range", fnAdvanceAmount.listCount(perm, objReq, max));
			json.put("data", fnAdvanceAmount.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTAdvanceAmountController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/aa/detail", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String reference_id = (String) objReq.get("reference_id");
		String reference_type = (String) objReq.get("reference_type");
		String data_date = (String) objReq.get("data_date");
		try {
			if ((reference_id != "" || reference_id != null) && (data_date != ""  || data_date != null)) {
				JSONArray advanceAmount = rdtAdvanceAmountService.getByAaReferenceId(reference_id, reference_type, data_date,"MD_RDT_Advance_Amount");
				if (advanceAmount.size() > 0) {
					json.put("advanceAmount", advanceAmount.get(0));
				} else {
					json.put("advanceAmount", new JSONObject());
				}
				JSONArray xarrFinalAdvanceAmount = rdtAdvanceAmountService.getByAaReferenceId(reference_id, reference_type, data_date,"MD_Final_Advance_Amount");
				if (xarrFinalAdvanceAmount.size() > 0) {
					json.put("finalAdvanceAmount", xarrFinalAdvanceAmount.get(0));
				} else {
					json.put("finalAdvanceAmount", new JSONObject());
				}				
		  	} else {
				json.put("advanceAmount", new JSONObject());
				json.put("finalAdvanceAmount", new JSONObject());
			}			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_AA");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "AA");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ AA Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/aa/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 json.put("rdt050",rdtClassification.getByClsID("050", dataSet)); 		 	
		
	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", "DER_AA");
			param.put("mode", "A");
			Boolean maintPerm = roleService.permission(param);
			json.put("permAdd", maintPerm);
			String permGrp = "";
			JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),fcnCode);
			if(permissionDeptCode.size() > 0) {
				JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
				permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
			};		
			if (permGrp == "") { permGrp = "GMO,TL"; }
			json.put("permGrp", permGrp);					
			String perm = roleService.getDeptCode(role, "DER_AA");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"AA","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
