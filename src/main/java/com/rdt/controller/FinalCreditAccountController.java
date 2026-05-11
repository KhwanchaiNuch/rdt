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
import com.rdt.service.FinalCreditAccountService;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTCreditAccountService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;

@Controller
@RequestMapping(value = "/credit/creditaccount")
public class FinalCreditAccountController {
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private FinalCreditAccountService CreditAccount = new FinalCreditAccountService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
    private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTCreditAccountService rdtcreditAccountService = new RDTCreditAccountService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	private ExportDsService exportDsService = new ExportDsService();


	private final String TABLE_NAME = "MD_Final_Credit_Account";
	private final String MAIN_MENU = "FINAL";
	private final String MENU_GROUP = "CREDITACCOUNT";
	private final String MENU = "CAC";
	
	private final String fcnCode = "Credit Account";

	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/cac", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		RDTCreditAccountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "finalCac";
	}


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cac/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		RDTCreditAccountController.props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DER_CAC");

		try {
			json.put("range", CreditAccount.listCount(perm, objReq, max));
			json.put("data", CreditAccount.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			
			Logger.write(request, RDTCreditAccountController.props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cac/detail", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");		

		try {
			if (account_id != "" && data_date != "" && account_id != null && data_date != null) {
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_Final_Credit_Account", "MD_RDT_Credit_Account");	
				JSONArray creditAccount = rdtcreditAccountService.getByAccountId2(account_id, data_date,
						"MD_RDT_Credit_Account",resConfig);
				if (creditAccount.size() > 0) {
					json.put("creditAccount", creditAccount.get(0));
				} else {
					json.put("creditAccount", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Credit_Account_Detail");					
				JSONArray creditAccountDetail = rdtcreditAccountService.getByAccountId2(account_id, data_date,"MD_RDT_Credit_Account_Detail",resConfig);
				if (creditAccountDetail.size() > 0) {
					json.put("creditAccountDetail", creditAccountDetail.get(0));
				} else {
					json.put("creditAccountDetail", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Credit_Card");
				JSONArray creditCard = rdtcreditAccountService.getByAccountId2(account_id, data_date,"MD_RDT_Credit_Card",resConfig);
				if (creditCard.size() > 0) {
					json.put("creditCard", creditCard.get(0));
				} else {
					json.put("creditCard", new JSONObject());
				}
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Mortgage_Loan");
				JSONArray mortgageLoan = rdtcreditAccountService.getByAccountId2(account_id, data_date,"MD_RDT_Mortgage_Loan",resConfig);
				if (mortgageLoan.size() > 0) {
					json.put("mortgageLoan", mortgageLoan.get(0));
				} else {
					json.put("mortgageLoan", new JSONObject());
				}

				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Project_Finance");
				JSONArray projectFinance = rdtcreditAccountService.getByAccountId2(account_id, data_date,"MD_RDT_Project_Finance",resConfig);
				if (projectFinance.size() > 0) {
					json.put("projectFinance", projectFinance.get(0));
				} else {
					json.put("projectFinance", new JSONObject());
				}
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_FX_Loan");
				JSONArray fXLoan = rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_FX_Loan",resConfig);
				if (fXLoan.size() > 0) {
					json.put("fXLoan", fXLoan.get(0));
				} else {
					json.put("fXLoan", new JSONObject());
				}
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Share_Lending_Member");
				json.put("listShareLendingMember",rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_Share_Lending_Member",resConfig));
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Account_x_Account");
				json.put("listAccountxAccount",rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_Account_x_Account",resConfig));
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Policy_Adoption");
				json.put("listPolicyAdoption",rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_Policy_Adoption",resConfig));
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Grace_Period");
				json.put("listGracePeriod",rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_Grace_Period",resConfig));
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Account", "MD_RDT_Interest_Plan");
				json.put("listInterestPlan",rdtcreditAccountService.getByAccountId2(account_id, data_date, "MD_RDT_Interest_Plan",resConfig));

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
				json.put("listInterestPlan", new JSONArray());

			}			
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", "DER_CAC");
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "CAC");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			
			Logger.debug("+++++++++++ app Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
	
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}
	
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cac/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("fq") String frequenCy,@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("Frequency",frequenCy);	
		
		//++CAC++
		json.put("rdt020",rdtClassification.getByClsID("020", dataSet));
		json.put("rdt040",rdtClassification.getByClsID("040", dataSet));
		json.put("rdt055",rdtClassification.getByClsID("055", dataSet));
		json.put("rdt057",rdtClassification.getByClsID("057", dataSet));
		json.put("rdt058",rdtClassification.getByClsID("058", dataSet));				
		json.put("rdtCAC17",rdtClassification.getByClsID("CAC_17", dataSet));		
		json.put("rdtCAC26",rdtClassification.getByClsID("CAC_26", dataSet));
		json.put("rdtCAC27",rdtClassification.getByClsID("CAC_27", dataSet));
		//++CACD++
		json.put("rdt005",rdtClassification.getByClsID("005", dataSet));
		json.put("rdt010",rdtClassification.getByClsID("010", dataSet));
		json.put("rdt048",rdtClassification.getByClsID("048", dataSet));
		json.put("rdt029",rdtClassification.getByClsID("029", dataSet));		
		json.put("rdt015",rdtClassification.getByClsID("015", dataSet));
		json.put("rdtCACD11",rdtClassification.getByClsID("CACD_11", dataSet));
		json.put("rdtCACD12",rdtClassification.getByClsID("CACD_12", dataSet));
		json.put("rdtCACD13",rdtClassification.getByClsID("CACD_13", dataSet));
		json.put("rdtCACD14",rdtClassification.getByClsID("CACD_14", dataSet));
		json.put("rdtCACD15",rdtClassification.getByClsID("CACD_15", dataSet));
		json.put("rdtCACD16",rdtClassification.getByClsID("CACD_16", dataSet));
		json.put("rdtCACD17",rdtClassification.getByClsID("CACD_17", dataSet));
		
		//++CC++
		json.put("rdt016",rdtClassification.getByClsID("016", dataSet));		
		
		//++MGL++
		json.put("rdtMGL07",rdtClassification.getByClsID("MGL_07", dataSet));	
		
		//++PJF++
		//json.put("rdt015",rdtClassification.getByClsID("015", dataSet));
		json.put("rdt022",rdtClassification.getByClsID("022", dataSet));		
		
		//++FXL++
		json.put("rdt001",rdtClassification.getByClsID("001", dataSet));		
		json.put("rdtFXL09",rdtClassification.getByClsID("FXL_09", dataSet));
		json.put("rdtFXL10",rdtClassification.getByClsID("FXL_10", dataSet));	
		
		//++SHM++
		json.put("rdtSHM05",rdtClassification.getByClsID("SHM_05", dataSet));	
		
		//++ACXAC++
		json.put("rdt002",rdtClassification.getByClsID("002", dataSet));
		
		//++PLC++
		json.put("rdt047",rdtClassification.getByClsID("047", dataSet));		

		//++GRPD++		
		json.put("rdt033",rdtClassification.getByClsID("033", dataSet));
		json.put("rdtGRPD08",rdtClassification.getByClsID("GRPD_08", dataSet));
		
		//other
		json.put("rdt036",rdtClassification.getByClsID("036", dataSet));
		json.put("rdtINTP11",rdtClassification.getByClsID("INTP_11", dataSet));
		json.put("rdtINTP14",rdtClassification.getByClsID("INTP_14", dataSet));
		json.put("rdtINTP15", rdtClassification.getByClsID("INTP_15", dataSet));

        String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "DER_CAC");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),fcnCode);
		if(permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		};		

		json.put("permGrp", permGrp);
		System.out.println("permGrp ::: "+permGrp);		
				
		String perm = roleService.getDeptCode(role, "DER_CAC");
		
		json.put("perm", perm);
		
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"CAC",frequenCy));
		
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
		
		return json.toJSONString();

	}
	@RequestMapping(value = "/getdatalist", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String data = (String) objReq.get("data");
		String data_date = (String) objReq.get("data_date");
		try {
			json.put("data", rdtcreditAccountService.getDataList(data,data_date));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	
	
	

}
