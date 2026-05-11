package com.rdt.controller;

import java.util.HashMap;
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

import com.rdt.service.Action;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTGuarantororEndorserService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;

@Controller
@RequestMapping(value = "/maintenance/crd/guarantororendorser")
public class RDTGuarantororEndorserController {

	@Value("${paginationInq.max}")
	private String max;
	// @Value("${jdbc.schema.rdt}")
	// private String DB_NAME;

	// private final String fcnCode = "Guarantor or Endorser";

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTGuarantororEndorserService rdtGuarantororEndorserService = new RDTGuarantororEndorserService();

	private final String TABLE_NAME = "MD_RDT_Guarantor_or_Endorser";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "GUARANTORORENDORSER";
	private final String fcnCode = "Guarantor or Endorser";

	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtGuarantororEndorser(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "mdGuarantororEndorser";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtGuarantororEndorserService.listCount(perm, objReq, max, request));
			json.put("data", rdtGuarantororEndorserService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH, objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String guarantor_or_endorser_group_id = (String) objReq.get("guarantor_or_endorser_group_id");
		String counterparty_id = (String) objReq.get("counterparty_id");
		String guarantor_or_endorser_name = (String) objReq.get("guarantor_or_endorser_name");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");

//		try {

		JSONArray guarantororEndorser = rdtGuarantororEndorserService.getByGroupId(guarantor_or_endorser_group_id,
				counterparty_id, guarantor_or_endorser_name, data_date, "MD_RDT_Guarantor_or_Endorser");
		if (guarantororEndorser.size() > 0) {
			json.put("guarantororEndorser", guarantororEndorser.get(0));
		} else {
			json.put("guarantororEndorser", new JSONObject());
		}

		JSONArray arrFinalguarantororEndorser = rdtGuarantororEndorserService.getByGroupId(
				guarantor_or_endorser_group_id, counterparty_id, guarantor_or_endorser_name, data_date,
				"MD_Final_Guarantor_or_Endorser");
		if (arrFinalguarantororEndorser.size() > 0) {
			json.put("finalguarantororEndorser", arrFinalguarantororEndorser.get(0));
		} else {
			json.put("finalguarantororEndorser", new JSONObject());
		}

		String role = Process.getUserRole();
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", (String) objReq.get("dept_code"));
		param.put("fcnCode", fcnCode);
		param.put("mode", "U");
		Boolean maintPerm = roleService.permission(param);
		json.put("permUpdate", maintPerm);
		LogService logService = new LogService();
		json.put("history", logService.countHistory(objId));
		
		System.out.println("++++++++json Retrun ++++++++++++");
		System.out.println("json : "+json);
		
//		} catch (ExceptionInInitializerError ex) {
//			Logger.error(ex);
//			ex.printStackTrace();
//		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdtGE_06", rdtClassification.getByClsID("GE_06", dataSet));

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
		/*
		 * if (permGrp == "") { permGrp = "TL"; }
		 */
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String permGrp = (String) request.getSession().getAttribute("userSection");
		String mode = Action.UPDATE;

		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		String msg = "";
		String status = Action.SUCCESS;

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		json.put("status", Action.SUCCESS);
		json.put("msg", "");

		JSONObject guarantororEndorser = new JSONObject();
		JSONObject finalguarantororEndorser = new JSONObject();

		// JSONArray listExpectedCreditLossDetail = new JSONArray();
		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		// try {
		guarantororEndorser = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
		finalguarantororEndorser = (JSONObject) new JSONParser()
				.parse(objReq.get("finalguarantororEndorser").toString());
		// listExpectedCreditLossDetail = (JSONArray) new
		// JSONParser().parse(objReq.get("listExpectedCreditLossDetail").toString());

		String strProcessing = "";

		newValue = guarantororEndorser;

		String guarantor_or_endorser_group_id = (String) guarantororEndorser.get("guarantor_or_endorser_group_id");
		String guarantor_or_endorser_name = (String) guarantororEndorser.get("guarantor_or_endorser_name");
		String counterparty_id = (String) guarantororEndorser.get("counterparty_id");
		String data_date = (String) guarantororEndorser.get("data_date");
		String dept_code = (String) guarantororEndorser.get("dept_code");

		if (guarantororEndorser.get("OBJID") == null || guarantororEndorser.get("OBJID") == ""
				|| guarantororEndorser.get("OBJID").toString().isEmpty()) {

			JSONArray mdrdtguarantororEndorser = new JSONArray();

			mdrdtguarantororEndorser = rdtGuarantororEndorserService.getByGroupId(guarantor_or_endorser_group_id,
					counterparty_id, guarantor_or_endorser_name, data_date, "MD_RDT_Guarantor_or_Endorser");

			if (mdrdtguarantororEndorser.size() > 0) {
				status = Action.FAIL;
				msg = "Key fields Duplicate";
				json.put("status", status);
				json.put("msg", msg);
				return json.toString();
			}
		}

		JSONArray arrguarantororEndorser = rdtGuarantororEndorserService.getByGroupId(guarantor_or_endorser_group_id,
				counterparty_id, guarantor_or_endorser_name, data_date, "MD_RDT_Guarantor_or_Endorser");
		if (arrguarantororEndorser.size() > 0) {
			oldValue = (Map<String, String>) rdtGuarantororEndorserService.getByGroupId(guarantor_or_endorser_group_id,
					counterparty_id, guarantor_or_endorser_name, data_date, "MD_RDT_Guarantor_or_Endorser").get(0);
		}

		guarantororEndorser.put("pcs_dte", guarantororEndorser.get("data_date"));
		guarantororEndorser.put("start_dte", guarantororEndorser.get("data_date"));
		guarantororEndorser.put("end_dte", "31/12/9999");

		if (guarantororEndorser.get("OBJID") != null && guarantororEndorser.get("OBJID") != "") {

			JSONObject objmdrdtOstdguarantororEndorser = new JSONObject();
			objmdrdtOstdguarantororEndorser.put("OBJID", finalguarantororEndorser.get("OBJID"));
			objmdrdtOstdguarantororEndorser.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
			objmdrdtOstdguarantororEndorser.put("dept_code", finalguarantororEndorser.get("dept_code"));
			rdtGuarantororEndorserService.edit(objmdrdtOstdguarantororEndorser, permGrp, request,
					"MD_Final_Guarantor_or_Endorser");

			strProcessing = rdtGuarantororEndorserService.edit(guarantororEndorser, dept_code, request,
					"MD_RDT_Guarantor_or_Endorser");
		} else {

			if (objReq.get("mode").toString().equals("add")) {
				mode = Action.INSERT;
			} else {
				mode = Action.COPY;
			}
			strProcessing = rdtGuarantororEndorserService.add(guarantororEndorser, dept_code, request,
					"MD_RDT_Guarantor_or_Endorser");

		}
		if (!strProcessing.equals("success")) {
			json.put("status", Action.FAIL);
			json.put("msg", "An error Outstanding Monthly data.");
			return json.toString();
		}
		String sql = "";

		if (json.get("status").equals(Action.SUCCESS)) {
			JSONArray mdrdtGuarantororEndorserService2 = new JSONArray();
			mdrdtGuarantororEndorserService2 = rdtGuarantororEndorserService.getByGroupId(
					guarantor_or_endorser_group_id, counterparty_id, guarantor_or_endorser_name, data_date,
					"MD_RDT_Guarantor_or_Endorser");

			newValue = (JSONObject) mdrdtGuarantororEndorserService2.get(0);

			Logger.write(request, newValue, oldValue, props, mode, "S");
		} else {
			Logger.write(request, newValue, oldValue, props, mode, "F");
		}

//		} catch (Exception ex) {
//			json.put("status", Action.FAIL);
//			json.put("msg", "Please try again");
//			return json.toString();
//		}

//		if (json.get("status").equals(Action.SUCCESS)) {
////		Logger.write(request, newValue, oldValue, props, mode);
//		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String remove(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = Process.getUserRole();
		String mode = Action.DELETE;
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String[] objIDsArray = objIds.split(",");
		String sql = "";
		int flag = 0;

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = rdtGuarantororEndorserService.getByOBJID(objIDsArray[i],
						"MD_RDT_Guarantor_or_Endorser" + "");
				if (arrayApplication.size() > 0) {
					JSONObject obj = (JSONObject) arrayApplication.get(0);
					oldValue = obj;

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {

						String guarantor_or_endorser_group_id = (String) obj.get("guarantor_or_endorser_group_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtGuarantororEndorserService.scriptDelete("MD_RDT_Guarantor_or_Endorser", " WHERE guarantor_or_endorser_group_id ='"
//								+ guarantor_or_endorser_group_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtGuarantororEndorserService.scriptDelete("MD_RDT_Guarantor_or_Endorser",
								" WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtGuarantororEndorserService.runScriptDelete(sql, objIDsArray[i]);

						// sql =
						// rdtGuarantororEndorserService.scriptDelete("MD_RDT_Related_Loan_or_Investment",
						// " WHERE transaction_id ='"
						// + transaction_id + "'" + "and data_date = '" + data_date + "'");
						// rdtGuarantororEndorserService.runScriptDelete(sql, objIDsArray[i]);

						// sql =
						// rdtGuarantororEndorserService.scriptDelete("MD_RDT_BOT_Reference_Document", "
						// WHERE transaction_id ='"
						// + transaction_id + "'" + "and data_date = '" + data_date + "'");
						// rdtGuarantororEndorserService.runScriptDelete(sql, objIDsArray[i]);

						// sql =
						// rdtGuarantororEndorserService.scriptDelete("MD_RDT_Related_Deposit_Account",
						// " WHERE transaction_id ='"
						// + transaction_id + "'" + "and data_date = '" + data_date + "'");
						// rdtGuarantororEndorserService.runScriptDelete(sql, objIDsArray[i]);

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
						flag = 0;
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
