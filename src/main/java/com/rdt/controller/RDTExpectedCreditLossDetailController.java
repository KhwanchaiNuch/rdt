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
import com.rdt.service.RDTExpectedCreditLossDetailService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/expectedcreditlossdetail")
public class RDTExpectedCreditLossDetailController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTExpectedCreditLossDetailService rdtExpectedCreditLossDetailService = new RDTExpectedCreditLossDetailService();

	private final String TABLE_NAME = "MD_RDT_Expected_Credit_Loss_Detail";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "expectedcreditlossdetail";	
	private final String fcnCode = "Expected Credit Loss Details";
	static Map<String, String> props; 
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtExpectedCreditLossDetail(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdExpectedCreditLossDetail";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "expectedcreditlossdetail/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtExpectedCreditLossDetailService.listCount(perm, objReq, max, request));
			json.put("data", rdtExpectedCreditLossDetailService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "expectedcreditlossdetail/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");
		String drawn_provision_for_loan_loss_amount_in_baht = (String) objReq.get("drawn_provision_for_loan_loss_amount_in_baht");
		String drawn_expected_credit_loss_drawn_ecl_in_baht = (String) objReq.get("drawn_expected_credit_loss_drawn_ecl_in_baht");

		try {
		

			if (account_id != null && data_date != null ) {
			JSONArray expectedCreditLossDetails = rdtExpectedCreditLossDetailService.getByEcldAccountId(account_id, data_date,"MD_RDT_Expected_Credit_Loss_Detail",
					drawn_provision_for_loan_loss_amount_in_baht,drawn_expected_credit_loss_drawn_ecl_in_baht);
				if (expectedCreditLossDetails.size() > 0) {
						json.put("expectedCreditLossDetails", expectedCreditLossDetails.get(0));
						
				} else {
						json.put("expectedCreditLossDetails", new JSONObject());
					}
				JSONArray arrFinalExpectedCreditLossDetails =  rdtExpectedCreditLossDetailService.getByEcldAccountId(account_id, data_date,"MD_Final_Expected_Credit_Loss_Detail",
						drawn_provision_for_loan_loss_amount_in_baht,drawn_expected_credit_loss_drawn_ecl_in_baht);
				if (arrFinalExpectedCreditLossDetails.size() > 0) {
					json.put("finalExpectedCreditLossDetails", arrFinalExpectedCreditLossDetails.get(0));
				} else {
					json.put("finalExpectedCreditLossDetails", new JSONObject());
				}
			} else {
				json.put("expectedCreditLossDetails", new JSONObject());
				json.put("finalExpectedCreditLossDetails", new JSONObject());
			}
				
			
			System.out.println("objReq : "+objReq);
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "ECLD");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
		
			json.put("permUpdate", maintPerm);
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));
			
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		System.out.println("json1 : "+json);
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "expectedcreditlossdetail/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();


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
			permGrp = "TL";
		}
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "expectedcreditlossdetail/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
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

		JSONObject expectedCreditLossDetails = new JSONObject();
		JSONObject finalExpectedCreditLossDetails = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			expectedCreditLossDetails = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalExpectedCreditLossDetails = (JSONObject) new JSONParser().parse(objReq.get("finalExpectedCreditLossDetails").toString());

			String strProcessing = "";
			JSONArray mdrdtExpectedCreditLossDetails = new JSONArray();
			
			newValue = expectedCreditLossDetails;			

			String account_id = (String) expectedCreditLossDetails.get("account_id");
			String data_date = (String) expectedCreditLossDetails.get("data_date");
			String dept_code = (String) expectedCreditLossDetails.get("dept_code");
			String objid = (String) expectedCreditLossDetails.get("OBJID");
			String drawn_provision_for_loan_loss_amount_in_baht = (String) objReq.get("drawn_provision_for_loan_loss_amount_in_baht");
			String drawn_expected_credit_loss_drawn_ecl_in_baht = (String) objReq.get("drawn_expected_credit_loss_drawn_ecl_in_baht");

			if (expectedCreditLossDetails.get("OBJID") == null || expectedCreditLossDetails.get("OBJID") == ""
					|| expectedCreditLossDetails.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtexpectedCreditLossDetails = new JSONArray();

				mdrdtExpectedCreditLossDetails = rdtExpectedCreditLossDetailService.getByEcldAccountId(account_id, data_date,"MD_RDT_Expected_Credit_Loss_Detail",
						drawn_provision_for_loan_loss_amount_in_baht,drawn_expected_credit_loss_drawn_ecl_in_baht);

				if (mdrdtExpectedCreditLossDetails.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrExpectedCreditLossDetails = rdtExpectedCreditLossDetailService.getByEcldAccountId(account_id, data_date,"MD_RDT_Expected_Credit_Loss_Detail",
					drawn_provision_for_loan_loss_amount_in_baht,drawn_expected_credit_loss_drawn_ecl_in_baht);
 			if(arrExpectedCreditLossDetails.size() > 0) {oldValue = (Map<String, String>) rdtExpectedCreditLossDetailService.getByOBJIDOldData(objid,"MD_RDT_Expected_Credit_Loss_Detail").get(0);}

			expectedCreditLossDetails.put("pcs_dte", expectedCreditLossDetails.get("data_date"));
			expectedCreditLossDetails.put("start_dte", expectedCreditLossDetails.get("data_date"));
			expectedCreditLossDetails.put("end_dte", "31/12/9999");

			if (expectedCreditLossDetails.get("OBJID") != null && expectedCreditLossDetails.get("OBJID") != "") {
				
				JSONObject objBillingorExpectedPaymentServiceFinal = new JSONObject();				
				objBillingorExpectedPaymentServiceFinal.put("OBJID", finalExpectedCreditLossDetails.get("OBJID"));
				objBillingorExpectedPaymentServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objBillingorExpectedPaymentServiceFinal.put("dept_code", finalExpectedCreditLossDetails.get("dept_code"));
				rdtExpectedCreditLossDetailService.edit(objBillingorExpectedPaymentServiceFinal, permGrp, request,"MD_Final_Expected_Credit_Loss_Detail");

				strProcessing = rdtExpectedCreditLossDetailService.edit(expectedCreditLossDetails, dept_code, request, "MD_RDT_Expected_Credit_Loss_Detail");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtExpectedCreditLossDetailService.add(expectedCreditLossDetails, dept_code, request, "MD_RDT_Expected_Credit_Loss_Detail");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Expected Credit Loss Detail data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtExpectedCreditLossDetails = rdtExpectedCreditLossDetailService.getByEcldAccountId(account_id, data_date,"MD_RDT_Expected_Credit_Loss_Detail",
						drawn_provision_for_loan_loss_amount_in_baht,drawn_expected_credit_loss_drawn_ecl_in_baht);
				
				newValue = (JSONObject) mdrdtExpectedCreditLossDetails.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}		
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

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
		
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();		

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = rdtExpectedCreditLossDetailService.getByOBJID(objIDsArray[i]);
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

//						sql = rdtExpectedCreditLossDetailService.scriptDelete("MD_RDT_Expected_Credit_Loss_Detail", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtExpectedCreditLossDetailService.scriptDelete("MD_RDT_Expected_Credit_Loss_Detail"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtExpectedCreditLossDetailService.runScriptDelete(sql, objIDsArray[i]);

						/*sql = rdtExpectedCreditLossDetailService.scriptDelete("MD_RDT_Expected_Credit_Loss_Detail", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'");
						rdtExpectedCreditLossDetailService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtExpectedCreditLossDetailService.scriptDelete("MD_RDT_Expected_Credit_Loss_Detail", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'");
						rdtExpectedCreditLossDetailService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtExpectedCreditLossDetailService.scriptDelete("MD_RDT_Expected_Credit_Loss_Detail", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'");
						rdtExpectedCreditLossDetailService.runScriptDelete(sql, objIDsArray[i]);*/

						

						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
							Logger.write(request, newValue, oldValue, props, mode,"S");

						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							Logger.write(request, newValue, oldValue, props, mode,"F");							
							return json.toJSONString();
						}
					} else {
						flag = 0;
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						Logger.write(request, newValue, oldValue, props, mode,"F");						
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
	@RequestMapping(value = "/getdatalist", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String data = (String) objReq.get("data");
		try {
			json.put("data", rdtExpectedCreditLossDetailService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}

	
}
