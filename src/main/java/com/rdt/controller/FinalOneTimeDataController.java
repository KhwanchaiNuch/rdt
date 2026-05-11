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
import com.rdt.service.FinalOneTimeDataService;
import com.rdt.service.RDTOneTimeDataService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;

@Controller
@RequestMapping(value = "/credit/onetimedata")
public class FinalOneTimeDataController {
	
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalOneTimeDataService OneTimeData = new FinalOneTimeDataService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTOneTimeDataService rdtOneTimeDataService = new RDTOneTimeDataService();

	private final String TABLE_NAME = "MD_Final_One_Time_Data";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "ONETIMEDATA";
	private final String MENU = "OTD";	
	private final String fcnCode = "DER_OTD";
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "/otd", method = RequestMethod.GET)
	public String OneTimeDataFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTOneTimeDataController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);		

		return "finalOtd";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/otd/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTOneTimeDataController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_OTD");

		try {
			json.put("range", OneTimeData.listCount(perm, objReq, max));
			json.put("data", OneTimeData.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, RDTOneTimeDataController.props, Action.SEARCH,objReq.toString());			
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/otd/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String reference_id = (String) objReq.get("reference_id");
		String reference_type = (String) objReq.get("reference_type");
		String one_time_data_element = (String) objReq.get("one_time_data_element");
		String data_date = (String) objReq.get("data_date");
		
		try {
			if (reference_id != "" && data_date != "" && reference_id != null && data_date != null) {
					JSONArray oneTimeData = rdtOneTimeDataService.getByOtdReferenceId(reference_id, data_date,reference_type, one_time_data_element,"MD_RDT_One_Time_Data");
					if (oneTimeData.size() > 0) {
						json.put("oneTimeData", oneTimeData.get(0));
					} else {
						json.put("oneTimeData", new JSONObject());
					}
					
					JSONArray xarrFinalOneTimeData = rdtOneTimeDataService.getByOtdReferenceId(reference_id, data_date,reference_type, one_time_data_element,"MD_Final_One_Time_Data");
					if (xarrFinalOneTimeData.size() > 0) {
						json.put("finalOneTimeData", xarrFinalOneTimeData.get(0));
					} else {
						json.put("finalOneTimeData", new JSONObject());
					}
					
		  	} else {
				json.put("oneTimeData", new JSONObject());
				json.put("finalOneTimeData", new JSONObject());
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_OTD");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "OTD");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ OTD Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/otd/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 json.put("rdt050",rdtClassification.getByClsID("050", dataSet)); 		 	
		 json.put("rdt044",rdtClassification.getByClsID("044", dataSet)); 	
		 
	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", "DER_OTD");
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
					
			String perm = roleService.getDeptCode(role, "DER_OTD");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"OTD","*"));	
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
