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
import com.rdt.service.FinalCreditLineGeaService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTGuaranteeorEndorsementamountService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
/*import com.rdt.service.RDTBusinessLoanProfileService;*/

@Controller
@RequestMapping(value = "/credit/creditline")
public class FinalCreditLineGeaController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditLineGeaService CreditLineGea = new FinalCreditLineGeaService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService(); 
	private RDTGuaranteeorEndorsementamountService rdtGuaranteeorEndorsementamountService = new RDTGuaranteeorEndorsementamountService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_Final_Guarantee_or_Endorsement_Amount";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CREDITLINE";
	private final String MENU = "GEA";
	
	private final String fcnCode = "DER_GEA";	

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/gea", method = RequestMethod.GET)
	public String CreditLineGeaFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTGuaranteeorEndorsementamountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);

		return "finalGea";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/gea/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTGuaranteeorEndorsementamountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_Gea");

		try {
			json.put("range", CreditLineGea.listCount(perm, objReq, max));
			json.put("data", CreditLineGea.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTGuaranteeorEndorsementamountController.props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/gea/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String pledge_or_endorsement_id = (String) objReq.get("pledge_or_endorsement_id");
		String guarantor_or_endorser_group_id = (String) objReq.get("guarantor_or_endorser_group_id");
		String data_date = (String) objReq.get("data_date");		

		try {
			if (pledge_or_endorsement_id != "" && data_date != "" && pledge_or_endorsement_id != null && data_date != null) {
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Guarantee_or_Endorsement_Amount", "MD_RDT_Guarantee_or_Endorsement_Amount");

				
				JSONArray arrguaranteeorEndorsementamount = rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id,guarantor_or_endorser_group_id, data_date,"MD_RDT_Guarantee_or_Endorsement_Amount",resConfig);
				if (arrguaranteeorEndorsementamount.size() > 0) {
					json.put("guaranteeorEndorsementamount", arrguaranteeorEndorsementamount.get(0));
				} else {
					json.put("guaranteeorEndorsementamount", new JSONObject());
				}
				resConfig = "=";
				JSONArray xarrFinalguaranteeorEndorsementamount = rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id, guarantor_or_endorser_group_id,data_date,"MD_Final_Guarantee_or_Endorsement_Amount",resConfig);				
				
				if (xarrFinalguaranteeorEndorsementamount.size() > 0) {
				json.put("finalguaranteeorEndorsementamount", xarrFinalguaranteeorEndorsementamount.get(0));			
				}else {
					json.put("finalguaranteeorEndorsementamount", new JSONObject());
				}

			} else {
				json.put("guaranteeorEndorsementamount", new JSONObject());
				json.put("finalguaranteeorEndorsementamount", new JSONObject());
	 
			}

			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_GEA");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "GEA");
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
	@RequestMapping(value = "/gea/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		json.put("rdt034",rdtClassification.getByClsID("034", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		//json.put("rdt040",rdtClassification.getByClsID("040", dataSet));
		json.put("rdtGEA_07",rdtClassification.getByClsID("GEA_07", dataSet));
		//json.put("rdtCL_11",rdtClassification.getByClsID("CL_11", dataSet));
		//json.put("rdt017",rdtClassification.getByClsID("017", dataSet));
		//json.put("rdt018",rdtClassification.getByClsID("018", dataSet));
		//json.put("rdt058",rdtClassification.getByClsID("058", dataSet));
		//json.put("rdtAPPS_09",rdtClassification.getByClsID("APPS_09", dataSet));
		//json.put("rdtINTP_11",rdtClassification.getByClsID("INTP_11", dataSet));
		//json.put("rdtINTP_14",rdtClassification.getByClsID("INTP_14", dataSet));

        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_GEA");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_GEA");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "TL";
		}
		json.put("permGrp", permGrp);				
		String perm = roleService.getDeptCode(role, "DER_GE");
		json.put("perm", perm);
		
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"GEA","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
