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
import com.rdt.service.FinalRealEstateRelationshipService;
import com.rdt.service.RDTRealEstateRelationshipService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/collateral")
public class FinalRealEstateRelationshipController {
	
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalRealEstateRelationshipService RealEstateRelationship = new FinalRealEstateRelationshipService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTRealEstateRelationshipService rdtRealEstateRelationshipService = new RDTRealEstateRelationshipService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_Final_Real_Estate_Relationship";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CollateralandGuarantor";
	private final String MENU = "RER";	
	
	private final String fcnCode = "Real Estate Relationship";
	@Value("${jdbc.schema.rdt}") private String DB_NAME;	
	@RequestMapping(value = "/rer", method = RequestMethod.GET)
	public String realEstateRelationshipFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTRealEstateRelationshipController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "finalRer";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rer/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTRealEstateRelationshipController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		String perm = roleService.getDeptCode(role, "DER_RER");

		try {
			json.put("range", RealEstateRelationship.listCount(perm, objReq, max));
			json.put("data", RealEstateRelationship.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTRealEstateRelationshipController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rer/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String land_collateral_id = (String) objReq.get("land_collateral_id");
		String collateral_id = (String) objReq.get("collateral_id");
		String data_date = (String) objReq.get("data_date");
		
		try {
			//if (land_collateral_id!= "" && data_date != "" && land_collateral_id!= null && data_date != null) 
			if (land_collateral_id != "" && land_collateral_id != "" && land_collateral_id != null && land_collateral_id != null) {
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Real_Estate_Relationship", "MD_RDT_Real_Estate_Relationship");

				
				JSONArray arrrealEstateRelationship = rdtRealEstateRelationshipService.getByRealEstateId(land_collateral_id,
					                                  collateral_id, data_date, "MD_RDT_Real_Estate_Relationship",resConfig);
				if (arrrealEstateRelationship.size() > 0) {
					json.put("RealEstateRelationship", arrrealEstateRelationship.get(0));
				} else {
					json.put("RealEstateRelationship", new JSONObject());
				}
				resConfig = "=";
				JSONArray arrfianlrealEstateRelationship = rdtRealEstateRelationshipService.getByRealEstateId(land_collateral_id,
					                                       collateral_id, data_date, "MD_Final_Real_Estate_Relationship",resConfig);
				if (arrfianlrealEstateRelationship.size() > 0) {
					json.put("finalRealEstateRelationship", arrfianlrealEstateRelationship.get(0));
				} else {
					json.put("finalRealEstateRelationship", new JSONObject());
				}
 				 

			} else {
				json.put("RealEstateRelationship", new JSONObject());
				json.put("finalRealEstateRelationship", new JSONObject()); 
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_RER");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "RER");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ RER Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/rer/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		/*
		 * json.put("rdt049",rdtClassification.getByClsID("049", dataSet));
		 * json.put("rdt015",rdtClassification.getByClsID("015", dataSet));
		 * json.put("rdt022",rdtClassification.getByClsID("022", dataSet));
		 * json.put("rdt021",rdtClassification.getByClsID("021", dataSet));
		 * json.put("rdt024",rdtClassification.getByClsID("024", dataSet));
		 */	
		
	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", "DER_RER");
			param.put("mode", "A");
			Boolean maintPerm = roleService.permission(param);
			json.put("permAdd", maintPerm);
			String permGrp = "";
			JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),fcnCode);
			if(permissionDeptCode.size() > 0) {
				JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
				permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
			};		

			if (permGrp == "") { permGrp = "GMO,TL"; }
			json.put("permGrp", permGrp);					
			String perm = roleService.getDeptCode(role, "DER_RER");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"RER","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
