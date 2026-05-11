package com.rdt.controller;

import java.util.HashMap;
import java.util.List;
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
import com.rdt.service.FinalRelationshipToReporterService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;
import com.rdt.service.RDTJuristicCounterpartyService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RDTBusinessLoanProfileService;

@Controller
@RequestMapping(value = "/counterparty")
public class FinalRelationshipToReporterController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalRelationshipToReporterService relationshiptort = new FinalRelationshipToReporterService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTJuristicCounterpartyService rdtJuristicCounterpartyService = new RDTJuristicCounterpartyService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String fcnCode = "Counterparty";
	private final String TABLE_NAME = "MD_Final_Relationship_to_Reporter";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "counterparty";
	private final String MENU = "rtr";
	static Map<String, String> props;
	@Value("${jdbc.schema.rdt}") private String DB_NAME;


	@RequestMapping(value = "/rtr", method = RequestMethod.GET)
	public String RelationshipToRTFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		model.addAttribute("management", false);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req); 

		return "finalRtr";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rtr/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_RTR");

		try {
			json.put("range", relationshiptort.listCount(perm, objReq, max));
			json.put("data", relationshiptort.list(perm, objReq, max));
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
	@RequestMapping(value = "/rtr/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String counterparty_id = (String) objReq.get("counterparty_id");
		String data_date = (String) objReq.get("data_date");
		
		System.out.println("objReq : "+objReq);
		try {
			if (counterparty_id != "" && data_date != "" && counterparty_id != null && data_date != null) {
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Relationship_to_Reporter", "MD_RDT_Juristic_Counterparty");
				JSONArray arrjuristicCounterparty = rdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id, data_date,"MD_RDT_Juristic_Counterparty",resConfig);
				resConfig = rdtConfigService.getConfig("MD_Final_Relationship_to_Reporter", "MD_RDT_Ordinary_Counterparty");
				JSONArray arrordinaryCounterparty = rdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id, data_date,"MD_RDT_Ordinary_Counterparty",resConfig);
				
				System.out.println("arrordinaryCounterparty : "+arrordinaryCounterparty.size());
				System.out.println("arrjuristicCounterparty : "+arrjuristicCounterparty.size());
				
				if (arrjuristicCounterparty.size() > 0) {
					json.put("juristicCounterparty", arrjuristicCounterparty.get(0));
					json.put("ordinaryCounterparty", new JSONObject());
					json.put("data_type", "Juristic");
				} else if (arrordinaryCounterparty.size() > 0) {
					json.put("ordinaryCounterparty", arrordinaryCounterparty.get(0));
					json.put("juristicCounterparty", new JSONObject());
					json.put("data_type", "Ordinary");
				}
			} else {
				JSONObject objJ = new JSONObject();
				objJ.put("data_type", "Juristic");
				JSONObject objO = new JSONObject();
				objO.put("data_type", "Ordinary");
				json.put("juristicCounterparty", objJ);
				json.put("ordinaryCounterparty", objO);
			}	
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_RTR");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "RTR");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rtr/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt014",rdtClassification.getByClsID("014", dataSet));
		json.put("rdt015",rdtClassification.getByClsID("015", dataSet));
		json.put("rdt010",rdtClassification.getByClsID("010", dataSet));
		json.put("rdt034",rdtClassification.getByClsID("034", dataSet));
		json.put("rdt022",rdtClassification.getByClsID("022", dataSet));
		json.put("rdt055",rdtClassification.getByClsID("055", dataSet));
		json.put("rdt035",rdtClassification.getByClsID("035", dataSet));
		json.put("rdt056",rdtClassification.getByClsID("056", dataSet));
		json.put("rdtVal",rdtClassification.getByClsID("val", dataSet));

 		json.put("rdt052",rdtClassification.getByClsID("052", dataSet));
		json.put("rdt028",rdtClassification.getByClsID("028", dataSet));
		json.put("rdt027",rdtClassification.getByClsID("027", dataSet));
		json.put("rdt043",rdtClassification.getByClsID("043", dataSet));
		
		json.put("rdtVal",rdtClassification.getByClsID("val", dataSet));
		json.put("rdtJCP13",rdtClassification.getByClsID("JCP_13", dataSet));
		json.put("rdtP022",rdtClassification.getByClsID("P022", dataSet));
		json.put("rdtADJUST", rdtClassification.getByClsID("ADJUST", dataSet));
		

        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_RTR");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),fcnCode);
		if(permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		};		

		json.put("permGrp", permGrp);
				
		String perm = roleService.getDeptCode(role, "DER_OCP");
		json.put("perm", perm);
		
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_OCP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddOCP", maintPerm);
		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), fcnCode);
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"COUNTERPARTY_OCP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpOCP", permGrp);
		
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_OCP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddOCP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_JCP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpJCP", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_JCP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddJCP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_CPID");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpCPID", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_CPID");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddCPID", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_PLP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpPLP", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_PLP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddPLP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_BLP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpBLP", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_BLP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddBLP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"COUNTERPARTY_RTR");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpRTR", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_RTR");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddRTR", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"COUNTERPARTY_CPEN");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpCPEN", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_CPEN");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddCPEN", maintPerm);
		
		//json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"RTR"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"RTR","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
