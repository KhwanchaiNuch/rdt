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
import com.rdt.service.RDTCollateralPledgeService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/collateralpledge")
public class RDTCollateralPledgeController {
	
	@Value("${paginationInq.max}") private String max;
	
	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();	
	private RDTCollateralPledgeService rdtCollateralPledgeService = new RDTCollateralPledgeService();	

	private final String TABLE_NAME = "MD_RDT_Collateral_Pledge";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "collateralpledge";	
	private final String fcnCode = "Collateral Pledge";
	
	static Map<String, String> props;
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtCollateralPledge(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdCollateralPledge";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "collateralPledge/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtCollateralPledgeService.listCount(perm, objReq, max, request));
			json.put("data", rdtCollateralPledgeService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "collateralPledge/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String pledge_or_endorsement_id = (String) objReq.get("pledge_or_endorsement_id");
		String pledge_valuation_id = (String) objReq.get("pledge_valuation_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");		
		
		try {
			if (pledge_or_endorsement_id != "" && data_date != "" && pledge_or_endorsement_id != null && data_date != null) {
				JSONArray CollateralPledge = rdtCollateralPledgeService.getByPledgeEndorsementId(pledge_or_endorsement_id, data_date, "MD_RDT_Collateral_Pledge",pledge_valuation_id,"=");
				if (CollateralPledge.size() > 0) {
					json.put("CollateralPledge", CollateralPledge.get(0));
				} else {
					json.put("CollateralPledge", new JSONObject());
				}

				JSONArray arrFinalCollateralPledge =  rdtCollateralPledgeService.getByPledgeEndorsementId(pledge_or_endorsement_id, data_date, "MD_Final_Collateral_Pledge",pledge_valuation_id,"=");
				if (arrFinalCollateralPledge.size() > 0) {
					json.put("finalCollateralPledge", arrFinalCollateralPledge.get(0));
				} else {
					json.put("finalCollateralPledge", new JSONObject());
				}			 

			} else {
				json.put("CollateralPledge", new JSONObject());
				json.put("finalCollateralPledge", new JSONObject());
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "collateralPledge/json; charset=UTF-8" })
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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "collateralPledge/json; charset=UTF-8" })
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

		JSONObject CollateralPledge = new JSONObject();
		JSONObject finalCollateralPledge = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			CollateralPledge = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalCollateralPledge = (JSONObject) new JSONParser().parse(objReq.get("finalCollateralPledge").toString());

			String strProcessing = "";
			JSONArray mdrdtCollateralPledge = new JSONArray();	

			newValue = CollateralPledge;
			
			String pledge_or_endorsement_id = (String) CollateralPledge.get("pledge_or_endorsement_id");
			String pledge_valuation_id = (String) CollateralPledge.get("pledge_valuation_id");
			
			String data_date = (String) CollateralPledge.get("data_date");
			String dept_code = (String) CollateralPledge.get("dept_code");
			
			if (CollateralPledge.get("OBJID") == null || CollateralPledge.get("OBJID") == ""
					|| CollateralPledge.get("OBJID").toString().isEmpty()) {

				mdrdtCollateralPledge = rdtCollateralPledgeService.getByPledgeEndorsementId(pledge_or_endorsement_id,data_date,"MD_RDT_Collateral_Pledge",pledge_valuation_id,"=");

				if (mdrdtCollateralPledge.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrCollateralPledge = rdtCollateralPledgeService.getByPledgeEndorsementId(pledge_or_endorsement_id, data_date,"MD_RDT_Collateral_Pledge",pledge_valuation_id,"=");			
			if(arrCollateralPledge.size() > 0) {oldValue = (Map<String, String>) rdtCollateralPledgeService.getByPledgeEndorsementId(pledge_or_endorsement_id, data_date,"MD_RDT_Collateral_Pledge",pledge_valuation_id,"=").get(0);}

			CollateralPledge.put("pcs_dte", CollateralPledge.get("data_date"));
			CollateralPledge.put("start_dte", CollateralPledge.get("data_date"));
			CollateralPledge.put("end_dte", "31/12/9999");

			if (CollateralPledge.get("OBJID") != null && CollateralPledge.get("OBJID") != "") {
				JSONObject objmdrdtCollateralPledgeServiceFinal = new JSONObject();
				objmdrdtCollateralPledgeServiceFinal.put("OBJID", finalCollateralPledge.get("OBJID"));
				objmdrdtCollateralPledgeServiceFinal.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtCollateralPledgeServiceFinal.put("dept_code", finalCollateralPledge.get("dept_code"));
				rdtCollateralPledgeService.edit(objmdrdtCollateralPledgeServiceFinal, permGrp, request,"MD_Final_Collateral_Pledge");

				strProcessing = rdtCollateralPledgeService.edit(CollateralPledge, dept_code, request, "MD_RDT_Collateral_Pledge");
			} else {
				if(objReq.get("mode").toString().equals("add")) {				
				mode = Action.INSERT;
				}else {
					mode = Action.COPY;					
				}				
				strProcessing = rdtCollateralPledgeService.add(CollateralPledge, dept_code, request, "MD_RDT_Collateral_Pledge");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Collateral Pledge data.");
				return json.toString();
			}
			String sql = "";
			
			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtCollateralPledge = rdtCollateralPledgeService.getByPledgeEndorsementId(pledge_or_endorsement_id, data_date, "MD_RDT_Collateral_Pledge",pledge_valuation_id,"=");
				
				newValue = (JSONObject) mdrdtCollateralPledge.get(0);
				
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
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "collateralPledge/json; charset=UTF-8" })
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
				JSONArray arrayApplication = rdtCollateralPledgeService.getByOBJID(objIDsArray[i], "MD_RDT_Collateral_Pledge" + "");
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

						String pledge_or_endorsement_id = (String) obj.get("pledge_or_endorsement_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtCollateralPledgeService.scriptDelete("MD_RDT_Collateral_Pledge", " WHERE pledge_or_endorsement_id ='"
//								+ pledge_or_endorsement_id + "'" + "and data_date = '" + data_date + "'");
						
						sql = rdtCollateralPledgeService.scriptDelete("MD_RDT_Collateral_Pledge"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtCollateralPledgeService.runScriptDelete(sql, objIDsArray[i]);

						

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
			json.put("data", rdtCollateralPledgeService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
}
