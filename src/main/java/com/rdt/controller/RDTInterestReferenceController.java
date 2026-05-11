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
import com.rdt.service.RDTInterestReferenceService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/interestreference")
public class RDTInterestReferenceController {

	@Value("${paginationInq.max}")private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();	
	private RDTInterestReferenceService rdtInterestReferenceService = new RDTInterestReferenceService();	

	private final String TABLE_NAME = "MD_RDT_Interest_Reference";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "interestreference";
	private final String fcnCode = "Interest Reference";

	static Map<String, String> props;
	
	@Value("${jdbc.schema.rdt}")private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtInterestReference(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdInterestReference";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "interestReference/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtInterestReferenceService.listCount(perm, objReq, max, request));
			json.put("data", rdtInterestReferenceService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "interestReference/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();	
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String reference_rate_id = (String) objReq.get("reference_rate_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		String freq = (String) objReq.get("freq");

		
		
		try {
			if (reference_rate_id != "" && data_date != "" && reference_rate_id != null && data_date != null) {
				JSONArray InterestReference = rdtInterestReferenceService.getByInterestReferenceId(reference_rate_id, data_date, "MD_RDT_Interest_Reference",freq);
				if (InterestReference.size() > 0) {
					json.put("InterestReference", InterestReference.get(0));
				} else {
					json.put("InterestReference", new JSONObject());
				}

				JSONArray arrFinalInterestReference =  rdtInterestReferenceService.getByInterestReferenceId(reference_rate_id, data_date, "MD_Final_Interest_Reference",freq);
				if (arrFinalInterestReference.size() > 0) {
					json.put("finalInterestReference", arrFinalInterestReference.get(0));
				} else {
					json.put("finalInterestReference", new JSONObject());
				}			 

			} else {
				json.put("InterestReference", new JSONObject());
				json.put("finalInterestReference", new JSONObject());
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "interestReference/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt037", rdtClassification.getByClsID("037", dataSet));
		json.put("rdt059", rdtClassification.getByClsID("059", dataSet));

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
		//if (permGrp == "") { permGrp = "GMO,TL"; }
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "interestReference/json; charset=UTF-8" })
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

		JSONObject InterestReference = new JSONObject();
		JSONObject finalInterestReference = new JSONObject();

				
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();


		try { 
			InterestReference = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalInterestReference = (JSONObject) new JSONParser().parse(objReq.get("finalInterestReference").toString());
		
			String strProcessing = "";
			JSONArray mdrdtInterestReference = new JSONArray();	
			
			newValue = InterestReference;	
			
			String reference_rate_id = (String) InterestReference.get("reference_rate_id");
			String data_date = (String) InterestReference.get("data_date");
			String dept_code = (String) InterestReference.get("dept_code");
			String freq = (String) InterestReference.get("freq");
			
			if (InterestReference.get("OBJID") == null || InterestReference.get("OBJID") == ""
					|| InterestReference.get("OBJID").toString().isEmpty()) {
				//JSONArray mdrdtInterestReference = new JSONArray();

				mdrdtInterestReference = rdtInterestReferenceService.getByInterestReferenceId(reference_rate_id, data_date,"MD_RDT_Interest_Reference",freq);

				if (mdrdtInterestReference.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			
			JSONArray arrInterestReference = rdtInterestReferenceService.getByInterestReferenceId(reference_rate_id, data_date,"MD_RDT_Interest_Reference",freq);			
			if(arrInterestReference.size() > 0) {oldValue = (Map<String, String>) rdtInterestReferenceService.getByInterestReferenceId(reference_rate_id, data_date,"MD_RDT_Interest_Reference",freq).get(0);}

			InterestReference.put("pcs_dte", InterestReference.get("data_date"));
			InterestReference.put("start_dte", InterestReference.get("data_date"));
			InterestReference.put("end_dte", "31/12/9999");

			if (InterestReference.get("OBJID") != null && InterestReference.get("OBJID") != "") {

				JSONObject objInterestReferenceServiceFinal = new JSONObject();				
				objInterestReferenceServiceFinal.put("OBJID", finalInterestReference.get("OBJID"));
				objInterestReferenceServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objInterestReferenceServiceFinal.put("dept_code", finalInterestReference.get("dept_code"));
				rdtInterestReferenceService.edit(objInterestReferenceServiceFinal, permGrp, request,"MD_Final_Interest_Reference");
				
				strProcessing = rdtInterestReferenceService.edit(InterestReference, permGrp, request, "MD_RDT_Interest_Reference");
			} 
			else {				
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtInterestReferenceService.add(InterestReference, dept_code, request, "MD_RDT_Interest_Reference");
			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Interest Reference data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtInterestReference = rdtInterestReferenceService.getByInterestReferenceId(reference_rate_id, data_date,"MD_RDT_Interest_Reference",freq);
				
				newValue = (JSONObject) mdrdtInterestReference.get(0);
				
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
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "interestReference/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtInterestReferenceService.getByOBJID(objIDsArray[i], "MD_RDT_Interest_Reference" + "");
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

						String reference_rate_id = (String) obj.get("reference_rate_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtInterestReferenceService.scriptDelete("MD_RDT_Interest_Reference", " WHERE reference_rate_id ='"
//								+ reference_rate_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtInterestReferenceService.scriptDelete("MD_RDT_Interest_Reference"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtInterestReferenceService.runScriptDelete(sql, objIDsArray[i]);

						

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
			json.put("data", rdtInterestReferenceService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
}
