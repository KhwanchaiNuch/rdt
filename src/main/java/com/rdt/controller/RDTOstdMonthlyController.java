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
import com.rdt.service.RDTOstdMonthlyService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;
import com.rdt.service.LKFieldsConfigService;

@Controller
@RequestMapping(value = "/maintenance/crd/outstandingmonthly")
public class RDTOstdMonthlyController {

	@Value("${paginationInq.max}")
	private String max;
	//@Value("${jdbc.schema.rdt}")
	//private String DB_NAME;

	//private final String fcnCode = "Outstanding Monthly";

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTOstdMonthlyService rdtOstdMonthlyService = new RDTOstdMonthlyService();
	private LKFieldsConfigService lKFieldsConfigService = new LKFieldsConfigService();
	private final String TABLE_NAME = "MD_RDT_Outstanding_Monthly";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "OUTSTANDINGMONTHLY";
	private final String fcnCode = "Outstanding Monthly";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}") private String DB_NAME;	

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtOstdMonthly(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdOstdMonthly";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "ostdMonthly/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtOstdMonthlyService.listCount(perm, objReq, max, request));
			json.put("data", rdtOstdMonthlyService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "ostdMonthly/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String account_id = (String) objReq.get("account_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		String account_status = (String) objReq.get("account_status");


		try {
			if (account_id != "" && data_date != "" && account_id != null && data_date != null) {
				JSONArray ostdMonthly = rdtOstdMonthlyService.getByAccountId(account_id, data_date,
						"MD_RDT_Outstanding_Monthly",account_status);
				if (ostdMonthly.size() > 0) {
					json.put("ostdMonthly", ostdMonthly.get(0));
				} else {
					json.put("ostdMonthly", new JSONObject());
				}

				JSONArray arrFinalOstdMonthly = rdtOstdMonthlyService.getByAccountId(account_id, data_date,
						"MD_Final_Outstanding_Monthly",null);
				if (arrFinalOstdMonthly.size() > 0) {
					json.put("finalOutstaningMonthly", arrFinalOstdMonthly.get(0));
				} else {
					json.put("finalOutstaningMonthly", new JSONObject());
				}
				//json.put("listExpectedCreditLossDetail", rdtOstdMonthlyService.getByTransactionId(account_id, data_date,"MD_RDT_Expected_Credit_Loss_Detail"));
				 

			} else {
				json.put("ostdMonthly", new JSONObject());
				json.put("finalOutstaningMonthly", new JSONObject());
				//json.put("listExpectedCreditLossDetail", new JSONArray());
				  
				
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
			
			
			JSONArray lkArray = lKFieldsConfigService.getLK("OUTSTANDING MONTHLY", data_date);
			json.put("lkFieldsConfig", lkArray);

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "ostdMonthly/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt006", rdtClassification.getByClsID("006", dataSet));
		json.put("rdt007", rdtClassification.getByClsID("007", dataSet));
		json.put("rdt019", rdtClassification.getByClsID("019", dataSet));	
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdt042", rdtClassification.getByClsID("042", dataSet));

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
		
		JSONArray lkArray = lKFieldsConfigService.getLK("OUTSTANDING MONTHLY", dataSet);
		json.put("lkFieldsConfig", lkArray);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "ostdMonthly/json; charset=UTF-8" })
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

		JSONObject ostdMonthly = new JSONObject();
		JSONObject finalOutstaningMonthly = new JSONObject();	
		//JSONArray listExpectedCreditLossDetail = new JSONArray();
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();  

		try { 
			ostdMonthly = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalOutstaningMonthly = (JSONObject) new JSONParser().parse(objReq.get("finalOutstaningMonthly").toString());
			//listExpectedCreditLossDetail = (JSONArray) new JSONParser().parse(objReq.get("listExpectedCreditLossDetail").toString());
		 	 
			String strProcessing = "";
			JSONArray mdrdtostdDaily = new JSONArray();

			newValue = ostdMonthly;

			String account_id = (String) ostdMonthly.get("account_id");
			String data_date = (String) ostdMonthly.get("data_date");
			String dept_code = (String) ostdMonthly.get("dept_code");
			String account_status = (String) ostdMonthly.get("account_status");

			if (ostdMonthly.get("OBJID") == null || ostdMonthly.get("OBJID") == ""
					|| ostdMonthly.get("OBJID").toString().isEmpty()) {

				//String account_id = (String) ostdMonthly.get("account_id");
				//String data_date = (String) ostdMonthly.get("data_date");

				JSONArray mdrdtostdMonthly = new JSONArray();

				mdrdtostdMonthly = rdtOstdMonthlyService.getByAccountId(account_id, data_date,
						"MD_RDT_Outstanding_Monthly",account_status);

				if (mdrdtostdMonthly.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrostdMonthly = rdtOstdMonthlyService.getByAccountId(account_id, data_date,"MD_RDT_Outstanding_Monthly",null); 
            if(arrostdMonthly.size() > 0) {oldValue = (Map<String, String>) rdtOstdMonthlyService.getByAccountId(account_id, data_date,"MD_RDT_Outstanding_Monthly",null).get(0);}	

			ostdMonthly.put("pcs_dte", ostdMonthly.get("data_date"));
			ostdMonthly.put("start_dte", ostdMonthly.get("data_date"));
			ostdMonthly.put("end_dte", "31/12/9999");

			if (ostdMonthly.get("OBJID") != null && ostdMonthly.get("OBJID") != "") {

				JSONObject objmdrdtOstdMonthlyServiceFinal = new JSONObject();
				objmdrdtOstdMonthlyServiceFinal.put("OBJID", finalOutstaningMonthly.get("OBJID"));
				objmdrdtOstdMonthlyServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtOstdMonthlyServiceFinal.put("dept_code", finalOutstaningMonthly.get("dept_code"));
				rdtOstdMonthlyService.edit(objmdrdtOstdMonthlyServiceFinal, permGrp, request,"MD_Final_Outstanding_Monthly");
                strProcessing = "success";
				strProcessing = rdtOstdMonthlyService.edit(ostdMonthly, dept_code, request, "MD_RDT_Outstanding_Monthly");
			} else {

				 if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				 }else {
					mode = Action.COPY;
				 }
                strProcessing = "success";
				strProcessing = rdtOstdMonthlyService.add(ostdMonthly, dept_code, request, "MD_RDT_Outstanding_Monthly");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Outstanding Monthly data.");
				return json.toString();
			}
			//String sql = "";
			
		    if (json.get("status").equals(Action.SUCCESS)) {
		    	JSONArray mdrdtostdMonthly2 = new JSONArray();
				mdrdtostdMonthly2 = rdtOstdMonthlyService.getByAccountId(account_id, data_date,
						"MD_RDT_Outstanding_Monthly",null);
  
				newValue = (JSONObject) mdrdtostdMonthly2.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			} else {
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
				JSONArray arrayApplication = rdtOstdMonthlyService.getByOBJID(objIDsArray[i], "MD_RDT_Outstanding_Monthly" + "");
				if (arrayApplication.size() > 0) {
					JSONObject obj = (JSONObject) arrayApplication.get(0);

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {

						String account_id = (String) obj.get("account_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtOstdMonthlyService.scriptDelete("MD_RDT_Outstanding_Monthly", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtOstdMonthlyService.scriptDelete("MD_RDT_Outstanding_Monthly"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtOstdMonthlyService.runScriptDelete(sql, objIDsArray[i]);

						//sql = rdtOstdMonthlyService.scriptDelete("MD_RDT_Related_Loan_or_Investment", " WHERE transaction_id ='"
						//		+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						//rdtOstdMonthlyService.runScriptDelete(sql, objIDsArray[i]);

						//sql = rdtOstdMonthlyService.scriptDelete("MD_RDT_BOT_Reference_Document", " WHERE transaction_id ='"
						//		+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						//rdtOstdMonthlyService.runScriptDelete(sql, objIDsArray[i]);

						//sql = rdtOstdMonthlyService.scriptDelete("MD_RDT_Related_Deposit_Account", " WHERE transaction_id ='"
						//		+ transaction_id + "'" + "and data_date = '" + data_date + "'");
						//rdtOstdMonthlyService.runScriptDelete(sql, objIDsArray[i]);

						

						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
							//Logger.write(request, newValue, oldValue, props, mode,"S");
						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							//Logger.write(request, newValue, oldValue, props, mode,"F");
							return json.toJSONString();
						}
					} else {
						flag = 0;
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						//Logger.write(request, newValue, oldValue, props, mode,"F");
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
