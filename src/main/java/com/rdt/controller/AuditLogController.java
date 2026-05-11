package com.rdt.controller;



import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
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

import org.springframework.web.bind.annotation.ResponseBody;

import com.google.gson.Gson;
import com.rdt.service.AuditLogDTLEXCService;
import com.rdt.service.AuditLogHDRService;
import com.rdt.service.AuditLogServiceDTLService;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/utilities/auditlog")
public class AuditLogController {

	@Value("${paginationInq.max}")
	private String max;
	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;


	private AuditLogHDRService auditLogHdrService = new AuditLogHDRService();
	private AuditLogDTLEXCService auditLogDTLService = new AuditLogDTLEXCService();
	private AuditLogServiceDTLService auditLogEXCService = new AuditLogServiceDTLService();
	private RoleTableService roleService = new RoleTableService();
	@RequestMapping(value = "", method = RequestMethod.GET)
	public String uttauditLog(Model model, HttpServletRequest req, HttpServletResponse res) throws Exception {

		return "auditLog";
	}

	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		/*
		 * String data = (String) objReq.get("LOG_ACTION"); String create_date =
		 * (String) objReq.get("CREATE_DATE"); String create_by = (String)
		 * objReq.get("CREATE_BY");
		 */
		try {
			json.put("range", auditLogHdrService.listCount(objReq, max, request));
			json.put("data", auditLogHdrService.list(objReq, max, request));
			json.put("lang", SessionControl.USER_LANG);
			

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
		System.out.println("req : "+req);
		String log_id = (String) objReq.get("LOG_ID");
		String create_date = (String) objReq.get("CREATE_DATE");


		try {
			if (log_id != "" && create_date != "" && log_id != null && create_date != null) {
				JSONArray auditLog = auditLogHdrService.getByLogId(log_id, create_date);
				if (auditLog.size() > 0) {
					json.put("auditLog", auditLog.get(0));
					
				} else {
					json.put("auditLog", new JSONObject());
				}
				
				json.put("auditLogDTL", auditLogEXCService.getByLogId(log_id, create_date));
				json.put("auditLogEXC", auditLogDTLService.getByLogId(log_id, create_date));

			} else {
				json.put("auditLog", new JSONObject());
	
				json.put("auditLogDTL", auditLogEXCService.getByLogId(log_id, create_date));
				json.put("auditLogEXC", auditLogDTLService.getByLogId(log_id, create_date));
				
			}
			System.out.println("objReq : "+objReq);

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		System.out.println("json : "+json);
		return json.toJSONString();
	}
	
}
