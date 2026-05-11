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
import com.rdt.service.FinalLegalOperationService;
import com.rdt.service.RDTLegalOperationService;
import com.rdt.service.RDTProductProgramService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
/*import com.rdt.service.RDTBusinessLoanProfileService;*/

@Controller
@RequestMapping(value = "/credit/creditaccount")
public class FinalLegalOperationController {

	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalLegalOperationService LegalOperation = new FinalLegalOperationService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTLegalOperationService rdtLegalOperationService = new RDTLegalOperationService();

	private final String TABLE_NAME = "MD_Final_Legal_Operation";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CreditAccount";
	private final String MENU = "LOP";
	private final String fcnCode = "DER_LOP";	
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
		
	@RequestMapping(value = "/lop", method = RequestMethod.GET)
	public String legalOperationFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTLegalOperationController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);		
	
		return "finalLop";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/lop/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTLegalOperationController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_LOP");

		try {
			json.put("range", LegalOperation.listCount(perm, objReq, max));
			json.put("data", LegalOperation.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTLegalOperationController.props, Action.SEARCH,objReq.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/lop/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String account_id = (String) objReq.get("account_id");
		String legal_operation_date = (String) objReq.get("legal_operation_date");
		String legal_operation_status = (String) objReq.get("legal_operation_status");		
		String data_date = (String) objReq.get("data_date");	
		
		try {
			if (account_id != "" && data_date != "" && account_id != null && data_date != null) {
				JSONArray legalOperation = rdtLegalOperationService.getByLopId(account_id, legal_operation_date, legal_operation_status,data_date,"MD_RDT_Legal_Operation");
				if (legalOperation.size() > 0) {
					json.put("legalOperation", legalOperation.get(0));
				} else {
					json.put("legalOperation", new JSONObject());
				}
				
				JSONArray xarrFinalLegalOperation = rdtLegalOperationService.getByLopId(account_id, legal_operation_date, legal_operation_status,data_date,"MD_Final_Legal_Operation");				
				
				if (xarrFinalLegalOperation.size() > 0) {
				json.put("finalLegalOperation", xarrFinalLegalOperation.get(0));			
				}else {
					json.put("finalLegalOperation", new JSONObject());
				}				
							
			} else {
				json.put("legalOperation", new JSONObject());
				json.put("finalLegalOperation", new JSONObject());
			}			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "LOP");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ LOP Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/lop/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		json.put("rdt039",rdtClassification.getByClsID("039", dataSet));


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
			JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),fcnCode);
			if(permissionDeptCode.size() > 0) {
				JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
				permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
			};		
			if (permGrp == "") { permGrp = "GMO,TL"; }
			json.put("permGrp", permGrp);					
			String perm = roleService.getDeptCode(role, fcnCode);
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"LOP","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
