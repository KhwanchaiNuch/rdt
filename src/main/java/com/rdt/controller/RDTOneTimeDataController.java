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
import com.rdt.service.RDTOneTimeDataService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/onetimedata")
public class RDTOneTimeDataController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTOneTimeDataService rdtOneTimeDataService = new RDTOneTimeDataService();

	private final String TABLE_NAME = "MD_RDT_One_Time_Data";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "onetimedata";
	private final String fcnCode = "One Time Data";
	
	static Map<String, String> props;
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtOneTimeData(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
        props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdOneTimeData";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "onetimedata/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtOneTimeDataService.listCount(perm, objReq, max, request));
			json.put("data", rdtOneTimeDataService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "onetimedata/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		String reference_id = (String) objReq.get("reference_id");
		String data_date = (String) objReq.get("data_date");
		String reference_type = (String) objReq.get("reference_type");
		String one_time_data_element = (String) objReq.get("one_time_data_element");


		String objId = (String) objReq.get("OBJID");
		
		try {
			if (reference_id != null && reference_type != null  && one_time_data_element != null ) {
				JSONArray oneTimeData = rdtOneTimeDataService.getByOtdReferenceId(reference_id, data_date,reference_type, one_time_data_element,"MD_RDT_One_Time_Data");
				if (oneTimeData.size() > 0) {
					json.put("oneTimeData", oneTimeData.get(0));	
				} else {
					json.put("oneTimeData", new JSONObject());
				}
				
				JSONArray arrFinalOneTimeData = rdtOneTimeDataService.getByOtdReferenceId(reference_id, data_date,reference_type, one_time_data_element,"MD_Final_One_Time_Data");
				if (arrFinalOneTimeData.size() > 0) {
					json.put("finalOneTimeData", arrFinalOneTimeData.get(0));
				} else {
					json.put("finalOneTimeData", new JSONObject());
				}
				
			} else {
				json.put("oneTimeData", new JSONObject());
				json.put("finalOneTimeData", new JSONObject());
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "onetimedata/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt050", rdtClassification.getByClsID("050", dataSet));
		json.put("rdt044", rdtClassification.getByClsID("044", dataSet));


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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "onetimedata/json; charset=UTF-8" })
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

		JSONObject oneTimeData = new JSONObject();
		JSONObject finalOneTimeData = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>(); 		

		try { 
			oneTimeData = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalOneTimeData = (JSONObject) new JSONParser().parse(objReq.get("finalOneTimeData").toString());

			String strProcessing = "";
			JSONArray mdrdtOneTimeData = new JSONArray();

		 	newValue = oneTimeData;

			String reference_id = (String) oneTimeData.get("reference_id");
			String reference_type = (String) oneTimeData.get("reference_type");
			String one_time_data_element = (String) oneTimeData.get("one_time_data_element");
			String data_date = (String) oneTimeData.get("data_date");
			String dept_code = (String) oneTimeData.get("dept_code");
			String objid = (String) oneTimeData.get("OBJID");
			
			if (oneTimeData.get("OBJID") == null || oneTimeData.get("OBJID") == ""
					|| oneTimeData.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtadvanceAmount = new JSONArray();
				mdrdtOneTimeData = rdtOneTimeDataService.getByOtdReferenceId(reference_id, data_date,reference_type, one_time_data_element,"MD_RDT_One_Time_Data");

				if (mdrdtOneTimeData.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
            JSONArray arrOneTimeData = rdtOneTimeDataService.getByOBJID(objid); 
            if(arrOneTimeData.size() > 0) {oldValue = (Map<String, String>) rdtOneTimeDataService.getByOBJID(objid).get(0);}	

			oneTimeData.put("pcs_dte", oneTimeData.get("data_date"));
			oneTimeData.put("start_dte", oneTimeData.get("data_date"));
			oneTimeData.put("end_dte", "31/12/9999");

			if (oneTimeData.get("OBJID") != null && oneTimeData.get("OBJID") != "") {

				JSONObject objmdrdtOneTimeDataServiceFinal = new JSONObject();
				objmdrdtOneTimeDataServiceFinal.put("OBJID", finalOneTimeData.get("OBJID"));
				objmdrdtOneTimeDataServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtOneTimeDataServiceFinal.put("dept_code", finalOneTimeData.get("dept_code"));
				rdtOneTimeDataService.edit(objmdrdtOneTimeDataServiceFinal, permGrp, request,"MD_Final_One_Time_Data");


				strProcessing = rdtOneTimeDataService.edit(oneTimeData, dept_code, request, "MD_RDT_One_Time_Data");
			} else {
				 if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				 }else {
					mode = Action.COPY;
				 }
				strProcessing = rdtOneTimeDataService.add(oneTimeData, dept_code, request, "MD_RDT_One_Time_Data");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error One Time Data data.");
				return json.toString();
			}
			//String sql = "";

		    if (json.get("status").equals(Action.SUCCESS)) {
		    	JSONArray mdrdtOneTimeData2 = new JSONArray();
				mdrdtOneTimeData2 = rdtOneTimeDataService.getByOtdReferenceId(reference_id, data_date,reference_type, one_time_data_element,"MD_RDT_One_Time_Data");
  
				newValue = (JSONObject) mdrdtOneTimeData2.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}		
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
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
				JSONArray arrayApplication = rdtOneTimeDataService.getByOBJID(objIDsArray[i]);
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
						String reference_type = (String) obj.get("reference_type");
						String one_time_data_element = (String) obj.get("one_time_data_element");

//						sql = rdtOneTimeDataService.scriptDelete("MD_RDT_One_Time_Data", " WHERE reference_id ='"
//								+ reference_id + "'" + "and reference_type = '" + reference_type + "'" + "and one_time_data_element = '" + one_time_data_element + "'");
						
						sql = rdtOneTimeDataService.scriptDelete("MD_RDT_One_Time_Data"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtOneTimeDataService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtOneTimeDataService.scriptDelete("MD_RDT_One_Time_Data", " WHERE reference_id ='"
								+ reference_id + "'" + "and reference_type = '" + reference_type + "'" + "and one_time_data_element = '" + one_time_data_element + "'");
						rdtOneTimeDataService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtOneTimeDataService.scriptDelete("MD_RDT_One_Time_Data", " WHERE reference_id ='"
								+ reference_id + "'" + "and reference_type = '" + reference_type + "'" + "and one_time_data_element = '" + one_time_data_element + "'");
						rdtOneTimeDataService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtOneTimeDataService.scriptDelete("MD_RDT_One_Time_Data", " WHERE reference_id ='"
								+ reference_id + "'" + "and reference_type = '" + reference_type + "'" + "and one_time_data_element = '" + one_time_data_element + "'");
						rdtOneTimeDataService.runScriptDelete(sql, objIDsArray[i]);

						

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
			json.put("data", rdtOneTimeDataService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	
}
