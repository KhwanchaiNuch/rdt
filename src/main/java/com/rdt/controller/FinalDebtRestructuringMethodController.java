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
import com.rdt.service.ExportDsService;
import com.rdt.service.FinalDebtRestructuringMethodService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTDebtRestructuringMethodService;
import com.rdt.service.RDTDebtRestructuringService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;

@Controller
@RequestMapping(value = "/credit/creditaccount")
public class FinalDebtRestructuringMethodController {

	@Value("${paginationInq.max}")
	private String max;

	private RoleTableService roleService = new RoleTableService();
	private FinalDebtRestructuringMethodService DebtRestructuringMethod = new FinalDebtRestructuringMethodService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTDebtRestructuringService debtRestructuringService = new RDTDebtRestructuringService();
	private RDTDebtRestructuringMethodService debtRestructuringMethodService = new RDTDebtRestructuringMethodService();

	private final String TABLE_NAME = "MD_Final_Debt_Restructuring_Method";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CreditAccount";
	private final String MENU = "DRM";
	private final String fcnCode = "DER_DRM";

	private Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "/drm", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTDebtRestructuringController.props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU,
				req);

		return "finalDrm";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/drm/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTDebtRestructuringController.props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU,
				request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", DebtRestructuringMethod.listCount(perm, objReq, max));
			json.put("data", DebtRestructuringMethod.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, RDTDebtRestructuringController.props, Action.SEARCH, objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/drm/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");		
		
		try {
			if (account_id != null && data_date != null && account_id != "" && data_date != "") {
				JSONArray debtRestructuring = debtRestructuringService.getByDebtRestructuringId(account_id, data_date, "MD_RDT_Debt_Restructuring");
				if (debtRestructuring.size() > 0) {
					json.put("debtRestructuring", debtRestructuring.get(0));	
				} else {
					json.put("debtRestructuring", new JSONObject());
				}

				JSONArray xarrFinalDebtRestructuring = debtRestructuringService.getByDebtRestructuringId(account_id, data_date, "MD_Final_Debt_Restructuring");				
			
				if (xarrFinalDebtRestructuring.size() > 0) {
				json.put("finalDebtRestructuring", xarrFinalDebtRestructuring.get(0));			
				}else {
					json.put("finalDebtRestructuring", new JSONObject());
				}			
			
				json.put("debtRestructuringMethod", debtRestructuringMethodService.getByDebtRestructuringMethodId(account_id, data_date, "MD_RDT_Debt_Restructuring_Method"));
				//json.put("listdebtRestructuringMethod", debtRestructuringMethodService.getByDebtRestructuringMethodId(account_id, data_date, "MD_RDT_Debt_Restructuring_Method"));
			
			
			} else {
				json.put("debtRestructuring", new JSONObject());
				json.put("finalDebtRestructuring", new JSONObject());				
				json.put("debtRestructuringMethod", debtRestructuringMethodService.getByDebtRestructuringMethodId(account_id, data_date, "MD_RDT_Debt_Restructuring_Method"));
				//json.put("listdebtRestructuringMethod", debtRestructuringMethodService.getByDebtRestructuringMethodId(account_id, data_date, "MD_RDT_Debt_Restructuring_Method"));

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
			param.put("entity_group", "DRM");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			Logger.debug("+++++++++++ DRM Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/drm/getList", method = RequestMethod.GET, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt006", rdtClassification.getByClsID("006", dataSet));
		json.put("rdt026", rdtClassification.getByClsID("026", dataSet));
		json.put("rdt025", rdtClassification.getByClsID("025", dataSet));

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
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), fcnCode);
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		;

		json.put("permGrp", permGrp);

		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role, "DRM", "*"));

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
