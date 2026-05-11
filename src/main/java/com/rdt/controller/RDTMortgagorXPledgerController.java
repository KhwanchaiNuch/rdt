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
import com.rdt.service.FinalMortgagorXPledgerService;
import com.rdt.service.LogService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTMortgagorXPledgerService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/ctp/MortgagorxPledger")
public class RDTMortgagorXPledgerController {

	@Value("${paginationInq.max}")private String max;	
	
	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();	
	private RDTMortgagorXPledgerService rdtMortgagorXPledgerService = new RDTMortgagorXPledgerService();
	private FinalMortgagorXPledgerService finalMortgagorXPledgerService = new FinalMortgagorXPledgerService();

	private final String TABLE_NAME = "MD_RDT_Mortgagor_x_Pledger";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CPT";
	private final String MENU = "MortgagorxPledger";
	private final String fcnCode = "MORTGAGOR X PLEDGER";
	
	static Map<String, String> props;
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtMortgagorXPledger(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdMortgagorXPledger";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtMortgagorXPledgerService.listCount(perm, objReq, max, request));
			json.put("data", rdtMortgagorXPledgerService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			objReq.remove("page");
			objReq.remove("management");
			Logger.write(request, props, Action.SEARCH,objReq.toString());

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();	
		
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		String collateral_id = (String) objReq.get("collateral_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");

		try {
			if (collateral_id != "" && data_date != "" && collateral_id != null && data_date != null) {
				JSONArray rdt = rdtMortgagorXPledgerService.getByCollateralId(collateral_id, data_date, "MD_RDT_Mortgagor_x_Pledger");
				if (rdt.size() > 0) {
					json.put("rdt", rdt.get(0));
				} else {
					json.put("rdt", new JSONObject());
				}

				JSONArray arrFinal =  rdtMortgagorXPledgerService.getByCollateralId(collateral_id, data_date, "MD_Final_Mortgagor_x_Pledger");
				if (arrFinal.size() > 0) {
					json.put("final", arrFinal.get(0));
				} else {
					json.put("final", new JSONObject());
				}			 

			} else {
				json.put("rdt", new JSONObject());
				json.put("final", new JSONObject());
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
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
		//if (permGrp == "") { permGrp = "GMO,TL"; }
		json.put("permGrp", permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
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
		
		JSONObject MortgagorXPledger = new JSONObject();
		JSONObject finalMortgagorXPledger = new JSONObject();

				
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

//		try { 
			MortgagorXPledger = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalMortgagorXPledger = (JSONObject) new JSONParser().parse(objReq.get("finalMortgagorXPledger").toString());
			
			String strProcessing = "";
			JSONArray mdrdtMortgagorXPledger = new JSONArray();			
			
			newValue = MortgagorXPledger;	
			
			String collateral_id = (String) MortgagorXPledger.get("collateral_id");
			String data_date = (String) MortgagorXPledger.get("data_date");
			String dept_code = (String) MortgagorXPledger.get("dept_code");
			String fOBJID = (String) MortgagorXPledger.get("OBJID");
			if (MortgagorXPledger.get("OBJID") == null || MortgagorXPledger.get("OBJID") == "" 
					|| MortgagorXPledger.get("OBJID").toString().isEmpty()) {

				mdrdtMortgagorXPledger = rdtMortgagorXPledgerService.getByCollateralId(collateral_id, data_date
						,"MD_RDT_Mortgagor_x_Pledger");
				
				if (mdrdtMortgagorXPledger.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}							
			}
			
			
			JSONArray arrMortgagorXPledger = rdtMortgagorXPledgerService.getByOBJID(fOBJID,"MD_RDT_Mortgagor_x_Pledger");			
			if(arrMortgagorXPledger.size() > 0) {oldValue = (Map<String, String>) rdtMortgagorXPledgerService.getByOBJID(fOBJID, "MD_RDT_Mortgagor_x_Pledger").get(0);}
			
			MortgagorXPledger.put("pcs_dte", MortgagorXPledger.get("data_date"));
			MortgagorXPledger.put("start_dte", MortgagorXPledger.get("data_date"));
			MortgagorXPledger.put("end_dte", "31/12/9999");

			if (MortgagorXPledger.get("OBJID") != null && MortgagorXPledger.get("OBJID") != "") {
				
				JSONObject objMortgagorXPledgerServiceFinal = new JSONObject();				
				objMortgagorXPledgerServiceFinal.put("OBJID", finalMortgagorXPledger.get("OBJID"));
				objMortgagorXPledgerServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objMortgagorXPledgerServiceFinal.put("dept_code", finalMortgagorXPledger.get("dept_code"));
				rdtMortgagorXPledgerService.edit(objMortgagorXPledgerServiceFinal, permGrp, request,"MD_Final_Mortgagor_x_Pledger");
							
				strProcessing = rdtMortgagorXPledgerService.edit(MortgagorXPledger, dept_code, request, "MD_RDT_Mortgagor_x_Pledger");
			} 
			else {				
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtMortgagorXPledgerService.add(MortgagorXPledger, dept_code, request, "MD_RDT_Mortgagor_x_Pledger");
			}	
		
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error MortgagorXPledger data.");
				return json.toString();
			}
			String sql = "";
				
			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtMortgagorXPledger = rdtMortgagorXPledgerService.getByCollateralId(collateral_id, data_date,"MD_RDT_Mortgagor_x_Pledger");
				
				newValue = (JSONObject) mdrdtMortgagorXPledger.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}			
			

	
//		} 
//		catch (Exception ex) {
//			json.put("status", Action.FAIL);
//			json.put("msg", "Please try again");
//			//Logger.write(request, newValue, oldValue, props, mode,"F");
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
				JSONArray arrayApplication = rdtMortgagorXPledgerService.getByOBJID(objIDsArray[i], "MD_RDT_Mortgagor_x_Pledger" + "");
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

						String collateral_id = (String) obj.get("collateral_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

						sql = rdtMortgagorXPledgerService.scriptDelete("MD_RDT_Mortgagor_x_Pledger"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtMortgagorXPledgerService.runScriptDelete(sql, objIDsArray[i]);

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
			json.put("data", rdtMortgagorXPledgerService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
		
}
