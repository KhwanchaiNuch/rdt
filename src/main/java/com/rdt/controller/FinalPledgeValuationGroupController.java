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
import com.rdt.service.FinalPledgeValuationGroupService;
import com.rdt.service.RDTPledgeValuationGroupService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/collateral")
public class FinalPledgeValuationGroupController {
	
	@Value("${paginationInq.max}") private String max;	
	
	private RoleTableService roleService = new RoleTableService();
	private FinalPledgeValuationGroupService PledgeValuationGroup = new FinalPledgeValuationGroupService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTPledgeValuationGroupService rdtPledgeValuationGroupService = new RDTPledgeValuationGroupService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_Final_Pledge_Valuation_Group";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CollateralandGuarantor";
	private final String MENU = "PVG";
	private final String fcnCode = "DER_PVG";
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "/pvg", method = RequestMethod.GET)
	public String PledgeValuationGroupFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTPledgeValuationGroupController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);			

		return "finalPvg";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/pvg/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTPledgeValuationGroupController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		String perm = roleService.getDeptCode(role, "DER_PVG");

		try {
			json.put("range", PledgeValuationGroup.listCount(perm, objReq, max));
			json.put("data", PledgeValuationGroup.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTPledgeValuationGroupController.props, Action.SEARCH,objReq.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/pvg/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String pledge_valuation_id = (String) objReq.get("pledge_valuation_id");
		String valuation_group_id = (String) objReq.get("valuation_group_id");	
		String data_date = (String) objReq.get("data_date");	
		try {
			if (pledge_valuation_id != "" && data_date != "" && pledge_valuation_id != null && data_date != null) {
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Pledge_Valuation_Group", "MD_RDT_Pledge_Valuation_Group");

				
				JSONArray PledgeValuationGroup = rdtPledgeValuationGroupService.getByPledgeValuationGroupId(pledge_valuation_id, data_date,
						"MD_RDT_Pledge_Valuation_Group",valuation_group_id,resConfig);
				if (PledgeValuationGroup.size() > 0) {
					json.put("PledgeValuationGroup", PledgeValuationGroup.get(0));
				} else {
					json.put("PledgeValuationGroup", new JSONObject());
				}
				
				resConfig = "=";
				JSONArray xarrFinalPledgeValuationGroup = rdtPledgeValuationGroupService.getByPledgeValuationGroupId(pledge_valuation_id, data_date,"MD_Final_Pledge_Valuation_Group",valuation_group_id,resConfig);				
				
				if (xarrFinalPledgeValuationGroup.size() > 0) {
				json.put("finalPledgeValuationGroup", xarrFinalPledgeValuationGroup.get(0));			
				}else {
					json.put("finalPledgeValuationGroup", new JSONObject());
				}		
			
			} else {
				json.put("PledgeValuationGroup", new JSONObject());
				json.put("finalPledgeValuationGroup", new JSONObject());
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_PVG");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "PVG");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ PVG Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/pvg/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 //json.put("rdtGE_06",rdtClassification.getByClsID("GE_06", dataSet)); 
		 	
		
	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", "DER_PVG");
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
					
			String perm = roleService.getDeptCode(role, "DER_PVG");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"PVG","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
