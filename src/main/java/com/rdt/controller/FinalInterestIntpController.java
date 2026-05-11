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
import com.rdt.service.FinalInterestIntpService;
import com.rdt.service.RDTCreditAccountService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Logger; 
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
import com.rdt.service.RDTInterestPlanService;
 
@Controller
@RequestMapping(value = "/credit/interest")
public class FinalInterestIntpController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalInterestIntpService InterestIntp = new FinalInterestIntpService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RDTCreditAccountService rdtcreditAccountService = new RDTCreditAccountService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	private RDTInterestPlanService rdtInterestPlanService = new RDTInterestPlanService();
	
	private final String TABLE_NAME = "MD_Final_Interest_Plan";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "interest";
	private final String MENU = "INTP";
	
	private final String fcnCode = "Credit Account";

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/intp", method = RequestMethod.GET)
	public String InterestIntpFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTCreditAccountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "finalIntp";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/intp/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTCreditAccountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_INTP");

		try {
			json.put("range", InterestIntp.listCount(perm, objReq, max));
			json.put("data", InterestIntp.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTCreditAccountController.props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/intp/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String interest_rate_effective_date = (String) objReq.get("interest_rate_effective_date");
		String tier_by_balance_threshold = (String) objReq.get("tier_by_balance_threshold");
		String reference_rate_id = (String) objReq.get("reference_rate_id");
         
		try {

			if (account_id != "" && data_date != "" && account_id != null && data_date != null) {
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Interest_Plan", "MD_RDT_Interest_Plan");	
				JSONArray creditAccount = rdtInterestPlanService.getByAccountId2(account_id, data_date,
						"MD_RDT_Interest_Plan",resConfig,
						interest_rate_effective_date,
						tier_by_balance_threshold,
						reference_rate_id);
				if (creditAccount.size() > 0) {
					json.put("interestplan", creditAccount.get(0));
				} else {
					json.put("interestplan", new JSONObject());
				}

			
			} else {
				json.put("interestplan", new JSONObject());
			

			}

			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_INTP");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "INTP");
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
	@RequestMapping(value = "/intp/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("fq") String frequenCy,@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("Frequency",frequenCy);
		//json.put("rdt006",rdtClassification.getByClsID("006", dataSet));
		//json.put("rdt007",rdtClassification.getByClsID("007", dataSet));
		//json.put("rdt019",rdtClassification.getByClsID("019", dataSet));
		  //json.put("rdt036",rdtClassification.getByClsID("036", dataSet));
		//json.put("rdt040",rdtClassification.getByClsID("040", dataSet));
		//json.put("rdt055",rdtClassification.getByClsID("055", dataSet));
		//json.put("rdt057",rdtClassification.getByClsID("057", dataSet));
		//json.put("rdt058",rdtClassification.getByClsID("058", dataSet));
		//json.put("rdtAPPS_09",rdtClassification.getByClsID("APPS_09", dataSet));
		json.put("rdtINTP_11",rdtClassification.getByClsID("INTP_11", dataSet));
		json.put("rdtINTP_14",rdtClassification.getByClsID("INTP_14", dataSet));

		json.put("rdt001", rdtClassification.getByClsID("001", dataSet));
		json.put("rdt002", rdtClassification.getByClsID("002", dataSet));
		json.put("rdt005", rdtClassification.getByClsID("005", dataSet));
		json.put("rdt010", rdtClassification.getByClsID("010", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt016", rdtClassification.getByClsID("016", dataSet));
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdt022", rdtClassification.getByClsID("022", dataSet));
		json.put("rdt029", rdtClassification.getByClsID("029", dataSet));
		json.put("rdt033", rdtClassification.getByClsID("033", dataSet));
		json.put("rdt036", rdtClassification.getByClsID("036", dataSet));
		json.put("rdt040", rdtClassification.getByClsID("040", dataSet));
		json.put("rdt047", rdtClassification.getByClsID("047", dataSet));
		json.put("rdt048", rdtClassification.getByClsID("048", dataSet));
		json.put("rdt055", rdtClassification.getByClsID("055", dataSet));
		json.put("rdt057", rdtClassification.getByClsID("057", dataSet));
		json.put("rdt058", rdtClassification.getByClsID("058", dataSet));

		json.put("rdtCACD11", rdtClassification.getByClsID("CACD_11", dataSet));
		json.put("rdtCACD12", rdtClassification.getByClsID("CACD_12", dataSet));
		json.put("rdtCACD13", rdtClassification.getByClsID("CACD_13", dataSet));
		json.put("rdtCACD14", rdtClassification.getByClsID("CACD_14", dataSet));
		json.put("rdtCACD15", rdtClassification.getByClsID("CACD_15", dataSet));
		json.put("rdtCACD16", rdtClassification.getByClsID("CACD_16", dataSet));
		json.put("rdtCACD17", rdtClassification.getByClsID("CACD_17", dataSet));
		json.put("rdtCAC17", rdtClassification.getByClsID("CAC_17", dataSet));
		json.put("rdtCAC26", rdtClassification.getByClsID("CAC_26", dataSet));
		json.put("rdtCAC27",rdtClassification.getByClsID("CAC_27", dataSet));
		json.put("rdtMGL07", rdtClassification.getByClsID("MGL_07", dataSet));

		json.put("rdtFXL09", rdtClassification.getByClsID("FXL_09", dataSet));
		json.put("rdtFXL10", rdtClassification.getByClsID("FXL_10", dataSet));

		json.put("rdtSHM05", rdtClassification.getByClsID("SHM_05", dataSet));

		json.put("rdtGRPD08", rdtClassification.getByClsID("GRPD_08", dataSet));

		json.put("rdtINTP11", rdtClassification.getByClsID("INTP_11", dataSet));
		json.put("rdtINTP14", rdtClassification.getByClsID("INTP_14", dataSet));
		json.put("rdtINTP15", rdtClassification.getByClsID("INTP_15", dataSet));
		
        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_INTP");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_INTP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, "DER_INTP");
		json.put("perm", perm);
		json.put("role", role);
		 
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"APPS"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"INTP",frequenCy));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
