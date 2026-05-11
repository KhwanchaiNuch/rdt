package com.rdt.controller;

import java.util.HashMap;
import java.util.*;
import java.util.Iterator;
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

import com.rdt.service.Action;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTLockReportService;
import com.rdt.service.RoleTableService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RDTVLDService;
import com.rdt.model.AuditLogDtl;
import com.rdt.model.RoleFunction;



import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
@RequestMapping(value = "/utilities")
public class RDTLockReportController {
	private RDTLockReportService lockReportService = new RDTLockReportService();
	RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	RoleTableService roleTableService = new RoleTableService();
	private final String TABLE_NAME = "SUBMISSION_CONTROL";
	private final String MAIN_MENU = "UTILITIES";
	private final String MENU_GROUP = "UTILITIES";
	private final String MENU = "LOCK REPORT";
	static Map<String, String> props;

	@Value("${jdbc.schema.rdt}")
	private String DB_NAME;

	@RequestMapping(value = "/lockreport", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "lockReport";
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/lockreport/list", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String list(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = (String) request.getSession().getAttribute("userRole");
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String userName = (String) request.getSession().getAttribute("userName");
		json.put("list", lockReportService.get(role.replace("'", ""), userName, objReq));

		RoleFunction roleFunction = roleTableService.getRole(role, "Lock Report");
		String permission = "R";
		if (roleFunction != null) {
			if (roleFunction.getFcnPermission() != null) {
				permission = roleFunction.getFcnPermission();
			}
		}
		json.put("permission", permission);
		Logger.write(request, props, Action.SEARCH, objReq.toString());

		return json.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/lockreport/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String Processing(@RequestBody String req, HttpServletRequest request) throws Exception {

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String role = (String) request.getSession().getAttribute("userRole");
		String userId = (String) request.getSession().getAttribute("userName");

		String remark = (String) objReq.get("remark");
		String data_date = (String) objReq.get("data_date");
		String lockStatus = (String) objReq.get("lockStatus");

		JSONArray dataList = (JSONArray) objReq.get("dataList");
		String[] idList = new String[dataList.size()];
		for (int i = 0; i < dataList.size(); i++) {
			JSONObject object = (JSONObject) dataList.get(i);
			System.out.println("object : " + object);

			String id = (String) object.get("ID");

			idList[i] = id;

		}
		objReq.put("group", "*");
		objReq.put("frequency", "ALL");
		List<Map<String, String>> resultsBF = lockReportService.get(role.replace("'", ""), userId, objReq);
		String strIdList = convertStringArrayToString(idList, ",");
		System.out.println("strIdList : " + strIdList);
		String res = lockReportService.Confirm(strIdList, Process.toDateSqlFormat(data_date), userId, lockStatus,
				remark);
		System.out.println("Confirm : " + res);

		Map<String, String> newValue = new HashMap<String, String>();
		Map<String, String> oldValue = new HashMap<String, String>();
		newValue.put("objid", Process.generateToken());
		oldValue.put("objid", Process.generateToken());
		newValue.put("data_date", data_date);
		oldValue.put("data_date", data_date);
		newValue.put("id", idList.toString());
		oldValue.put("id", idList.toString());
		newValue.put("status", lockStatus);
		oldValue.put("status", lockStatus);
		newValue.put("remark", remark);
		oldValue.put("REMARK", remark);

		newValue.put("pcs_dte", "");
		oldValue.put("pcs_dte", "");
		newValue.put("start_dte", "");
		oldValue.put("start_dte", "");
		newValue.put("end_dte", "");
		oldValue.put("end_dte", "");
		newValue.put("data_date", "");
		oldValue.put("data_date", "");
		newValue.put("remark_1", "");
		oldValue.put("remark_1", "");
		newValue.put("remark_2", "");
		oldValue.put("remark_2", "");
		newValue.put("remark_3", "");
		oldValue.put("remark_3", "");
		newValue.put("remark_4", "");
		oldValue.put("remark_4", "");
		newValue.put("remark_5", "");
		oldValue.put("remark_5", "");
		newValue.put("sys_id", "");
		oldValue.put("sys_id", "");
		newValue.put("GRPHID", "");
		oldValue.put("GRPHID", "");

		String action = "L";
		String actionText = "LOCK";
		if (!lockStatus.equals("Y")) {
			action = "UL";
			actionText = "UN-LOCK";
		}


		if (res == "" || res == null) {

			json.put("status", Action.SUCCESS);
			json.put("msg", "");
			objReq.put("group", "*");
			objReq.put("frequency", "ALL");
			List<Map<String, String>> results = lockReportService.get(role.replace("'", ""), userId, objReq);
			Set<String> idSet = new HashSet<>(Arrays.asList(idList));

			Logger.setLogHdr(request, props, actionText, "", "S");
			
			List<Map<String, String>> filteredResults = new ArrayList<>();
			for (Map<String, String> map : results) {
				if (idSet.contains(map.get("ID"))) {
					filteredResults.add(map);
				}
			}
			int i = 1;
			for (Map<String, String> result : filteredResults) { 
				System.out.println("result : "+result);
				Map<String, String> resultBF = null;
				for (Map<String, String> map : resultsBF) {
					if (map.get("ID").toString().equals(result.get("ID").toString())) {
						resultBF = map;
					}
				}
				AuditLogDtl data = new AuditLogDtl();
				//data.setLogId(logId);
				data.setSeqNo(i);
				data.setSeqField(1);
				data.setFieldName(data_date +"-"+result.get("GROUP")+"-"+result.get("Frequency")+"-"+result.get("Entity_Name"));
				if(resultBF != null) {
					//data.setOldValue(resultBF.get("Lock_State"));
					String Lock_State = resultBF.get("Lock_State");
					if(Lock_State.equals("Locked")) {
						Lock_State = "LOCK";
					}else {
						Lock_State = "UN-LOCK";
					}
					data.setOldValue(Lock_State);
				}
				
				String Lock_State_New = result.get("Lock_State");
				if(Lock_State_New.equals("Locked")) {
					Lock_State_New = "LOCK";
				}else {
					Lock_State_New = "UN-LOCK";
				}
				data.setNewValue(Lock_State_New);
				//data.setNewValue(result.get("Lock_State"));
				Logger.setLogDtl(request, data);
				i++;
			}

			

		} else {
			json.put("status", Action.FAIL);
			json.put("msg", res);
			Logger.write(request, newValue, oldValue, props, action, "F");
		}
		return json.toJSONString();
	}
	
	private static String convertStringArrayToString(String[] strArr, String delimiter) {
		StringBuilder sb = new StringBuilder();
		for (String str : strArr)
			sb.append(str).append(delimiter);
		return sb.substring(0, sb.length() - 1);
	}
}
