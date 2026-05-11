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
import com.rdt.service.LKFieldsConfigService;
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTCreditLineService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/creditline")
public class RDTCreditLineController {

	@Value("${paginationInq.max}")
	private String max;
	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;
	
	@Value("${paginationInq.max}")
	private String paginationMax;

	private final String fcnCode = "Credit Line";

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTCreditLineService rdtcreditLineService = new RDTCreditLineService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	private LKFieldsConfigService lKFieldsConfigService = new LKFieldsConfigService();

	static Map<String, String> props;
	
	private final String TABLE_NAME = "MD_RDT_Credit_Line";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "CREDITLINE";

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtCreditLine(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);

		return "mdCreditLine";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "creditLine/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtcreditLineService.listCount(perm, objReq, max, request));
			json.put("data", rdtcreditLineService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			json.put("lang", paginationMax);
			
			
			Logger.write(request, props, Action.SEARCH,objReq.toString());
//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "creditLine/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String credit_line_id = (String) objReq.get("credit_line_id");
		String data_date = Process.toDateSqlFormat((String) objReq.get("data_date"));
		String objId = (String) objReq.get("OBJID");

		System.out.println(objReq);
		try {
			if (credit_line_id != "" && data_date != "" && credit_line_id != null && data_date != null) {
				
				
				JSONArray creditLine = rdtcreditLineService.getByCreditLineId(credit_line_id, data_date,"MD_RDT_Credit_Line");
				
				
				if (creditLine.size() > 0) {
					
					JSONObject obj = new JSONObject();
					obj = (JSONObject) creditLine.get(0);
					
					if(obj.get("remark_1") != ""  && obj.get("remark_1") != null) {
						String remark_1 = Process.toDateDisplayFormat(obj.get("remark_1").toString());
						obj.put("closed_date", remark_1);
					}else {
						obj.put("closed_date", "");
					}
					
					json.put("creditLine", obj);
				} else {
					json.put("creditLine", new JSONObject());
				}

				
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Loan_Type");
				if(resConfig.equals("=")) {
					json.put("listCreditLineLoanType", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Loan_Type","="));
				}else if(resConfig.equals("<=")) {
					json.put("listCreditLineLoanType", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Loan_Type","<="));
				}else if(resConfig.equals(">=")) {
					json.put("listCreditLineLoanType", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Loan_Type",">="));
				}else {
					json.put("listCreditLineLoanType", rdtcreditLineService.getByCreditLineId2(credit_line_id, "","MD_RDT_Credit_Line_Loan_Type",""));
				}
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Protection");
				if(resConfig.equals("=")) {
					json.put("listCreditLineProtection", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Protection","="));
				}else if(resConfig.equals("<=")) {
					json.put("listCreditLineProtection", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Protection","<="));
				}else if(resConfig.equals(">=")) {
					json.put("listCreditLineProtection", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Credit_Line_Protection",">="));
				}else {
					json.put("listCreditLineProtection", rdtcreditLineService.getByCreditLineId2(credit_line_id, "","MD_RDT_Credit_Line_Protection",""));
				}
				//json.put("listCreditLineProtection",rdtcreditLineService.getByCreditLineId(credit_line_id, null, "MD_RDT_Credit_Line_Protection"));
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Override_or_Deviation");
				if(resConfig.equals("=")) {
					json.put("listOverrideOrDeviation", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Override_or_Deviation","="));
				}else if(resConfig.equals("<=")) {
					json.put("listOverrideOrDeviation", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Override_or_Deviation","<="));
				}else if(resConfig.equals(">=")) {
					json.put("listOverrideOrDeviation", rdtcreditLineService.getByCreditLineId2(credit_line_id, data_date,"MD_RDT_Override_or_Deviation",">="));
				}else {
					json.put("listOverrideOrDeviation", rdtcreditLineService.getByCreditLineId2(credit_line_id, "","MD_RDT_Override_or_Deviation",""));
				}
				//json.put("listOverrideOrDeviation",rdtcreditLineService.getByCreditLineId(credit_line_id, null, "MD_RDT_Override_or_Deviation"));


			} else {
				json.put("creditLine", new JSONObject());
				json.put("listCreditLineLoanType", new JSONArray());
				json.put("listCreditLineProtection", new JSONArray());
				json.put("listOverrideOrDeviation", new JSONArray());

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
			System.out.println("objId : "+objId);
			json.put("history", logService.countHistory(objId));
			
			JSONArray lkArray = lKFieldsConfigService.getLK("CREDIT LINE", data_date);
			json.put("lkFieldsConfig", lkArray);

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "creditLine/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt035", rdtClassification.getByClsID("035", dataSet));
		json.put("rdtCL10", rdtClassification.getByClsID("CL_10", dataSet));
		json.put("rdtCL11", rdtClassification.getByClsID("CL_11", dataSet));
		json.put("rdt018", rdtClassification.getByClsID("018", dataSet));
		json.put("rdt017", rdtClassification.getByClsID("017", dataSet));
		json.put("rdt020", rdtClassification.getByClsID("020", dataSet));
		json.put("rdt040", rdtClassification.getByClsID("P040_1", dataSet));
		json.put("rdt034", rdtClassification.getByClsID("034", dataSet));
		json.put("rdtGE06", rdtClassification.getByClsID("GE_06", dataSet));
		json.put("rdt045", rdtClassification.getByClsID("045", dataSet));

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
		
		if (permGrp == "") { permGrp = "GMO,TL"; }
		
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("paginationInq", max);
		JSONArray lkArray = lKFieldsConfigService.getLK("CREDIT LINE", dataSet);
		json.put("lkFieldsConfig", lkArray);
		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "creditLine/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);

		String permGrp = (String) request.getSession().getAttribute("userSection");
		String mode = Action.UPDATE;

		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		String msg = "";
		String status = Action.SUCCESS;
		
		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("objReq : "+objReq);
		json.put("status", Action.SUCCESS);
		json.put("msg", "");

		JSONObject creditLine = new JSONObject();

		JSONArray listCreditLineLoanType = new JSONArray();
		JSONArray listCreditLineProtection = new JSONArray();
	
		JSONArray listOverrideOrDeviation = new JSONArray();
		try {
			creditLine = (JSONObject) new JSONParser().parse(objReq.get("data").toString());

			listCreditLineLoanType = (JSONArray) new JSONParser()
					.parse(objReq.get("listCreditLineLoanType").toString());
			listCreditLineProtection = (JSONArray) new JSONParser()
					.parse(objReq.get("listCreditLineProtection").toString());
			listOverrideOrDeviation = (JSONArray) new JSONParser()
					.parse(objReq.get("listOverrideOrDeviation").toString());

			String strProcessing = "";

			if (creditLine.get("OBJID") == null || creditLine.get("OBJID") == ""
					|| creditLine.get("OBJID").toString().isEmpty()) {

				String credit_line_id = (String) creditLine.get("credit_line_id");
				String data_date = (String) creditLine.get("data_date");

				JSONArray mdrdtcreditLine = new JSONArray();

				mdrdtcreditLine = rdtcreditLineService.getByCreditLineId(credit_line_id, data_date,"MD_RDT_Credit_Line");
				if(mdrdtcreditLine != null) {
					if (mdrdtcreditLine.size() > 0) {
						status = Action.FAIL;
						msg = "Key fields Duplicate";
						json.put("status", status);
						json.put("msg", msg);
						return json.toString();
					}
				}
				
			}

			creditLine.put("pcs_dte", creditLine.get("data_date"));
			creditLine.put("start_dte", creditLine.get("data_date"));
			creditLine.put("end_dte", "31/12/9999");
			
			
			JSONArray mdrdtcreditLine = rdtcreditLineService.getByCreditLineId((String) creditLine.get("credit_line_id"),(String) creditLine.get("data_date"),"MD_RDT_Credit_Line");
			if (mdrdtcreditLine.size() > 0) {
				oldValue = (JSONObject) mdrdtcreditLine.get(0);
			}
			String credit_line_id = (String) objReq.get("credit_line_id");
			String data_date = Process.toDateSqlFormat((String) creditLine.get("data_date"));
			String dept_code = (String) creditLine.get("dept_code");
            //json.put("permGRP:pong:",permGrp);
            //json.put("dept_code:pong:",dept_code);
			if (creditLine.get("OBJID") != null && creditLine.get("OBJID") != "") {
				JSONObject finalcreditLine = new JSONObject();
				JSONArray arr = rdtcreditLineService.getByCreditLineId(credit_line_id, data_date,"MD_Final_Credit_Line");
				if(arr.size() > 0) {
					finalcreditLine = (JSONObject) arr.get(0);
					
					JSONObject obj = new JSONObject();
					obj.put("OBJID", finalcreditLine.get("OBJID"));
					obj.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
					obj.put("dept_code", finalcreditLine.get("dept_code"));
					obj.put("credit_line_id", finalcreditLine.get("credit_line_id"));
					
					rdtcreditLineService.editByKey(obj, permGrp, request, "MD_Final_Credit_Line","OBJID");
					obj.remove("OBJID");
					rdtcreditLineService.editByKey(obj, permGrp, request, "MD_Final_Credit_Line_Loan_Type","credit_line_id");
					rdtcreditLineService.editByKey(obj, permGrp, request, "MD_Final_Credit_Line_Protection","credit_line_id");
					rdtcreditLineService.editByKey(obj, permGrp, request, "MD_Final_Override_or_Deviation","credit_line_id");

				}
				
				strProcessing = rdtcreditLineService.edit(creditLine, dept_code, request, "MD_RDT_Credit_Line");
			} else {
				mode = Action.INSERT;
				strProcessing = rdtcreditLineService.add(creditLine, dept_code, request, "MD_RDT_Credit_Line");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error creditLine data.");
				return json.toString();
			}
			String sql = "";
			String resConfig = "";
			if(!objReq.get("mode").toString().equals("copy")) {	
				sql = rdtcreditLineService.scriptDelete("MD_RDT_Credit_Line_Loan_Type", " WHERE credit_line_id ='"
						+ creditLine.get("credit_line_id") + "'" );
				
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Loan_Type");	
				if(!resConfig.equals("")) {	
					sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
				}
				rdtcreditLineService.runScriptDelete(sql, creditLine.get("credit_line_id").toString());
			}
			if (listCreditLineLoanType.size() > 0) {
				for (int i = 0; i < listCreditLineLoanType.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listCreditLineLoanType.get(i).toString());
					obj.put("credit_line_id", creditLine.get("credit_line_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");

						strProcessing = rdtcreditLineService.add(obj, dept_code, request, "MD_RDT_Credit_Line_Loan_Type");

					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Credit Line Loan Type data.");
						return json.toString();
					}
				}

			} 
			if(!objReq.get("mode").toString().equals("copy")) {	
				sql = rdtcreditLineService.scriptDelete("MD_RDT_Credit_Line_Protection", " WHERE credit_line_id ='"
						+ creditLine.get("credit_line_id") + "'" );
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Protection");	
				if(!resConfig.equals("")) {	
					sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
				}
				rdtcreditLineService.runScriptDelete(sql, creditLine.get("credit_line_id").toString());
			}
			if (listCreditLineProtection.size() > 0) {
				for (int i = 0; i < listCreditLineProtection.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listCreditLineProtection.get(i).toString());
					obj.put("credit_line_id", creditLine.get("credit_line_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");

						strProcessing = rdtcreditLineService.add(obj, dept_code, request,
								"MD_RDT_Credit_Line_Protection");

					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Credit Line Protection data.");
						return json.toString();
					}
				}

			} 

			if(!objReq.get("mode").toString().equals("copy")) {	
				sql = rdtcreditLineService.scriptDelete("MD_RDT_Override_or_Deviation", " WHERE credit_line_id ='"
						+ creditLine.get("credit_line_id") + "'" );
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Override_or_Deviation");	
				if(!resConfig.equals("")) {	
					sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
				}
				rdtcreditLineService.runScriptDelete(sql, creditLine.get("credit_line_id").toString());
			}
			if (listOverrideOrDeviation.size() > 0) {
				for (int i = 0; i < listOverrideOrDeviation.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listOverrideOrDeviation.get(i).toString());
					obj.put("credit_line_id", creditLine.get("credit_line_id"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");

					strProcessing = rdtcreditLineService.add(obj, dept_code, request,
								"MD_RDT_Override_or_Deviation");

					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Override or Deviation data.");
						return json.toString();
					}
				}

			} 
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}
		
		
		JSONArray mdrdtCreditLineServiceArray = new JSONArray();

		if (json.get("status").equals(Action.SUCCESS)) {
			mdrdtCreditLineServiceArray = rdtcreditLineService.getByCreditLineId((String) creditLine.get("credit_line_id"),
						(String) creditLine.get("data_date"),"MD_RDT_Credit_Line");

			
			newValue = (JSONObject) mdrdtCreditLineServiceArray.get(0);
			System.out.println("newValue : "+newValue);
			System.out.println("oldValue : "+oldValue);
			Logger.write(request, newValue, oldValue, props, mode, "S");
		} else {
			Logger.write(request, newValue, oldValue, props, mode, "F");
		}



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
				JSONArray arrayApplication = rdtcreditLineService.getByOBJID(objIDsArray[i], "MD_RDT_Credit_Line" + "");
				if (arrayApplication.size() > 0) {
					JSONObject obj = (JSONObject) arrayApplication.get(0);

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {

						String credit_line_id = (String) obj.get("credit_line_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

						sql = rdtcreditLineService.scriptDelete("MD_RDT_Credit_Line"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtcreditLineService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditLineService.scriptDelete("MD_RDT_Credit_Line_Loan_Type", " WHERE credit_line_id ='"
								+ credit_line_id + "'");
						String resConfig = "";
						resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Loan_Type");	
						if(!resConfig.equals("")) {	
							sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
						}
						rdtcreditLineService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtcreditLineService.scriptDelete("MD_RDT_Credit_Line_Protection", " WHERE credit_line_id ='"
								+ credit_line_id + "'");
						resConfig = "";
						resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Credit_Line_Protection");	
						if(!resConfig.equals("")) {	
							sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
						}
						rdtcreditLineService.runScriptDelete(sql, objIDsArray[i]);


						sql = rdtcreditLineService.scriptDelete("MD_RDT_Override_or_Deviation", " WHERE credit_line_id ='"
								+ credit_line_id + "'");
						resConfig = "";
						resConfig = rdtConfigService.getConfig("MD_RDT_Credit_Line", "MD_RDT_Override_or_Deviation");	
						if(!resConfig.equals("")) {	
							sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
						}
						rdtcreditLineService.runScriptDelete(sql, objIDsArray[i]);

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

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getdatalist", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String creditLine = (String) objReq.get("creditLine");

		String dataDate = objReq.containsKey("dataDate") ? Process.toDateSqlFormat((String) objReq.get("dataDate")) : "";
		
		try {
			json.put("data", rdtcreditLineService.getDataList(creditLine,dataDate));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getdatalist2", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDataList2(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String creditLine = (String) objReq.get("creditLine");

		String dataDate = objReq.containsKey("dataDate") ? Process.toDateSqlFormat((String) objReq.get("dataDate")) : "";
		
		try {
			json.put("data", rdtcreditLineService.getDataList2(creditLine,dataDate));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
}
