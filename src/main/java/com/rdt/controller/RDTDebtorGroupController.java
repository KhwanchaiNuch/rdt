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

import com.rdt.service.RDTPersonalLoanProfileService;
import com.rdt.service.RDTRelationshipToReporter;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTCounterpartyDebtorGroupService;
import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;
import com.rdt.service.RDTDebtorGroupService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.RDTBusinessLoanProfileService;

@Controller
@RequestMapping(value = "/maintenance/ctp/debtorgroup")
public class RDTDebtorGroupController {
	@Value("${paginationInq.max}")
	private String max;
	private RoleTableService roleService = new RoleTableService();
	private RDTDebtorGroupService mdrdtDebtorGroupService = new RDTDebtorGroupService();
	private RDTCounterpartyDebtorGroupService mdrdtCounterpartyDebtorGroupService = new RDTCounterpartyDebtorGroupService();

	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String fcnCode = "DEBTOR GROUP";
	private final String TABLE_NAME = "MD_RDT_Debtor_Group";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "ctp";
	private final String MENU = "debtorgroup";
	static Map<String, String> props;
	@Value("${jdbc.schema.rdt}") private String DB_NAME;


	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtDebtorGroupServiceManagement(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req); 
		return "mdDebtorGroup";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dg/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", mdrdtDebtorGroupService.listCount(perm, objReq, max, request));
			json.put("data", mdrdtDebtorGroupService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/dg/detail", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String debtor_group_id = (String) objReq.get("debtor_group_id");
		String pcs_dte = (String) objReq.get("pcs_dte");

		System.out.println("debtor_group_id : " + debtor_group_id);
		System.out.println("pcs_dte : " + pcs_dte);
		try {
			if (debtor_group_id != "" && pcs_dte != "" && debtor_group_id != null && pcs_dte != null) {
				JSONArray debtorGroup = mdrdtDebtorGroupService.getByDebtorGroupId(debtor_group_id, pcs_dte);

				if (debtorGroup.size() > 0) {
					json.put("debtorGroup",mdrdtDebtorGroupService.getByDebtorGroupId(debtor_group_id, pcs_dte).get(0));
				} else {
					json.put("debtorGroup", new JSONObject());
				}
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Debtor_Group", "MD_RDT_Counterparty_Debtor_Group");
				json.put("counterpartyDebtorGroup",mdrdtDebtorGroupService.getByDebtorGroupId2(debtor_group_id, pcs_dte, "MD_RDT_Counterparty_Debtor_Group",resConfig));

				//json.put("counterpartyDebtorGroup",mdrdtCounterpartyDebtorGroupService.getByDebtorGroupId(debtor_group_id, pcs_dte));

			} else {
				json.put("debtorGroup", new JSONObject());
				json.put("counterPartyDebtorGroup", new JSONArray());
			}
			System.out.println("objReq : " + objReq);
			String role = Process.getUserRole();
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);

			Logger.debug("+++++++++++ jcp Perm Edit ++++++++++++");
			Logger.debug("role : " + role);
			Logger.debug(maintPerm.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dg/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt023", rdtClassification.getByClsID("023", dataSet));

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
		System.out.println("role : " + role);
		System.out.println("deptCode : " + deptCode);
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), fcnCode);
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		;
//		
//		String permGrp = (String) req.getSession().getAttribute("maintenanceGrp");
		if (permGrp == "") {
			permGrp = "FIN";
		}
		json.put("permGrp", permGrp);

		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

//		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"JCP"));

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dg/processing", method = RequestMethod.POST, produces = {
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
		
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		JSONObject objDebtorGroupService = new JSONObject();
		JSONArray listCounterpartyDebtorGroup = new JSONArray();

	//	try {

			objDebtorGroupService = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			listCounterpartyDebtorGroup = (JSONArray) new JSONParser().parse(objReq.get("listCounterpartyDebtorGroup").toString());

			String strProcessing = "";
			

			JSONArray mdrdtDebtorGroupArray = new JSONArray();
			newValue = objDebtorGroupService;
			String objid = (String) objDebtorGroupService.get("OBJID");

			if (objDebtorGroupService.get("OBJID") == null || objDebtorGroupService.get("OBJID") == ""
					|| objDebtorGroupService.get("OBJID").toString().isEmpty()) {
				String debtor_group_id = (String) objReq.get("debtor_group_id");
				String data_date = (String) objDebtorGroupService.get("data_date");


				mdrdtDebtorGroupArray = mdrdtDebtorGroupService.getByDebtorGroupId(debtor_group_id, data_date);

				if (mdrdtDebtorGroupArray.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			objDebtorGroupService.put("pcs_dte", objDebtorGroupService.get("data_date"));
			objDebtorGroupService.put("start_dte", objDebtorGroupService.get("data_date"));
			objDebtorGroupService.put("end_dte", "31/12/9999");
			
 			if(mdrdtDebtorGroupArray.size() > 0) {oldValue = (Map<String, String>) mdrdtDebtorGroupService.getByOBJID(objid).get(0);}


			if (objDebtorGroupService.get("OBJID") != null && objDebtorGroupService.get("OBJID") != "") {

				strProcessing = mdrdtDebtorGroupService.edit(objDebtorGroupService, permGrp, request,
						"MD_RDT_Debtor_Group");
			} else {
				mode = Action.INSERT;
				strProcessing = mdrdtDebtorGroupService.add(objDebtorGroupService, permGrp, request,
						"MD_RDT_Debtor_Group");
			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Debtor Group data.");
				return json.toString();
			}
			String sql = "";
			if (strProcessing.equals("success")) {
				
				
				Logger.write(request, newValue, oldValue, props, mode,"S");

				
				
				if(!objReq.get("mode").toString().equals("copy")) {	
					sql = mdrdtDebtorGroupService.scriptDelete("MD_RDT_Counterparty_Debtor_Group",
							" WHERE debtor_group_id ='" + objDebtorGroupService.get("debtor_group_id") + "'");
					mdrdtDebtorGroupService.runScriptDelete(sql, objDebtorGroupService.get("debtor_group_id").toString());
				}
				
				System.out.println("listCounterpartyDebtorGroup : "+listCounterpartyDebtorGroup.size());
				
				if (listCounterpartyDebtorGroup.size() > 0) {
					for (int i = 0; i < listCounterpartyDebtorGroup.size(); i++) {
						JSONObject obj = new JSONObject();
						obj = (JSONObject) new JSONParser().parse(listCounterpartyDebtorGroup.get(i).toString());
						obj.put("debtor_group_id", objDebtorGroupService.get("debtor_group_id"));
						obj.put("pcs_dte", obj.get("data_date"));
						obj.put("end_dte", "31/12/9999");
						obj.put("dept_code", objDebtorGroupService.get("dept_code"));
//						if (obj.get("OBJID") != null && obj.get("OBJID") != "") {
//							strProcessing = mdrdtDebtorGroupService.edit(obj, permGrp, request, "MD_RDT_Counterparty_Debtor_Group");
//						}else {
						strProcessing = mdrdtDebtorGroupService.add(obj, permGrp, request,"MD_RDT_Counterparty_Debtor_Group");
//						}
						if (!strProcessing.equals("success")) {
							json.put("status", Action.FAIL);
							json.put("msg", "An error Counterparty Debtor Group data.");
							return json.toString();
						}
					}

				} else {
					String data_date = Process.toDateSqlFormat((String) objDebtorGroupService.get("data_date"));
					sql = mdrdtDebtorGroupService.scriptDelete("MD_RDT_Counterparty_Debtor_Group",
							" WHERE debtor_group_id ='" + objDebtorGroupService.get("debtor_group_id") + "'");
					mdrdtDebtorGroupService.runScriptDelete(sql,
							objDebtorGroupService.get("debtor_group_id").toString());
				}
			}
			else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}	
//		} catch (Exception ex) {
//			json.put("status", Action.FAIL);
//			json.put("msg", "Please try again");
//			return json.toString();
//		}

		if (json.get("status").equals(Action.SUCCESS)) {
//			Logger.write(request, newValue, oldValue, props, mode);
		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/dg/remove", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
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

				JSONArray arrayDebtorGroup = mdrdtDebtorGroupService.getByOBJID(objIDsArray[i]);

				if (arrayDebtorGroup.size() > 0) {
					JSONObject obj = (JSONObject) arrayDebtorGroup.get(0);

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);

					if (maintPerm) {

						String debtor_group_id = (String) obj.get("debtor_group_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

						// sql = mdrdtDebtorGroupService.scriptDelete("MD_RDT_Debtor_Group", " WHERE
						// debtor_group_id ='" + debtor_group_id + "'");
						sql = mdrdtDebtorGroupService.scriptDelete("MD_RDT_Debtor_Group",
								" WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = mdrdtDebtorGroupService.runScriptDelete(sql, objIDsArray[i]);

						sql = mdrdtDebtorGroupService.scriptDelete("MD_RDT_Counterparty_Debtor_Group",
								" WHERE debtor_group_id ='" + debtor_group_id + "'");
						mdrdtDebtorGroupService.runScriptDelete(sql, objIDsArray[i]);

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
//		json = service.refreshData(graphIDsArray,processDate, userId, role, page);

		return json.toJSONString();
	}

}
