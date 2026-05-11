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
import com.rdt.service.FinalCreditMovementEcldService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService; 
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
import com.rdt.service.RDTExpectedCreditLossDetailService;
import com.rdt.service.RoleFunctionService;

@Controller
@RequestMapping(value = "/credit/creditmovement")
public class FinalCreditMovementEcldController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditMovementEcldService CreditMovementEcld = new FinalCreditMovementEcldService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTExpectedCreditLossDetailService rdtExpectedCreditLossDetailService = new RDTExpectedCreditLossDetailService();

	private final String TABLE_NAME = "MD_Final_Expected_Credit_Loss_Detail";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CREDITMOVEMENT";
	private final String MENU = "ECLD";
	private final String fcnCode = "DER_ECLD";	
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "/ecld", method = RequestMethod.GET)
	public String creditMovementEcldFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTExpectedCreditLossDetailController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);				

		return "finalEcld";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/ecld/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTExpectedCreditLossDetailController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_ECLD");

		try {
			json.put("range", CreditMovementEcld.listCount(perm, objReq, max));
			json.put("data", CreditMovementEcld.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTExpectedCreditLossDetailController.props, Action.SEARCH,objReq.toString());						
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/ecld/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("pcs_dte");
		String objId = (String) objReq.get("OBJID");
		String drawn_provision_for_loan_loss_amount_in_baht = (String) objReq.get("drawn_provision_for_loan_loss_amount_in_baht");
		String drawn_expected_credit_loss_drawn_ecl_in_baht = (String) objReq.get("drawn_expected_credit_loss_drawn_ecl_in_baht");
		
		System.out.println("objReq : "+objReq);

		try {

			if (objId != null ) {
			JSONArray arrexpectedCreditLossDetails = rdtExpectedCreditLossDetailService.getByEcldAccountId(account_id,data_date,"MD_RDT_Expected_Credit_Loss_Detail",
					drawn_provision_for_loan_loss_amount_in_baht,drawn_expected_credit_loss_drawn_ecl_in_baht);
				if (arrexpectedCreditLossDetails.size() > 0) {
						json.put("expectedCreditLossDetails", arrexpectedCreditLossDetails.get(0));
						
				} else {
						json.put("expectedCreditLossDetails", new JSONObject());
					}
				JSONArray xarrFinalExpectedCreditLossDetails = rdtExpectedCreditLossDetailService.getByEcldAccountId(account_id,data_date,"MD_Final_Expected_Credit_Loss_Detail",
						drawn_provision_for_loan_loss_amount_in_baht,drawn_expected_credit_loss_drawn_ecl_in_baht);
				if (xarrFinalExpectedCreditLossDetails.size() > 0) {
					json.put("finalExpectedCreditLossDetails", xarrFinalExpectedCreditLossDetails.get(0));
				} else {
					json.put("finalExpectedCreditLossDetails", new JSONObject());
				}
			} else {
				json.put("expectedCreditLossDetails", new JSONObject());
				json.put("finalExpectedCreditLossDetails", new JSONObject());
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_ECLD");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("pcs_dte"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "ECLD");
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
	@RequestMapping(value = "/ecld/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		//json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		//json.put("rdt019",rdtClassification.getByClsID("019", dataSet));
		//json.put("rdt020",rdtClassification.getByClsID("020", dataSet));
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
		param.put("fcnCode", "DER_ECLD");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		//json.put("permAdd", true);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_ECLD");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, "DER_ECLD");
		json.put("perm", perm);
		json.put("role", role);
		 
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"ECLD","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
