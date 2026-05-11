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
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTRealEstateRelationshipService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.LogService;

@Controller
@RequestMapping(value = "/maintenance/crd/realestaterelationship")
public class RDTRealEstateRelationshipController {

	@Value("${paginationInq.max}")
	private String max;
	// @Value("${jdbc.schema.rdt}")
	// private String DB_NAME;

	// private final String fcnCode = "Outstanding Daily";

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTRealEstateRelationshipService rdtRealEstateRelationshipService = new RDTRealEstateRelationshipService();

	private final String TABLE_NAME = "MD_RDT_Real_Estate_Relationship";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "realestaterelationship";
	private final String fcnCode = "Real Estate Relationship";

	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtRealEstateRelationship(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "mdRealEstateRelationship";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtRealEstateRelationshipService.listCount(perm, objReq, max, request));
			json.put("data", rdtRealEstateRelationshipService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH, objReq.toString());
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

		String land_collateral_id = (String) objReq.get("land_collateral_id");
		String collateral_id = (String) objReq.get("collateral_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");

		try {
			if (land_collateral_id != "" && land_collateral_id != "" && land_collateral_id != null
					&& land_collateral_id != null) {
				JSONArray arrrealEstateRelationship = rdtRealEstateRelationshipService.getByRealEstateId(
						land_collateral_id, collateral_id, data_date, "MD_RDT_Real_Estate_Relationship","=");
				if (arrrealEstateRelationship.size() > 0) {
					json.put("RealEstateRelationship", arrrealEstateRelationship.get(0));
				} else {
					json.put("RealEstateRelationship", new JSONObject());
				}

				JSONArray arrfianlrealEstateRelationship = rdtRealEstateRelationshipService.getByRealEstateId(
						land_collateral_id, collateral_id, data_date, "MD_Final_Real_Estate_Relationship","=");
				if (arrfianlrealEstateRelationship.size() > 0) {
					json.put("finalRealEstateRelationship", arrfianlrealEstateRelationship.get(0));
				} else {
					json.put("finalRealEstateRelationship", new JSONObject());
				}

			} else {
				json.put("RealEstateRelationship", new JSONObject());
				json.put("finalRealEstateRelationship", new JSONObject());
				// json.put("listExpectedCreditLossDetail", new JSONArray());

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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		// json.put("rdt020", rdtClassification.getByClsID("020", dataSet));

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
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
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

		JSONObject realEstateRelationship = new JSONObject();
		JSONObject finalrealEstateRelationship = new JSONObject();

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		try {
			realEstateRelationship = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalrealEstateRelationship = (JSONObject) new JSONParser()
					.parse(objReq.get("finalRealEstateRelationship").toString());

			String strProcessing = "";
			JSONArray mdrdtRealEstateRelationship = new JSONArray();

			newValue = realEstateRelationship;

			String land_collateral_id = (String) realEstateRelationship.get("land_collateral_id");
			String collateral_id = (String) realEstateRelationship.get("collateral_id");
			String data_date = (String) realEstateRelationship.get("data_date");
			String debt_code = (String) realEstateRelationship.get("dept_code");

			if (realEstateRelationship.get("OBJID") == null || realEstateRelationship.get("OBJID") == ""
					|| realEstateRelationship.get("OBJID").toString().isEmpty()) {

				JSONArray mdrdRelEstateR = new JSONArray();

				mdrdRelEstateR = rdtRealEstateRelationshipService.getByRealEstateId(land_collateral_id,collateral_id,data_date, "MD_RDT_Real_Estate_Relationship","=");

				if (mdrdRelEstateR.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrRelEstateRelationship = rdtRealEstateRelationshipService.getByRealEstateId(land_collateral_id,
					collateral_id, data_date, "MD_RDT_Real_Estate_Relationship","=");
			if (arrRelEstateRelationship.size() > 0) {
				oldValue = (Map<String, String>) rdtRealEstateRelationshipService.getByRealEstateId(land_collateral_id,
						collateral_id, data_date, "MD_RDT_Real_Estate_Relationship","=").get(0);
			}

			realEstateRelationship.put("pcs_dte", realEstateRelationship.get("data_date"));
			realEstateRelationship.put("start_dte", realEstateRelationship.get("data_date"));
			realEstateRelationship.put("end_dte", "31/12/9999");

			if (realEstateRelationship.get("OBJID") != null && realEstateRelationship.get("OBJID") != "") {

				JSONObject objmdrdtRealEstateRFinal = new JSONObject();
				objmdrdtRealEstateRFinal.put("OBJID", finalrealEstateRelationship.get("OBJID"));
				objmdrdtRealEstateRFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtRealEstateRFinal.put("dept_code", finalrealEstateRelationship.get("dept_code"));
				rdtRealEstateRelationshipService.edit(objmdrdtRealEstateRFinal, permGrp, request,
						"MD_Final_Real_Estate_Relationship");

				strProcessing = rdtRealEstateRelationshipService.edit(realEstateRelationship, debt_code, request,
						"MD_RDT_Real_Estate_Relationship");
			} else {

				if (objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				} else {
					mode = Action.COPY;
				}

				strProcessing = rdtRealEstateRelationshipService.add(realEstateRelationship, debt_code, request,
						"MD_RDT_Real_Estate_Relationship");
			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Outstanding Daily data.");
				return json.toString();
			}
			// String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				JSONArray mdrdtrealEstr2 = new JSONArray();
				mdrdtrealEstr2 = rdtRealEstateRelationshipService.getByRealEstateId(land_collateral_id, collateral_id,
						data_date, "MD_RDT_Real_Estate_Relationship","=");

				newValue = (JSONObject) mdrdtrealEstr2.get(0);

				Logger.write(request, newValue, oldValue, props, mode, "S");
			} else {
				Logger.write(request, newValue, oldValue, props, mode, "F");
			}

		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			return json.toString();
		}

//		if (json.get("status").equals(Action.SUCCESS)) {
//  		Logger.write(request, newValue, oldValue, props, mode);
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

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {
				JSONArray arrayApplication = rdtRealEstateRelationshipService.getByOBJID(objIDsArray[i],
						"MD_RDT_Real_Estate_Relationship" + "");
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

						// String account_id = (String) obj.get("account_id");
						String land_collateral_id = (String) obj.get("land_collateral_id");
						String collateral_id = (String) obj.get("collateral_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));

//						sql = rdtRealEstateRelationshipService.scriptDelete("MD_RDT_Real_Estate_Relationship", 
//							   " WHERE land_collateral_id ='"     + land_collateral_id + "'" + 
//                                " and collateral_id ='" + collateral_id + "'" + 
//								" and data_date = '" + data_date + "'");
						sql = rdtRealEstateRelationshipService.scriptDelete("MD_RDT_Real_Estate_Relationship",
								" WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtRealEstateRelationshipService.runScriptDelete(sql, objIDsArray[i]);

						if (flag > 0) {
							json.put("status", Action.SUCCESS);
							json.put("msg", "Success");
							Logger.write(request, newValue, oldValue, props, mode, "S");
						} else {
							json.put("status", Action.FAIL);
							json.put("msg", "Not success.");
							Logger.write(request, newValue, oldValue, props, mode, "F");
							return json.toJSONString();
						}
					} else {
						flag = 0;
						json.put("status", Action.FAIL);
						json.put("msg", "You have no authorize");
						Logger.write(request, newValue, oldValue, props, mode, "F");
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

}
