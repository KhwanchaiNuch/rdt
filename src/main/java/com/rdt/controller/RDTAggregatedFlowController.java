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
import com.rdt.service.RDTAggregatedFlowService;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/aggregatedflow")
public class RDTAggregatedFlowController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTAggregatedFlowService rdtAggregatedFlowService = new RDTAggregatedFlowService();

	private final String TABLE_NAME = "MD_RDT_Aggregated_Flow";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "aggregatedflow";	
	private final String fcnCode = "Aggregated Flow";
	static Map<String, String> props; 
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtAggregatedFlow(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdAggregatedFlow";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "aggregatedflow/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtAggregatedFlowService.listCount(perm, objReq, max, request));
			json.put("data", rdtAggregatedFlowService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "aggregatedflow/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("objReq : "+objReq);
		String account_id = (String) objReq.get("account_id");
		String data_date = (String) objReq.get("data_date");
		String movement_type = (String) objReq.get("movement_type");
		String objId = (String) objReq.get("OBJID");
		System.out.println("account_id : "+account_id);
		System.out.println("data_date : "+data_date);
		System.out.println("movement_type : "+movement_type);
		try {
				if (account_id != null && data_date != null  && movement_type != null) {
				JSONArray aggregatedFlow = rdtAggregatedFlowService.getByAgfAccountId(account_id, data_date, movement_type,"MD_RDT_Aggregated_Flow");
				
				if (aggregatedFlow.size() > 0) {
					json.put("aggregatedFlow", aggregatedFlow.get(0));					
				} else {
					json.put("aggregatedFlow", new JSONObject());
				}
				JSONArray arrFinalAggregatedFlow =  rdtAggregatedFlowService.getByAgfAccountId(account_id, data_date, movement_type, "MD_Final_Aggregated_Flow");
				if (arrFinalAggregatedFlow.size() > 0) {
					json.put("finalAggregatedFlow", arrFinalAggregatedFlow.get(0));
				} else {
					json.put("finalAggregatedFlow", new JSONObject());
				}												
			} else {
				json.put("aggregatedFlow", new JSONObject());
				json.put("finalAggregatedFlow", new JSONObject());

				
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "aggregatedflow/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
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

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "aggregatedflow/json; charset=UTF-8" })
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

		JSONObject aggregatedFlow = new JSONObject();
		JSONObject finalAggregatedFlow = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			aggregatedFlow = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalAggregatedFlow = (JSONObject) new JSONParser().parse(objReq.get("finalAggregatedFlow").toString());

			String strProcessing = "";
			JSONArray mdrdtAggregatedFlow = new JSONArray();
			
			newValue = aggregatedFlow;

			String account_id = (String) aggregatedFlow.get("account_id");
			String data_date = (String) aggregatedFlow.get("data_date");
			String movement_type = (String) aggregatedFlow.get("movement_type");
			String dept_code = (String) aggregatedFlow.get("dept_code");
			String objid = (String) aggregatedFlow.get("OBJID");
			
			if (aggregatedFlow.get("OBJID") == null || aggregatedFlow.get("OBJID") == ""
					|| aggregatedFlow.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtexpectedCreditLossDetails = new JSONArray();

				mdrdtAggregatedFlow = rdtAggregatedFlowService.getByAgfAccountId(account_id, data_date,movement_type,"MD_RDT_Aggregated_Flow");

				if (mdrdtAggregatedFlow.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrAggregatedFlow = rdtAggregatedFlowService.getByAgfAccountId(account_id, data_date,movement_type,"MD_RDT_Aggregated_Flow");
			if(arrAggregatedFlow.size() > 0) {oldValue = (Map<String, String>) rdtAggregatedFlowService.getByAgfAccountId(account_id, data_date,movement_type,"MD_RDT_Aggregated_Flow").get(0);}

			aggregatedFlow.put("pcs_dte", aggregatedFlow.get("data_date"));
			aggregatedFlow.put("start_dte", aggregatedFlow.get("data_date"));
			aggregatedFlow.put("end_dte", "31/12/9999");

			if (aggregatedFlow.get("OBJID") != null && aggregatedFlow.get("OBJID") != "") {

				JSONObject objAggregatedFlowServiceFinal = new JSONObject();				
				objAggregatedFlowServiceFinal.put("OBJID", finalAggregatedFlow.get("OBJID"));
				objAggregatedFlowServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objAggregatedFlowServiceFinal.put("dept_code", finalAggregatedFlow.get("dept_code"));
				rdtAggregatedFlowService.edit(objAggregatedFlowServiceFinal, permGrp, request,"MD_Final_Aggregated_Flow");
				
				strProcessing = rdtAggregatedFlowService.edit(aggregatedFlow, dept_code, request, "MD_RDT_Aggregated_Flow");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtAggregatedFlowService.add(aggregatedFlow, dept_code, request, "MD_RDT_Aggregated_Flow");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Aggregated Flow data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtAggregatedFlow = rdtAggregatedFlowService.getByAgfAccountId(account_id, data_date,movement_type,"MD_RDT_Aggregated_Flow");
				
				newValue = (JSONObject) mdrdtAggregatedFlow.get(0);
				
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
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "aggregatedflow/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtAggregatedFlowService.getByOBJID(objIDsArray[i]);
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
						String movement_type = (String) obj.get("movement_type");
//						sql = rdtAggregatedFlowService.scriptDelete("MD_RDT_Aggregated_Flow", " WHERE account_id ='"
//								+ account_id + "'" + "and data_date = '" + data_date + "'" + "and movement_type = '" + movement_type + "'");
						
						sql = rdtAggregatedFlowService.scriptDelete("MD_RDT_Aggregated_Flow"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtAggregatedFlowService.runScriptDelete(sql, objIDsArray[i]);

		
						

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
			json.put("data", rdtAggregatedFlowService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}

	
}
