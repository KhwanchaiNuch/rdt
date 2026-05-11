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

/*import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.Action;
import com.rdt.service.FinalCreditAppLBService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService; */
/*import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;*/
/*import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process; */
/*import com.rdt.service.RDTBusinessLoanProfileService;*/
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.Action;
import com.rdt.service.FinalJuristicCounterpartyService;
import com.rdt.service.RDTJuristicCounterpartyService;
import com.rdt.service.RDTOrdinaryCounterpartyService;
import com.rdt.service.RDTPersonalLoanProfileService;
import com.rdt.service.RDTRelationshipToReporter;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.RDTApplicationService;
import com.rdt.service.RDTBusinessLoanProfileService;  
import com.rdt.service.FinalCreditAppLBService;



@Controller
@RequestMapping(value = "/credit/application")
public class FinalCreditAppLBController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditAppLBService CreditApplicationLB = new FinalCreditAppLBService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
    private RDTApplicationService rdtApplicationService = new RDTApplicationService();

    private final String TABLE_NAME = "MD_Final_Application_Lending_Business";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "APPLICATIONLENDINGBUSINESS";
	private final String MENU = "APPLB";

    private final String fcnCode = "DER_APPLB";

    @Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/applb", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTApplicationController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req); 
		return "finalApplendingbusiness";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/applb/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTApplicationController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_APPLB");

		try {
			json.put("range", CreditApplicationLB.listCount(perm, objReq, max));
			json.put("data", CreditApplicationLB.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			Logger.write(request, RDTApplicationController.props, Action.SEARCH,objReq.toString());	
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/applb/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

	    String application_id = (String) objReq.get("application_id");
		String data_date = (String) objReq.get("data_date");

		try {
			if (application_id != "" && data_date != "" && application_id != null && data_date != null) {
				JSONArray arrApplication = rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application");
				if (arrApplication.size() > 0) {
					json.put("application", arrApplication.get(0));
				} else {
					json.put("application", new JSONObject());
				}
				JSONArray arrFinalApplication = rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_Final_Application");
				if (arrFinalApplication.size() > 0) {
					json.put("finalApplication", arrFinalApplication.get(0));
				} else {
					json.put("finalApplication", new JSONObject());
				}
				JSONArray arrApplicationCustomer = rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Customer");
				if (arrApplicationCustomer.size() > 0) {
					json.put("applicationCustomer", arrApplicationCustomer.get(0));
				} else {
					json.put("applicationCustomer", new JSONObject());
				}

				json.put("listApplicationPurpose", rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Purpose"));
				json.put("listApplicationLendingBusiness", rdtApplicationService.getByApplicationId(application_id,
						data_date, "MD_RDT_Application_Lending_Business"));
				json.put("listApplicationLoanType", rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Loan_Type"));
				json.put("listApplicationStatus", rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Status"));

			} else {
				json.put("application", new JSONObject());
				json.put("finalApplication", new JSONObject());
				json.put("applicationCustomer", new JSONObject());

				json.put("listApplicationPurpose", new JSONArray());
				json.put("listApplicationLendingBusiness", new JSONArray());
				json.put("listApplicationLoanType", new JSONArray());
				json.put("listApplicationStatus", new JSONArray());

			} 

			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_APPLB");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "APPLB");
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
	@RequestMapping(value = "/applb/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		json.put("rdt020",rdtClassification.getByClsID("020", dataSet)); 
		json.put("rdtAPP08", rdtClassification.getByClsID("APP_08", dataSet)); 
		json.put("rdt035",rdtClassification.getByClsID("035", dataSet)); 
		json.put("rdt015",rdtClassification.getByClsID("015", dataSet)); 
		json.put("rdt005",rdtClassification.getByClsID("005", dataSet)); 
		json.put("rdt010",rdtClassification.getByClsID("010", dataSet)); 
		json.put("rdt040",rdtClassification.getByClsID("P040_2", dataSet)); 
		json.put("rdt003",rdtClassification.getByClsID("003", dataSet)); 
		json.put("rdtAPPS09",rdtClassification.getByClsID("APPS_09", dataSet)); 

 

        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_APPLB");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"DER_APP");
		if(permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		};		

		json.put("permGrp", permGrp);
				
		String perm = roleService.getDeptCode(role, "DER_APPLB");
		json.put("perm", perm);
		
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPLB"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPLB","*"));
		 
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
