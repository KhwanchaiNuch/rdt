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
import com.rdt.service.BankingAgentTransactionService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTGuarantororEndorserService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;
 

@Controller
public class BankingAgentTransactionController {

	@Value("${paginationInq.max}")
	private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private BankingAgentTransactionService bankingAgentTransactionService = new BankingAgentTransactionService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();

	private final String fcnCode = "Banking Agent Transaction";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;

	@RequestMapping(value = "/businesspartner/bpn/bat", method = RequestMethod.GET)
	public String mdFinal(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
 		
 		props = Process.setProperties(DB_NAME, "MD_Final_Banking_Agent_Transaction", "FINAL", "businesspartner",
				"BAT", req);
		return "mdFinalBankingAgentTransaction";
	}
	@RequestMapping(value = "/maintenance/bpn/bat", method = RequestMethod.GET)
	public String mdMaintenance(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
 		props = Process.setProperties(DB_NAME, "MD_RDT_Banking_Agent_Transaction", "MAINTENANCE", "BPN",
				"BankingAgentTransaction", req);
		return "mdRDTBankingAgentTransaction";
	}
	

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/maintenance/bpn/bat/search", method = RequestMethod.POST, produces = { "guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		if(objReq.get("pageType").toString().equals("maintenance")) {
			props = Process.setProperties(DB_NAME, "MD_RDT_Banking_Agent_Transaction", "MAINTENANCE", "BPN",
					"BankingAgentTransaction", request);
		}else {
			props = Process.setProperties(DB_NAME, "MD_Final_Banking_Agent_Transaction", "FINAL", "businesspartner",
					"BAT", request);
		}
		
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", bankingAgentTransactionService.listCount(perm, objReq, max, request));
			json.put("data", bankingAgentTransactionService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/maintenance/bpn/bat/detail", method = RequestMethod.POST, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		String counterparty_identification = (String) objReq.get("counterparty_identification");
		try {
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
			param.put("entity_group", "BAT");
			Boolean lockState =  roleService.getLockState(param);
			json.put("lockState", lockState);
			
			
			JSONArray data = new JSONArray();
			data = bankingAgentTransactionService.getData(counterparty_identification, data_date,"MD_RDT_Banking_Agent_Transaction");
			if(data.size() > 0) {
				json.put("dataMaintenance", data.get(0));
			}
			
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/maintenance/bpn/bat/getList", method = RequestMethod.GET, produces = { "guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
        
        json.put("rdt035",rdtClassification.getByClsID("P035", dataSet)); 
        json.put("rdt015",rdtClassification.getByClsID("015", dataSet)); 
        json.put("rdt022",rdtClassification.getByClsID("022", dataSet)); 
        json.put("rdt020",rdtClassification.getByClsID("020", dataSet));
        json.put("rdt068",rdtClassification.getByClsID("068", dataSet)); 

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
	
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"BAT","Q"));

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/maintenance/bpn/bat/processing", method = RequestMethod.POST, produces = {
			"guarantororEndorser/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, "MD_RDT_Banking_Agent_Transaction", "MAINTENANCE", "BPN",
				"BankingAgentTransaction", request);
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

		JSONObject obj = new JSONObject();

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		try {
			obj = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			newValue = obj;
			
			String counterparty_identification = (String) obj.get("counterparty_identification");
			String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));
			
			JSONArray dataOldValue = new JSONArray();
			dataOldValue = bankingAgentTransactionService.getData(counterparty_identification, data_date,"MD_RDT_Banking_Agent_Transaction");
			if (dataOldValue.size() > 0) {
				oldValue = (Map<String, String>) dataOldValue.get(0);
			}
			if (obj.get("OBJID") == null || obj.get("OBJID") == ""
					|| obj.get("OBJID").toString().isEmpty()) {

				
				JSONArray data = new JSONArray();
				data = bankingAgentTransactionService.getData(counterparty_identification, data_date,"MD_RDT_Banking_Agent_Transaction");
				if (data.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			String strProcessing = "";

			obj.put("pcs_dte", obj.get("data_date"));
			obj.put("start_dte", obj.get("data_date"));
			obj.put("end_dte", "31/12/9999");
			
			
			

			if (obj.get("OBJID") != null && obj.get("OBJID") != "") {

				strProcessing = bankingAgentTransactionService.edit(obj, obj.get("dept_code").toString(),request,"MD_RDT_Banking_Agent_Transaction");
			} else {

				if (objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				} else {
					mode = Action.COPY;
				}
				strProcessing = bankingAgentTransactionService.add(obj, obj.get("dept_code").toString(), request,"MD_RDT_Banking_Agent_Transaction");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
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
	@RequestMapping(value = "/maintenance/bpn/bat/remove", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String remove(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = Process.getUserRole();
		String mode = Action.DELETE;
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String pageType = (String) objReq.get("pageType");
		String[] objIDsArray = objIds.split(",");
		String sql = "";
		int flag = 0;

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = new JSONArray();
				if(pageType.equals("maintenance")) {
					arrayApplication  = bankingAgentTransactionService.getByOBJID(objIDsArray[i],
						"MD_RDT_Banking_Agent_Transaction" + "");
				}else {
					arrayApplication  = bankingAgentTransactionService.getByOBJID(objIDsArray[i],
							"MD_Final_Banking_Agent_Transaction" + "");
				}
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
						if(pageType.equals("maintenance")) {
							sql = bankingAgentTransactionService.scriptDelete("MD_RDT_Banking_Agent_Transaction"," WHERE OBJID ='" + objIDsArray[i] + "'");	
						}else {
							sql = bankingAgentTransactionService.scriptDelete("MD_Final_Banking_Agent_Transaction"," WHERE OBJID ='" + objIDsArray[i] + "'");	

						}
							flag = bankingAgentTransactionService.runScriptDelete(sql, objIDsArray[i]);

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
