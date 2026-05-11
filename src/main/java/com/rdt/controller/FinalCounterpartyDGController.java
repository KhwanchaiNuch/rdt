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
import com.rdt.service.FinalCounterpartyDGService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;
import com.rdt.service.RDTBusinessLoanProfileService;
import com.rdt.service.RDTCounterpartyDebtorGroupService;
import com.rdt.service.RDTDebtorGroupService;
import com.rdt.service.RoleFunctionService;

@Controller
@RequestMapping(value = "/counterparty")
public class FinalCounterpartyDGController {
	@Value("${paginationInq.max}")
	private String max;
	private RoleTableService roleService = new RoleTableService();
	private FinalCounterpartyDGService counterpartydg = new FinalCounterpartyDGService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();

	private RDTDebtorGroupService mdrdtDebtorGroupService = new RDTDebtorGroupService();
	private RDTCounterpartyDebtorGroupService mdrdtCounterpartyDebtorGroupService = new RDTCounterpartyDebtorGroupService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	
	private final String TABLE_NAME = "MD_Final_Counterparty_Debtor_Group";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "counterparty";
	private final String MENU = "cpdg";
	static Map<String, String> props;
	@Value("${jdbc.schema.rdt}") private String DB_NAME;

	
	@RequestMapping(value = "/cpdg", method = RequestMethod.GET)
	public String CounterpartyDGFinal(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		model.addAttribute("management", false);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req); 

		return "finalCpdg";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cpdg/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_CPDG");

		try {
			json.put("range", counterpartydg.listCount(perm, objReq, max));
			json.put("data", counterpartydg.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			json.put("debtorgres", counterpartydg.dgres(perm, objReq, max));
			Logger.write(request, props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cpdg/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String debtor_group_id = (String) objReq.get("debtor_group_id");
		String pcs_dte = (String) objReq.get("pcs_dte");

		try {

			if (debtor_group_id != "" && pcs_dte != "" && debtor_group_id != null && pcs_dte != null) {
//				JSONArray arrdebtorGroup = mdrdtDebtorGroupService.getByDebtorGroupId(debtor_group_id, pcs_dte);
//
//				if (arrdebtorGroup.size() > 0) {
//					json.put("debtorGroup",mdrdtDebtorGroupService.getByDebtorGroupId(debtor_group_id, pcs_dte).get(0));
//				} else {
//					json.put("debtorGroup", new JSONObject());
//				}
//
//				json.put("counterpartyDebtorGroup",mdrdtCounterpartyDebtorGroupService.getByDebtorGroupId(debtor_group_id, pcs_dte));

				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Counterparty_Debtor_Group", "MD_RDT_Debtor_Group");
				
				JSONArray arrdebtorGroup = mdrdtDebtorGroupService.getByDebtorGroupId2(debtor_group_id, pcs_dte, "MD_RDT_Debtor_Group",resConfig);

				if (arrdebtorGroup.size() > 0) {
					json.put("debtorGroup",mdrdtDebtorGroupService.getByDebtorGroupId2(debtor_group_id, pcs_dte, "MD_RDT_Debtor_Group",resConfig).get(0));
				} else {
					json.put("debtorGroup", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Debtor_Group", "MD_RDT_Counterparty_Debtor_Group");
				json.put("counterpartyDebtorGroup",mdrdtDebtorGroupService.getByDebtorGroupId2(debtor_group_id, pcs_dte, "MD_RDT_Counterparty_Debtor_Group",resConfig));

			} else {
				json.put("debtorGroup", new JSONObject());
				json.put("counterPartyDebtorGroup", new JSONArray());
			}

			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_CPDG");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "CPDG");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);

			Logger.debug("+++++++++++ Perm Edit ++++++++++++");
			Logger.debug("role : " + role);
			Logger.debug(maintPerm.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cpdg/getList", method = RequestMethod.GET, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		// json.put("rdt022",rdtClassification.getByClsID("022", dataSet));
		// json.put("rdt028",rdtClassification.getByClsID("028", dataSet));
		// json.put("rdt029",rdtClassification.getByClsID("029", dataSet));
		// json.put("rdt052",rdtClassification.getByClsID("052", dataSet));
		json.put("rdt023", rdtClassification.getByClsID("023", dataSet));

		String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_CPDG");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), "DER_CPDG");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, "DER_CPDG");
		json.put("perm", perm);
		json.put("role", role);

		// json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"CPDG"));
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role, "CPDG", "*"));

		json.put("paginationInq", max);

		return json.toJSONString();

	}

}
