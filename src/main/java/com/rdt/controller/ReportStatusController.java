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

import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.service.Action;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.JobExecutionService;
import com.rdt.service.ReportValidationService;
import com.rdt.service.ReportSubmissionService;

@Controller

public class ReportStatusController {
	@Value("${paginationInq.max}") private String max;
	private RoleTableService roleService = new RoleTableService();
	private JobExecutionService jobExecution = new JobExecutionService();
	private ReportValidationService reportValidation = new ReportValidationService();
	private ReportSubmissionService reportSubmission = new ReportSubmissionService();
	private RDTClassificationService rdtClassification = new RDTClassificationService();

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "report/getList", method = RequestMethod.GET, produces = { "riskassessment/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();

		json.put("home01", rdtClassification.getByClsID("HOME_01", dataSet));


		

		return json.toJSONString();

	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "report/jobexecution/search", method = RequestMethod.GET, produces = {"application/json; charset=UTF-8" })
	public @ResponseBody String searchJobExecution(@RequestParam("ds") String pcsDate, @RequestParam("bat") String sysBatchJob, HttpServletRequest request) throws Exception {
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DEPT_CODE");
		JSONObject json = new JSONObject();
		JSONObject objReq = new JSONObject();
		objReq.put("pcsDate", pcsDate);
		objReq.put("sysBatchJob", sysBatchJob);
		objReq.put("page", 1);
		objReq.put("role", role);
		objReq.put("fncCode", "DEPT_CODE");

		try {
			//json.put("range", jobExecution.listCount(perm, objReq, max));
			json.put("data", jobExecution.list(perm, objReq, max));
			json.put("lang", SessionControl.USER_LANG);
			// Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();

	}


	@SuppressWarnings({ "rawtypes", "unchecked" })
	@RequestMapping(value = "report/reportvalidation/search", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8" })
	public @ResponseBody String searchReportValidation(@RequestBody String parameter , HttpServletRequest request) throws Exception {
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DEPT_CODE");

		JSONObject json = new JSONObject();
		JSONObject objParam= (JSONObject) new JSONParser().parse(parameter);
		objParam.put("role", role.replace("'", ""));
		objParam.put("page", 1);
		objParam.put("max", max);
		objParam.put("parameter", parameter);
		//reportValidation.checkParam(objParam);
		System.out.println("objParam : "+objParam);

		try {

			json.put("data", reportValidation.list(perm, objParam, max));
			// json.put("range", reportValidation.listCount(perm, objReq, max));
			// json.put("data", reportValidation.list(perm, objReq, max));
			// json.put("lang", SessionControl.USER_LANG);
			// Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();
	}


	@SuppressWarnings({ "rawtypes", "unchecked" })
	@RequestMapping(value = "report/reportvalidation/err_msg", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8" })
	public @ResponseBody String getReportValidationErrorMessage(@RequestBody String parameter , HttpServletRequest request) throws Exception {
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DEPT_CODE");

		JSONObject json = new JSONObject();
		JSONObject objParam= (JSONObject) new JSONParser().parse(parameter);
		objParam.put("role", role.replace("'", ""));
		//objParam.put("parameter", parameter);
		//System.out.println("parameter :" + parameter.toString());
		System.out.println("objParam :" + objParam.toString());

		try {
			json.put("data", reportValidation.getErrorMessage(perm, objParam, max));
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "report/reportsubmission/search", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8" })
	public @ResponseBody String searchReportSubmission(@RequestBody String parameter, HttpServletRequest request) throws Exception {
		String role = (String) request.getSession().getAttribute("userRole");
		String perm = roleService.getDeptCode(role, "DEPT_CODE");

		JSONObject json = new JSONObject();
		JSONObject objParam= (JSONObject) new JSONParser().parse(parameter);
		objParam.put("role", role.replace("'", ""));
		objParam.put("page", 1);
		objParam.put("max", max);
		objParam.put("parameter", parameter);

		try {
			json.put("data", reportSubmission.list(perm, objParam, max));
			// json.put("range", reportValidation.listCount(perm, objReq, max));
			// json.put("data", reportValidation.list(perm, objReq, max));
			// json.put("lang", SessionControl.USER_LANG);
			// Logger.write(req, props, Action.SEARCH);
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}

		return json.toJSONString();
	}
}
