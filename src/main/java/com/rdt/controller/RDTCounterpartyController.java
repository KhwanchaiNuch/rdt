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
import com.rdt.service.LogService;
import com.rdt.service.Action;
import com.rdt.service.FinalJuristicCounterpartyService;
import com.rdt.service.RDTJuristicCounterpartyService;
import com.rdt.service.RDTOrdinaryCounterpartyService;
import com.rdt.service.RDTPersonalLoanProfileService;
import com.rdt.service.RDTRelationshipToReporter;
import com.rdt.service.Logger;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTCounterpartyEntityService;
import com.rdt.service.RDTCounterpartyXIdService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RoleFunctionService;
import com.rdt.service.Process;
import com.rdt.service.RDTBusinessLoanProfileService;

@Controller
@RequestMapping(value = "/maintenance/ctp")
public class RDTCounterpartyController {
	@Value("${paginationInq.max}")
	private String max;
	private RoleTableService roleService = new RoleTableService();
	private RDTJuristicCounterpartyService mdrdtJuristicCounterpartyService = new RDTJuristicCounterpartyService();
	private RDTOrdinaryCounterpartyService mdrdtOrdinaryCounterpartyService = new RDTOrdinaryCounterpartyService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTCounterpartyXIdService rdtCounterpartyXIdService = new RDTCounterpartyXIdService();
	private RDTBusinessLoanProfileService rdtbusinessLoanProfileService = new RDTBusinessLoanProfileService();
	private RDTCounterpartyEntityService rdtcounterpartyEntityService = new RDTCounterpartyEntityService();
	private FinalJuristicCounterpartyService finalJuristicCounterpartyService = new FinalJuristicCounterpartyService();
	private RDTRelationshipToReporter rdtRelationshipToReporterService = new RDTRelationshipToReporter();
	private RDTPersonalLoanProfileService rdtPersonalLoanProfileService = new RDTPersonalLoanProfileService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTConfigService rdtConfigService = new RDTConfigService();

	private final String TABLE_NAME = "MD_RDT_Juristic_Counterparty";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CTP";
	private final String MENU = "COUNTERPARTY";
	private final String fcnCode = "COUNTERPARTY";

	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "/counterparty", method = RequestMethod.GET)
	public String mdrdtJuristicCounterpartyServiceManagement(Model model, HttpServletRequest req,
			HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "mdJuristic";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/search", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "COUNTERPARTY");

		try {
			json.put("range", mdrdtJuristicCounterpartyService.listCount(perm, objReq, max, request));
			json.put("data", mdrdtJuristicCounterpartyService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			objReq.remove("page");
			objReq.remove("management");

			Logger.write(request, props, Action.SEARCH, objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/detail", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		String role = Process.getUserRole();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String counterparty_id = (String) objReq.get("counterparty_id");
		String objId = (String) objReq.get("OBJID");
		String data_date = (String) objReq.get("data_date");
		String tbFinal = (String) objReq.get("tbFinal");
		String data_type = (String) objReq.get("data_type");

		System.out.println("objReq : " + objReq);
		System.out.println("counterparty_id : " + counterparty_id);
		System.out.println("data_date : " + data_date);
		System.out.println("tbFinal : " + tbFinal);
		System.out.println("data_type : " + data_type);
		try {
			if (counterparty_id != "" && data_date != "" && counterparty_id != null && data_date != null) {

				JSONArray arrJuristic = new JSONArray();
				JSONArray arrOrdinary = new JSONArray();

				if (tbFinal != "" && tbFinal != null && !tbFinal.isEmpty()) {
					String resConfig = "";
					resConfig = rdtConfigService.getConfig(tbFinal, "MD_RDT_Juristic_Counterparty");
					arrJuristic = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id, data_date,
							"MD_RDT_Juristic_Counterparty", resConfig);

					resConfig = rdtConfigService.getConfig(tbFinal, "MD_RDT_Ordinary_Counterparty");
					arrOrdinary = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id, data_date,
							"MD_RDT_Ordinary_Counterparty", resConfig);

				} else {
					arrJuristic = mdrdtJuristicCounterpartyService.getByCounterpartyId(counterparty_id, data_date);
					arrOrdinary = mdrdtOrdinaryCounterpartyService.getByCounterpartyId(counterparty_id, data_date);
				}

				JSONArray finalJuristicCounterparty = finalJuristicCounterpartyService
						.getByCounterpartyId(counterparty_id, data_date);

				String data_date_counterparty = "";
				if (arrJuristic.size() > 0) {
					JSONObject obj = (JSONObject) arrJuristic.get(0);
					json.put("juristicCounterparty", obj);
					data_date_counterparty = (String) obj.get("data_date");

				} else {
					json.put("juristicCounterparty", new JSONObject());

				}
				if (arrOrdinary.size() > 0) {
					JSONObject obj = (JSONObject) arrOrdinary.get(0);
					json.put("ordinaryCounterparty", obj);
					data_date_counterparty = (String) obj.get("data_date");

				} else {
					json.put("ordinaryCounterparty", new JSONObject());

				}

				String resConfig = "";

				if (data_type.equals("Juristic")) {
					//resConfig = rdtConfigService.getConfig("MD_RDT_Juristic_Counterparty", "MD_RDT_Counterparty_X_Id");
					resConfig = rdtConfigService.getConfigRDTVLD("CPID");
					JSONArray arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id,data_date_counterparty, "MD_RDT_counterparty_X_Id", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPID");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPID");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("counterpartyXId", arr);

//					resConfig = rdtConfigService.getConfig("MD_RDT_Juristic_Counterparty","MD_RDT_Business_Loan_Profile");
					resConfig = rdtConfigService.getConfigRDTVLD("BLP");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_business_Loan_Profile", resConfig);
					System.out.println("arr businessLoanProfile : " + arr.size());

					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_BLP");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_BLP");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
						System.out.println("obj businessLoanProfile2 : " + obj);

					}
					System.out.println("arr businessLoanProfile2 : " + arr.size());

					json.put("businessLoanProfile", arr);

					//resConfig = rdtConfigService.getConfig("MD_RDT_Juristic_Counterparty","MD_RDT_Counterparty_Entity");
					resConfig = rdtConfigService.getConfigRDTVLD("CPEN");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_counterparty_Entity", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPEN");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPEN");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("counterpartyEntity", arr);

					//resConfig = rdtConfigService.getConfig("MD_RDT_Juristic_Counterparty","MD_RDT_Relationship_To_Reporter");
					resConfig = rdtConfigService.getConfigRDTVLD("RTR");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_relationship_To_Reporter", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_RTR");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_RTR");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("relationshipToReporter", arr);

//					resConfig = rdtConfigService.getConfig("MD_RDT_Juristic_Counterparty","MD_RDT_Personal_Loan_Profile");
					resConfig = rdtConfigService.getConfigRDTVLD("PLP");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_personal_Loan_Profile", resConfig);

					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_PLP");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_PLP");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("personalLoanProfile", arr);

				} else {
//					resConfig = rdtConfigService.getConfig("MD_RDT_Ordinary_Counterparty", "MD_RDT_Counterparty_X_Id");
					resConfig = rdtConfigService.getConfigRDTVLD("CPID");
					JSONArray arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id,
							data_date_counterparty, "MD_RDT_counterparty_X_Id", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPID");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPID");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("counterpartyXId", arr);

					//resConfig = rdtConfigService.getConfig("MD_RDT_Ordinary_Counterparty","MD_RDT_Business_Loan_Profile");
					resConfig = rdtConfigService.getConfigRDTVLD("BLP");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_business_Loan_Profile", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_BLP");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_BLP");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("businessLoanProfile", arr);

					//resConfig = rdtConfigService.getConfig("MD_RDT_Ordinary_Counterparty","MD_RDT_Counterparty_Entity");
					resConfig = rdtConfigService.getConfigRDTVLD("CPEN");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_counterparty_Entity", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPEN");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_CPEN");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("counterpartyEntity", arr);

					//resConfig = rdtConfigService.getConfig("MD_RDT_Ordinary_Counterparty","MD_RDT_Relationship_To_Reporter");
					resConfig = rdtConfigService.getConfigRDTVLD("RTR");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_relationship_To_Reporter", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_RTR");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_RTR");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("relationshipToReporter", arr);

					//resConfig = rdtConfigService.getConfig("MD_RDT_Ordinary_Counterparty","MD_RDT_Personal_Loan_Profile");
					resConfig = rdtConfigService.getConfigRDTVLD("PLP");
					arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, data_date_counterparty,
							"MD_RDT_personal_Loan_Profile", resConfig);
					for (int i = 0; i < arr.size(); i++) {

						JSONObject obj = (JSONObject) arr.get(i);

						Map<String, String> param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_PLP");
						param.put("mode", "U");
						Boolean maintPermU = roleService.permission(param);
						obj.put("paramU", maintPermU);

						param = new HashMap<String, String>();
						param.put("roleId", role);
						param.put("deptCode", (String) obj.get("dept_code"));
						param.put("fcnCode", "COUNTERPARTY_PLP");
						param.put("mode", "D");
						Boolean maintPermD = roleService.permission(param);
						obj.put("paramD", maintPermD);
					}
					json.put("personalLoanProfile", arr);
				}

				if (finalJuristicCounterparty.size() > 0) {
					json.put("finalJuristicCounterparty",finalJuristicCounterpartyService.getByCounterpartyId(counterparty_id, data_date).get(0));
				} else {
					json.put("finalJuristicCounterparty", new JSONObject());
				}

			} else {
				json.put("juristicCounterparty", new JSONObject());
				json.put("ordinaryCounterparty", new JSONObject());
				json.put("counterpartyXId", new JSONArray());
				json.put("businessLoanProfile", new JSONArray());
				json.put("counterpartyEntity", new JSONArray());
				json.put("finalJuristicCounterparty", new JSONObject());
				json.put("relationshipToReporter", new JSONArray());
				json.put("personalLoanProfile", new JSONArray());
			}
			System.out.println("objReq : " + objReq);
			Map<String, String> param = new HashMap<String, String>();
			param.put("roleId", role);
			param.put("deptCode", (String) objReq.get("dept_code"));
			param.put("fcnCode", fcnCode);
			param.put("mode", "U");
			Boolean maintPerm = roleService.permission(param);
			json.put("permUpdate", maintPerm);
			LogService logService = new LogService();
			json.put("history", logService.countHistory(objId));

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
	@RequestMapping(value = "/jcp/getList", method = RequestMethod.GET, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("rdt014", rdtClassification.getByClsID("014", dataSet));
		json.put("rdt015", rdtClassification.getByClsID("015", dataSet));
		json.put("rdt010", rdtClassification.getByClsID("010", dataSet));
		json.put("rdt034", rdtClassification.getByClsID("034", dataSet));
		json.put("rdt022", rdtClassification.getByClsID("022", dataSet));
		json.put("rdt055", rdtClassification.getByClsID("055", dataSet));
		json.put("rdt035", rdtClassification.getByClsID("035", dataSet));
		json.put("rdt056", rdtClassification.getByClsID("056", dataSet));
		json.put("rdt052", rdtClassification.getByClsID("052", dataSet));
		json.put("rdt028", rdtClassification.getByClsID("028", dataSet));
		json.put("rdt029", rdtClassification.getByClsID("029", dataSet));
		json.put("rdt027", rdtClassification.getByClsID("027", dataSet));
		json.put("rdt043", rdtClassification.getByClsID("043", dataSet));

		json.put("rdtVal", rdtClassification.getByClsID("val", dataSet));
		json.put("rdtJCP13", rdtClassification.getByClsID("JCP_13", dataSet));
		json.put("rdtP022", rdtClassification.getByClsID("P022", dataSet));
		json.put("rdtADJUST", rdtClassification.getByClsID("ADJUST", dataSet));
		
	
		String deptCode = (String) req.getSession().getAttribute("userSection");
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_JCP");
		param.put("mode", "A");
		Boolean maintPerm = roleService.permission(param);
		json.put("permAdd", maintPerm);
		
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_OCP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddOCP", maintPerm);
		String permGrp = "";
		JSONArray permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""), fcnCode);
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrp", permGrp);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"COUNTERPARTY_OCP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpOCP", permGrp);
		
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_OCP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddOCP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_JCP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpJCP", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_JCP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddJCP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_CPID");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpCPID", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_CPID");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddCPID", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_PLP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpPLP", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_PLP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddPLP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),
				"COUNTERPARTY_BLP");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpBLP", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_BLP");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddBLP", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"COUNTERPARTY_RTR");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpRTR", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_RTR");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddRTR", maintPerm);

		permGrp = "";
		permissionDeptCode = roleFunctionService.getPermissionDeptCode(role.replace("'", ""),"COUNTERPARTY_CPEN");
		if (permissionDeptCode.size() > 0) {
			JSONObject objPermissionDeptCode = (JSONObject) permissionDeptCode.get(0);
			permGrp = (String) objPermissionDeptCode.get("ROLE_DEPARTMENT");
		}
		if (permGrp == "") {
			permGrp = "GMO,TL";
		}
		json.put("permGrpCPEN", permGrp);
		param = new HashMap<String, String>();
		param.put("roleId", role);
		param.put("deptCode", deptCode);
		param.put("fcnCode", "COUNTERPARTY_CPEN");
		param.put("mode", "A");
		maintPerm = roleService.permission(param);
		json.put("permAddCPEN", maintPerm);

		String perm = roleService.getDeptCode(role, "COUNTERPARTY");
		json.put("perm", perm);

//		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"JCP"));

		json.put("paginationInq", max);

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/processing2", method = RequestMethod.POST, produces = {
			"portfolio/json; charset=UTF-8" })
	public @ResponseBody String processing2(@RequestBody String req, HttpServletRequest request) throws Exception {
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

		JSONObject data = new JSONObject();

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		//try {
			data = (JSONObject) new JSONParser().parse(objReq.get("data").toString());

			String strProcessing = "";
			JSONArray mdrdtData = new JSONArray();

			newValue = data;

			String counterparty_id = (String) data.get("counterparty_id");
			String data_date = (String) data.get("data_date");
			String dept_code = (String) data.get("dept_code");
			String OBJID = (String) data.get("OBJID");
			String tb = (String) data.get("tb");
			String tbFinal = (String) data.get("tbFinal");
			System.out.println("++++++++++++AddCounterparty++++++++++++++++++");
			System.out.println("data : "+data);
			
			if (data.get("OBJID") == null || data.get("OBJID") == "" || data.get("OBJID").toString().isEmpty()) {
				if(tb.equals("MD_RDT_Counterparty_x_Id")) {

					String identification_number = (String) data.get("identification_number");
					String identification_type_country = (String) data.get("identification_type_country");
					String identification_type = (String) data.get("identification_type");

					mdrdtData = mdrdtJuristicCounterpartyService.getByCounterpartyId4(counterparty_id, data_date, tb, "=",identification_number,identification_type_country,identification_type);
				}else {
					mdrdtData = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id, data_date, tb, "=");

				}

				if (mdrdtData.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrData = mdrdtJuristicCounterpartyService.getByOBJID2(OBJID, tb);
			if (arrData.size() > 0) {
				oldValue = (Map<String, String>) arrData.get(0);
			}

			data.put("pcs_dte", data.get("data_date"));
			data.put("start_dte", data.get("data_date"));
			data.put("end_dte", "31/12/9999");

			if (data.get("OBJID") != null && data.get("OBJID") != "" && !data.get("OBJID").toString().isEmpty()) {

				JSONArray mdrdtDataFinal = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id,
						data_date, tb, "=");
				if (mdrdtDataFinal.size() > 0) {
					JSONObject objFinal = (JSONObject) mdrdtDataFinal.get(0);
					JSONObject objFinalUpdate = new JSONObject();
					objFinalUpdate.put("OBJID", objFinal.get("OBJID"));
					objFinalUpdate.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
					objFinalUpdate.put("dept_code", objFinal.get("dept_code"));
					mdrdtJuristicCounterpartyService.edit(objFinalUpdate, permGrp, request, tbFinal);
				}

				strProcessing = mdrdtJuristicCounterpartyService.edit(data, dept_code, request, tb);
			} else {
				if (objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				} else {
					mode = Action.COPY;
				}
				strProcessing = mdrdtJuristicCounterpartyService.add(data, dept_code, request, tb);
			}

			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error "+tb+" data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {

				mdrdtData = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id, data_date, tb, "=");

				newValue = (JSONObject) mdrdtData.get(0);

				Logger.write(request, newValue, oldValue, props, mode, "S");
			} 
			else {
				//Logger.write(request, newValue, oldValue, props, mode, "F");
			}
//		} catch (Exception ex) {
//			json.put("status", Action.FAIL);
//			json.put("msg", "Please try again");
//			System.out.println("Exception Counterparty add : "+ex.getMessage());
//			return json.toString();
//		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String permGrp = (String) request.getSession().getAttribute("userSection");
		String mode = Action.UPDATE;
		String role = Process.getUserRole();

		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		String msg = "";
		String status = Action.SUCCESS;

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("++++++++++objReq+++++++++");
		System.out.println(objReq);
		json.put("status", Action.SUCCESS);
		json.put("msg", "");

		JSONObject objCounterpartyService = new JSONObject();
		JSONObject finalJuristicCounterparty = new JSONObject();
		JSONArray listCounterpartyXId = new JSONArray();
		JSONArray listBusinessLoanProfile = new JSONArray();
		JSONArray listCounterpartyEntity = new JSONArray();
		JSONArray listRelationshipToReporter = new JSONArray();
		JSONArray listPersonalLoanProfile = new JSONArray();

		String data_type = objReq.get("data_type").toString();
		System.out.println("data_type : " + data_type);
		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();
		try {

			objCounterpartyService = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			
			finalJuristicCounterparty = (JSONObject) new JSONParser().parse(objReq.get("finalJuristicCounterparty").toString());
			
			String strProcessing = "";
			JSONArray mdrdtCounterpartyServiceArray = new JSONArray();

			newValue = objCounterpartyService;

			String counterparty_id = (String) objCounterpartyService.get("counterparty_id");
			String data_date = (String) objCounterpartyService.get("data_date");

			if (objCounterpartyService.get("OBJID") == null || objCounterpartyService.get("OBJID") == ""
					|| objCounterpartyService.get("OBJID").toString().isEmpty()) {

				if (data_type.equals("Juristic")) {
					mdrdtCounterpartyServiceArray = mdrdtJuristicCounterpartyService.getByCounterpartyId(counterparty_id, data_date);

				} else {
					mdrdtCounterpartyServiceArray = mdrdtOrdinaryCounterpartyService.getByCounterpartyId(counterparty_id, data_date);
				}

				if (mdrdtCounterpartyServiceArray.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}

			JSONArray arrJuristic = mdrdtJuristicCounterpartyService.getByCounterpartyId(counterparty_id, data_date);
			JSONArray arrOrdinary = mdrdtOrdinaryCounterpartyService.getByCounterpartyId(counterparty_id, data_date);
			if (arrJuristic.size() > 0) {
				oldValue = (Map<String, String>) mdrdtJuristicCounterpartyService
						.getByCounterpartyId(counterparty_id, data_date).get(0);
			}
			if (arrOrdinary.size() > 0) {
				oldValue = (Map<String, String>) mdrdtOrdinaryCounterpartyService
						.getByCounterpartyId(counterparty_id, data_date).get(0);
			}

			objCounterpartyService.put("pcs_dte", objCounterpartyService.get("data_date"));
			objCounterpartyService.put("start_dte", objCounterpartyService.get("data_date"));
			objCounterpartyService.put("end_dte", "31/12/9999");

			if (objCounterpartyService.get("OBJID") != null && objCounterpartyService.get("OBJID") != "") {
				JSONObject objmdrdtJuristicCounterpartyServiceFinal = new JSONObject();
				objmdrdtJuristicCounterpartyServiceFinal.put("OBJID", finalJuristicCounterparty.get("OBJID"));
				objmdrdtJuristicCounterpartyServiceFinal.put("upd_dte_tme",Process.toDateSqlFormat(Process.dateTimeNow()));
				objmdrdtJuristicCounterpartyServiceFinal.put("dept_code", finalJuristicCounterparty.get("dept_code"));
				objmdrdtJuristicCounterpartyServiceFinal.put("counterparty_id",finalJuristicCounterparty.get("counterparty_id"));

				if (data_type.equals("Juristic")) {

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) objCounterpartyService.get("dept_code"));
					param.put("fcnCode", "COUNTERPARTY_JCP");
					param.put("mode", "U");
					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {
						mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp,request, "MD_Final_Juristic_Counterparty", "OBJID");
						mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp,request, "MD_Final_Ordinary_Counterparty", "OBJID");

						objmdrdtJuristicCounterpartyServiceFinal.remove("OBJID");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Counterparty_x_Id", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Juristic_Counterparty", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Ordinary_Counterparty", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Business_Loan_Profile", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Personal_Loan_Profile", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Relationship_to_Reporter", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Counterparty_Entity", "counterparty_id");

						strProcessing = mdrdtJuristicCounterpartyService.edit(objCounterpartyService, permGrp, request,
								"MD_RDT_Juristic_Counterparty");
					}
				} else {
					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) objCounterpartyService.get("dept_code"));
					param.put("fcnCode", "COUNTERPARTY_OCP");
					param.put("mode", "U");
					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {
						mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp,
								request, "MD_Final_Juristic_Counterparty", "OBJID");
						mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp,
								request, "MD_Final_Ordinary_Counterparty", "OBJID");

						objmdrdtJuristicCounterpartyServiceFinal.remove("OBJID");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Counterparty_x_Id", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Juristic_Counterparty", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Ordinary_Counterparty", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Business_Loan_Profile", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Personal_Loan_Profile", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Relationship_to_Reporter", "counterparty_id");
//					mdrdtJuristicCounterpartyService.editByKey(objmdrdtJuristicCounterpartyServiceFinal, permGrp, request,"MD_Final_Counterparty_Entity", "counterparty_id");

						strProcessing = mdrdtJuristicCounterpartyService.edit(objCounterpartyService, permGrp, request,
								"MD_RDT_Ordinary_Counterparty");
					}
				}

			} else {

				if (objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;
				} else {
					mode = Action.COPY;
				}

				if (data_type.equals("Juristic")) {

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) objCounterpartyService.get("dept_code"));
					param.put("fcnCode", "COUNTERPARTY_JCP");
					param.put("mode", "A");
					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {
						strProcessing = mdrdtJuristicCounterpartyService.add(objCounterpartyService, permGrp, request,
								"MD_RDT_Juristic_Counterparty");
					}
				} else {
					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) objCounterpartyService.get("dept_code"));
					param.put("fcnCode", "COUNTERPARTY_OCP");
					param.put("mode", "A");
					Boolean maintPerm = roleService.permission(param);
					if (maintPerm) {
						strProcessing = mdrdtJuristicCounterpartyService.add(objCounterpartyService, permGrp, request,
								"MD_RDT_Ordinary_Counterparty");

					}
				}
			}
			if (strProcessing.equals("error")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error " + data_type + " Counterparty data.");
				return json.toString();
			}

			if (json.get("status").equals(Action.SUCCESS)) {
				if (data_type.equals("Juristic")) {
					mdrdtCounterpartyServiceArray = mdrdtJuristicCounterpartyService
							.getByCounterpartyId(counterparty_id, data_date);

				} else {
					mdrdtCounterpartyServiceArray = mdrdtOrdinaryCounterpartyService
							.getByCounterpartyId(counterparty_id, data_date);
				}
				if (mdrdtCounterpartyServiceArray.size() > 0) {
					newValue = (JSONObject) mdrdtCounterpartyServiceArray.get(0);
					Logger.write(request, newValue, oldValue, props, mode, "S");
				}

			} else {
				Logger.write(request, newValue, oldValue, props, mode, "F");
			}

		} catch (Exception ex) {
			json.put("status", Action.FAIL);
			json.put("msg", "Please try again");
			Logger.write(request, newValue, oldValue, props, mode, "F");
			return json.toString();

		}

		System.out.println(json.toString());
		return json.toString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/remove", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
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

				JSONArray arrayJuristic = mdrdtJuristicCounterpartyService.getByOBJID(objIDsArray[i]);
				JSONArray arrayOrdinary = mdrdtOrdinaryCounterpartyService.getByOBJID(objIDsArray[i]);
				if (arrayJuristic.size() > 0) {
					JSONObject obj = (JSONObject) arrayJuristic.get(0);
					oldValue = obj;

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);

					if (maintPerm) {

						String counterparty_id = (String) obj.get("counterparty_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));
						
						JSONArray arr = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id,null, "MD_RDT_counterparty_X_Id", null);
						if(arr.size() == 0) { arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_business_Loan_Profile", null);}
						if(arr.size() == 0) {arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_counterparty_Entity", null);}
						if(arr.size() == 0) {arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_relationship_To_Reporter", null);}
						if(arr.size() == 0) {arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_personal_Loan_Profile", null);}
						
						JSONArray arrMaster = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id,null, "MD_RDT_Juristic_Counterparty", null);

						if((arr.size() > 0 && arrMaster.size() > 1) || (arr.size() == 0 && arrMaster.size() >= 1)) {
							sql = mdrdtJuristicCounterpartyService.scriptDelete("MD_RDT_Juristic_Counterparty",
									" WHERE OBJID ='" + objIDsArray[i] + "'");
							flag = mdrdtJuristicCounterpartyService.runScriptDelete(sql, objIDsArray[i]);

							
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
							json.put("status", Action.FAIL);
							json.put("msg", "Not success. This data set is called.");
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

				} else if (arrayOrdinary.size() > 0) {
					JSONObject obj = (JSONObject) arrayOrdinary.get(0);
					oldValue = obj;
					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);

					if (maintPerm) {

						String counterparty_id = (String) obj.get("counterparty_id");
						String data_date = Process.toDateSqlFormat((String) obj.get("data_date"));


						JSONArray arr = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id,null, "MD_RDT_counterparty_X_Id", null);
						if(arr.size() == 0) { arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_business_Loan_Profile", null);}
						if(arr.size() == 0) {arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_counterparty_Entity", null);}
						if(arr.size() == 0) {arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_relationship_To_Reporter", null);}
						if(arr.size() == 0) {arr = mdrdtJuristicCounterpartyService.getByCounterpartyId3(counterparty_id, null,"MD_RDT_personal_Loan_Profile", null);}
						
						JSONArray arrMaster = mdrdtJuristicCounterpartyService.getByCounterpartyId2(counterparty_id,null, "MD_RDT_Ordinary_Counterparty", null);

						if((arr.size() > 0 && arrMaster.size() > 1) || (arr.size() == 0 && arrMaster.size() >= 1)) {
							sql = mdrdtJuristicCounterpartyService.scriptDelete("MD_RDT_Ordinary_Counterparty",
									" WHERE OBJID ='" + objIDsArray[i] + "'");
							flag = mdrdtJuristicCounterpartyService.runScriptDelete(sql, objIDsArray[i]);
						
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
							json.put("status", Action.FAIL);
							json.put("msg", "Not success. This data set is called.");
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
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/jcp/remove2", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String remove2(@RequestBody String req, HttpServletRequest request) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, request);
		String role = Process.getUserRole();
		String mode = Action.DELETE;
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String objIds = (String) objReq.get("objIds");
		String tb = (String) objReq.get("tb");
		String fcnCode = (String) objReq.get("fcnCode");
		String[] objIDsArray = objIds.split(",");
		String sql = "";
		int flag = 0;

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();

		if (objIDsArray.length > 0) {
			for (int i = 0; i < objIDsArray.length; i++) {

				JSONArray arrayTb = mdrdtJuristicCounterpartyService.getByOBJID2(objIDsArray[i],tb);
				if (arrayTb.size() > 0) {
					JSONObject obj = (JSONObject) arrayTb.get(0);
					oldValue = obj;

					Map<String, String> param = new HashMap<String, String>();
					param.put("roleId", role);
					param.put("deptCode", (String) obj.get("dept_code"));
					param.put("fcnCode", fcnCode);
					param.put("mode", "D");

					Boolean maintPerm = roleService.permission(param);

					if (maintPerm) {
		
						sql = mdrdtJuristicCounterpartyService.scriptDelete(tb," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = mdrdtJuristicCounterpartyService.runScriptDelete(sql, objIDsArray[i]);

						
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
