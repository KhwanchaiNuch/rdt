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
import com.rdt.service.FinalProductProgramService;
import com.rdt.service.RDTProductProgramService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTPortfolioService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/credit/creditaccount")
public class FinalProductProgramController {

	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalProductProgramService productProgram = new FinalProductProgramService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTProductProgramService rdtProductProgramService = new RDTProductProgramService();

	private final String TABLE_NAME = "MD_Final_Product_Program";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "productprogram";
	private final String MENU = "PRT";
	
	private final String fcnCode = "Product Program";
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "/pp", method = RequestMethod.GET)
	public String productProgramFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTProductProgramController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);		

		return "finalPp";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/pp/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTProductProgramController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		String perm = roleService.getDeptCode(role, "DER_PP");

		try {
			json.put("range", productProgram.listCount(perm, objReq, max));
			json.put("data", productProgram.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTProductProgramController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/pp/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String product_program_id = (String) objReq.get("product_program_id");
		String data_date = (String) objReq.get("data_date");	
		
		try {
			if (product_program_id != "" && data_date != "" && product_program_id != null && data_date != null) {
				JSONArray productProgram = rdtProductProgramService.getByProductProgramId(product_program_id, data_date,
						"MD_RDT_Product_Program");
				if (productProgram.size() > 0) {
					json.put("productProgram", productProgram.get(0));
				} else {
					json.put("productProgram", new JSONObject());
				}
				
				JSONArray xarrFinalProductProgram = rdtProductProgramService.getByProductProgramId(product_program_id, data_date,"MD_Final_Product_Program");				
				
				if (xarrFinalProductProgram.size() > 0) {
				json.put("finalProductProgram", xarrFinalProductProgram.get(0));			
				}else {
					json.put("finalProductProgram", new JSONObject());
				}				
												
			} else {
				json.put("productProgram", new JSONObject());
				json.put("finalProductProgram", new JSONObject());
				
			}				
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_PP");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			Logger.debug("+++++++++++ PP Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/pp/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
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
			param.put("fcnCode", "DER_PP");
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
					
			String perm = roleService.getDeptCode(role, "DER_PP");
			json.put("perm", perm);
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"PP","*"));
			
			json.put("paginationInq", max);
			
			return json.toJSONString();

		}
	
	
	

}
