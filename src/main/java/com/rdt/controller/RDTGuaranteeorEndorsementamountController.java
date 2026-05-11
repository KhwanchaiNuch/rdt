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
import com.rdt.service.RDTGuaranteeorEndorsementamountService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;
 

@Controller
@RequestMapping(value = "/maintenance/crd/guaranteeorendorsementamount")
public class RDTGuaranteeorEndorsementamountController {

	@Value("${paginationInq.max}")
	private String max;
	//@Value("${jdbc.schema.rdt}")
	//private String DB_NAME;

	//private final String fcnCode = "GUARANTEE OR ENDORSEMENT AMOUNT";   

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTGuaranteeorEndorsementamountService rdtGuaranteeorEndorsementamountService = new RDTGuaranteeorEndorsementamountService();
	
	private final String TABLE_NAME = "MD_RDT_Guarantee_or_Endorsement_Amount";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "GUARANTEEORENDORSEMENTAMOUNT";
	private final String fcnCode = "GUARANTEE OR ENDORSEMENT AMOUNT";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtGuarantororEndorser(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
 		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdGuaranteeorEndorsementamount";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "guaranteeorEndorsementamount/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtGuaranteeorEndorsementamountService.listCount(perm, objReq, max, request));
			json.put("data", rdtGuaranteeorEndorsementamountService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "guaranteeorEndorsementamount/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String pledge_or_endorsement_id = (String) objReq.get("pledge_or_endorsement_id");
		String guarantor_or_endorser_group_id = (String) objReq.get("guarantor_or_endorser_group_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID"); 

		try {
			if (pledge_or_endorsement_id != "" && data_date != "" && pledge_or_endorsement_id != null && data_date != null) {
				JSONArray guaranteeorEndorsementamount = rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id,guarantor_or_endorser_group_id, data_date,
						"MD_RDT_Guarantee_or_Endorsement_Amount","=");
				if (guaranteeorEndorsementamount.size() > 0) {
					json.put("guaranteeorEndorsementamount", guaranteeorEndorsementamount.get(0));
				} else {
					json.put("guaranteeorEndorsementamount", new JSONObject());
				}

				JSONArray arrFinalguaranteeorEndorsementamount = rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id,guarantor_or_endorser_group_id, data_date,
						"MD_Final_Guarantee_or_Endorsement_Amount","=");
				if (arrFinalguaranteeorEndorsementamount.size() > 0) {
					json.put("finalguaranteeorEndorsementamount", arrFinalguaranteeorEndorsementamount.get(0));
				} else {
					json.put("finalguaranteeorEndorsementamount", new JSONObject());
				}				
			 

			} else {
				json.put("guaranteeorEndorsementamount", new JSONObject());
				json.put("finalguaranteeorEndorsementamount", new JSONObject());				  
				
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

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "guaranteeorEndorsementamount/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
        
        json.put("rdt034",rdtClassification.getByClsID("034", dataSet));
        json.put("rdtGEA_07",rdtClassification.getByClsID("GEA_07", dataSet));
          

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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "guaranteeorEndorsementamount/json; charset=UTF-8" })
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

		JSONObject guaranteeorEndorsementamount = new JSONObject();
		JSONObject finalguaranteeorEndorsementamount = new JSONObject();
		//JSONArray listExpectedCreditLossDetail = new JSONArray();
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();  

		try { 
			guaranteeorEndorsementamount = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalguaranteeorEndorsementamount = (JSONObject) new JSONParser().parse(objReq.get("finalguaranteeorEndorsementamount").toString());
			//listExpectedCreditLossDetail = (JSONArray) new JSONParser().parse(objReq.get("listExpectedCreditLossDetail").toString());
		 	 
			String strProcessing = "";

			newValue = guaranteeorEndorsementamount;

			String pledge_or_endorsement_id = (String) guaranteeorEndorsementamount.get("pledge_or_endorsement_id");
			String guarantor_or_endorser_group_id = (String)  guaranteeorEndorsementamount.get("guarantor_or_endorser_group_id");
			String data_date = (String) guaranteeorEndorsementamount.get("data_date");
			String debt_code = (String) guaranteeorEndorsementamount.get("dept_code");
			
			if (guaranteeorEndorsementamount.get("OBJID") == null || guaranteeorEndorsementamount.get("OBJID") == ""
					|| guaranteeorEndorsementamount.get("OBJID").toString().isEmpty()) {


				JSONArray mdrdtguaranteeorEndorsementamount = new JSONArray();

				mdrdtguaranteeorEndorsementamount = rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id,guarantor_or_endorser_group_id, data_date,
						"MD_RDT_Guarantee_or_Endorsement_Amount","=");

				if (mdrdtguaranteeorEndorsementamount.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

            JSONArray arrguaranteeorEndorsementamount = rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id,guarantor_or_endorser_group_id, data_date,"MD_RDT_Guarantee_or_Endorsement_Amount","=");
            if(arrguaranteeorEndorsementamount.size() > 0) {oldValue = (Map<String, String>) rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id,guarantor_or_endorser_group_id, data_date,"MD_RDT_Guarantee_or_Endorsement_Amount","=").get(0);}	

			guaranteeorEndorsementamount.put("pcs_dte", guaranteeorEndorsementamount.get("data_date"));
			guaranteeorEndorsementamount.put("start_dte", guaranteeorEndorsementamount.get("data_date"));
			guaranteeorEndorsementamount.put("end_dte", "31/12/9999");

			if (guaranteeorEndorsementamount.get("OBJID") != null && guaranteeorEndorsementamount.get("OBJID") != "") {
				JSONObject objmdrdtGuaranteeorEndorsementamountService = new JSONObject();
				objmdrdtGuaranteeorEndorsementamountService.put("OBJID", finalguaranteeorEndorsementamount.get("OBJID"));
				objmdrdtGuaranteeorEndorsementamountService.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtGuaranteeorEndorsementamountService.put("dept_code", finalguaranteeorEndorsementamount.get("dept_code"));
				rdtGuaranteeorEndorsementamountService.edit(objmdrdtGuaranteeorEndorsementamountService, permGrp, request,"MD_Final_Guarantee_or_Endorsement_Amount");

				strProcessing = rdtGuaranteeorEndorsementamountService.edit(guaranteeorEndorsementamount, debt_code, request, "MD_RDT_Guarantee_or_Endorsement_Amount");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				 }else {
					mode = Action.COPY;
				 }
				strProcessing = rdtGuaranteeorEndorsementamountService.add(guaranteeorEndorsementamount, debt_code, request, "MD_RDT_Guarantee_or_Endorsement_Amount");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Outstanding Monthly data.");
				return json.toString();
			}
			String sql = "";

 		    if (json.get("status").equals(Action.SUCCESS)) {
		    	JSONArray mdrdtGuaranteeorEndorsementamountService2 = new JSONArray();
				mdrdtGuaranteeorEndorsementamountService2 = rdtGuaranteeorEndorsementamountService.getByGroupId(pledge_or_endorsement_id,guarantor_or_endorser_group_id, data_date,"MD_RDT_Guarantee_or_Endorsement_Amount","="); 
  
				newValue = (JSONObject) mdrdtGuaranteeorEndorsementamountService2.get(0);
				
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
				JSONArray arrayApplication = rdtGuaranteeorEndorsementamountService.getByOBJID(objIDsArray[i], "MD_RDT_Guarantee_or_Endorsement_Amount" + "");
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

						String pledge_or_endorsement_id = (String) obj.get("pledge_or_endorsement_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtGuaranteeorEndorsementamountService.scriptDelete("MD_RDT_Guarantee_or_Endorsement_Amount", " WHERE pledge_or_endorsement_id ='"
//								+ pledge_or_endorsement_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtGuaranteeorEndorsementamountService.scriptDelete("MD_RDT_Guarantee_or_Endorsement_Amount"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtGuaranteeorEndorsementamountService.runScriptDelete(sql, objIDsArray[i]);

						//sql = rdtGuaranteeorEndorsementamountService.scriptDelete("MD_RDT_Related_Loan_or_Investment", " WHERE transaction_id ='"
						//		+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						//rdtGuaranteeorEndorsementamountService.runScriptDelete(sql, objIDsArray[i]);

						//sql = rdtGuaranteeorEndorsementamountService.scriptDelete("MD_RDT_BOT_Reference_Document", " WHERE transaction_id ='"
						//		+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						//rdtGuaranteeorEndorsementamountService.runScriptDelete(sql, objIDsArray[i]);

						//sql = rdtGuaranteeorEndorsementamountService.scriptDelete("MD_RDT_Related_Deposit_Account", " WHERE transaction_id ='"
						//		+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						//rdtGuaranteeorEndorsementamountService.runScriptDelete(sql, objIDsArray[i]);

						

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
