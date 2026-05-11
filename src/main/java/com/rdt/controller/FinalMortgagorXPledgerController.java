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
import com.rdt.service.FinalMortgagorXPledgerService;
import com.rdt.service.FinalPortfolioService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTMortgagorXPledgerService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/counterparty")
public class FinalMortgagorXPledgerController {
	
	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTMortgagorXPledgerService rdtMortgagorXPledgerService = new RDTMortgagorXPledgerService();
	private FinalMortgagorXPledgerService finalMortgagorXPledgerService = new FinalMortgagorXPledgerService();

	private final String TABLE_NAME = "MD_Final_Mortgagor_x_Pledger";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "counterparty";
	private final String MENU = "MXP";

	private final String fcnCode = "DER_MXP";
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/mxp", method = RequestMethod.GET)
	public String portfolioFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTMortgagorXPledgerController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);

		return "finalMxp";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/mxp/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTMortgagorXPledgerController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", finalMortgagorXPledgerService.listCount(perm, objReq, max));
			json.put("data", finalMortgagorXPledgerService.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, RDTMortgagorXPledgerController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/mxp/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String collateral_id = (String) objReq.get("collateral_id");
		String data_date = (String) objReq.get("data_date");		

		try {
			if (collateral_id != "" && data_date != "" && collateral_id != null && data_date != null) {
				JSONArray rdt = rdtMortgagorXPledgerService.getByCollateralId(collateral_id, data_date, "MD_RDT_Mortgagor_x_Pledger");
				if (rdt.size() > 0) {
					json.put("rdt", rdt.get(0));
				} else {
					json.put("rdt", new JSONObject());
				}

				JSONArray arrFinal =  rdtMortgagorXPledgerService.getByCollateralId(collateral_id, data_date, "MD_Final_Mortgagor_x_Pledger");
				if (arrFinal.size() > 0) {
					json.put("final", arrFinal.get(0));
				} else {
					json.put("final", new JSONObject());
				}			 

			} else {
				json.put("rdt", new JSONObject());
				json.put("final", new JSONObject());
				//json.put("listExpectedCreditLossDetail", new JSONArray());				  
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
			param.put("entity_group", "MXP");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ MXP Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/mxp/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		
		/*json.put("rdt033",rdtClassification.getByClsID("033", dataSet));
		json.put("rdtGRPD_08",rdtClassification.getByClsID("GRPD_08", dataSet));*/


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
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"MXP","*"));
			
			json.put("paginationInq", max);
			
		
			
			return json.toJSONString();

		}
	
	
	

}
