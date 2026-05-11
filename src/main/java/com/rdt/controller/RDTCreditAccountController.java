package com.rdt.controller;

import java.util.HashMap;
import java.util.List;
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
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTCreditAccountService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;
import com.rdt.service.ExportDsService;
import com.rdt.service.LKFieldsConfigService;

@Controller
@RequestMapping(value = "/maintenance/crd/creditaccount")
public class RDTCreditAccountController {

	@Value("${paginationInq.max}")
	private String max;
	// @Value("${jdbc.schema.rdt}")
	// private String DB_NAME;

	// private final String fcnCode = "Credit Account";

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTCreditAccountService rdtcreditAccountService = new RDTCreditAccountService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	private ExportDsService exportDsService = new ExportDsService();	
	private LKFieldsConfigService lKFieldsConfigService = new LKFieldsConfigService();


	private final String TABLE_NAME = "MD_RDT_Credit_Account";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "CREDITACCOUNT";
	private final String fcnCode = "Credit Account";

	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtCreditaccount(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "mdCreditaccount";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {

		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtcreditAccountService.listCount(perm, objReq, max, request));

			List<Map<String, String>> list = rdtcreditAccountService.list(perm, objReq, max, request);
			for (Map<String, String> map : list) {
				map.put("cre_dte_tme", Process.toDateDisplayFormat(map.get("cre_dte_tme")));
			}
			// Process.toDateDisplayFormat(m.get("cre_dte_tme")
			json.put("data", list);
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");

		try {
			if (account_id != "" && data_date != "" && account_id != null && data_date != null) {

				JSONArray creditAccount = rdtcreditAccountService.getByAccountId(account_id, data_date,
						"MD_RDT_Credit_Account");
				if (creditAccount.size() > 0) {
					json.put("creditAccount", creditAccount.get(0));
				} else {
					json.put("creditAccount", new JSONObject());
				}

				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Credit_Account_Detail");
				JSONArray creditAccountDetail = rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Credit_Account_Detail", resConfig);
				if (creditAccountDetail.size() > 0) {
					json.put("creditAccountDetail", creditAccountDetail.get(0));
				} else {
					json.put("creditAccountDetail", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Credit_Card");
				JSONArray creditCard = rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Credit_Card", resConfig);
				if (creditCard.size() > 0) {
					json.put("creditCard", creditCard.get(0));
				} else {
					json.put("creditCard", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Mortgage_Loan");
				JSONArray mortgageLoan = rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Mortgage_Loan", resConfig);
				if (mortgageLoan.size() > 0) {
					json.put("mortgageLoan", mortgageLoan.get(0));
				} else {
					json.put("mortgageLoan", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Project_Finance");
				JSONArray projectFinance = rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Project_Finance", resConfig);
				if (projectFinance.size() > 0) {
					json.put("projectFinance", projectFinance.get(0));
				} else {
					json.put("projectFinance", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_FX_Loan");
				JSONArray fXLoan = rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_FX_Loan",
						resConfig);
				if (fXLoan.size() > 0) {
					json.put("fXLoan", fXLoan.get(0));
				} else {
					json.put("fXLoan", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Share_Lending_Member");
				json.put("listShareLendingMember", rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Share_Lending_Member", resConfig));

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Account_x_Account");
				json.put("listAccountxAccount", rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Account_x_Account", resConfig));

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Policy_Adoption");
				json.put("listPolicyAdoption", rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Policy_Adoption", resConfig));

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Grace_Period");
				json.put("listGracePeriod", rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Grace_Period", resConfig));

//				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Interest_Plan");
//				json.put("listInterestPlan",rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_Interest_Plan",resConfig));

			} else {
				json.put("creditAccount", new JSONObject());
				json.put("creditAccountDetail", new JSONObject());
				json.put("creditCard", new JSONObject());
				json.put("mortgageLoan", new JSONObject());
				json.put("projectFinance", new JSONObject());
				json.put("fXLoan", new JSONObject());

				json.put("listShareLendingMember", new JSONArray());
				json.put("listAccountxAccount", new JSONArray());
				json.put("listPolicyAdoption", new JSONArray());
				json.put("listGracePeriod", new JSONArray());
				// json.put("listInterestPlan", new JSONArray());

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
			
			JSONArray lkArray = lKFieldsConfigService.getLK("CREDIT ACCOUNT CAC", data_date);
			json.put("lkFieldsConfig", lkArray);
			JSONArray lkArrayCACD = lKFieldsConfigService.getLK("CREDIT ACCOUNT CACD", data_date);
			json.put("lkFieldsConfigCACD", lkArrayCACD);

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt001", rdtClassification.getByClsID("001", dataSet));
		json.put("rdt002", rdtClassification.getByClsID("002", dataSet));
		json.put("rdt005", rdtClassification.getByClsID("005", dataSet));
		json.put("rdt010", rdtClassification.getByClsID("010", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt016", rdtClassification.getByClsID("016", dataSet));
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdt022", rdtClassification.getByClsID("P022", dataSet));
		json.put("rdt029", rdtClassification.getByClsID("029", dataSet));
		json.put("rdt033", rdtClassification.getByClsID("033", dataSet));
		json.put("rdt036", rdtClassification.getByClsID("036", dataSet));
		json.put("rdt040", rdtClassification.getByClsID("040", dataSet));
		json.put("rdt047", rdtClassification.getByClsID("047", dataSet));
		json.put("rdt048", rdtClassification.getByClsID("048", dataSet));
		json.put("rdt055", rdtClassification.getByClsID("055", dataSet));
		json.put("rdt057", rdtClassification.getByClsID("057", dataSet));
		json.put("rdt058", rdtClassification.getByClsID("058", dataSet));

		json.put("rdtCACD11", rdtClassification.getByClsID("CACD_11", dataSet));
		json.put("rdtCACD12", rdtClassification.getByClsID("CACD_12", dataSet));
		json.put("rdtCACD13", rdtClassification.getByClsID("CACD_13", dataSet));
		json.put("rdtCACD14", rdtClassification.getByClsID("CACD_14", dataSet));
		json.put("rdtCACD15", rdtClassification.getByClsID("CACD_15", dataSet));
		json.put("rdtCACD16", rdtClassification.getByClsID("CACD_16", dataSet));
		json.put("rdtCACD17", rdtClassification.getByClsID("CACD_17", dataSet));
		json.put("rdtCAC17", rdtClassification.getByClsID("CAC_17", dataSet));
		json.put("rdtCAC26", rdtClassification.getByClsID("CAC_26", dataSet));
		json.put("rdtCAC27", rdtClassification.getByClsID("CAC_27", dataSet));
		json.put("rdtMGL07", rdtClassification.getByClsID("MGL_07", dataSet));

		json.put("rdtFXL09", rdtClassification.getByClsID("FXL_09", dataSet));
		json.put("rdtFXL10", rdtClassification.getByClsID("FXL_10", dataSet));

		json.put("rdtSHM05", rdtClassification.getByClsID("SHM_05", dataSet));

		json.put("rdtGRPD08", rdtClassification.getByClsID("GRPD_08", dataSet));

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

		json.put("paginationInq", max);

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
		
		JSONArray lkArray = lKFieldsConfigService.getLK("CREDIT ACCOUNT CAC", dataSet);
		json.put("lkFieldsConfig", lkArray);
		JSONArray lkArrayCACD = lKFieldsConfigService.getLK("CREDIT ACCOUNT CACD", dataSet);
		json.put("lkFieldsConfigCACD", lkArrayCACD);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing-datas", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String processingDatas(@RequestBody String req, HttpServletRequest request) throws Exception {
		String permGrp = (String) request.getSession().getAttribute("userSection");
		String mode = Action.UPDATE;

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		String msg = "";
		String status = Action.SUCCESS;

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String strProcessing = "";

		objReq.put("pcs_dte", objReq.get("data_date"));
		objReq.put("start_dte", objReq.get("data_date"));
		objReq.put("end_dte", "31/12/9999");

		String table = objReq.get("table").toString();
		objReq.remove("table");

		if (objReq.get("OBJID") != null && objReq.get("OBJID") != "") {
			oldValue = (Map<String, String>) rdtcreditAccountService.getByOBJID(objReq.get("OBJID").toString(), table)
					.get(0);

			strProcessing = rdtcreditAccountService.edit(objReq, permGrp, request, table);
			mode = Action.UPDATE;
			props = Process.setProperties(DB_NAME, table, MAIN_MENU, MENU_GROUP, MENU, request);

			Map<String, String> dataValue = (Map<String, String>) rdtcreditAccountService
					.getByOBJID(objReq.get("OBJID").toString(), table).get(0);
			newValue = dataValue;
			json.put("dataValue", dataValue);

		} else {

			String objid = Process.generateToken();
			objReq.put("OBJID", objid);
			strProcessing = rdtcreditAccountService.add2(objReq, permGrp, request, table);
			mode = Action.INSERT;
			props = Process.setProperties(DB_NAME, table, MAIN_MENU, MENU_GROUP, MENU, request);

			Map<String, String> dataValue = (Map<String, String>) rdtcreditAccountService.getByOBJID(objid, table)
					.get(0);
			newValue = dataValue;
			json.put("dataValue", dataValue);

		}

		Logger.write(request, newValue, oldValue, props, mode, "S");

		if (!strProcessing.equals("success")) {
			Logger.write(request, newValue, oldValue, props, mode, "F");

			json.put("status", Action.FAIL);
			json.put("msg", "An error Share Lending Member data.");
			return json.toString();
		}

		json.put("status", status);
		json.put("msg", msg);

		return json.toJSONString();
	}

	public static boolean hasDifferences(Map<String, String> oldMap, Map<String, String> newMap) {
		for (String key : oldMap.keySet()) {
			String oldVal = oldMap.get(key);
			String newVal = newMap.get(key);

			// ถ้าค่าต่างกัน รีเทิร์น true
			if (newVal != null && !oldVal.equals(newVal)) {
				return true;
			}
		}
		// ถ้าทุกค่าตรงกัน รีเทิร์น false
		return false;
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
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

		JSONObject creditAccount = new JSONObject();
		JSONObject creditAccountDetail = new JSONObject();
		JSONObject creditCard = new JSONObject();
		JSONObject mortgageLoan = new JSONObject();
		JSONObject projectFinance = new JSONObject();
		JSONObject fXLoan = new JSONObject();

		JSONArray listShareLendingMember = new JSONArray();
		JSONArray listAccountxAccount = new JSONArray();
		JSONArray listPolicyAdoption = new JSONArray();
		JSONArray listGracePeriod = new JSONArray();
		// JSONArray listInterestPlan = new JSONArray();

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		try {
			creditAccount = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			if (objReq != null && objReq.get("creditAccountDetail") != null) {
				creditAccountDetail = (JSONObject) new JSONParser().parse(objReq.get("creditAccountDetail").toString());
			} else {
				creditAccountDetail = null;
			}
			if (objReq != null && objReq.get("creditCard") != null) {
				creditCard = (JSONObject) new JSONParser().parse(objReq.get("creditCard").toString());
			} else {
				creditCard = null;
			}
			if (objReq != null && objReq.get("mortgageLoan") != null) {
				mortgageLoan = (JSONObject) new JSONParser().parse(objReq.get("mortgageLoan").toString());
			} else {
				mortgageLoan = null;
			}
			if (objReq != null && objReq.get("projectFinance") != null) {
				projectFinance = (JSONObject) new JSONParser().parse(objReq.get("projectFinance").toString());
			} else {
				projectFinance = null;
			}
			if (objReq != null && objReq.get("fXLoan") != null) {
				fXLoan = (JSONObject) new JSONParser().parse(objReq.get("fXLoan").toString());
			} else {
				fXLoan = null;
			}

			listShareLendingMember = (JSONArray) new JSONParser()
					.parse(objReq.get("listShareLendingMember").toString());
			listAccountxAccount = (JSONArray) new JSONParser().parse(objReq.get("listAccountxAccount").toString());
			listPolicyAdoption = (JSONArray) new JSONParser().parse(objReq.get("listPolicyAdoption").toString());
			listGracePeriod = (JSONArray) new JSONParser().parse(objReq.get("listGracePeriod").toString());
			// listInterestPlan = (JSONArray) new
			// JSONParser().parse(objReq.get("listInterestPlan").toString());

			newValue = creditAccount;

			String strProcessing = "";

			String account_id = (String) creditAccount.get("account_id");
			String data_date = (String) creditAccount.get("data_date");

			if (creditAccount.get("OBJID") == null || creditAccount.get("OBJID") == ""
					|| creditAccount.get("OBJID").toString().isEmpty()) {

				// String account_id = (String) creditAccount.get("account_id");
				// String data_date = (String) creditAccount.get("data_date");

				JSONArray mdrdtcreditAccount = new JSONArray();

				mdrdtcreditAccount = rdtcreditAccountService.getByAccountId(account_id, data_date,
						"MD_RDT_Credit_Account");

				if (mdrdtcreditAccount.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrcreditAccount = rdtcreditAccountService.getByAccountId(account_id, data_date,
					"MD_RDT_Credit_Account");
			if (arrcreditAccount.size() > 0) {
				oldValue = (Map<String, String>) rdtcreditAccountService
						.getByAccountId(account_id, data_date, "MD_RDT_Credit_Account").get(0);
			}

			creditAccount.put("pcs_dte", creditAccount.get("data_date"));
			creditAccount.put("start_dte", creditAccount.get("data_date"));
			creditAccount.put("end_dte", "31/12/9999");

			// String account_id = (String) creditAccount.get("account_id");
			// String data_date = (String) creditAccount.get("data_date");

			if (creditAccount.get("OBJID") != null && creditAccount.get("OBJID") != "") {
				JSONObject finalCreditAccount = new JSONObject();
				JSONArray finalCreditAccountArr = rdtcreditAccountService.getByAccountId(account_id, data_date,
						"MD_Final_Credit_Account");

				JSONObject obj = new JSONObject();
				if (finalCreditAccountArr.size() > 0) {
					finalCreditAccount = (JSONObject) finalCreditAccountArr.get(0);
					obj.put("OBJID", finalCreditAccount.get("OBJID"));
					obj.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
					obj.put("dept_code", finalCreditAccount.get("dept_code"));
					obj.put("account_id", finalCreditAccount.get("account_id"));

					rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Credit_Account", "OBJID");
				}

				obj.remove("OBJID");
				rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Credit_Account_Detail",
						"account_id");
				rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Credit_Card", "account_id");
				rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Mortgage_Loan", "account_id");
				rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Project_Finance", "account_id");
				rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_FX_Loan", "account_id");
//			rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Share_Lending_Member", "account_id");
//			rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Account_x_Account", "account_id");
//			rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Policy_Adoption", "account_id");
//			rdtcreditAccountService.editByKey(obj, permGrp, request, "MD_Final_Grace_Period", "account_id");
				boolean hasDifference = hasDifferences(oldValue, creditAccount);
				if (hasDifference) {
					strProcessing = rdtcreditAccountService.edit(creditAccount, permGrp, request,
							"MD_RDT_Credit_Account");
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Credit Account data.");
						return json.toString();
					}

					if (strProcessing.equals("success")) {
						JSONArray mdrdtCreditAccount2 = new JSONArray();
						mdrdtCreditAccount2 = rdtcreditAccountService.getByAccountId(account_id, data_date,
								"MD_RDT_Credit_Account");

						newValue = (JSONObject) mdrdtCreditAccount2.get(0);

						Logger.write(request, newValue, oldValue, props, mode, "S");
					} else {
						Logger.write(request, newValue, oldValue, props, mode, "F");
					}
				}
			} else {

				if (objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				} else {
					mode = Action.COPY;
				}

				strProcessing = rdtcreditAccountService.add(creditAccount, permGrp, request, "MD_RDT_Credit_Account");
				if (!strProcessing.equals("success")) {
					json.put("status", Action.FAIL);
					json.put("msg", "An error Credit Account data.");
					return json.toString();
				}

				if (strProcessing.equals("success")) {
					JSONArray mdrdtCreditAccount2 = new JSONArray();
					mdrdtCreditAccount2 = rdtcreditAccountService.getByAccountId(account_id, data_date,
							"MD_RDT_Credit_Account");

					newValue = (JSONObject) mdrdtCreditAccount2.get(0);

					Logger.write(request, newValue, oldValue, props, mode, "S");
				} else {
					Logger.write(request, newValue, oldValue, props, mode, "F");
				}
			}

			props = Process.setProperties(DB_NAME, "MD_RDT_Credit_Account", MAIN_MENU, MENU_GROUP, MENU, request);

			String sql = "";
			if (!mode.equals(Action.COPY)) {

				if (json.get("status").equals(Action.SUCCESS)) {
					if (creditAccountDetail != null) {
						creditAccountDetail.put("account_id", creditAccount.get("account_id"));
						creditAccountDetail.put("entity_id", creditAccount.get("entity_id"));
						creditAccountDetail.put("pcs_dte", creditAccountDetail.get("data_date"));
						creditAccountDetail.put("start_dte", creditAccountDetail.get("data_date"));
						creditAccountDetail.put("end_dte", "31/12/9999");

						JSONArray dataOld = rdtcreditAccountService.getByAccountId(account_id,
								creditAccountDetail.get("data_date").toString(), "MD_RDT_Credit_Account_Detail");
						if (dataOld.size() > 0) {
							oldValue = (Map<String, String>) dataOld.get(0);
						}

						if (creditAccountDetail.get("OBJID") != null && creditAccountDetail.get("OBJID") != "") {
							mode = Action.UPDATE;
							boolean hasDifference = hasDifferences(oldValue, creditAccountDetail);
							if (hasDifference) {
								dataOld = rdtcreditAccountService.getByOBJID(
										creditAccountDetail.get("OBJID").toString(), "MD_RDT_Credit_Account_Detail");
								if (dataOld.size() > 0) {
									oldValue = (Map<String, String>) dataOld.get(0);
								}
								creditAccountDetail.remove("flagAdd");
								strProcessing = rdtcreditAccountService.edit(creditAccountDetail, permGrp, request,
										"MD_RDT_Credit_Account_Detail");
								props = Process.setProperties(DB_NAME, "MD_RDT_Credit_Account_Detail", MAIN_MENU,
										MENU_GROUP, MENU, request);

								newValue = creditAccountDetail;
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						} else {
							mode = Action.INSERT;

							if (creditAccountDetail.get("flagAdd").equals("Y")) {
								creditAccountDetail.remove("flagAdd");
								strProcessing = rdtcreditAccountService.add(creditAccountDetail, permGrp, request,
										"MD_RDT_Credit_Account_Detail");
								props = Process.setProperties(DB_NAME, "MD_RDT_Credit_Account_Detail", MAIN_MENU,
										MENU_GROUP, MENU, request);

								//newValue = creditAccountDetail;
								JSONArray newValueArr = rdtcreditAccountService.getByAccountId(creditAccountDetail.get("account_id").toString()
										, creditAccountDetail.get("data_date").toString(),"MD_RDT_Credit_Account_Detail");
								newValue = (JSONObject) newValueArr.get(0);

								Logger.write(request, newValue, oldValue, props, mode, "S");
							}

						}

					}

				}
				if (json.get("status").equals(Action.SUCCESS)) {
					if (creditCard != null) {
						creditCard.put("account_id", creditAccount.get("account_id"));
						creditCard.put("entity_id", creditAccount.get("entity_id"));
						creditCard.put("dept_code", creditAccount.get("dept_code"));
						creditCard.put("pcs_dte", creditCard.get("data_date"));
						creditCard.put("start_dte", creditCard.get("data_date"));
						creditCard.put("end_dte", "31/12/9999");

						JSONArray dataOld = rdtcreditAccountService.getByAccountId(account_id,
								creditCard.get("data_date").toString(), "MD_RDT_Credit_Card");
						if (dataOld.size() > 0) {
							oldValue = (Map<String, String>) dataOld.get(0);
						}

						if (creditCard.get("OBJID") != null && creditCard.get("OBJID") != "") {
							mode = Action.UPDATE;
							boolean hasDifference = hasDifferences(oldValue, creditCard);
							if (hasDifference) {
								dataOld = rdtcreditAccountService.getByOBJID(creditCard.get("OBJID").toString(),
										"MD_RDT_Credit_Card");
								if (dataOld.size() > 0) {
									oldValue = (Map<String, String>) dataOld.get(0);
								}

								creditCard.remove("flagAdd");
								strProcessing = rdtcreditAccountService.edit(creditCard, permGrp, request,
										"MD_RDT_Credit_Card");
								props = Process.setProperties(DB_NAME, "MD_RDT_Credit_Card", MAIN_MENU, MENU_GROUP,
										MENU, request);

								newValue = creditCard;
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						} else {
							mode = Action.INSERT;
							if (creditCard.get("flagAdd").equals("Y")) {
								creditCard.remove("flagAdd");
								strProcessing = rdtcreditAccountService.add(creditCard, permGrp, request,
										"MD_RDT_Credit_Card");
								props = Process.setProperties(DB_NAME, "MD_RDT_Credit_Card", MAIN_MENU, MENU_GROUP,
										MENU, request);

//								newValue = creditCard;
								JSONArray newValueArr = rdtcreditAccountService.getByAccountId(creditCard.get("account_id").toString()
										, creditCard.get("data_date").toString(),"MD_RDT_Credit_Card");
								newValue = (JSONObject) newValueArr.get(0);
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						}

					}

				}

				if (json.get("status").equals(Action.SUCCESS)) {
					if (mortgageLoan != null) {
						mortgageLoan.put("account_id", creditAccount.get("account_id"));
						mortgageLoan.put("entity_id", creditAccount.get("entity_id"));
						mortgageLoan.put("dept_code", creditAccount.get("dept_code"));
						mortgageLoan.put("pcs_dte", mortgageLoan.get("data_date"));
						mortgageLoan.put("start_dte", mortgageLoan.get("data_date"));
						mortgageLoan.put("end_dte", "31/12/9999");

						JSONArray dataOld = rdtcreditAccountService.getByAccountId(account_id,
								mortgageLoan.get("data_date").toString(), "MD_RDT_Mortgage_Loan");
						if (dataOld.size() > 0) {
							oldValue = (Map<String, String>) dataOld.get(0);
						}

						if (mortgageLoan.get("OBJID") != null && mortgageLoan.get("OBJID") != "") {
							mode = Action.UPDATE;

							boolean hasDifference = hasDifferences(oldValue, mortgageLoan);
							if (hasDifference) {
								dataOld = rdtcreditAccountService.getByOBJID(mortgageLoan.get("OBJID").toString(),
										"MD_RDT_Mortgage_Loan");
								if (dataOld.size() > 0) {
									oldValue = (Map<String, String>) dataOld.get(0);
								}

								mortgageLoan.remove("flagAdd");
								strProcessing = rdtcreditAccountService.edit(mortgageLoan, permGrp, request,
										"MD_RDT_Mortgage_Loan");
								props = Process.setProperties(DB_NAME, "MD_RDT_Mortgage_Loan", MAIN_MENU, MENU_GROUP,
										MENU, request);

								newValue = mortgageLoan;
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						} else {
							mode = Action.INSERT;
							if (mortgageLoan.get("flagAdd").equals("Y")) {
								mortgageLoan.remove("flagAdd");
								strProcessing = rdtcreditAccountService.add(mortgageLoan, permGrp, request,
										"MD_RDT_Mortgage_Loan");
								props = Process.setProperties(DB_NAME, "MD_RDT_Mortgage_Loan", MAIN_MENU, MENU_GROUP,
										MENU, request);

//								newValue = mortgageLoan;
								JSONArray newValueArr = rdtcreditAccountService.getByAccountId(mortgageLoan.get("account_id").toString()
										, mortgageLoan.get("data_date").toString(),"MD_RDT_Mortgage_Loan");
								newValue = (JSONObject) newValueArr.get(0);
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						}

					}

				}

				if (json.get("status").equals(Action.SUCCESS)) {
					if (projectFinance != null) {
						projectFinance.put("account_id", creditAccount.get("account_id"));
						projectFinance.put("entity_id", creditAccount.get("entity_id"));
						projectFinance.put("dept_code", creditAccount.get("dept_code"));
						projectFinance.put("pcs_dte", projectFinance.get("data_date"));
						projectFinance.put("start_dte", projectFinance.get("data_date"));
						projectFinance.put("end_dte", "31/12/9999");

						JSONArray dataOld = rdtcreditAccountService.getByAccountId(account_id,
								projectFinance.get("data_date").toString(), "MD_RDT_Project_Finance");
						if (dataOld.size() > 0) {
							oldValue = (Map<String, String>) dataOld.get(0);
						}

						if (projectFinance.get("OBJID") != null && projectFinance.get("OBJID") != "") {
							mode = Action.UPDATE;

							boolean hasDifference = hasDifferences(oldValue, projectFinance);
							if (hasDifference) {
								dataOld = rdtcreditAccountService.getByOBJID(projectFinance.get("data_date").toString(),
										"MD_RDT_Project_Finance");
								if (dataOld.size() > 0) {
									oldValue = (Map<String, String>) dataOld.get(0);
								}

								projectFinance.remove("flagAdd");
								strProcessing = rdtcreditAccountService.edit(projectFinance, permGrp, request,
										"MD_RDT_Project_Finance");
								props = Process.setProperties(DB_NAME, "MD_RDT_Project_Finance", MAIN_MENU, MENU_GROUP,
										MENU, request);

								newValue = projectFinance;
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						} else {
							mode = Action.INSERT;
							if (projectFinance.get("flagAdd").equals("Y")) {
								projectFinance.remove("flagAdd");
								strProcessing = rdtcreditAccountService.add(projectFinance, permGrp, request,
										"MD_RDT_Project_Finance");
								props = Process.setProperties(DB_NAME, "MD_RDT_Project_Finance", MAIN_MENU, MENU_GROUP,
										MENU, request);

//								newValue = projectFinance;
								JSONArray newValueArr = rdtcreditAccountService.getByAccountId(projectFinance.get("account_id").toString()
										, projectFinance.get("data_date").toString(),"MD_RDT_Project_Finance");
								newValue = (JSONObject) newValueArr.get(0);
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						}

					}

				}

				if (json.get("status").equals(Action.SUCCESS)) {
					if (fXLoan != null) {
						fXLoan.put("account_id", creditAccount.get("account_id"));
						fXLoan.put("entity_id", creditAccount.get("entity_id"));
						fXLoan.put("pcs_dte", fXLoan.get("data_date"));
						fXLoan.put("start_dte", fXLoan.get("data_date"));
						fXLoan.put("end_dte", "31/12/9999");

						JSONArray dataOld = rdtcreditAccountService.getByAccountId(account_id,
								fXLoan.get("data_date").toString(), "MD_RDT_FX_Loan");
						if (dataOld.size() > 0) {
							oldValue = (Map<String, String>) dataOld.get(0);
						}

						if (fXLoan.get("OBJID") != null && fXLoan.get("OBJID") != "") {
							mode = Action.UPDATE;
							boolean hasDifference = hasDifferences(oldValue, fXLoan);
							if (hasDifference) {
								dataOld = rdtcreditAccountService.getByOBJID(fXLoan.get("data_date").toString(),
										"MD_RDT_FX_Loan");
								if (dataOld.size() > 0) {
									oldValue = (Map<String, String>) dataOld.get(0);
								}

								fXLoan.remove("flagAdd");
								strProcessing = rdtcreditAccountService.edit(fXLoan, permGrp, request,
										"MD_RDT_FX_Loan");
								props = Process.setProperties(DB_NAME, "MD_RDT_FX_Loan", MAIN_MENU, MENU_GROUP, MENU,
										request);

								newValue = fXLoan;
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						} else {
							mode = Action.INSERT;
							if (fXLoan.get("flagAdd").equals("Y")) {
								fXLoan.remove("flagAdd");
								strProcessing = rdtcreditAccountService.add(fXLoan, permGrp, request, "MD_RDT_FX_Loan");
								props = Process.setProperties(DB_NAME, "MD_RDT_FX_Loan", MAIN_MENU, MENU_GROUP, MENU,
										request);
								//newValue = fXLoan;
								JSONArray newValueArr = rdtcreditAccountService.getByAccountId(fXLoan.get("account_id").toString()
										, fXLoan.get("data_date").toString(),"MD_RDT_FX_Loan");
								newValue = (JSONObject) newValueArr.get(0);
								Logger.write(request, newValue, oldValue, props, mode, "S");
							}
						}

					}

				}
			}
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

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
				JSONArray arrayApplication = rdtcreditAccountService.getByOBJID(objIDsArray[i],
						"MD_RDT_Credit_Account" + "");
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

						// sql = rdtcreditAccountService.scriptDelete("MD_RDT_Credit_Account"," WHERE
						// account_id ='" + account_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Credit_Account",
								" WHERE OBJID ='" + objIDsArray[i] + "'");

						flag = rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Credit_Account_Detail",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Credit_Card",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Mortgage_Loan",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Project_Finance",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_FX_Loan",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Share_Lending_Member",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Account_x_Account",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Policy_Adoption",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditAccountService.scriptDelete("MD_RDT_Grace_Period",
								" WHERE account_id ='" + account_id + "'");
						rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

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
	@RequestMapping(value = "/remove-datas", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String removeDatas(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = Process.getUserRole();
		String mode = Action.DELETE;
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String table = (String) objReq.get("table");
		String[] objIDsArray = objIds.split(",");
		String sql = "";
		int flag = 0;

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = rdtcreditAccountService.getByOBJID(objIDsArray[i], table + "");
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

						sql = rdtcreditAccountService.scriptDelete(table, " WHERE OBJID ='" + objIDsArray[i] + "'");

						flag = rdtcreditAccountService.runScriptDelete(sql, objIDsArray[i]);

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
