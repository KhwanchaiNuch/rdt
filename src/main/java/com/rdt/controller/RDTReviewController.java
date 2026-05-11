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
import com.rdt.service.RDTReviewService;

import com.rdt.service.RoleFunctionService;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/maintenance/crd/review")
public class RDTReviewController {

	@Value("${paginationInq.max}") private String max;

	private RoleTableService roleService = new RoleTableService();
	private RoleFunctionService roleFunctionService = new RoleFunctionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();
	private RDTReviewService rdtReviewService = new RDTReviewService();

	private final String TABLE_NAME = "MD_RDT_Review";
	private final String MAIN_MENU = "MAINTENANCE";
	private final String MENU_GROUP = "CRD";
	private final String MENU = "review";	
	private final String fcnCode = "Review";
	static Map<String, String> props; 
	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String mdrdtReview(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);
		return "mdReview";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "review/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, request);
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, fcnCode);

		try {
			json.put("range", rdtReviewService.listCount(perm, objReq, max, request));
			json.put("data", rdtReviewService.list(perm, objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);

			Logger.write(request, props, Action.SEARCH,objReq.toString());
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/detail", method = RequestMethod.POST, produces = { "review/json; charset=UTF-8" })
	public @ResponseBody String getDetail(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		System.out.println("req : "+req);
		String reference_id = (String) objReq.get("reference_id");
		String reference_type = (String) objReq.get("reference_type");
		String review_date = (String) objReq.get("review_date");
		String data_date = (String) objReq.get("data_date");
		String review_by_second_or_third_line_flag = (String) objReq.get("review_by_second_or_third_line_flag");
		

		String objId = (String) objReq.get("OBJID");
		
		try {
			if (reference_id != null && data_date != null ) {
				JSONArray Review = rdtReviewService.getByReviewReferenceId(reference_id, reference_type, review_date, "MD_RDT_Review",review_by_second_or_third_line_flag);
				if (Review.size() > 0) {
					json.put("Review", Review.get(0));	
				} else {
					json.put("Review", new JSONObject());
				}
				JSONArray arrFinalReview =  rdtReviewService.getByReviewReferenceId(reference_id, reference_type, review_date, "MD_Final_Review",review_by_second_or_third_line_flag);
				if (arrFinalReview.size() > 0) {
					json.put("finalReview", arrFinalReview.get(0));
				} else {
					json.put("finalReview", new JSONObject());
				}
			} else {
				json.put("Review", new JSONObject());
				json.put("finalReview", new JSONObject());
		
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
	@RequestMapping(value = "/getList", method = RequestMethod.GET, produces = { "review/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		 json.put("rdt050",rdtClassification.getByClsID("050", dataSet)); 
		 json.put("rdtREV_06",rdtClassification.getByClsID("REV_06", dataSet)); 	

		String deptCode = (String) req.getSession().getAttribute("userSection");
		System.out.println("Dept : " + deptCode);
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
		
		if (permGrp == "") { permGrp = "TL"; }
		 
		json.put("permGrp", permGrp);
		System.out.println("Perm GRP : " + permGrp);
		String perm = roleService.getDeptCode(role, fcnCode);
		System.out.println("Perm Get Dept : " + perm);
		json.put("perm", perm);

		json.put("paginationInq", max);

		return json.toJSONString();

		
		
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/processing", method = RequestMethod.POST, produces = { "review/json; charset=UTF-8" })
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

		JSONObject Review = new JSONObject();
		JSONObject finalReview = new JSONObject();

		Map<String, String> newValue  = new HashMap<String, String>();
		Map<String, String> oldValue  = new HashMap<String, String>();

		try { 
			Review = (JSONObject) new JSONParser().parse(objReq.get("data").toString());
			finalReview = (JSONObject) new JSONParser().parse(objReq.get("finalReview").toString());
			
			String strProcessing = "";
			JSONArray mdrdtReview = new JSONArray();
			
			newValue = Review;

			String reference_id = (String) Review.get("reference_id");
			String reference_type = (String) Review.get("reference_type");			
			String review_date = (String) Review.get("review_date");
			String dept_code = (String) Review.get("dept_code");
			String review_by_second_or_third_line_flag = (String) Review.get("review_by_second_or_third_line_flag");
			
			String objid = (String) Review.get("OBJID");
						
			if (Review.get("OBJID") == null || Review.get("OBJID") == ""
					|| Review.get("OBJID").toString().isEmpty()) {

				mdrdtReview = rdtReviewService.getByReviewReferenceId(reference_id,reference_type, review_date,"MD_RDT_Review",review_by_second_or_third_line_flag);

				if (mdrdtReview.size() > 0) {
					status = Action.FAIL;
					msg = "Key fields Duplicate";
					json.put("status", status);
					json.put("msg", msg);
					return json.toString();
				}
			}
			JSONArray arrReview = rdtReviewService.getByOBJID(objid);
 			if(arrReview.size() > 0) {oldValue = (Map<String, String>) rdtReviewService.getByOBJID(objid).get(0);}

			Review.put("pcs_dte", Review.get("data_date"));
			Review.put("start_dte", Review.get("data_date"));
			Review.put("end_dte", "31/12/9999");

			if (Review.get("OBJID") != null && Review.get("OBJID") != "") {
				
				JSONObject objReviewServiceFinal = new JSONObject();				
				objReviewServiceFinal.put("OBJID", finalReview.get("OBJID"));
				objReviewServiceFinal.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
				objReviewServiceFinal.put("dept_code", finalReview.get("dept_code"));
				rdtReviewService.edit(objReviewServiceFinal, permGrp, request,"MD_Final_Review");

				strProcessing = rdtReviewService.edit(Review, dept_code, request, "MD_RDT_Review");
			} else {
				if(objReq.get("mode").toString().equals("add")) {
					mode = Action.INSERT;					
				}else {
					mode = Action.COPY;					
				}
				strProcessing = rdtReviewService.add(Review, dept_code, request, "MD_RDT_Review");

			}
			if (!strProcessing.equals("success")) {
				json.put("status", Action.FAIL);
				json.put("msg", "An error Review data.");
				return json.toString();
			}
			String sql = "";

			if (json.get("status").equals(Action.SUCCESS)) {
				
				mdrdtReview = rdtReviewService.getByReviewReferenceId(reference_id, reference_type, review_date, "MD_RDT_Review",review_by_second_or_third_line_flag);
				
				newValue = (JSONObject) mdrdtReview.get(0);
				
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
				JSONArray arrayApplication = rdtReviewService.getByOBJID(objIDsArray[i]);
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
						String review_date = Process.toDateSqlFormat((String) obj.get("review_date"));
						String reference_type = (String) obj.get("reference_type");
//						sql = rdtReviewService.scriptDelete("MD_RDT_Review", " WHERE reference_id ='"
//								+ reference_id + "'" + "and review_date = '" + review_date + "'" + "and reference_type = '" + reference_type + "'");
						sql = rdtReviewService.scriptDelete("MD_RDT_Review"," WHERE OBJID ='" + objIDsArray[i] + "'");
						flag = rdtReviewService.runScriptDelete(sql, objIDsArray[i]);

						/*sql = rdtReviewService.scriptDelete("MD_RDT_Review", " WHERE reference_id ='"
								+ reference_id + "'" + "and review_date = '" + review_date + "'" + "and reference_type = '" + reference_type + "'");
						rdtReviewService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtReviewService.scriptDelete("MD_RDT_Review", " WHERE reference_id ='"
								+ reference_id + "'" + "and review_date = '" + review_date + "'" + "and reference_type = '" + reference_type + "'");
						rdtReviewService.runScriptDelete(sql, objIDsArray[i]);

						sql = rdtReviewService.scriptDelete("MD_RDT_Review", " WHERE reference_id ='"
								+ reference_id + "'" + "and review_date = '" + review_date + "'" + "and reference_type = '" + reference_type + "'");
						rdtReviewService.runScriptDelete(sql, objIDsArray[i]);*/

						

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
			json.put("data", rdtReviewService.getDataList(data));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
	
}
