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
import com.rdt.service.RDTBillingorExpectedPaymentService;
import com.rdt.service.RDTClassificationService;

import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/billingorexpectedpayment")
public class RDTBillingorExpectedPaymentController {

	@Value("${paginationInq.max}")	private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTBillingorExpectedPaymentService rdtBillingorExpectedPaymentService = new RDTBillingorExpectedPaymentService();

	private final String TABLE_NAME = "MD_RDT_Billing_or_Expected_Payment";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "billingorexpectedpayment";	
	private final String fcnCode = "BILLING OR EXPECTED PAYMENT";
	static Map<String, String> props; 
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;	
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtBillingorExpectedPayment(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdBillingorExpectedPayment";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = {"billingorexpectedpayment/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtBillingorExpectedPaymentService.listCount(perm, objReq, max, request));
			json.put("data", rdtBillingorExpectedPaymentService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = {"billingorexpectedpayment/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : " + req);
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String payment_type = (String) objReq.get("payment_type");
		String objId = (String) objReq.get("OBJID");
		
		try {
			if (account_id != null && data_date != null && payment_type != null) {
				JSONArray BillingorExpectedPayment = rdtBillingorExpectedPaymentService.getByBERAccountId(account_id, data_date, payment_type, "MD_RDT_Billing_or_Expected_Payment");
				if (BillingorExpectedPayment.size() > 0) {
					json.put("BillingorExpectedPayment", BillingorExpectedPayment.get(0));	
				} else {
					json.put("BillingorExpectedPayment", new JSONObject());
				}
				JSONArray arrFinalBillingorExpectedPayment =  rdtBillingorExpectedPaymentService.getByBERAccountId(account_id, data_date, payment_type, "MD_Final_Billing_or_Expected_Payment");
				if (arrFinalBillingorExpectedPayment.size() > 0) {
					json.put("finalBillingorExpectedPayment", arrFinalBillingorExpectedPayment.get(0));
				} else {
					json.put("finalBillingorExpectedPayment", new JSONObject());
				}
			} else {
				json.put("BillingorExpectedPayment", new JSONObject());
				json.put("finalBillingorExpectedPayment", new JSONObject());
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
			
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		System.out.println("json1 : " + json);
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "billingorexpectedpayment/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt046", rdtClassification.getByClsID("046", dataSet));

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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "billingorexpectedpayment/json; charset=UTF-8" })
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

		JSONObject BillingorExpectedPayment = new JSONObject();
		JSONObject finalBillingorExpectedPayment = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();
		
		try {
			BillingorExpectedPayment = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalBillingorExpectedPayment = (JSONObject) new JSONParser().parse(objReq.get("finalBillingorExpectedPayment").toString());

			String strProcessing = "";
			JSONArray mdrdtBillingorExpectedPayment = new JSONArray();
			
			newValue = BillingorExpectedPayment;

			String account_id = (String) BillingorExpectedPayment.get("account_id");
			String data_date = (String) BillingorExpectedPayment.get("data_date");
			String payment_type = (String) BillingorExpectedPayment.get("payment_type");
			String dept_code = (String) BillingorExpectedPayment.get("dept_code");
			String objid = (String) BillingorExpectedPayment.get("OBJID");
			
			if (BillingorExpectedPayment.get("OBJID") == null || BillingorExpectedPayment.get("OBJID") == ""
					|| BillingorExpectedPayment.get("OBJID").toString().isEmpty()) {


				mdrdtBillingorExpectedPayment = rdtBillingorExpectedPaymentService.getByBERAccountId(account_id, data_date,payment_type,"MD_RDT_Billing_or_Expected_Payment");

				if (mdrdtBillingorExpectedPayment.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			//JSONArray arrBillingorExpectedPayment = rdtBillingorExpectedPaymentService.getByBERAccountId(account_id, data_date,payment_type,"MD_RDT_Billing_or_Expected_Payment");
			//System.out.println("DATAforOldValue  : " + arrLegalOperation);
			//if(arrBillingorExpectedPayment.size() > 0) {oldValue = (Map<String, String>) rdtBillingorExpectedPaymentService.getByBERAccountId(account_id, data_date,payment_type,"MD_RDT_Billing_or_Expected_Payment").get(0);}
			JSONArray arrBillingorExpectedPayment = rdtBillingorExpectedPaymentService.getByOBJIDtb(objid,"MD_RDT_Billing_or_Expected_Payment");
 			if(arrBillingorExpectedPayment.size() > 0) {oldValue = (Map<String, String>) rdtBillingorExpectedPaymentService.getByOBJIDtb(objid,"MD_RDT_Billing_or_Expected_Payment").get(0);}


			BillingorExpectedPayment.put("pcs_dte", BillingorExpectedPayment.get("data_date"));
			BillingorExpectedPayment.put("start_dte", BillingorExpectedPayment.get("data_date"));
			BillingorExpectedPayment.put("end_dte", "31/12/9999");

			if (BillingorExpectedPayment.get("OBJID") != null && BillingorExpectedPayment.get("OBJID") != "") {

				JSONObject objBillingorExpectedPaymentServiceFinal = new JSONObject();				
				objBillingorExpectedPaymentServiceFinal.put("OBJID", finalBillingorExpectedPayment.get("OBJID"));
				objBillingorExpectedPaymentServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objBillingorExpectedPaymentServiceFinal.put("dept_code", finalBillingorExpectedPayment.get("dept_code"));
				rdtBillingorExpectedPaymentService.edit(objBillingorExpectedPaymentServiceFinal, permGrp, request,"MD_Final_Billing_or_Expected_Payment");
			
				strProcessing = rdtBillingorExpectedPaymentService.edit(BillingorExpectedPayment, dept_code, request, "MD_RDT_Billing_or_Expected_Payment");	
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtBillingorExpectedPaymentService.add(BillingorExpectedPayment, dept_code, request, "MD_RDT_Billing_or_Expected_Payment");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Billing or Expected Payment data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtBillingorExpectedPayment = rdtBillingorExpectedPaymentService.getByBERAccountId(account_id, data_date,payment_type,"MD_RDT_Billing_or_Expected_Payment");
				
				newValue = (JSONObject) mdrdtBillingorExpectedPayment.get(0);
				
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
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "billingorexpectedpayment/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtBillingorExpectedPaymentService.getByOBJID(objIDsArray[i]);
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
						String payment_type = (String) obj.get("payment_type");
//						sql = rdtBillingorExpectedPaymentService.scriptDelete("MD_RDT_Billing_or_Expected_Payment", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and payment_type = '" + payment_type + "'");
						
						sql = rdtBillingorExpectedPaymentService.scriptDelete("MD_RDT_Billing_or_Expected_Payment"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtBillingorExpectedPaymentService.runScriptDelete(sql, objIDsArray[i]);

						/*sql = rdtBillingorExpectedPaymentService.scriptDelete("MD_RDT_Billing_or_Expected_Payment", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and payment_type = '" + payment_type + "'");
						rdtBillingorExpectedPaymentService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtBillingorExpectedPaymentService.scriptDelete("MD_RDT_Billing_or_Expected_Payment", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and payment_type = '" + payment_type + "'");
						rdtBillingorExpectedPaymentService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtBillingorExpectedPaymentService.scriptDelete("MD_RDT_Billing_or_Expected_Payment", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and payment_type = '" + payment_type + "'");
						rdtBillingorExpectedPaymentService.runScriptDelete(sql, objIDsArray[i]);*/

						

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
			json.put("data", rdtBillingorExpectedPaymentService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
}
