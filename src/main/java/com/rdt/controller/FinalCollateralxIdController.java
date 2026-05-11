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
import com.rdt.service.FinalCollateralxIdService;
import com.rdt.service.RDTCollateralService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/collateral")
public class FinalCollateralxIdController {

	@Value("${paginationInq.max}")
	private String max;
	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;
	private final String TABLE_NAME = "MD_Final_Collateral_x_Id";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CollateralandGuarantor";
	private final String MENU = "COLID";

	
	private final String fcnCode = "Collateral";
	
	private RoleTableService roleService = new RoleTableService();
	private FinalCollateralxIdService CollateralxId = new FinalCollateralxIdService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTCollateralService rdtCollateralService = new RDTCollateralService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	static Map<String, String> props;
	@RequestMapping(value = "/colid", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
 		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req); 


		return "finalColid";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/colid/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_COLID");

		try {
			json.put("range", CollateralxId.listCount(perm, objReq, max));
			json.put("data", CollateralxId.list(perm, objReq, max));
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
	@RequestMapping(value = "/colid/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String collateral_id = (String) objReq.get("collateral_id");
		String data_date = (String) objReq.get("data_date");

		try {
			if (collateral_id != "" && data_date != "" && collateral_id != null && data_date != null) {
				
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Collateral_x_Id", "MD_RDT_Collateral");
				JSONArray Collateral = new JSONArray();
				if(!resConfig.equals("")) {
					Collateral = rdtCollateralService.getByCollateralIdFinal(collateral_id, data_date,"MD_RDT_Collateral",resConfig);

				}else {
					Collateral = rdtCollateralService.getByCollateralId(collateral_id, "","MD_RDT_Collateral");

				}
				if (Collateral.size() > 0) {
					json.put("collateral", Collateral.get(0));
				} else {
					json.put("collateral", new JSONObject());
				}
				
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Collateral_x_Id");			
				if(!resConfig.equals("")) {
					json.put("listCollateralxId", rdtCollateralService.getByCollateralId2(collateral_id, data_date,"MD_RDT_Collateral_x_Id",resConfig));
				}else {
					json.put("listCollateralxId", rdtCollateralService.getByCollateralId(collateral_id, "","MD_RDT_Collateral_x_Id"));
				}
				
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Land");
				if(!resConfig.equals("")) {
					json.put("listLand", rdtCollateralService.getByCollateralId2(collateral_id, data_date,"MD_RDT_Land",resConfig));
				}else {
					json.put("listLand", rdtCollateralService.getByCollateralId(collateral_id, "","MD_RDT_Land"));
				}
				
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Building");
				if(!resConfig.equals("")) {
					json.put("listBuilding", rdtCollateralService.getByCollateralId2(collateral_id, data_date,"MD_RDT_Building",resConfig));
				}else {
					json.put("listBuilding", rdtCollateralService.getByCollateralId(collateral_id, "","MD_RDT_Building"));
				}
				
			} else {
				json.put("collateral", new JSONObject());
				json.put("listCollateralxId", new JSONArray());
				json.put("listLand", new JSONObject());
				json.put("listBuilding", new JSONObject());
				
			}
			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_COLID");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "COLID");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ COLID Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/colid/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		/*
		 * json.put("rdt011",rdtClassification.getByClsID("011", dataSet));
		 * json.put("rdt022",rdtClassification.getByClsID("022", dataSet));
		 * json.put("rdt021",rdtClassification.getByClsID("021", dataSet));
		 * json.put("rdt035",rdtClassification.getByClsID("035", dataSet));
		 * json.put("rdtCL10",rdtClassification.getByClsID("CL_10", dataSet));
		 * json.put("rdtCL11",rdtClassification.getByClsID("CL_11", dataSet));
		 * json.put("rdt018",rdtClassification.getByClsID("018", dataSet));
		 * json.put("rdt017",rdtClassification.getByClsID("017", dataSet));
		 * json.put("rdt020",rdtClassification.getByClsID("020", dataSet));
		 * json.put("rdt040",rdtClassification.getByClsID("040", dataSet));
		 * json.put("rdt034",rdtClassification.getByClsID("034", dataSet));
		 * json.put("rdtGE06",rdtClassification.getByClsID("GE_06", dataSet));
		 * json.put("rdt045",rdtClassification.getByClsID("045", dataSet));
		 */	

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
			param.put("fcnCode", "DER_COLID");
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
					
			String perm = roleService.getDeptCode(role, "DER_COLID");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"COLID","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

	}
	
/*	@RequestMapping(value = "/getdatalist", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String data = (String) objReq.get("data");
		String data_date = (String) objReq.get("data_date");
		try {
			json.put("data", rdtCollateralService.getDataList(data,data_date));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}*/	
	

}
