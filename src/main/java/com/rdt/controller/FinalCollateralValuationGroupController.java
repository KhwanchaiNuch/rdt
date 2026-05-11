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
import com.rdt.service.FinalCollateralValuationGroupService;
import com.rdt.service.RDTCollateralService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTCollateralService;
import com.rdt.service.RDTCollateralValuationGroupService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/collateral")
public class FinalCollateralValuationGroupController {
	
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalCollateralValuationGroupService collateralValuationGroup = new FinalCollateralValuationGroupService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTCollateralService rdtCollateralService = new RDTCollateralService();
	private RDTCollateralValuationGroupService rdtCollateralValuationGroupService = new RDTCollateralValuationGroupService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_Final_Collateral_Valuation_Group";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CollateralandGuarantor";
	private final String MENU = "CVG";

	private final String fcnCode = "DER_CVG";
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;	
	@RequestMapping(value = "/cvg", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTCollateralValuationGroupController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);				

		return "finalCvg";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cvg/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTCollateralValuationGroupController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_CVG");

		try {
			json.put("range", collateralValuationGroup.listCount(perm, objReq, max));
			json.put("data", collateralValuationGroup.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, RDTCollateralValuationGroupController.props, Action.SEARCH,objReq.toString());			
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cvg/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String valuation_group_id = (String) objReq.get("valuation_group_id");
		String collateral_id = (String) objReq.get("collateral_id");
		
		String data_date = (String) objReq.get("data_date");

		System.out.println(objReq);
		try {
			if (valuation_group_id != "" && data_date != "" && valuation_group_id != null && data_date != null) {
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Collateral_Valuation_Group", "MD_RDT_Collateral_Valuation_Group");

				
				JSONArray collateralValuationGroup = rdtCollateralValuationGroupService.getByCollateralValuationGroupId(valuation_group_id, data_date, "MD_RDT_Collateral_Valuation_Group",collateral_id,resConfig);
				if (collateralValuationGroup.size() > 0) {
					json.put("collateralValuationGroup", collateralValuationGroup.get(0));
				} else {
					json.put("collateralValuationGroup", new JSONObject());
				}
				
				resConfig = "=";
				JSONArray xarrFinalCollateralValuationGroup = rdtCollateralValuationGroupService.getByCollateralValuationGroupId(valuation_group_id, data_date,"MD_Final_Collateral_Valuation_Group",collateral_id,resConfig);				
				
				if (xarrFinalCollateralValuationGroup.size() > 0) {
				json.put("finalCollateralValuationGroup", xarrFinalCollateralValuationGroup.get(0));			
				}else {
					json.put("finalCollateralValuationGroup", new JSONObject());
				}				
				/*json.put("listCollateralxId", rdtCollateralService.getByCollateralId(collateral_id, null,"MD_RDT_Collateral_x_Id"));		
				JSONArray land = rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_RDT_Land");
				if (land.size() > 0) {
					json.put("land", land.get(0));
				} else {
					json.put("land", new JSONObject());
				}
				JSONArray building = rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_RDT_Building");
				if (building.size() > 0) {
					json.put("building", building.get(0));
				} else {
					json.put("building", new JSONObject());
				}
				JSONArray collateralValuationGroup = rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_RDT_Collateral_Valuation_Group");
				if (collateralValuationGroup.size() > 0) {
					json.put("collateralValuationGroup", collateralValuationGroup.get(0));
				} else {
					json.put("collateralValuationGroup", new JSONObject());
				}*/
			} else {
				/*json.put("collateral", new JSONObject());
				json.put("listCollateralxId", new JSONArray());
				json.put("land", new JSONObject());
				json.put("building", new JSONObject());*/
				json.put("collateralValuationGroup", new JSONObject());
				json.put("finalCollateralValuationGroup", new JSONObject());
				

			}	
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_CVG");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "CVG");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ CVG Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cvg/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt013",rdtClassification.getByClsID("013", dataSet));
		json.put("rdt012",rdtClassification.getByClsID("012", dataSet));		
		json.put("rdtCOL_05",rdtClassification.getByClsID("COL_05", dataSet));
		json.put("rdtCOL_06",rdtClassification.getByClsID("COL_06", dataSet));		
		json.put("rdt035",rdtClassification.getByClsID("035", dataSet));
		json.put("rdtCOL05",rdtClassification.getByClsID("COL_05", dataSet));
		json.put("rdtCOL06",rdtClassification.getByClsID("COL_06", dataSet));			
		json.put("rdtCL10",rdtClassification.getByClsID("CL_10", dataSet));		
		json.put("rdtCL11",rdtClassification.getByClsID("CL_11", dataSet));	
		json.put("rdt018",rdtClassification.getByClsID("018", dataSet));		
		json.put("rdt017",rdtClassification.getByClsID("017", dataSet));				
		json.put("rdt020",rdtClassification.getByClsID("020", dataSet));	
		json.put("rdt040",rdtClassification.getByClsID("040", dataSet));	
		json.put("rdt034",rdtClassification.getByClsID("034", dataSet));		
		json.put("rdtGE06",rdtClassification.getByClsID("GE_06", dataSet));		
		json.put("rdt045",rdtClassification.getByClsID("045", dataSet));
		json.put("rdt011",rdtClassification.getByClsID("011", dataSet));
		json.put("rdt022",rdtClassification.getByClsID("022", dataSet));	
		json.put("rdt021",rdtClassification.getByClsID("021", dataSet));
		json.put("rdtLND04",rdtClassification.getByClsID("LND_04", dataSet));
		json.put("rdt015",rdtClassification.getByClsID("015", dataSet));
		json.put("rdt049",rdtClassification.getByClsID("049", dataSet));		
		json.put("rdt024",rdtClassification.getByClsID("024", dataSet));
		
	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", "DER_CVG");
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
					
			String perm = roleService.getDeptCode(role, "DER_CVG");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"CVG","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
	
	

}
