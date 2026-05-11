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
import com.rdt.service.RDTCreditLineService;
import com.rdt.service.RDTOverrideOrDeviationService;
import com.rdt.service.RDTCreditLineService;

import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/overrideordeviation")
public class RDTOverrideOrDeviationController {

	@Value("${paginationInq.max}")private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();	
	private RDTOverrideOrDeviationService rdtOverrideOrDeviationService = new RDTOverrideOrDeviationService();	
	private RDTCreditLineService rdtcreditLineService = new RDTCreditLineService();

	private final String TABLE_NAME = "MD_RDT_Override_or_Deviation";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "overrideordeviation";
	private final String fcnCode = "OVERRIDE OR DEVIATION";

	static Map<String, String> props;
	
	@Value("${jdbc.schema.rdt}")private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtOverrideOrDeviation(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdOverrideOrDeviation";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "overrideordeviation/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtOverrideOrDeviationService.listCount(perm, objReq, max, request));
			json.put("data", rdtOverrideOrDeviationService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			//objReq.remove("page");
			//objReq.remove("management");
			Logger.write(request, props, Action.SEARCH,objReq.toString());

//			Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "overrideordeviation/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();	
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String credit_line_id = (String) objReq.get("credit_line_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		
		try {
			if (credit_line_id != "" && data_date != "" && credit_line_id != null && data_date != null) {
				JSONArray OverrideOrDeviation = rdtOverrideOrDeviationService.getByOverrideOrDeviationId(credit_line_id, data_date, "MD_RDT_Override_or_Deviation");
				if (OverrideOrDeviation.size() > 0) {
					json.put("OverrideOrDeviation", OverrideOrDeviation.get(0));
				} else {
					json.put("OverrideOrDeviation", new JSONObject());
				}

				JSONArray arrFinalOverrideOrDeviation =  rdtOverrideOrDeviationService.getByOverrideOrDeviationId(credit_line_id, data_date, "MD_Final_Override_or_Deviation");
				if (arrFinalOverrideOrDeviation.size() > 0) {
					json.put("finalOverrideOrDeviation", arrFinalOverrideOrDeviation.get(0));
				} else {
					json.put("finalOverrideOrDeviation", new JSONObject());
				}			 

			} else {
				json.put("OverrideOrDeviation", new JSONObject());
				json.put("finalOverrideOrDeviation", new JSONObject());
				//json.put("listExpectedCreditLossDetail", new JSONArray());				  
				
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
		return json.toJSONString();
	}	


	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "overrideordeviation/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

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

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "overrideordeviation/json; charset=UTF-8" })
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

		JSONObject OverrideOrDeviation = new JSONObject();
		JSONObject finalOverrideOrDeviation = new JSONObject();

				
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();


		try { 
			OverrideOrDeviation = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalOverrideOrDeviation = (JSONObject) new JSONParser().parse(objReq.get("finalOverrideOrDeviation").toString());
		
			String strProcessing = "";
			JSONArray mdrdtOverrideOrDeviation = new JSONArray();	
			
			newValue = OverrideOrDeviation;	
			
			String credit_line_id = (String) OverrideOrDeviation.get("credit_line_id");
			String data_date = (String) OverrideOrDeviation.get("data_date");
			String dept_code = (String) OverrideOrDeviation.get("dept_code");
			
			if (OverrideOrDeviation.get("OBJID") == null || OverrideOrDeviation.get("OBJID") == ""
					|| OverrideOrDeviation.get("OBJID").toString().isEmpty()) {
				//JSONArray mdrdtInterestReference = new JSONArray();

				mdrdtOverrideOrDeviation = rdtOverrideOrDeviationService.getByOverrideOrDeviationId(credit_line_id, data_date,"MD_RDT_Override_or_Deviation");

				if (mdrdtOverrideOrDeviation.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			
			JSONArray arrOverrideOrDeviation = rdtOverrideOrDeviationService.getByOverrideOrDeviationId(credit_line_id, data_date,"MD_RDT_Override_or_Deviation");			
			if(arrOverrideOrDeviation.size() > 0) {oldValue = (Map<String, String>) rdtOverrideOrDeviationService.getByOverrideOrDeviationId(credit_line_id, data_date,"MD_RDT_Override_or_Deviation").get(0);}

			OverrideOrDeviation.put("pcs_dte", OverrideOrDeviation.get("data_date"));
			OverrideOrDeviation.put("start_dte", OverrideOrDeviation.get("data_date"));
			OverrideOrDeviation.put("end_dte", "31/12/9999");

			if (OverrideOrDeviation.get("OBJID") != null && OverrideOrDeviation.get("OBJID") != "") {

				JSONObject objOverrideOrDeviationServiceFinal = new JSONObject();				
				objOverrideOrDeviationServiceFinal.put("OBJID", finalOverrideOrDeviation.get("OBJID"));
				objOverrideOrDeviationServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objOverrideOrDeviationServiceFinal.put("dept_code", finalOverrideOrDeviation.get("dept_code"));
				rdtOverrideOrDeviationService.edit(objOverrideOrDeviationServiceFinal, dept_code, request,"MD_Final_Override_or_Deviation");
				
				strProcessing = rdtOverrideOrDeviationService.edit(OverrideOrDeviation, dept_code, request, "MD_RDT_Override_or_Deviation");
			} 
			else {				
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtOverrideOrDeviationService.add(OverrideOrDeviation, dept_code, request, "MD_RDT_Override_or_Deviation");
			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Override or Deviation data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtOverrideOrDeviation = rdtOverrideOrDeviationService.getByOverrideOrDeviationId(credit_line_id, data_date,"MD_RDT_Override_or_Deviation");
				
				newValue = (JSONObject) mdrdtOverrideOrDeviation.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}				
		
		} 
		catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "overrideordeviation/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtOverrideOrDeviationService.getByOBJID(objIDsArray[i], "MD_RDT_Override_or_Deviation" + "");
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

						String credit_line_id = (String) obj.get("credit_line_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtOverrideOrDeviationService.scriptDelete("MD_RDT_Override_or_Deviation", " WHERE credit_line_id ='"
//								+ credit_line_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtOverrideOrDeviationService.scriptDelete("MD_RDT_Override_or_Deviation"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtOverrideOrDeviationService.runScriptDelete(sql, objIDsArray[i]);

						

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
			json.put("data", rdtOverrideOrDeviationService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}				
		return json.toJSONString();

	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getdatalistCreditline", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDataListCreditline(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String creditLine = (String) objReq.get("creditLine");
		try {
			json.put("data", rdtcreditLineService.getDataList(creditLine,""));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}	
	
}
