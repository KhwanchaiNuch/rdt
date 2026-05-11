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
import com.rdt.service.RDTCollateralService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/collateral")
public class RDTCollateralController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTCollateralService rdtCollateralService = new RDTCollateralService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_RDT_Collateral";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "collateral";
	private final String fcnCode = "Collateral";	
	static Map<String, String> props;
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtCollateral(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdCollateral";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "appplication/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtCollateralService.listCount(perm, objReq, max, request));
			json.put("data", rdtCollateralService.list(perm, objReq, max, request));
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
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String collateral_id = (String) objReq.get("collateral_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
	
		try {
			if (collateral_id != "" && data_date != "" && collateral_id != null && data_date != null) {
				JSONArray Collateral = rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_RDT_Collateral");
				if (Collateral.size() > 0) {
					json.put("collateral", Collateral.get(0));
				} else {	
					json.put("collateral", new JSONObject());
				}
				String resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Collateral_x_Id");
				
				if(!resConfig.equals("")) {
					json.put("listCollateralxId", rdtCollateralService.getByCollateralId2(collateral_id, data_date,"MD_RDT_Collateral_x_Id",resConfig));	
				}else {
					json.put("listCollateralxId", rdtCollateralService.getByCollateralId(collateral_id, "","MD_RDT_Collateral_x_Id"));
				}
				
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Land");
				if(!resConfig.equals("")) {
					json.put("listLand", rdtCollateralService.getByCollateralId2(collateral_id, data_date,"MD_RDT_Land",resConfig));
				
				}else {
					json.put("listLand", rdtCollateralService.getByCollateralId(collateral_id, "","MD_RDT_Land"));
				}
				
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Building");
				if(!resConfig.equals("")) {
					json.put("listBuilding", rdtCollateralService.getByCollateralId2(collateral_id, data_date,"MD_RDT_Building",resConfig));
				}else {
					json.put("listBuilding", rdtCollateralService.getByCollateralId(collateral_id, "","MD_RDT_Building"));
				}
				
								
				JSONArray arrFinalCollateral =  rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_Final_Collateral");
				if (arrFinalCollateral.size() > 0) {
					json.put("finalCollateral", arrFinalCollateral.get(0));
				} else {
					json.put("finalCollateral", new JSONObject());
				}
				
			} else {
				json.put("collateral", new JSONObject());
				json.put("listCollateralxId", new JSONArray());
				json.put("listLand", new JSONArray());
				json.put("listBuilding", new JSONArray());
				
				json.put("finalCollateral", new JSONObject());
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
			json.put("history", logService.countHistory(objId));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "Collateral/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt013", rdtClassification.getByClsID("013", dataSet));
		json.put("rdtCOL05", rdtClassification.getByClsID("COL_05", dataSet));
		json.put("rdtCOL06", rdtClassification.getByClsID("COL_06", dataSet));
		json.put("rdt012", rdtClassification.getByClsID("012", dataSet));
		json.put("rdt011", rdtClassification.getByClsID("011", dataSet));
		json.put("rdt022", rdtClassification.getByClsID("022", dataSet));
		json.put("rdt021", rdtClassification.getByClsID("021", dataSet));
		json.put("rdtLND04", rdtClassification.getByClsID("LND_04", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt049", rdtClassification.getByClsID("049", dataSet));
		json.put("rdt024", rdtClassification.getByClsID("024", dataSet));
		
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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "Collateral/json; charset=UTF-8" })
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

		JSONObject collateral = new JSONObject();
		JSONObject finalCollateral = new JSONObject();
		JSONObject land = new JSONObject();
		JSONObject building = new JSONObject();

		JSONArray listCollateralxId = new JSONArray();
		JSONArray listLand = new JSONArray();
		JSONArray listBuilding = new JSONArray();
	
		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();
	
		try {
			collateral = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalCollateral = (JSONObject) new JSONParser().parse(objReq.get("finalCollateral").toString());
			

			listCollateralxId = (JSONArray) new JSONParser().parse(objReq.get("listCollateralxId").toString());
			listLand = (JSONArray) new JSONParser().parse(objReq.get("listLand").toString());
			listBuilding = (JSONArray) new JSONParser().parse(objReq.get("listBuilding").toString());


			String strProcessing = "";
			JSONArray mdrdtCollateral = new JSONArray();	
			
			newValue = collateral;	
						
			String collateral_id = (String) collateral.get("collateral_id");
			String data_date = (String) collateral.get("data_date");
			String dept_code = (String) collateral.get("dept_code");
			
			if (collateral.get("OBJID") == null || collateral.get("OBJID") == ""|| collateral.get("OBJID").toString().isEmpty()) {
		
				mdrdtCollateral = rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_RDT_Collateral");

				if (mdrdtCollateral.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrCollateral = rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_RDT_Collateral");			
			if(arrCollateral.size() > 0) {oldValue = (Map<String, String>) rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_RDT_Collateral").get(0);}

			collateral.put("pcs_dte", collateral.get("data_date"));
			collateral.put("start_dte", collateral.get("data_date"));
			collateral.put("end_dte", "31/12/9999");

			if (collateral.get("OBJID") != null && collateral.get("OBJID") != "") {

				JSONArray finalCollateralArr = rdtCollateralService.getByCollateralId(collateral_id, data_date,"MD_Final_Collateral");
				JSONObject obj = new JSONObject();
				if(finalCollateralArr.size() > 0) {
					finalCollateral = (JSONObject) finalCollateralArr.get(0);
					obj.put("OBJID", finalCollateral.get("OBJID"));
					obj.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
					obj.put("dept_code", finalCollateral.get("dept_code"));
					obj.put("collateral_id", finalCollateral.get("collateral_id"));

					rdtCollateralService.editByKey(obj, permGrp, request, "MD_Final_Collateral","OBJID");
				}
				
				obj.remove("OBJID");
				rdtCollateralService.editByKey(obj, permGrp, request, "MD_Final_Collateral_x_Id","collateral_id");
				rdtCollateralService.editByKey(obj, permGrp, request, "MD_Final_Land","collateral_id");
				rdtCollateralService.editByKey(obj, permGrp, request, "MD_Final_Building","collateral_id");
				rdtCollateralService.editByKey(obj, permGrp, request, "MD_Final_Collateral_Valuation_Group","collateral_id");


				strProcessing = rdtCollateralService.edit(collateral, dept_code, request, "MD_RDT_Collateral");
				
			} else {
				if(objReq.get("mode").toString().equals("add")) {				
					mode = Action.INSERT;
				}else {
					mode = Action.COPY;					
				}				
				strProcessing = rdtCollateralService.add(collateral, dept_code, request, "MD_RDT_Collateral");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Collateral data.");
				return json.toString();
			}
			String sql = "";
			
			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtCollateral = rdtCollateralService.getByCollateralId(collateral_id, data_date, "MD_RDT_Collateral");
				
				newValue = (JSONObject) mdrdtCollateral.get(0);
				
				Logger.write(request, newValue, oldValue, props, mode,"S");
			}else {
				Logger.write(request, newValue, oldValue, props, mode,"F");
			}			
			String resConfig = "";
			
			if(!objReq.get("mode").toString().equals("copy")) {			
				sql = rdtCollateralService.scriptDelete("MD_RDT_Land", " WHERE collateral_id ='"+ collateral.get("collateral_id") + "'");
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Land");	
				if(!resConfig.equals("")) {		
					sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
				}
				rdtCollateralService.runScriptDelete(sql, collateral.get("collateral_id").toString());
			}
			if (listLand.size() > 0) {
				for (int i = 0; i < listLand.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listLand.get(i).toString());
					obj.put("collateral_id", collateral.get("collateral_id"));
					obj.put("dept_code", collateral.get("dept_code"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");

					strProcessing = rdtCollateralService.add(obj, permGrp, request, "MD_RDT_Land");

					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Land.");
						return json.toString();
					}
				}

			} 
			
			if(!objReq.get("mode").toString().equals("copy")) {	
				sql = rdtCollateralService.scriptDelete("MD_RDT_Building", " WHERE collateral_id ='"
						+ collateral.get("collateral_id") + "'");
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Building");	
				if(!resConfig.equals("")) {	
					sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
				}
				rdtCollateralService.runScriptDelete(sql, collateral.get("collateral_id").toString());
			}
			if (listBuilding.size() > 0) {
				for (int i = 0; i < listBuilding.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listBuilding.get(i).toString());
					obj.put("collateral_id", collateral.get("collateral_id"));
					obj.put("dept_code", collateral.get("dept_code"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");

    			
					strProcessing = rdtCollateralService.add(obj, permGrp, request, "MD_RDT_Building");

					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Building.");
						return json.toString();
					}
				}

			} 
			
			if(!objReq.get("mode").toString().equals("copy")) {	
				sql = rdtCollateralService.scriptDelete("MD_RDT_Collateral_x_Id", " WHERE collateral_id ='"+ collateral.get("collateral_id") + "'");
				resConfig = "";
				resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Collateral_x_Id");	
				if(!resConfig.equals("")) {	
					sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
				}
				rdtCollateralService.runScriptDelete(sql, collateral.get("collateral_id").toString());
			}

			if (listCollateralxId.size() > 0) {
				for (int i = 0; i < listCollateralxId.size(); i++) {
					JSONObject obj = new JSONObject();
					obj = (JSONObject) new JSONParser().parse(listCollateralxId.get(i).toString());
					obj.put("collateral_id", collateral.get("collateral_id"));
					obj.put("dept_code", collateral.get("dept_code"));
					obj.put("pcs_dte", obj.get("data_date"));
					obj.put("start_dte", obj.get("data_date"));
					obj.put("end_dte", "31/12/9999");

  
					strProcessing = rdtCollateralService.add(obj, permGrp, request, "MD_RDT_Collateral_x_Id");

					if (!strProcessing.equals("success")) {
						json.put("status", Action.FAIL);
						json.put("msg", "An error Collateral x Id data.");
						return json.toString();
					}
				}

			} 
			
		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

//		if (json.get("status").equals(Action.SUCCESS)) {
////		Logger.write(request, newValue, oldValue, props, mode);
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
				JSONArray arrayApplication = rdtCollateralService.getByOBJID(objIDsArray[i], "MD_RDT_Collateral" + "");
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

						sql = rdtCollateralService.scriptDelete("MD_RDT_Collateral"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtCollateralService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtCollateralService.scriptDelete("MD_RDT_Collateral_x_Id", " WHERE collateral_id ='"+ collateral_id + "'");
						String resConfig = "";
						resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Collateral_x_Id");	
						if(!resConfig.equals("")) {	
							sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
						}
						
						rdtCollateralService.runScriptDelete(sql, objIDsArray[i]);
						
						sql = rdtCollateralService.scriptDelete("MD_RDT_Land", " WHERE collateral_id ='"+ collateral_id + "'");
						resConfig = "";
						resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Land");	
						if(!resConfig.equals("")) {	
							sql += " AND data_date "+resConfig+"  '"+Process.toDateSqlFormat(data_date)+"'";
						}
						rdtCollateralService.runScriptDelete(sql, objIDsArray[i]);
						

						sql = rdtCollateralService.scriptDelete("MD_RDT_Building", " WHERE collateral_id ='"+ collateral_id + "'");
						resConfig = "";
						resConfig = rdtConfigService.getConfig("MD_RDT_Collateral", "MD_RDT_Building");	
						if(!resConfig.equals("")) {	
							sql += " AND data_date "+resConfig+" '"+Process.toDateSqlFormat(data_date)+"'";
						}
						rdtCollateralService.runScriptDelete(sql, objIDsArray[i]);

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
	@RequestMapping(value = "/getDataList", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String collateral_id = (String) objReq.get("collateral_id");
		
		try {
			json.put("data", rdtCollateralService.getDataList(collateral_id));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	
}
