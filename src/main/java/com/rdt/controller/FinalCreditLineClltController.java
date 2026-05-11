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
import com.rdt.service.FinalCreditLineClltService;
import com.rdt.service.RDTCreditLineService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
 

@Controller
@RequestMapping(value = "/credit/creditline")
public class FinalCreditLineClltController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditLineClltService CreditLineCllt = new FinalCreditLineClltService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RDTCreditLineService rdtcreditLineService = new RDTCreditLineService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	
	private final String TABLE_NAME = "MD_Final_Credit_Line_Loan_Type";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CreditLine";
	private final String MENU = "cllt";
	static Map<String, String> props;
	@Value("${jdbc.schema.rdt}") private String DB_NAME;


	@RequestMapping(value = "/cllt", method = RequestMethod.GET)
	public String CreditLineClltFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req); 
		return "finalCllt";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cllt/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_CLLT");

		try {
			json.put("range", CreditLineCllt.listCount(perm, objReq, max));
			json.put("data", CreditLineCllt.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			Logger.write(request, props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cllt/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String credit_line_id = (String) objReq.get("credit_line_id");
		String data_date = (String) objReq.get("data_date");

		try {
			if (credit_line_id != "" && data_date != "" && credit_line_id != null && data_date != null) {
				String resConfig = "";
				
				resConfig = rdtConfigService.getConfig("MD_Final_Credit_Line_Loan_Type", "MD_RDT_Credit_Line");
				JSONArray creditLine = new JSONArray();
				if(!resConfig.equals("")) {
					creditLine =  rdtcreditLineService.getByCreditLineIdFinal(credit_line_id, data_date,"MD_RDT_Credit_Line",resConfig);
				}else {
					creditLine =  rdtcreditLineService.getByCreditLineId(credit_line_id, "","MD_RDT_Credit_Line");
				}
				if (creditLine.size() > 0) {
					json.put("creditLine", creditLine.get(0));
				} else {
					json.put("creditLine", new JSONObject());
				}


				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Loan_Type");
				if(!resConfig.equals("")) {
					json.put("listCreditLineLoanType", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Loan_Type",resConfig));
				}else {
					json.put("listCreditLineLoanType", rdtcreditLineService.getByCreditLineId(credit_line_id, "","MD_RDT_Credit_Line_Loan_Type"));
				}
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Protection");
				if(!resConfig.equals("")) {
					json.put("listCreditLineProtection", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Protection",resConfig));
				}else {
					json.put("listCreditLineProtection", rdtcreditLineService.getByCreditLineId(credit_line_id, "","MD_RDT_Credit_Line_Protection"));
				}
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Override_or_Deviation");
				if(resConfig.equals("=")) {
					json.put("listOverrideOrDeviation", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Override_or_Deviation",resConfig));
				}else {
					json.put("listOverrideOrDeviation", rdtcreditLineService.getByCreditLineId(credit_line_id, "","MD_RDT_Override_or_Deviation"));
				}

			} else {
				json.put("creditLine", new JSONObject());
				json.put("listCreditLineLoanType", new JSONArray());
				json.put("listCreditLineProtection", new JSONArray());
				json.put("listOverrideOrDeviation", new JSONArray());

			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_CLLT");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "CLLT");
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
	@RequestMapping(value = "/cllt/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		//json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		//json.put("rdt040",rdtClassification.getByClsID("040", dataSet));
		//json.put("rdtCL_10",rdtClassification.getByClsID("CL_10", dataSet));
		//json.put("rdtCL_11",rdtClassification.getByClsID("CL_11", dataSet));
		//json.put("rdt017",rdtClassification.getByClsID("017", dataSet));
		//json.put("rdt018",rdtClassification.getByClsID("018", dataSet));
		//json.put("rdt058",rdtClassification.getByClsID("058", dataSet));
		//json.put("rdtAPPS_09",rdtClassification.getByClsID("APPS_09", dataSet));
		//json.put("rdtINTP_11",rdtClassification.getByClsID("INTP_11", dataSet));
		//json.put("rdtINTP_14",rdtClassification.getByClsID("INTP_14", dataSet));
		json.put("rdt035", rdtClassification.getByClsID("035", dataSet));
		json.put("rdtCL10", rdtClassification.getByClsID("CL_10", dataSet));
		json.put("rdtCL11", rdtClassification.getByClsID("CL_11", dataSet));
		json.put("rdt018", rdtClassification.getByClsID("018", dataSet));
		json.put("rdt017", rdtClassification.getByClsID("017", dataSet));
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdt040", rdtClassification.getByClsID("P040_1", dataSet));
		json.put("rdt034", rdtClassification.getByClsID("034", dataSet));
		json.put("rdtGE06", rdtClassification.getByClsID("GE_06", dataSet));
		json.put("rdt045", rdtClassification.getByClsID("045", dataSet));


        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_CLLT");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_CL");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		/*
		 * if (permGrp == "") { permGrp = "GMO,TL"; }
		 */
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role,"DER_CL");
		json.put("perm", perm);
		
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"CLLT","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
