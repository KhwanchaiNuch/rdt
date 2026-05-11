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
import com.rdt.service.FinalJuristicCounterpartyService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.RDTBusinessLoanProfileService;

@Controller
@RequestMapping(value = "/counterparty")
public class FinalJuristicCounterpartyController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalJuristicCounterpartyService justicCounterparty = new FinalJuristicCounterpartyService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	
	private final String TABLE_NAME = "MD_Final_Juristic_Counterparty";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "COUNTERPARTY";
	private final String MENU = "JCP";
	
	private final String fcnCode = "Counterparty";
//	private Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/jcp", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		model.addAttribute("management", false);
		RDTCounterpartyController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "finalJcp";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTCounterpartyController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		System.out.println("userSection : "+userSection);
		String perm = roleService.getDeptCode(role, "DER_JCP");

		try {
			json.put("range", justicCounterparty.listCount(perm, objReq, max));
			json.put("data", justicCounterparty.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTCounterpartyController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		try {
			String OBJID = (String) objReq.get("OBJID");

			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_JCP");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "JCP");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			
			if(OBJID != null && OBJID != "") {
				JSONArray transactionFlow = justicCounterparty.getByOBJID(OBJID,
						"MD_Final_Juristic_Counterparty");
				if (transactionFlow.size() > 0) {
					json.put("justicCounterparty", transactionFlow.get(0));
				} else {
					json.put("justicCounterparty", new JSONObject());
				}
			}else{
				json.put("transactionFlowFianl", new JSONObject());

			}
			
			Logger.debug("+++++++++++ jcp Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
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
		param.put("fcnCode", "DER_JCP");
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
		
		String perm = roleService.getDeptCode(role, "DER_JCP");
		json.put("perm", perm);
		
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"JCP","*"));
		
		json.put("paginationInq", max);
		
		return json.toJSONString();

	}
	
	
	

}
