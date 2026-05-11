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
import com.rdt.service.RDTDigitalLoanDisbursementFlowService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;

@Controller
@RequestMapping(value = "/maintenance/crd/digitalloandisbursementflow")
public class RDTDigitalLoanDisbursementFlowController {

	@Value("${paginationInq.max}")
	private String max;
	/*@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	private final String fcnCode = "Digital Loan Disbursement Flow";*/

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();

	private final String TABLE_NAME = "MD_RDT_Digital_Loan_Disbursement_Flow";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "ORD";
	private final String MENU = "DIGITALLOANDISBUREMENTFLOW";
	private final String fcnCode = "Digital Loan Disbursement Flow";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;

	private RDTDigitalLoanDisbursementFlowService rdtDigitalLoanDisbursementFlowService = new RDTDigitalLoanDisbursementFlowService();

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtDigitalLoanDisbursementFlow(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdDigitalLoanDisbursementFlow";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "digitalloandisbursementflow/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtDigitalLoanDisbursementFlowService.listCount(perm, objReq, max, request));
			json.put("data", rdtDigitalLoanDisbursementFlowService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

 			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "digitalloandisbursementflow/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		String data_date = (String) objReq.get("data_date"); 
		String transaction_id = (String) objReq.get("transaction_id");
		String account_id = (String) objReq.get("account_id"); 
		String objId = (String) objReq.get("OBJID");
		String pcs_dte = (String) objReq.get("pcs_dte");

		/*json.put("detail:transaction_id ",transaction_id);
		json.put("detail:account_id ",account_id);
		json.put("detail:data_date ",data_date);
		json.put("detail:objID ",objId);
		json.put("detail:pcs_dte ",pcs_dte);  */

		try {
			

			if (transaction_id != null && account_id != null ) {
			JSONArray digitalLoanDisbursementFlow = rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id,account_id,data_date ,"MD_RDT_Digital_Loan_Disbursement_Flow");
				if (digitalLoanDisbursementFlow.size() > 0) {
						json.put("digitalLoanDisbursementFlow", digitalLoanDisbursementFlow.get(0)); 
				} else {
						json.put("digitalLoanDisbursementFlow", new JSONObject());
					}
			JSONArray finaldigitalLoanDisbursementFlow = rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id, account_id,data_date,"MD_Final_Digital_Loan_Disbursement_Flow");
				if (finaldigitalLoanDisbursementFlow.size() > 0) {
						json.put("finaldigitalLoanDisbursementFlow", finaldigitalLoanDisbursementFlow.get(0)); 
				} else {
						json.put("finaldigitalLoanDisbursementFlow", new JSONObject());
					} 

			} else {
				json.put("digitalLoanDisbursementFlow", new JSONObject());
				json.put("finaldigitalLoanDisbursementFlow", new JSONObject());
		
			}
			System.out.println("objReq : "+objReq);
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
		System.out.println("json1 : "+json);
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "digitalloandisbursementflow/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 json.put("rdt020",rdtClassification.getByClsID("020", dataSet)); 
		 	

		String deptCode = (String) req.getSession().getAttribute("userSection");
		System.out.println("Dept : " + deptCode);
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
		
		if (permGrp == "") { permGrp = "TL"; }
		 
		json.put("permGrp", permGrp);
		System.out.println("Perm GRP : " + permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		System.out.println("Perm Get Dept : " + perm);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

		
		
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "digitalloandisbursementflow/json; charset=UTF-8" })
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

		JSONObject digitalLoanDisbursementFlow = new JSONObject();
		JSONObject finaldigitalLoanDisbursementFlow = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>(); 
 
		try { 
			digitalLoanDisbursementFlow = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finaldigitalLoanDisbursementFlow = (JSONObject) new JSONParser().parse(objReq.get("finaldigitalLoanDisbursementFlow").toString());
			

			String strProcessing = "";

			newValue = digitalLoanDisbursementFlow;

			String transaction_id = (String) digitalLoanDisbursementFlow.get("transaction_id");
			String account_id = (String) digitalLoanDisbursementFlow.get("account_id");
			String debt_code = (String) digitalLoanDisbursementFlow.get("dept_code"); 
			String data_date = (String) digitalLoanDisbursementFlow.get("data_date");

			if (digitalLoanDisbursementFlow.get("OBJID") == null || digitalLoanDisbursementFlow.get("OBJID") == ""
					|| digitalLoanDisbursementFlow.get("OBJID").toString().isEmpty()) {


				JSONArray mdrdtcreditCardSpending = new JSONArray();

				mdrdtcreditCardSpending = rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id, account_id,data_date,"MD_RDT_Digital_Loan_Disbursement_Flow");

				if (mdrdtcreditCardSpending.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
            JSONArray arrdigitalLoanDisbursementFlow = rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id, account_id,data_date,"MD_RDT_Digital_Loan_Disbursement_Flow");
            if(arrdigitalLoanDisbursementFlow.size() > 0) {oldValue = (Map<String, String>) rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id, account_id,data_date,"MD_RDT_Digital_Loan_Disbursement_Flow").get(0);}	

			digitalLoanDisbursementFlow.put("pcs_dte", digitalLoanDisbursementFlow.get("data_date"));
			digitalLoanDisbursementFlow.put("start_dte", digitalLoanDisbursementFlow.get("data_date"));
			digitalLoanDisbursementFlow.put("end_dte", "31/12/9999");

			if (digitalLoanDisbursementFlow.get("OBJID") != null && digitalLoanDisbursementFlow.get("OBJID") != "") {
				JSONObject objmdrdtdigitalLoanDisbursementFlow = new JSONObject();
				objmdrdtdigitalLoanDisbursementFlow.put("OBJID", finaldigitalLoanDisbursementFlow.get("OBJID"));
				objmdrdtdigitalLoanDisbursementFlow.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtdigitalLoanDisbursementFlow.put("dept_code", finaldigitalLoanDisbursementFlow.get("dept_code"));
				rdtDigitalLoanDisbursementFlowService.edit(objmdrdtdigitalLoanDisbursementFlow, permGrp, request,"MD_Final_Digital_Loan_Disbursement_Flow");
                    
				strProcessing = rdtDigitalLoanDisbursementFlowService.edit(digitalLoanDisbursementFlow, debt_code, request, "MD_RDT_Digital_Loan_Disbursement_Flow");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				 }else {
					mode = Action.COPY;
				 }
				strProcessing = rdtDigitalLoanDisbursementFlowService.add(digitalLoanDisbursementFlow, debt_code, request, "MD_RDT_Digital_Loan_Disbursement_Flow");

			}

			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Digital Loan Disbursement Flow data.");
				return json.toString();
			}
             
			if (json.get("status").equals(Action.SUCCESS)) {
		    	JSONArray mdrdtdigitalLoanDisbursementFlow2 = new JSONArray();
				mdrdtdigitalLoanDisbursementFlow2 = rdtDigitalLoanDisbursementFlowService.getByDLDFidTB(transaction_id, account_id,data_date,"MD_RDT_Digital_Loan_Disbursement_Flow");
  
				newValue = (JSONObject) mdrdtdigitalLoanDisbursementFlow2.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}   
          
		     
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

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

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();	

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = rdtDigitalLoanDisbursementFlowService.getByOBJID(objIDsArray[i]);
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

						String transaction_id = (String) obj.get("transaction_id");
						String account_id = (String) obj.get("account_id");

//						sql = rdtDigitalLoanDisbursementFlowService.scriptDelete("MD_RDT_Digital_Loan_Disbursement_Flow", " WHERE transaction_id ='"
//								+ transaction_id + "'" + "and account_id = '" + account_id + "'");
						sql = rdtDigitalLoanDisbursementFlowService.scriptDelete("MD_RDT_Digital_Loan_Disbursement_Flow"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtDigitalLoanDisbursementFlowService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtDigitalLoanDisbursementFlowService.scriptDelete("MD_RDT_Digital_Loan_Disbursement_Flow", " WHERE transaction_id ='"
								+ transaction_id + "'" + "and account_id = '" + account_id + "'");
						rdtDigitalLoanDisbursementFlowService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtDigitalLoanDisbursementFlowService.scriptDelete("MD_RDT_Digital_Loan_Disbursement_Flow", " WHERE transaction_id ='"
								+ transaction_id + "'" + "and account_id = '" + account_id + "'");
						rdtDigitalLoanDisbursementFlowService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtDigitalLoanDisbursementFlowService.scriptDelete("MD_RDT_Digital_Loan_Disbursement_Flow", " WHERE transaction_id ='"
								+ transaction_id + "'" + "and account_id = '" + account_id + "'");
						rdtDigitalLoanDisbursementFlowService.runScriptDelete(sql, objIDsArray[i]);

						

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

	
}
