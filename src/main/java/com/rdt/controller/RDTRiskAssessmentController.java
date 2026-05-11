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
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRiskAssessmentService;

import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/riskassessment")
public class RDTRiskAssessmentController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRiskAssessmentService rdtRiskAssessmentService = new RDTRiskAssessmentService();

	private final String TABLE_NAME = "MD_RDT_Risk_Assessment";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "riskassessment";	
	private final String fcnCode = "Risk Assessment";
	static Map<String, String> props; 
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtRiskAssessment(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdRiskAssessment";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "riskassessment/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtRiskAssessmentService.listCount(perm, objReq, max, request));
			json.put("data", rdtRiskAssessmentService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "riskassessment/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		String reference_id = (String) objReq.get("reference_id");
		String reference_type = (String) objReq.get("reference_type");
		String risk_measurement = (String) objReq.get("risk_measurement");
		String risk_assessment_date = (String) objReq.get("risk_assessment_date");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		String model_reference = (String) objReq.get("model_reference");
		
		try {
			if (reference_id != null && reference_type != null && risk_measurement != null && risk_assessment_date != null) {
				JSONArray riskAssessment = rdtRiskAssessmentService.getByRskReferenceId(reference_id, reference_type, risk_measurement, risk_assessment_date,"MD_RDT_Risk_Assessment",data_date,model_reference);
				if (riskAssessment.size() > 0) {
					json.put("riskAssessment", riskAssessment.get(0));	
				} else {
					json.put("riskAssessment", new JSONObject());
				}
				JSONArray arrFinalRiskAssessment =  rdtRiskAssessmentService.getByRskReferenceId(reference_id, reference_type, risk_measurement, risk_assessment_date,"MD_Final_Risk_Assessment",data_date,model_reference);
				if (arrFinalRiskAssessment.size() > 0) {
					json.put("finalRiskAssessment", arrFinalRiskAssessment.get(0));
				} else {
					json.put("finalRiskAssessment", new JSONObject());
				}
			} else {
				json.put("riskAssessment", new JSONObject());
				json.put("finalRiskAssessment", new JSONObject());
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "riskassessment/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt050", rdtClassification.getByClsID("050", dataSet));
		json.put("rdt054", rdtClassification.getByClsID("054", dataSet));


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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "riskassessment/json; charset=UTF-8" })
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

		JSONObject riskAssessment = new JSONObject();
		JSONObject finalRiskAssessment = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		//try { 
			riskAssessment = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalRiskAssessment = (JSONObject) new JSONParser().parse(objReq.get("finalRiskAssessment").toString());

			String strProcessing = "";
			JSONArray mdrdtRiskAssessment = new JSONArray();
			
			newValue = riskAssessment;

			String reference_id = (String) riskAssessment.get("reference_id");
			String reference_type = (String) riskAssessment.get("reference_type");
			String risk_measurement = (String) riskAssessment.get("risk_measurement");
			String risk_assessment_date = (String) riskAssessment.get("risk_assessment_date");
			String dept_code = (String) riskAssessment.get("dept_code");
			String objid = (String) riskAssessment.get("OBJID");
			String data_date = (String) riskAssessment.get("data_date");
			String model_reference = (String) riskAssessment.get("model_reference");
			
			if (riskAssessment.get("OBJID") == null || riskAssessment.get("OBJID") == ""
					|| riskAssessment.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtriskAssessment = new JSONArray();

				mdrdtRiskAssessment = rdtRiskAssessmentService.getByRskReferenceId(reference_id,reference_type,risk_measurement ,risk_assessment_date,"MD_RDT_Risk_Assessment",data_date,model_reference);

				if (mdrdtRiskAssessment.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrRiskAssessment = rdtRiskAssessmentService.getByOBJID(objid);
 			if(arrRiskAssessment.size() > 0) {oldValue = (Map<String, String>) rdtRiskAssessmentService.getByOBJID(objid).get(0);}

			riskAssessment.put("pcs_dte", riskAssessment.get("data_date"));
			riskAssessment.put("start_dte", riskAssessment.get("data_date"));
			riskAssessment.put("end_dte", "31/12/9999");

			if (riskAssessment.get("OBJID") != null && riskAssessment.get("OBJID") != "") {

				JSONObject objRiskAssessmentServiceFinal = new JSONObject();				
				objRiskAssessmentServiceFinal.put("OBJID", finalRiskAssessment.get("OBJID"));
				objRiskAssessmentServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objRiskAssessmentServiceFinal.put("dept_code", finalRiskAssessment.get("dept_code"));
				rdtRiskAssessmentService.edit(objRiskAssessmentServiceFinal, permGrp, request,"MD_Final_Risk_Assessment");

				strProcessing = rdtRiskAssessmentService.edit(riskAssessment, dept_code, request, "MD_RDT_Risk_Assessment");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtRiskAssessmentService.add(riskAssessment, dept_code, request, "MD_RDT_Risk_Assessment");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Risk Assessment data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtRiskAssessment = rdtRiskAssessmentService.getByRskReferenceId(reference_id,reference_type,risk_measurement ,risk_assessment_date,"MD_RDT_Risk_Assessment",data_date,model_reference);
				
				newValue = (JSONObject) mdrdtRiskAssessment.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}	
			
//		} catch (Exception ex) {
//			json.put("status", Action.FAIL);
//			json.put("msg", "Please try again");
//			return json.toString();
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
				JSONArray arrayApplication = rdtRiskAssessmentService.getByOBJID(objIDsArray[i]);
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

						String reference_id = (String) obj.get("reference_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtRiskAssessmentService.scriptDelete("MD_RDT_Risk_Assessment", " WHERE reference_id ='"
//								+ reference_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtRiskAssessmentService.scriptDelete("MD_RDT_Risk_Assessment"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtRiskAssessmentService.runScriptDelete(sql, objIDsArray[i]);

						/*sql = rdtRiskAssessmentService.scriptDelete("MD_RDT_Risk_Assessment", " WHERE reference_id ='"
								+ reference_id + "'" + "and data_date = '" + data_date + "'");
						rdtRiskAssessmentService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtRiskAssessmentService.scriptDelete("MD_RDT_Risk_Assessment", " WHERE reference_id ='"
								+ reference_id + "'" + "and data_date = '" + data_date + "'");
						rdtRiskAssessmentService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtRiskAssessmentService.scriptDelete("MD_RDT_Risk_Assessment", " WHERE reference_id ='"
								+ reference_id + "'" + "and data_date = '" + data_date + "'");
						rdtRiskAssessmentService.runScriptDelete(sql, objIDsArray[i]);*/

						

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
			json.put("data", rdtRiskAssessmentService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	
}
