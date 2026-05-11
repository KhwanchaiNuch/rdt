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
import com.rdt.service.FinalGuarantorOrEndorserService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTGuarantororEndorserService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
 

@Controller
@RequestMapping(value = "/credit/collateral")
public class FinalGuarantorOrEndorserController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalGuarantorOrEndorserService GuarantorOrEndorser = new FinalGuarantorOrEndorserService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTGuarantororEndorserService  rdtGuarantororEndorserService = new RDTGuarantororEndorserService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_Final_Guarantor_or_Endorser";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CollateralandGuarantor";
	private final String MENU = "GE";
	
	private final String fcnCode = "DER_GE";	

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/ge", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception { 
		RDTGuarantororEndorserController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "finalGe";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/ge/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTGuarantororEndorserController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_GE");

		try {
			json.put("range", GuarantorOrEndorser.listCount(perm, objReq, max));
			json.put("data", GuarantorOrEndorser.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTGuarantororEndorserController.props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/ge/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String guarantor_or_endorser_group_id = (String) objReq.get("guarantor_or_endorser_group_id");
		String counterparty_id = (String) objReq.get("counterparty_id");
		String guarantor_or_endorser_name = (String) objReq.get("guarantor_or_endorser_name");
		String data_date = (String) objReq.get("data_date");


		try {
			if (guarantor_or_endorser_group_id != "" && data_date != "" && guarantor_or_endorser_group_id != null && data_date != null) {
				
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Guarantor_or_Endorser", "MD_RDT_Guarantor_or_Endorser");
				
				JSONArray arrguarantororEndorser = rdtGuarantororEndorserService.getByGroupId2(guarantor_or_endorser_group_id,counterparty_id,guarantor_or_endorser_name, data_date,
						"MD_RDT_Guarantor_or_Endorser",resConfig);
				if (arrguarantororEndorser.size() > 0) {
					json.put("guarantororEndorser", arrguarantororEndorser.get(0));
				} else {
					json.put("guarantororEndorser", new JSONObject());
				}
				
				resConfig = "=";
				JSONArray xarrFinalguarantororEndorser = rdtGuarantororEndorserService.getByGroupId2(guarantor_or_endorser_group_id,counterparty_id,guarantor_or_endorser_name, data_date,"MD_Final_Guarantor_or_Endorser",resConfig);				
				
				if (xarrFinalguarantororEndorser.size() > 0) {
				json.put("finalguarantororEndorser", xarrFinalguarantororEndorser.get(0));			
				}else {
					json.put("finalguarantororEndorser", new JSONObject());
				}				 

			} else {
				json.put("guarantororEndorser", new JSONObject());
				json.put("finalguarantororEndorser", new JSONObject());
	   	
			}

			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_GE");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "GE");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ GE Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/ge/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 json.put("rdtGE_06",rdtClassification.getByClsID("GE_06", dataSet)); 
		 	
		
        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_GE");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_GE");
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
		
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"GE","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
