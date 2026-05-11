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
import com.rdt.service.FinalCreditMovementTxfService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTTransactionFlowService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
 

@Controller
@RequestMapping(value = "/credit/creditmovement")
public class FinalCreditMovementTxfController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditMovementTxfService CreditMovementTxf = new FinalCreditMovementTxfService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTTransactionFlowService rdtTransactionFlowService = new RDTTransactionFlowService();

    private final String TABLE_NAME = "MD_Final_Transaction_Flow";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CREDITMOVEMENT";
	private final String MENU = "TXF";

    private final String fcnCode = "DER_TXF";

    @Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/txf", method = RequestMethod.GET)
	public String creditMovementTxfFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTTransactionFlowController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req); 
		return "finalTxf";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/txf/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTTransactionFlowController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_TXF");

		try {
			json.put("range", CreditMovementTxf.listCount(perm, objReq, max));
			json.put("data", CreditMovementTxf.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			Logger.write(request, RDTTransactionFlowController.props, Action.SEARCH,objReq.toString());	
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/txf/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

	    String transaction_id = (String) objReq.get("transaction_id");
		String data_date = (String) objReq.get("data_date");
		String OBJID = (String) objReq.get("OBJID");
        //json.put("transaction_id.pong:", transaction_id);
        //json.put("data_date.pong:", data_date);
		try {
			if(OBJID != null && OBJID != "") {
				JSONArray transactionFlow = rdtTransactionFlowService.getByOBJID(OBJID,
						"MD_Final_Transaction_Flow");
				if (transactionFlow.size() > 0) {
					json.put("transactionFlowFianl", transactionFlow.get(0));
				} else {
					json.put("transactionFlowFianl", new JSONObject());
				}
			}else{
				json.put("transactionFlowFianl", new JSONObject());

			}
			if (transaction_id != "" && data_date != "" && transaction_id != null && data_date != null) {
				JSONArray transactionFlow = rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,
						"MD_RDT_Transaction_Flow");
				if (transactionFlow.size() > 0) {
					json.put("transactionFlow", transactionFlow.get(0));
				} else {
					json.put("transactionFlow", new JSONObject());
				}

				json.put("listRelatedLoanorInvestment", rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,"MD_RDT_Related_Loan_or_Investment"));
				json.put("listBOTReferenceDocument",rdtTransactionFlowService.getByTransactionId(transaction_id, data_date, "MD_RDT_BOT_Reference_Document"));
				json.put("listRelatedDepositAccount",rdtTransactionFlowService.getByTransactionId(transaction_id, data_date, "MD_RDT_Related_Deposit_Account"));
				

			} else {
				json.put("transactionFlow", new JSONObject());
	

				json.put("listRelatedLoanorInvestment", new JSONArray());
				json.put("listBOTReferenceDocument", new JSONArray());
				json.put("listRelatedDepositAccount", new JSONArray());
				
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_TXF");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "TXF");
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
	@RequestMapping(value = "/txf/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		json.put("rdt042", rdtClassification.getByClsID("042", dataSet));
		json.put("rdt060", rdtClassification.getByClsID("060", dataSet));
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdt032", rdtClassification.getByClsID("032", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt051", rdtClassification.getByClsID("051", dataSet));
		json.put("rdt038", rdtClassification.getByClsID("038", dataSet));
		json.put("rdt030", rdtClassification.getByClsID("030", dataSet));
		json.put("rdt057", rdtClassification.getByClsID("057", dataSet));
		json.put("rdt037", rdtClassification.getByClsID("037", dataSet));
		json.put("rdt041", rdtClassification.getByClsID("041", dataSet));
		json.put("rdt053", rdtClassification.getByClsID("053", dataSet));
		json.put("rdt009", rdtClassification.getByClsID("009", dataSet));
		json.put("rdt031", rdtClassification.getByClsID("031", dataSet));


        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_TXF");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"DER_TXF");
		if(permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		};		

		json.put("permGrp", permGrp);
				 

		String perm = roleService.getDeptCode(role, "DER_TXF");
		json.put("perm", perm);
		
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"TXF","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
