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

import com.rdt.service.Action;
import com.rdt.service.FinalSbeSbrService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RDTSbeSbrService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/suspiciousbehaviorreport/sbr/sbe")
public class FinalSbeSbrController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private FinalSbeSbrService finalSbeService = new FinalSbeSbrService();
	private RDTSbeSbrService sbeService = new RDTSbeSbrService();

	private final String TABLE_NAME = "MD_Final_Suspicious_Behavior_Customer";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "SBR";
	private final String MENU = "SBE";
	private final String fcnCode = "DS_SBE";

	@Value("${jdbc.schema.rdt}") private String DB_NAME;

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String index(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		RDTSbeSbrController.props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "finalSbeSbr";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {
		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet)) dataSet = Process.dateNow();

		json.put("rdt035", rdtClassification.getByClsID("035", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt043", rdtClassification.getByClsID("043", dataSet));
		json.put("rdt010", rdtClassification.getByClsID("010", dataSet));
		json.put("rdtSBE01", rdtClassification.getByClsID("SBE_01", dataSet));
		json.put("rdtSBE02", rdtClassification.getByClsID("SBE_02", dataSet));
		json.put("rdtSBE03", rdtClassification.getByClsID("SBE_03", dataSet));

		String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", fcnCode);
		param.put("mode", "A");
		json.put("permAdd", roleService.permission(param));

		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), fcnCode);
		if (permissionDeptCode.size() > 0) {
			JSONObject obj = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) obj.get("ROLE_DEPARTMENT");
		}
		if (permGrp.isEmpty()) permGrp = "TL";
		json.put("permGrp", permGrp);

		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role, "SBE", "*"));
		json.put("paginationInq", max);

		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTSbeSbrController.props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);
		try {
			json.put("range", finalSbeService.listCount(perm, objReq, max));
			json.put("data", finalSbeService.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			Logger.write(request, RDTSbeSbrController.props, Action.SEARCH, objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String data_date = (String) objReq.get("data_date");
		String reference_number = (String) objReq.get("reference_number");
		try {
			if (data_date != null && reference_number != null) {
				JSONArray arrFinal = finalSbeService.getByKey(data_date, reference_number, TABLE_NAME);
				json.put("finalSbe", arrFinal.size() > 0 ? arrFinal.get(0) : new JSONObject());
				JSONArray arrRdt = sbeService.getByKey(data_date, reference_number, "MD_RDT_Suspicious_Behavior_Customer");
				json.put("sbe", arrRdt.size() > 0 ? arrRdt.get(0) : new JSONObject());
			} else {
				json.put("finalSbe", new JSONObject());
				json.put("sbe", new JSONObject());
			}
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			json.put("permUpdate", roleService.permission(param));

			Map<String, String> lockParam = new HashMap<String, String>();
			lockParam.put("data_date", data_date);
			lockParam.put("entity_group", "SBE");
			json.put("lockState", roleService.getLockState(lockParam));
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
}
