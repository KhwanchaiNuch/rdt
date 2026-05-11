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
import com.rdt.service.FinalPortfolioService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTPortfolioService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;


@Controller
@RequestMapping(value = "/credit/creditaccount")
public class FinalPortfolioController {
	
	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private FinalPortfolioService Portfolio = new FinalPortfolioService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTPortfolioService rdtPortfolioService = new RDTPortfolioService();

	private final String TABLE_NAME = "MD_Final_Portfolio";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CREDITACCOUNT";
	private final String MENU = "PRT";

	private final String fcnCode = "DER_PRT";
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/prt", method = RequestMethod.GET)
	public String portfolioFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTPortfolioController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);

		return "finalPrt";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/prt/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTPortfolioController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String userSection = (String) request.getSession().getAttribute("userSection");
		String perm = roleService.getDeptCode(role, "DER_PRT");

		try {
			json.put("range", Portfolio.listCount(perm, objReq, max));
			json.put("data", Portfolio.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, RDTPortfolioController.props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/prt/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String portfolio_id = (String) objReq.get("portfolio_id");
		String data_date = (String) objReq.get("data_date");		

		try {
			if ((portfolio_id != "" || data_date != "") && (portfolio_id != null || data_date != null)) {
				JSONArray portfolio = rdtPortfolioService.getByPortfolioId(portfolio_id, data_date,
						"MD_RDT_Portfolio");
					if (portfolio.size() > 0) {
					json.put("portfolio", portfolio.get(0));
					} else {
					json.put("portfolio", new JSONObject());
					}
				
					JSONArray xarrFinalPortfolio = rdtPortfolioService.getByPortfolioId(portfolio_id, data_date,"MD_Final_Portfolio");				
					
					if (xarrFinalPortfolio.size() > 0) {
					json.put("finalPortfolio", xarrFinalPortfolio.get(0));			
					}else {
						json.put("finalPortfolio", new JSONObject());
					}
					
					
				} else {
				json.put("portfolio", new JSONObject());
				json.put("finalPortfolio", new JSONObject());
				}	
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_PRT");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "PRT");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ PRT Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/prt/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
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
			param.put("fcnCode", "DER_PRT");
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
			String perm = roleService.getDeptCode(role, "DER_PRT");
			json.put("perm", perm);			
			
			json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"PRT","*"));
			
			json.put("paginationInq", max);
			
			ExportDsService exportDsService = new ExportDsService();
			json.put("perm_CAC", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT CAC"));
			json.put("perm_CACD", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT CACD"));
			json.put("perm_CC", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT CC"));
			json.put("perm_MGL", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT MGL"));
			json.put("perm_PJF", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT PJF"));
			json.put("perm_FXL", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT FXL"));
			json.put("perm_SHM", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT SHM"));
			json.put("perm_ACXAC", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT ACXAC"));
			json.put("perm_PLC", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT PLC"));
			json.put("perm_GRPD", exportDsService.getFCNByDsName(role, "CREDIT ACCOUNT GRPD"));
			
			return json.toJSONString();

		}
	
	
	

}
