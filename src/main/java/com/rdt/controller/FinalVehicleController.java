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
import com.rdt.service.ExportDsService;
import com.rdt.service.FinalVehicleService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTVehicleService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/collateral")
public class FinalVehicleController {
	
	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private FinalVehicleService Vehicle = new FinalVehicleService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTVehicleService rdtVehicleService = new RDTVehicleService();

	private final String TABLE_NAME = " MD_Final_Vehicle";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CREDITACCOUNT";
	private final String MENU = "VEH";

	private final String fcnCode = "DER_VEH";
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/veh", method = RequestMethod.GET)
	public String VehicleFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTVehicleController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);

		return "finalVeh";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/veh/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTVehicleController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", Vehicle.listCount(perm, objReq, max));
			json.put("data", Vehicle.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, RDTVehicleController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/veh/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String collateral_Id = (String) objReq.get("collateral_Id");
		String data_date = (String) objReq.get("data_date");		

		try {
			if ((collateral_Id != "" || data_date != "") && (collateral_Id != null || data_date != null)) {
				JSONArray Vehicle = rdtVehicleService.getByCollateralId(collateral_Id, data_date,
						"MD_RDT_Vehicle");
					if (Vehicle.size() > 0) {
					json.put("Vehicle", Vehicle.get(0));
					} else {
					json.put("Vehicle", new JSONObject());
					}
				
					JSONArray xarrFinalVehicle = rdtVehicleService.getByCollateralId(collateral_Id, data_date,"MD_Final_Vehicle");				
					
					if (xarrFinalVehicle.size() > 0) {
					json.put("finalVehicle", xarrFinalVehicle.get(0));			
					}else {
						json.put("finalVehicle", new JSONObject());
					}
					
					
				} else {
				json.put("Vehicle", new JSONObject());
				json.put("finalVehicle", new JSONObject());
				}	
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "VEH");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ VEH Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/veh/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		json.put("rdt072", rdtClassification.getByClsID("072", dataSet));
		json.put("rdt073", rdtClassification.getByClsID("073", dataSet));


	       String deptCode = (String) req.getSession().getAttribute("userSection");
			String role = (String) req.getSession().getAttribute("userRole");
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", deptCode);
			param.put("fcnCode", fcnCode);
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
			String perm = roleService.getDeptCode(role, fcnCode);
			json.put("perm", perm);			
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"VEH","*"));
			
			json.put("paginationInq", max);
			
			

			
			return json.toJSONString();

		}
	
	
	

}
