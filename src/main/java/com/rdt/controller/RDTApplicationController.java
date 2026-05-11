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

import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.Action;
import com.rdt.service.FinalJuristicCounterpartyService;
import com.rdt.service.RDTJuristicCounterpartyService;
import com.rdt.service.RDTOrdinaryCounterpartyService;
import com.rdt.service.RDTPersonalLoanProfileService;
import com.rdt.service.RDTRelationshipToReporter;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.RDTApplicationService;
import com.rdt.service.RDTBusinessLoanProfileService;
import com.rdt.service.LogService;

@Controller
@RequestMapping(value = "/maintenance/crd")
public class RDTApplicationController {

	@Value("${paginationInq.max}")
	private String max;
	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTApplicationService rdtApplicationService = new RDTApplicationService();

	private final String TABLE_NAME = "MD_RDT_Application";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "APPLICATION";	
	private final String fcnCode = "APPLICATION";
	
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "/application", method = RequestMethod.GET)
	public String mdrdtApplication(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception { // props
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);																											// =
//		Process.setProperties(DB_NAME, TABLE_NAME, req);
		return "mdApplication";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/application/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "Credit Account");

		try {
			json.put("range", rdtApplicationService.listCount(perm, objReq, max, request));
			json.put("data", rdtApplicationService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/application/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String application_id = (String) objReq.get("application_id");
		String data_date = (String) objReq.get("data_date");
		String objId = (String) objReq.get("OBJID");
		
		try {
			if (application_id != "" && data_date != "" && application_id != null && data_date != null) {
				JSONArray arrApplication = rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application");
				if (arrApplication.size() > 0) {
					json.put("application", arrApplication.get(0));
				} else {
					json.put("application", new JSONObject());
				}
				JSONArray arrFinalApplication = rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_Final_Application");
				if (arrFinalApplication.size() > 0) {
					json.put("finalApplication", arrFinalApplication.get(0));
				} else {
					json.put("finalApplication", new JSONObject());
				}
				JSONArray arrApplicationCustomer = rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Customer");
				if (arrApplicationCustomer.size() > 0) {
					json.put("applicationCustomer", arrApplicationCustomer.get(0));
				} else {
					json.put("applicationCustomer", new JSONObject());
				}

				json.put("listApplicationPurpose", rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Purpose"));
				json.put("listApplicationLendingBusiness", rdtApplicationService.getByApplicationId(application_id,
						data_date, "MD_RDT_Application_Lending_Business"));
				json.put("listApplicationLoanType", rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Loan_Type"));
				json.put("listApplicationStatus", rdtApplicationService.getByApplicationId(application_id, data_date,
						"MD_RDT_Application_Status"));

			} else {
				json.put("application", new JSONObject());
				json.put("finalApplication", new JSONObject());
				json.put("applicationCustomer", new JSONObject());

				json.put("listApplicationPurpose", new JSONArray());
				json.put("listApplicationLendingBusiness", new JSONArray());
				json.put("listApplicationLoanType", new JSONArray());
				json.put("listApplicationStatus", new JSONArray());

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
	@RequestMapping(value = "/application/getList", method = RequestMethod.GET, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdtAPP08", rdtClassification.getByClsID("APP_08", dataSet));
		json.put("rdt035", rdtClassification.getByClsID("035", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt005", rdtClassification.getByClsID("005", dataSet));
		json.put("rdt010", rdtClassification.getByClsID("010", dataSet));
		json.put("rdt040", rdtClassification.getByClsID("P040_2", dataSet));
		json.put("rdt003", rdtClassification.getByClsID("003", dataSet));
		json.put("rdtAPPS09", rdtClassification.getByClsID("APPS_09", dataSet));

		String deptCode = (String) req.getSession().getAttribute("userSection");
		System.out.println("++++++deptCode++++++");
		System.out.println(deptCode);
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
		;
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/application/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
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

		JSONObject application = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>(); 

		JSONObject applicationCustomer = new JSONObject();
		JSONObject finalApplication = new JSONObject();
		JSONArray listApplicationPurpose = new JSONArray();
		JSONArray listApplicationLendingBusiness = new JSONArray();
		JSONArray listApplicationLoanType = new JSONArray();
		JSONArray listApplicationStatus = new JSONArray();
		/* try { */
		application = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
		finalApplication = (JSONObject) new JSONParser().parse(objReq.get("finalApplication").toString());
		applicationCustomer = (JSONObject) new JSONParser().parse(objReq.get("applicationCustomer").toString());
		listApplicationPurpose = (JSONArray) new JSONParser().parse(objReq.get("listApplicationPurpose").toString());
		listApplicationLendingBusiness = (JSONArray) new JSONParser()
				.parse(objReq.get("listApplicationLendingBusiness").toString());
		listApplicationLoanType = (JSONArray) new JSONParser().parse(objReq.get("listApplicationLoanType").toString());
		listApplicationStatus = (JSONArray) new JSONParser().parse(objReq.get("listApplicationStatus").toString());

		String strProcessing = "";
		String application_id = (String) application.get("application_id");
		String data_date = (String) application.get("data_date");

		if (application.get("OBJID") == null || application.get("OBJID") == ""
				|| application.get("OBJID").toString().isEmpty()) {



			JSONArray mdrdtApplication = new JSONArray();

			mdrdtApplication = rdtApplicationService.getByApplicationId(application_id, data_date,
					"MD_RDT_Application");

			if (mdrdtApplication.size() > 0) {
				status = Action.FAIL;
				msg = "Key fields Duplicate";
				json.put("status", status);
				json.put("msg", msg);
				return json.toString();
			}
		}

        JSONArray arrapplication2 = rdtApplicationService.getByApplicationId(application_id, data_date,"MD_RDT_Application");
        if(arrapplication2.size() > 0) {oldValue = (Map<String, String>) rdtApplicationService.getByApplicationId(application_id, data_date,"MD_RDT_Application").get(0);}	

		application.put("pcs_dte", application.get("data_date"));
		application.put("start_dte", application.get("data_date"));
		application.put("end_dte", "31/12/9999");

		if (application.get("OBJID") != null && application.get("OBJID") != "") {
			JSONObject objmdrdtJuristicCounterpartyServiceFinal = new JSONObject();
			objmdrdtJuristicCounterpartyServiceFinal.put("OBJID", finalApplication.get("OBJID"));
			objmdrdtJuristicCounterpartyServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
			objmdrdtJuristicCounterpartyServiceFinal.put("dept_code", finalApplication.get("dept_code"));
			objmdrdtJuristicCounterpartyServiceFinal.put("application_id", finalApplication.get("application_id"));
			rdtApplicationService.edit(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Application");
			
			objmdrdtJuristicCounterpartyServiceFinal.remove("OBJID");
			rdtApplicationService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request, "MD_Final_Application_Customer","application_id");
			rdtApplicationService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request, "MD_Final_Application_Purpose","application_id");
			rdtApplicationService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request, "MD_Final_Application_Lending_Business","application_id");
			rdtApplicationService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request, "MD_Final_Application_Loan_Type","application_id");
			rdtApplicationService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request, "MD_Final_Application_Status","application_id");

			strProcessing = rdtApplicationService.edit(application, permGrp, request, "MD_RDT_Application");
		} else {
			    if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				}else {
					mode = Action.COPY;
				}
			//mode = Action.INSERT;
			strProcessing = rdtApplicationService.add(application, permGrp, request, "MD_RDT_Application");

		}
		if (!strProcessing.equals("success")) {
			json.put("status", Action.FAIL);
			json.put("msg", "An error Application data.");
			return json.toString();
		}
		String sql = "";
		if (strProcessing.equals("success")) {   /*1*/

		    	JSONArray mdrdtapplication3 = new JSONArray();
				mdrdtapplication3 = rdtApplicationService.getByApplicationId(application_id, data_date,"MD_RDT_Application");
  
				newValue = (JSONObject) mdrdtapplication3.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");


			if (applicationCustomer != null) {
				applicationCustomer.put("application_id", application.get("application_id"));
				applicationCustomer.put("pcs_dte", applicationCustomer.get("data_date"));
				applicationCustomer.put("start_dte", applicationCustomer.get("data_date"));
				applicationCustomer.put("end_dte", "31/12/9999");
				if (applicationCustomer.get("OBJID") != null && applicationCustomer.get("OBJID") != "") {
					strProcessing = rdtApplicationService.edit(applicationCustomer, permGrp, request,
							"MD_RDT_Application_Customer");
				} else {
					strProcessing = rdtApplicationService.add(applicationCustomer, permGrp, request,
							"MD_RDT_Application_Customer");
				}
			}

			if (listApplicationPurpose.size() > 0) {
				for (int i = 0; i < listApplicationPurpose.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listApplicationPurpose.get(i).toString());
					obj.put("application_id", application.get("application_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");
					if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
						strProcessing = rdtApplicationService.edit(obj, permGrp, request, "MD_RDT_Application_Purpose");
					} else {
						strProcessing = rdtApplicationService.add(obj, permGrp, request, "MD_RDT_Application_Purpose");
					}
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Application Purpose data.");
						return json.toString();
					}
				}

			} else {
				String data_date1 = Process.toDateSqlFormat((String) application.get("data_date"));
				sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Purpose", " WHERE application_id ='"
						+ application.get("application_id") + "'" + "and data_date = '" + data_date1 + "'");
				rdtApplicationService.runScriptDelete(sql, application.get("application_id").toString());
			}

			if (listApplicationLendingBusiness.size() > 0) {
				for (int i = 0; i < listApplicationLendingBusiness.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listApplicationLendingBusiness.get(i).toString());
					obj.put("application_id", application.get("application_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");
					if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
						strProcessing = rdtApplicationService.edit(obj, permGrp, request,
								"MD_RDT_Application_Lending_Business");
					} else {
						strProcessing = rdtApplicationService.add(obj, permGrp, request,
								"MD_RDT_Application_Lending_Business");
					}
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Application Lending Business data.");
						return json.toString();
					}
				}

			} else {
				String data_date1 = Process.toDateSqlFormat((String) application.get("data_date"));
				sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Lending_Business",
						" WHERE application_id ='" + application.get("application_id") + "'" + "and data_date = '"
								+ data_date1 + "'");
				rdtApplicationService.runScriptDelete(sql, application.get("application_id").toString());
			}

			if (listApplicationLoanType.size() > 0) {
				for (int i = 0; i < listApplicationLoanType.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listApplicationLoanType.get(i).toString());
					obj.put("application_id", application.get("application_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");
					if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
						strProcessing = rdtApplicationService.edit(obj, permGrp, request,
								"MD_RDT_Application_Loan_Type");
					} else {
						strProcessing = rdtApplicationService.add(obj, permGrp, request,
								"MD_RDT_Application_Loan_Type");
					}
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Application Loan Type data.");
						return json.toString();
					}
				}

			} else {
				String data_date1 = Process.toDateSqlFormat((String) application.get("data_date"));
				sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Loan_Type", " WHERE application_id ='"
						+ application.get("application_id") + "'" + "and data_date = '" + data_date1 + "'");
				rdtApplicationService.runScriptDelete(sql, application.get("application_id").toString());
			}

			if (listApplicationStatus.size() > 0) {
				for (int i = 0; i < listApplicationStatus.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listApplicationStatus.get(i).toString());
					obj.put("application_id", application.get("application_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");
					if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
						strProcessing = rdtApplicationService.edit(obj, permGrp, request, "MD_RDT_Application_Status");
					} else {
						strProcessing = rdtApplicationService.add(obj, permGrp, request, "MD_RDT_Application_Status");
					}
					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Application Status data.");
						return json.toString();
					}
				}

			} else {
				String data_date1 = Process.toDateSqlFormat((String) application.get("data_date"));
				sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Status", " WHERE application_id ='"
						+ application.get("application_id") + "'" + "and data_date = '" + data_date1 + "'");
				rdtApplicationService.runScriptDelete(sql, application.get("application_id").toString());
			}
		} /*1*/  else { 
			Logger.write(request, newValue, oldValue, props, mode,"F");
		}
//		} catch (Exception ex) {
//			json.put("status", Action.FAIL);
//			json.put("msg", "Please try again");
//			return json.toString();
//		}

//		if (json.get("status").equals(Action.SUCCESS)) {
////		Logger.write(request, newValue, oldValue, props, mode);
//		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/application/remove", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtApplicationService.getByOBJID(objIDsArray[i], "MD_RDT_Application");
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

						String application_id = (String) obj.get("application_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtApplicationService.scriptDelete("MD_RDT_Application", " WHERE application_id ='"
//								+ application_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtApplicationService.scriptDelete("MD_RDT_Application"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtApplicationService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Customer",
								" WHERE application_id ='" + application_id + "'" + "and data_date = '" + data_date
										+ "'");
						rdtApplicationService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Purpose",
								" WHERE application_id ='" + application_id + "'");
						rdtApplicationService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Lending_Business",
								" WHERE application_id ='" + application_id + "'");
						rdtApplicationService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Loan_Type",
								" WHERE application_id ='" + application_id + "'");
						rdtApplicationService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtApplicationService.scriptDelete("MD_RDT_Application_Status", " WHERE application_id ='"
								+ application_id + "'");
						rdtApplicationService.runScriptDelete(sql, objIDsArray[i]);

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
	@RequestMapping(value = "/application/getdatalist", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String data = (String) objReq.get("data");
		try {
			json.put("data", rdtApplicationService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
}
