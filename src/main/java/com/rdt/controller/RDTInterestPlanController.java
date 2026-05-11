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
import com.rdt.service.LogService;
import com.rdt.service.RDTInterestPlanService;
import com.rdt.service.RDTCreditAccountService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.Process;

@Controller
@RequestMapping(value = "/maintenance/crd")
public class RDTInterestPlanController {
	@Value("${paginationInq.max}")
	private String max;
	private RoleTableService roleService = new RoleTableService();
	private RDTInterestPlanService interestIntpService = new RDTInterestPlanService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RDTCreditAccountService rdtcreditAccountService = new RDTCreditAccountService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_RDT_Interest_Plan";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "crd";
	private final String MENU = "interestplan";

	private final String fcnCode = "INTEREST PLAN";

	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "/interestplan", method = RequestMethod.GET)
	public String InterestIntpFinal(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "mdInterestplan";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/interestplan/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTCreditAccountController.props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU,
				request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "INTEREST PLAN");

		try {
			json.put("range", interestIntpService.listCount(perm, objReq, max));
			json.put("data", interestIntpService.list(perm, objReq, max,request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, RDTCreditAccountController.props, Action.SEARCH, objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/interestplan/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		String account_id = (String) objReq.get("account_id");

		JSONObject obj = new JSONObject();
		obj.put("objId", objId);
		obj.put("account_id", account_id);
		obj.put("data_date", data_date);

		try {
			if (objId != null) {
				JSONArray InterestPlan = interestIntpService.getByCounterpartyByObj(obj);
				if (InterestPlan.size() > 0) {
					json.put("interestplan", InterestPlan.get(0));
				} else {
					json.put("interestplan", new JSONObject());
				}

			} else {
				json.put("interestplan", new JSONObject());
				// json.put("listExpectedCreditLossDetail", new JSONArray());

			}
			System.out.println("objReq : " + objReq);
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

			Logger.debug("+++++++++++ REV Perm Edit ++++++++++++");
			Logger.debug("role : " + role);
			Logger.debug(maintPerm.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/interestplan/getList", method = RequestMethod.GET, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("fq") String frequenCy, @RequestParam("ds") String dataSet,
			HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("Frequency", frequenCy);
//
//		json.put("rdt001", rdtClassification.getByClsID("001", dataSet));
//		json.put("rdt002", rdtClassification.getByClsID("002", dataSet));
//		json.put("rdt005", rdtClassification.getByClsID("005", dataSet));
//		json.put("rdt010", rdtClassification.getByClsID("010", dataSet));
//		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
//		json.put("rdt016", rdtClassification.getByClsID("016", dataSet));
//		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
//		json.put("rdt022", rdtClassification.getByClsID("022", dataSet));
//		json.put("rdt029", rdtClassification.getByClsID("029", dataSet));
//		json.put("rdt033", rdtClassification.getByClsID("033", dataSet));
		json.put("rdt036", rdtClassification.getByClsID("036", dataSet));
//		json.put("rdt040", rdtClassification.getByClsID("040", dataSet));
//		json.put("rdt047", rdtClassification.getByClsID("047", dataSet));
//		json.put("rdt048", rdtClassification.getByClsID("048", dataSet));
//		json.put("rdt055", rdtClassification.getByClsID("055", dataSet));
//		json.put("rdt057", rdtClassification.getByClsID("057", dataSet));
//		json.put("rdt058", rdtClassification.getByClsID("058", dataSet));
//
//		json.put("rdtCACD11", rdtClassification.getByClsID("CACD_11", dataSet));
//		json.put("rdtCACD12", rdtClassification.getByClsID("CACD_12", dataSet));
//		json.put("rdtCACD13", rdtClassification.getByClsID("CACD_13", dataSet));
//		json.put("rdtCACD14", rdtClassification.getByClsID("CACD_14", dataSet));
//		json.put("rdtCACD15", rdtClassification.getByClsID("CACD_15", dataSet));
//		json.put("rdtCACD16", rdtClassification.getByClsID("CACD_16", dataSet));
//		json.put("rdtCACD17", rdtClassification.getByClsID("CACD_17", dataSet));
//		json.put("rdtCAC17", rdtClassification.getByClsID("CAC_17", dataSet));
//		json.put("rdtCAC26", rdtClassification.getByClsID("CAC_26", dataSet));
//		json.put("rdtCAC27",rdtClassification.getByClsID("CAC_27", dataSet));
//		json.put("rdtMGL07", rdtClassification.getByClsID("MGL_07", dataSet));
//
//		json.put("rdtFXL09", rdtClassification.getByClsID("FXL_09", dataSet));
//		json.put("rdtFXL10", rdtClassification.getByClsID("FXL_10", dataSet));
//
//		json.put("rdtSHM05", rdtClassification.getByClsID("SHM_05", dataSet));
//
//		json.put("rdtGRPD08", rdtClassification.getByClsID("GRPD_08", dataSet));

		json.put("rdtINTP11", rdtClassification.getByClsID("INTP_11", dataSet));
		json.put("rdtINTP14", rdtClassification.getByClsID("INTP_14", dataSet));
		json.put("rdtINTP15", rdtClassification.getByClsID("INTP_15", dataSet));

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
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);
		json.put("role", role);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/interestplan/remove", method = RequestMethod.POST, produces = {
			"interestPlan/json; charset=UTF-8" })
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
				JSONArray arrayApplication = interestIntpService.getByOBJID(objIDsArray[i],
						"MD_RDT_Interest_Plan" + "");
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

						String account_id = (String) obj.get("account_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = interestIntpService.scriptDelete("MD_RDT_Interest_Plan", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'");
						sql = interestIntpService.scriptDelete("MD_RDT_Interest_Plan",
								" WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = interestIntpService.runScriptDelete(sql, objIDsArray[i]);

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

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/interestplan/processing", method = RequestMethod.POST, produces = {
			"interestPlan/json; charset=UTF-8" })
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

		JSONObject InterestPlan = new JSONObject();
		JSONObject finalInterestPlan = new JSONObject();

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		try {
			InterestPlan = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalInterestPlan = (JSONObject) new JSONParser().parse(objReq.get("finalinterestplan").toString());

			String strProcessing = "";
			JSONArray mdrdtInterestPlan = new JSONArray();

			newValue = InterestPlan;

			String account_id = (String) InterestPlan.get("account_id");
			String data_date = (String) InterestPlan.get("data_date");
			String dept_code = (String) InterestPlan.get("dept_code");
			String freq = (String) InterestPlan.get("freq");
			
			String interest_rate_effective_date = (String) InterestPlan.get("interest_rate_effective_date");
			String interest_rate_end_date = (String) InterestPlan.get("interest_rate_end_date");
			String tier_by_balance_threshold = (String) InterestPlan.get("tier_by_balance_threshold");
			String reference_rate_id = (String) InterestPlan.get("reference_rate_id");
			String billing_interest_flag = (String) InterestPlan.get("billing_interest_flag");

			if (InterestPlan.get("OBJID") == null || InterestPlan.get("OBJID") == ""
					|| InterestPlan.get("OBJID").toString().isEmpty()) {

				mdrdtInterestPlan = interestIntpService.checkAccountId(
						account_id, 
						data_date,interest_rate_effective_date
						,interest_rate_end_date
						,tier_by_balance_threshold
						,reference_rate_id
						,billing_interest_flag);

				if (mdrdtInterestPlan.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrInterestPlan = interestIntpService.getByAccountId(account_id, data_date);
			if (arrInterestPlan.size() > 0) {
				oldValue = (Map<String, String>) interestIntpService.getByAccountId(account_id, data_date).get(0);
			}

			InterestPlan.put("pcs_dte", InterestPlan.get("data_date"));
			InterestPlan.put("start_dte", InterestPlan.get("data_date"));
			InterestPlan.put("end_dte", "31/12/9999");

			if (InterestPlan.get("OBJID") != null && InterestPlan.get("OBJID") != "") {
				InterestPlan.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));

				strProcessing = interestIntpService.edit(InterestPlan, permGrp, request, "MD_RDT_Interest_Plan");
			} else {
				if (objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				} else {
					mode = Action.COPY;
				}
				strProcessing = interestIntpService.add(InterestPlan, dept_code, request, "MD_RDT_Interest_Plan");
			}

			
			
			InterestPlan.remove("OBJID");
			
			JSONObject obj = new JSONObject();
			if(finalInterestPlan != null) {
				obj.put("OBJID", finalInterestPlan.get("OBJID"));
				obj.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
				obj.put("dept_code", finalInterestPlan.get("dept_code"));
				
				
				rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Interest_Plan","OBJID");
			}

			//rdtcreditAccountService.editByKey(InterestPlan, permGrp, request, "MD_Final_Interest_Plan", "account_id");

			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Interest Plan data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {

				mdrdtInterestPlan = interestIntpService.getByAccountId(account_id, data_date);

				newValue = (JSONObject) mdrdtInterestPlan.get(0);

				Logger.write(request, newValue, oldValue, props, mode, "S");
			} else {
				Logger.write(request, newValue, oldValue, props, mode, "F");
			}

		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

		System.out.println(json.toString());
		return json.toString();

	}

}
