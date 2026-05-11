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
import com.rdt.service.FinalCreditMovementDldfService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTDigitalLoanDisbursementFlowService;
import com.rdt.service.RoleFunctionService; 
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
 
@Controller
@RequestMapping(value = "/credit/creditmovement")
public class FinalCreditMovementDldfController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditMovementDldfService CreditMovementDldf = new FinalCreditMovementDldfService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTDigitalLoanDisbursementFlowService rdtDigitalLoanDisbursementFlowService = new RDTDigitalLoanDisbursementFlowService();

	private final String TABLE_NAME = "MD_Final_Digital_Loan_Disbursement_Flow";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "DIGITAL_LOAN_DISBURSEMENT_FLOW";
	private final String MENU = "DLDF";
	
	private final String fcnCode = "DER_DLDF";	

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/dldf", method = RequestMethod.GET)
	public String creditMovementDldfFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTDigitalLoanDisbursementFlowController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "finalDldf";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dldf/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTDigitalLoanDisbursementFlowController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_DLDF");

		try {
			json.put("range", CreditMovementDldf.listCount(perm, objReq, max));
			json.put("data", CreditMovementDldf.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTDigitalLoanDisbursementFlowController.props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dldf/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String transaction_id = (String) objReq.get("transaction_id");
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");

		String objId = (String) objReq.get("OBJID");
		//json.put("check_ObjID", objId);
		//json.put("pong_transaction_id:",transaction_id);
		//json.put("pong_data_date:",data_date);
        
		try {
			
			if (objId != null ) { 
			//JSONArray digitalLoanDisbursementFlow = rdtDigitalLoanDisbursementFlowService.getByOBJID(objId);
			JSONArray arrdigitalLoanDisbursementFlow = rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id,account_id,data_date ,"MD_RDT_Digital_Loan_Disbursement_Flow");
			  	if (arrdigitalLoanDisbursementFlow.size() > 0) {
						json.put("digitalLoanDisbursementFlow", arrdigitalLoanDisbursementFlow.get(0));
						
				} else {
						json.put("digitalLoanDisbursementFlow", new JSONObject());
					}
			JSONArray arrfinaldigitalLoanDisbursementFlow = rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id, account_id,data_date,"MD_Final_Digital_Loan_Disbursement_Flow");
			  	if (arrfinaldigitalLoanDisbursementFlow.size() > 0) {
						json.put("finaldigitalLoanDisbursementFlow", arrfinaldigitalLoanDisbursementFlow.get(0));
						
				} else {
						json.put("finaldigitalLoanDisbursementFlow", new JSONObject());
					} 

			} else {
				json.put("digitalLoanDisbursementFlow", new JSONObject());
				json.put("finaldigitalLoanDisbursementFlow", new JSONObject()); 
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_DLDF");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "DLDF");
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
	@RequestMapping(value = "/dldf/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		//json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		//json.put("rdt019",rdtClassification.getByClsID("019", dataSet));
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
		param.put("fcnCode", "DER_DLDF");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_DLDF");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, "DER_DLDF");
		json.put("perm", perm);
		json.put("role", role);
		 
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"DLDF","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
