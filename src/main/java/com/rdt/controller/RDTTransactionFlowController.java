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
import com.rdt.service.RDTTransactionFlowService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;

@Controller
@RequestMapping(value = "/maintenance/crd/transactionflow")
public class RDTTransactionFlowController {

	@Value("${paginationInq.max}")
	private String max;
	//@Value("${jdbc.schema.rdt}")
	//private String DB_NAME;

	private final String TABLE_NAME = "MD_RDT_Transaction_Flow";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "TRANSACTIONFLOW";
	private final String fcnCode = "Transaction Flow";

	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTTransactionFlowService rdtTransactionFlowService = new RDTTransactionFlowService();

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtTransactionFlow(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);	
		return "mdTransactionFlow";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "transactionFlow/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtTransactionFlowService.listCount(perm, objReq, max, request));
			json.put("data", rdtTransactionFlowService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			Logger.write(request, props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "transactionFlow/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String transaction_id = (String) objReq.get("transaction_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");

		try {
			if (transaction_id != "" && data_date != "" && transaction_id != null && data_date != null) {
				JSONArray transactionFlow = rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,
						"MD_RDT_Transaction_Flow");
				if (transactionFlow.size() > 0) {
					json.put("transactionFlow", transactionFlow.get(0));
				} else {
					json.put("transactionFlow", new JSONObject());
				}
				JSONArray finaltransactionFlow = rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,
						"MD_Final_Transaction_Flow");
				if (finaltransactionFlow.size() > 0) {
					json.put("finaltransactionFlow", finaltransactionFlow.get(0));
				} else {
					json.put("finaltransactionFlow", new JSONObject());
				}

				json.put("listRelatedLoanorInvestment", rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,"MD_RDT_Related_Loan_or_Investment"));
				json.put("listBOTReferenceDocument",rdtTransactionFlowService.getByTransactionId(transaction_id, data_date, "MD_RDT_BOT_Reference_Document"));
				json.put("listRelatedDepositAccount",rdtTransactionFlowService.getByTransactionId(transaction_id, data_date, "MD_RDT_Related_Deposit_Account"));
				

			} else {
				json.put("transactionFlow", new JSONObject());
	

				json.put("listRelatedLoanorInvestment", new JSONArray());
				json.put("listBOTReferenceDocument", new JSONArray());
				json.put("listRelatedDepositAccount", new JSONArray());
				
			}
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			
			
			param = new HashMap<String, String>();
			param.put("data_date", (String) objReq.get("data_date"));
			param.put("frequency", (String) objReq.get("freq"));
			param.put("entity_group", "TXF");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "transactionFlow/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt042", rdtClassification.getByClsID("042", dataSet));
		json.put("rdt060", rdtClassification.getByClsID("060", dataSet));
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdt032", rdtClassification.getByClsID("032", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt051", rdtClassification.getByClsID("051", dataSet));
		json.put("rdt038", rdtClassification.getByClsID("038", dataSet));
		json.put("rdt030", rdtClassification.getByClsID("030", dataSet));
		json.put("rdt057", rdtClassification.getByClsID("057", dataSet));
		json.put("rdt037", rdtClassification.getByClsID("037", dataSet));
		json.put("rdt041", rdtClassification.getByClsID("041", dataSet));
		json.put("rdt053", rdtClassification.getByClsID("053", dataSet));
		json.put("rdt009", rdtClassification.getByClsID("009", dataSet));
		json.put("rdt031", rdtClassification.getByClsID("031", dataSet));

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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "transactionFlow/json; charset=UTF-8" })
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

		JSONObject transactionFlow = new JSONObject();
		JSONObject finaltransactionFlow = new JSONObject();
		
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>(); 

		JSONArray listRelatedLoanorInvestment = new JSONArray();
		JSONArray listBOTReferenceDocument = new JSONArray();
		JSONArray listRelatedDepositAccount = new JSONArray();

		try { 
			transactionFlow = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finaltransactionFlow = (JSONObject) new JSONParser().parse(objReq.get("finaltransactionFlow").toString());
			
			listRelatedLoanorInvestment = (JSONArray) new JSONParser().parse(objReq.get("listRelatedLoanorInvestment").toString());
			listBOTReferenceDocument = (JSONArray) new JSONParser().parse(objReq.get("listBOTReferenceDocument").toString());
			listRelatedDepositAccount = (JSONArray) new JSONParser().parse(objReq.get("listRelatedDepositAccount").toString());
			

			String strProcessing = "";

			String transaction_id = (String) transactionFlow.get("transaction_id");
			String data_date = (String) transactionFlow.get("data_date");
			String dept_code = (String) transactionFlow.get("dept_code");

			if (transactionFlow.get("OBJID") == null || transactionFlow.get("OBJID") == ""
					|| transactionFlow.get("OBJID").toString().isEmpty()) {

				//String transaction_id = (String) transactionFlow.get("transaction_id");
				//String data_date = (String) transactionFlow.get("data_date");

				JSONArray mdrdttransactionFlow = new JSONArray();

				mdrdttransactionFlow = rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,
						"MD_RDT_Transaction_Flow");

				if (mdrdttransactionFlow.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

        	JSONArray arrTransactionFlowService2 = rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,
						"MD_RDT_Transaction_Flow");
       		if(arrTransactionFlowService2.size() > 0) {oldValue = (Map<String, String>) rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,
						"MD_RDT_Transaction_Flow").get(0);}	

			transactionFlow.put("pcs_dte", transactionFlow.get("data_date"));
			transactionFlow.put("start_dte", transactionFlow.get("data_date"));
			transactionFlow.put("end_dte", "31/12/9999");

			if (transactionFlow.get("OBJID") != null && transactionFlow.get("OBJID") != "") {
			JSONObject objmdrdtTransactionFlowFinal = new JSONObject();
			objmdrdtTransactionFlowFinal.put("OBJID", finaltransactionFlow.get("OBJID"));
			objmdrdtTransactionFlowFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
			objmdrdtTransactionFlowFinal.put("dept_code", finaltransactionFlow.get("dept_code"));
			objmdrdtTransactionFlowFinal.put("transaction_id", finaltransactionFlow.get("transaction_id"));
			rdtTransactionFlowService.edit(objmdrdtTransactionFlowFinal, dept_code, request,"MD_Final_Transaction_Flow");
			
			objmdrdtTransactionFlowFinal.remove("OBJID");
			rdtTransactionFlowService.editByKey(objmdrdtTransactionFlowFinal, permGrp, request, "MD_Final_Related_Loan_or_Investment","transaction_id");
			rdtTransactionFlowService.editByKey(objmdrdtTransactionFlowFinal, permGrp, request, "MD_Final_BOT_Reference_Document","transaction_id");
			rdtTransactionFlowService.editByKey(objmdrdtTransactionFlowFinal, permGrp, request, "MD_Final_Related_Deposit_Account","transaction_id");
            
				strProcessing = rdtTransactionFlowService.edit(transactionFlow, dept_code, request, "MD_RDT_Transaction_Flow");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				}else {
					mode = Action.COPY;
				}
				//mode = Action.INSERT;
				strProcessing = rdtTransactionFlowService.add(transactionFlow, dept_code, request, "MD_RDT_Transaction_Flow");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Transaction Flow data.");
				return json.toString();
			}
			String sql = "";
			if (strProcessing.equals("success")) {   /*success log*/
		    	JSONArray mdrdtTransactionFlowService3 = new JSONArray();
				mdrdtTransactionFlowService3 = rdtTransactionFlowService.getByTransactionId(transaction_id, data_date,
						"MD_RDT_Transaction_Flow");
  
				newValue = (JSONObject) mdrdtTransactionFlowService3.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			} else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}

			sql = rdtTransactionFlowService.scriptDelete("MD_RDT_Related_Loan_or_Investment", " WHERE transaction_id ='"
					+ transactionFlow.get("transaction_id") + "'");
			rdtTransactionFlowService.runScriptDelete(sql, transactionFlow.get("transaction_id").toString());
			if (listRelatedLoanorInvestment.size() > 0) {
				for (int i = 0; i < listRelatedLoanorInvestment.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listRelatedLoanorInvestment.get(i).toString());
					obj.put("transaction_id", transactionFlow.get("transaction_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");
//					if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
//						strProcessing = rdtTransactionFlowService.edit(obj, permGrp, request,
//								"MD_RDT_Related_Loan_or_Investment");
//					} else {
						strProcessing = rdtTransactionFlowService.add(obj, dept_code, request, "MD_RDT_Related_Loan_or_Investment");
//					}
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Related Loan or Investment data.");
						return json.toString();
					}
				}

			} 
			sql = rdtTransactionFlowService.scriptDelete("MD_RDT_BOT_Reference_Document", " WHERE transaction_id ='"
					+ transactionFlow.get("transaction_id") + "'");
			rdtTransactionFlowService.runScriptDelete(sql, transactionFlow.get("transaction_id").toString());
			if (listBOTReferenceDocument.size() > 0) {
				for (int i = 0; i < listBOTReferenceDocument.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listBOTReferenceDocument.get(i).toString());
					obj.put("transaction_id", transactionFlow.get("transaction_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");
//					if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
//						strProcessing = rdtTransactionFlowService.edit(obj, permGrp, request,
//								"MD_RDT_BOT_Reference_Document");
//					} else {
						strProcessing = rdtTransactionFlowService.add(obj, dept_code, request,
								"MD_RDT_BOT_Reference_Document");
//					}
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error BOT Reference Document data.");
						return json.toString();
					}
				}

			} 
			sql = rdtTransactionFlowService.scriptDelete("MD_RDT_Related_Deposit_Account", " WHERE transaction_id ='"
					+ transactionFlow.get("transaction_id") + "'");
			rdtTransactionFlowService.runScriptDelete(sql, transactionFlow.get("transaction_id").toString());
			if (listRelatedDepositAccount.size() > 0) {
				for (int i = 0; i < listRelatedDepositAccount.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listRelatedDepositAccount.get(i).toString());
					obj.put("transaction_id", transactionFlow.get("transaction_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");
//					if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
//						strProcessing = rdtTransactionFlowService.edit(obj, permGrp, request, "MD_RDT_Related_Deposit_Account");
//					} else {
						strProcessing = rdtTransactionFlowService.add(obj, dept_code, request, "MD_RDT_Related_Deposit_Account");
//					}
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Related Deposit Account data.");
						return json.toString();
					}
				}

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
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String[] objIDsArray = objIds.split(",");
		String sql = "";
		int flag = 0;

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = rdtTransactionFlowService.getByOBJID(objIDsArray[i], "MD_RDT_Transaction_Flow" + "");
				if (arrayApplication.size() > 0) {
					JSONObject obj = (JSONObject) arrayApplication.get(0);

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {

						String transaction_id = (String) obj.get("transaction_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtTransactionFlowService.scriptDelete("MD_RDT_Transaction_Flow", " WHERE transaction_id ='"
//								+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtTransactionFlowService.scriptDelete("MD_RDT_Transaction_Flow"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtTransactionFlowService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtTransactionFlowService.scriptDelete("MD_RDT_Related_Loan_or_Investment", " WHERE transaction_id ='"
								+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						rdtTransactionFlowService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtTransactionFlowService.scriptDelete("MD_RDT_BOT_Reference_Document", " WHERE transaction_id ='"
								+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						rdtTransactionFlowService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtTransactionFlowService.scriptDelete("MD_RDT_Related_Deposit_Account", " WHERE transaction_id ='"
								+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						rdtTransactionFlowService.runScriptDelete(sql, objIDsArray[i]);

						

						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							return json.toJSONString();
						}
					} else {
						flag = 0;
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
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
