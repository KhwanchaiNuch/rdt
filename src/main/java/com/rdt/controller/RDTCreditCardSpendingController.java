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
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTCreditCardSpendingService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/creditcardspending")
public class RDTCreditCardSpendingController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTCreditCardSpendingService rdtCreditCardSpendingService = new RDTCreditCardSpendingService();

	private final String TABLE_NAME = "MD_RDT_Credit_Card_Spending";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "creditcardspending";
	private final String fcnCode = "Credit Card Spending";

	static Map<String, String> props;	
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtCreditCardSpending(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdCreditCardSpending";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "creditcardspending/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtCreditCardSpendingService.listCount(perm, objReq, max, request));
			json.put("data", rdtCreditCardSpendingService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			//objReq.remove("page");
			//objReq.remove("management");
			Logger.write(request, props, Action.SEARCH,objReq.toString());


		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "creditcardspending/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);		
		System.out.println("req : "+req);
		
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String currency = (String) objReq.get("currency");
		String objId = (String) objReq.get("OBJID");
		System.out.println("account_id : "+account_id);
		System.out.println("data_date : "+data_date);
		System.out.println("currency : "+currency);

		try {
			if (account_id != null && data_date != null && currency != null ) {
			JSONArray creditCardSpending = rdtCreditCardSpendingService.getByCCSPDid(account_id, data_date, currency,"MD_RDT_Credit_Card_Spending");
				if (creditCardSpending.size() > 0) {
						json.put("creditCardSpending", creditCardSpending.get(0));						
				} else {
						json.put("creditCardSpending", new JSONObject());
					}
				
				JSONArray arrFinalCreditCardSpending =  rdtCreditCardSpendingService.getByCCSPDid(account_id, data_date, currency,"MD_Final_Credit_Card_Spending");
				if (arrFinalCreditCardSpending.size() > 0) {
					json.put("finalCreditCardSpending", arrFinalCreditCardSpending.get(0));
				} else {
					json.put("finalCreditCardSpending", new JSONObject());
				}	
				
			} else {
				json.put("creditCardSpending", new JSONObject());
				json.put("finalCreditCardSpending", new JSONObject());
		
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
			
			Logger.debug("+++++++++++ REV Perm Edit ++++++++++++");
			Logger.debug("role : "+role);
			Logger.debug(maintPerm.toString());
			
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		System.out.println("json1 : "+json);
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "creditcardspending/json; charset=UTF-8" })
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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "creditcardspending/json; charset=UTF-8" })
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

		JSONObject creditCardSpending = new JSONObject();
		JSONObject finalCreditCardSpending = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		/* try { */
			creditCardSpending = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalCreditCardSpending = (JSONObject) new JSONParser().parse(objReq.get("finalCreditCardSpending").toString());
			

			String strProcessing = "";
			JSONArray mdrdtcreditCardSpending = new JSONArray();	
			
			newValue = creditCardSpending;	

			String account_id = (String) creditCardSpending.get("account_id");
			String data_date = (String) creditCardSpending.get("data_date");
			String currency = (String) creditCardSpending.get("currency");
			String dept_code = (String) creditCardSpending.get("dept_code");
			
			if (creditCardSpending.get("OBJID") == null || creditCardSpending.get("OBJID") == ""
					|| creditCardSpending.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtcreditCardSpending = new JSONArray();

				mdrdtcreditCardSpending = rdtCreditCardSpendingService.getByCCSPDid(account_id, data_date,currency,"MD_RDT_Credit_Card_Spending");

				if (mdrdtcreditCardSpending.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrCreditCardSpending = rdtCreditCardSpendingService.getByCCSPDid(account_id, data_date,currency,"MD_RDT_Credit_Card_Spending");			
			if(arrCreditCardSpending.size() > 0) {oldValue = (Map<String, String>) rdtCreditCardSpendingService.getByCCSPDid(account_id, data_date,currency,"MD_RDT_Credit_Card_Spending").get(0);}
			
			creditCardSpending.put("pcs_dte", creditCardSpending.get("data_date"));
			creditCardSpending.put("start_dte", creditCardSpending.get("data_date"));
			creditCardSpending.put("end_dte", "31/12/9999");

			if (creditCardSpending.get("OBJID") != null && creditCardSpending.get("OBJID") != "") {
				JSONObject objmdrdtCreditCardSpendingServiceFinal = new JSONObject();
				objmdrdtCreditCardSpendingServiceFinal.put("OBJID", finalCreditCardSpending.get("OBJID"));
				objmdrdtCreditCardSpendingServiceFinal.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtCreditCardSpendingServiceFinal.put("dept_code", finalCreditCardSpending.get("dept_code"));
				rdtCreditCardSpendingService.edit(objmdrdtCreditCardSpendingServiceFinal, permGrp, request,"MD_Final_Credit_Card_Spending");

				strProcessing = rdtCreditCardSpendingService.edit(creditCardSpending, dept_code, request, "MD_RDT_Credit_Card_Spending");
			} 
			else {				
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtCreditCardSpendingService.add(creditCardSpending, dept_code, request, "MD_RDT_Credit_Card_Spending");
			}								
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Credit Card Spending data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtcreditCardSpending = rdtCreditCardSpendingService.getByCCSPDid(account_id, data_date,currency,"MD_RDT_Credit_Card_Spending");
				
				newValue = (JSONObject) mdrdtcreditCardSpending.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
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
				JSONArray arrayApplication = rdtCreditCardSpendingService.getByOBJID(objIDsArray[i]);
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
						String currency = (String) obj.get("currency");
//						sql = rdtCreditCardSpendingService.scriptDelete("MD_RDT_Credit_Card_Spending", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and currency = '" + currency + "'");
						
						sql = rdtCreditCardSpendingService.scriptDelete("MD_RDT_Credit_Card_Spending"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtCreditCardSpendingService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtCreditCardSpendingService.scriptDelete("MD_RDT_Credit_Card_Spending", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and currency = '" + currency + "'");
						rdtCreditCardSpendingService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtCreditCardSpendingService.scriptDelete("MD_RDT_Credit_Card_Spending", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and currency = '" + currency + "'");
						rdtCreditCardSpendingService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtCreditCardSpendingService.scriptDelete("MD_RDT_Credit_Card_Spending", " WHERE account_id ='"
								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and currency = '" + currency + "'");
						rdtCreditCardSpendingService.runScriptDelete(sql, objIDsArray[i]);

						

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
			json.put("data", rdtCreditCardSpendingService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}	
}
