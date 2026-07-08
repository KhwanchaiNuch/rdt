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
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTSbeSbrService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/sbr/sbe")
public class RDTSbeSbrController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTSbeSbrService sbeService = new RDTSbeSbrService();

	private final String TABLE_NAME = "MD_RDT_Suspicious_Behavior_Customer";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "SBR";
	private final String MENU = "sbe";
	private final String fcnCode = "ข้อมูลพฤติกรรมที่ผิดปกติรายลูกค้า";

	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String index(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "mdSbeSbr";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {
		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet)) dataSet = Process.dateNow();

		// Classification dropdowns
		json.put("rdt035", rdtClassification.getByClsID("035", dataSet)); // Identification Type
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet)); // Country Code
		json.put("rdt043", rdtClassification.getByClsID("043", dataSet)); // Occupation
		json.put("rdt010", rdtClassification.getByClsID("010", dataSet)); // Business Type
		json.put("rdtSBE01", rdtClassification.getByClsID("SBE_01", dataSet)); // Flag Type Person
		json.put("rdtSBE02", rdtClassification.getByClsID("SBE_02", dataSet)); // Flag Bank Deposit
		json.put("rdtSBE03", rdtClassification.getByClsID("SBE_03", dataSet)); // Flag Electronic Money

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
		json.put("paginationInq", max);

		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);
		try {
			json.put("range", sbeService.listCount(perm, objReq, max, request));
			json.put("data", sbeService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			Logger.write(request, props, Action.SEARCH, objReq.toString());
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
		String objId = (String) objReq.get("OBJID");
		try {
			if (data_date != null && reference_number != null) {
				JSONArray arr = sbeService.getByKey(data_date, reference_number, TABLE_NAME);
				json.put("sbe", arr.size() > 0 ? arr.get(0) : new JSONObject());
				JSONArray arrFinal = sbeService.getByKey(data_date, reference_number, "MD_Final_Suspicious_Behavior_Customer");
				json.put("finalSbe", arrFinal.size() > 0 ? arrFinal.get(0) : new JSONObject());
			} else {
				json.put("sbe", new JSONObject());
				json.put("finalSbe", new JSONObject());
			}
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			json.put("permUpdate", roleService.permission(param));
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String permGrp = (String) request.getSession().getAttribute("userSection");
		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		String mode = Action.UPDATE;

		JSONObject json = new JSONObject();
		json.put("status", Action.SUCCESS);
		json.put("msg", "");

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		JSONObject sbe = new JSONObject();
		JSONObject finalSbe = new JSONObject();
		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		try {
			sbe = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalSbe = (JSONObject) new JSONParser().parse(objReq.get("finalSbe").toString());
			newValue = sbe;

			String data_date = (String) sbe.get("data_date");
			String reference_number = (String) sbe.get("reference_number");
			String dept_code = (String) sbe.get("dept_code");

			if (sbe.get("OBJID") == null || sbe.get("OBJID").toString().isEmpty()) {
				JSONArray existing = sbeService.getByKey(data_date, reference_number, TABLE_NAME);
				if (existing.size() > 0) {
					json.put("status", Action.FAIL);
					json.put("msg", "Key fields Duplicate");
					return json.toString();
				}
			}

			JSONArray arrOld = sbeService.getByKey(data_date, reference_number, TABLE_NAME);
			if (arrOld.size() > 0) oldValue = (Map<String, String>) arrOld.get(0);

			sbe.put("pcs_dte", sbe.get("data_date"));
			sbe.put("start_dte", sbe.get("data_date"));
			sbe.put("end_dte", "31/12/9999");

			String strProcessing;
			if (sbe.get("OBJID") != null && !sbe.get("OBJID").toString().isEmpty()) {
				JSONObject finalUpd = new JSONObject();
				finalUpd.put("OBJID", finalSbe.get("OBJID"));
				finalUpd.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				finalUpd.put("dept_code", finalSbe.get("dept_code"));
				sbeService.edit(finalUpd, permGrp, request, "MD_Final_Suspicious_Behavior_Customer");
				strProcessing = sbeService.edit(sbe, dept_code, request, TABLE_NAME);
			} else {
				mode = objReq.get("mode").toString().equals("add") ? Action.INSERT : Action.COPY;
				strProcessing = sbeService.add(sbe, dept_code, request, TABLE_NAME);
			}

			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error occurred saving SBE data.");
				return json.toString();
			}

			if (json.get("status").equals(Action.SUCCESS)) {
				JSONArray arr = sbeService.getByKey(data_date, reference_number, TABLE_NAME);
				newValue = (JSONObject) arr.get(0);
				Logger.write(request, newValue, oldValue, props, mode, "S");
			} else {
				Logger.write(request, newValue, oldValue, props, mode, "F");
			}
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}
		return json.toString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/searchPerson", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String searchPerson(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String keyword = (String) objReq.get("keyword");
		if (keyword == null) keyword = "";
		try {
			JSONObject result = sbeService.searchPersonDebug(keyword);
			json.put("data", result.get("data"));
			json.put("status", "SUCCESS");
			json.put("debug_val1", result.get("val1"));
			json.put("debug_sql", result.get("sql"));
			json.put("debug_keyword", keyword);
		} catch (Exception ex) {
			Logger.error(ex);
			json.put("status", "ERROR");
			json.put("debug_error", ex.getMessage());
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String remove(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = Process.getUserRole();
		String mode = Action.DELETE;
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String[] objIDsArray = objIds.split(",");
		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arr = sbeService.getByOBJID(objIDsArray[i]);
				if (arr.size() > 0) {
					JSONObject obj = (JSONObject) arr.get(0);
					oldValue = obj;
					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");
					if (roleService.permission(param)) {
						String sql = sbeService.scriptDelete(TABLE_NAME, "WHERE OBJID='" + objIDsArray[i] + "'");
						int flag = sbeService.runScriptDelete(sql, objIDsArray[i]);
						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
							Logger.write(request, newValue, oldValue, props, mode, "S");
						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							Logger.write(request, newValue, oldValue, props, mode, "F");
							return json.toJSONString();
						}
					} else {
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						Logger.write(request, newValue, oldValue, props, mode, "F");
						break;
					}
				} else {
					json.put("status", Action.FAIL);
					json.put("msg", "An error not data select.");
					return json.toJSONString();
				}
			}
		} else {
			json.put("status", Action.FAIL);
			json.put("msg", "An error not data select.");
		}
		return json.toJSONString();
	}
}
