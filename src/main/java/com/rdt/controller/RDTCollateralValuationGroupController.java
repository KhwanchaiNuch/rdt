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
import com.rdt.service.RDTCollateralValuationGroupService;
import com.rdt.service.RDTCollateralService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/collateralvaluationgroup")
public class RDTCollateralValuationGroupController {
	
	@Value("${paginationInq.max}") private String max;

	
	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();	
	private RDTCollateralValuationGroupService rdtCollateralValuationGroupService = new RDTCollateralValuationGroupService();	
	private RDTCollateralService rdtCollateralService = new RDTCollateralService();	
	
	private final String TABLE_NAME = "MD_RDT_Collateral_Valuation_Group";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "collateralvaluationgroup";	
	private final String fcnCode = "Collateral Valuation Group";	
	
	static Map<String, String> props;
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtCollateralValuationGroup(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdCollateralValuationGroup";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "collateralvaluationgroup/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtCollateralValuationGroupService.listCount(perm, objReq, max, request));
			json.put("data", rdtCollateralValuationGroupService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "collateralvaluationgroup/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();	
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String valuation_group_id = (String) objReq.get("valuation_group_id");
		String collateral_id = (String) objReq.get("collateral_id");
		
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		
		try {
			
			if (valuation_group_id != "" && data_date != "" && valuation_group_id != null && data_date != null) {
				JSONArray collateralValuationGroup = rdtCollateralValuationGroupService.getByCollateralValuationGroupId(valuation_group_id, data_date, "MD_RDT_Collateral_Valuation_Group",collateral_id,"=");
				if (collateralValuationGroup.size() > 0) {
					json.put("collateralValuationGroup", collateralValuationGroup.get(0));
				} else {
					json.put("collateralValuationGroup", new JSONObject());
				}

				JSONArray arrFinalCollateralValuationGroup =  rdtCollateralValuationGroupService.getByCollateralValuationGroupId(valuation_group_id, data_date, "MD_Final_Collateral_Valuation_Group",collateral_id,"=");
				if (arrFinalCollateralValuationGroup.size() > 0) {
					json.put("finalCollateralValuationGroup", arrFinalCollateralValuationGroup.get(0));
				} else {
					json.put("finalCollateralValuationGroup", new JSONObject());
				}			 

			} else {
				json.put("collateralValuationGroup", new JSONObject());
				json.put("finalCollateralValuationGroup", new JSONObject());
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "collateralvaluationgroup/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		//json.put("rdt042", rdtClassification.getByClsID("042", dataSet));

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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "collateralvaluationgroup/json; charset=UTF-8" })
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

		JSONObject collateralValuationGroup = new JSONObject();
		JSONObject finalCollateralValuationGroup = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			collateralValuationGroup = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalCollateralValuationGroup = (JSONObject) new JSONParser().parse(objReq.get("finalCollateralValuationGroup").toString());
			
			String strProcessing = "";
			JSONArray mdrdtCollateralValuationGroup = new JSONArray();	

			newValue = collateralValuationGroup;	
			
			String valuation_group_id = (String) collateralValuationGroup.get("valuation_group_id");
			String collateral_id = (String) collateralValuationGroup.get("collateral_id");
			String data_date = (String) collateralValuationGroup.get("data_date");
			String dept_code = (String) collateralValuationGroup.get("dept_code");
			String objid = (String) collateralValuationGroup.get("OBJID");
			
			if (collateralValuationGroup.get("OBJID") == null || collateralValuationGroup.get("OBJID") == ""
					|| collateralValuationGroup.get("OBJID").toString().isEmpty()) {

				//JSONArray mdrdtPledgeValuationGroup = new JSONArray();

				mdrdtCollateralValuationGroup = rdtCollateralValuationGroupService.getByCollateralValuationGroupId(valuation_group_id, data_date,"MD_RDT_Collateral_Valuation_Group",collateral_id,"=");

				if (mdrdtCollateralValuationGroup.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			
			//JSONArray arrPledgeValuationGroup = rdtPledgeValuationGroupService.getByPledgeValuationGroupId(pledge_valuation_id, data_date,"MD_RDT_Pledge_Valuation_Group");		
			//if(arrPledgeValuationGroup.size() > 0) {oldValue = (Map<String, String>) rdtPledgeValuationGroupService.getByPledgeValuationGroupId(pledge_valuation_id, data_date,"MD_RDT_Pledge_Valuation_Group").get(0);}
			JSONArray arrCollateralValuationGroup = rdtCollateralValuationGroupService.getByOBJID(objid, "MD_RDT_Collateral_Valuation_Group");		
			if(arrCollateralValuationGroup.size() > 0) {oldValue = (Map<String, String>) rdtCollateralValuationGroupService.getByOBJID(objid, "MD_RDT_Collateral_Valuation_Group").get(0);}

			collateralValuationGroup.put("pcs_dte", collateralValuationGroup.get("data_date"));
			collateralValuationGroup.put("start_dte", collateralValuationGroup.get("data_date"));
			collateralValuationGroup.put("end_dte", "31/12/9999");

			if (collateralValuationGroup.get("OBJID") != null && collateralValuationGroup.get("OBJID") != "") {
				JSONObject objmdrdtPledgeValuationGroupServiceFinal = new JSONObject();
				objmdrdtPledgeValuationGroupServiceFinal.put("OBJID", finalCollateralValuationGroup.get("OBJID"));
				objmdrdtPledgeValuationGroupServiceFinal.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtPledgeValuationGroupServiceFinal.put("dept_code", finalCollateralValuationGroup.get("dept_code"));
				rdtCollateralValuationGroupService.edit(objmdrdtPledgeValuationGroupServiceFinal, permGrp, request,"MD_Final_Collateral_Valuation_Group");

				strProcessing = rdtCollateralValuationGroupService.edit(collateralValuationGroup, dept_code, request, "MD_RDT_Collateral_Valuation_Group");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
				mode = Action.INSERT;
				}else {
					mode = Action.COPY;					
				}				
				strProcessing = rdtCollateralValuationGroupService.add(collateralValuationGroup, dept_code, request, "MD_RDT_Collateral_Valuation_Group");
			}			
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Pledge Valuation Group data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtCollateralValuationGroup = rdtCollateralValuationGroupService.getByCollateralValuationGroupId(valuation_group_id, data_date,"MD_RDT_Collateral_Valuation_Group",collateral_id,"=");
				
				newValue = (JSONObject) mdrdtCollateralValuationGroup.get(0);
				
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
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "collateralvaluationgroup/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtCollateralValuationGroupService.getByOBJID(objIDsArray[i], "MD_RDT_Collateral_Valuation_Group" + "");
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

						String pledge_valuation_id = (String) obj.get("pledge_valuation_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtCollateralValuationGroupService.scriptDelete("MD_RDT_Collateral_Valuation_Group", " WHERE valuation_group_id ='"
//								+ pledge_valuation_id + "'" + "and data_date = '" + data_date + "'");
						sql = rdtCollateralValuationGroupService.scriptDelete("MD_RDT_Collateral_Valuation_Group"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtCollateralValuationGroupService.runScriptDelete(sql, objIDsArray[i]);

						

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
			json.put("data", rdtCollateralValuationGroupService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getdatalistCollateral", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDataListCollateral(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String collateral = (String) objReq.get("collateral");
		try {
			json.put("data", rdtCollateralService.getDataList(collateral));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}	
	
}
