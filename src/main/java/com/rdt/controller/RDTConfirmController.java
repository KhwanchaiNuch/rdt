package com.rdt.controller;

import java.lang.reflect.Array;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;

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

import com.rdt.model.AuditLogDtl;
import com.rdt.service.Action;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfirmService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RDTVLDService;

@Controller
//@RequestMapping(value = "/vld")
@RequestMapping(value = "/confirmapprove")
public class RDTConfirmController {
	private RDTConfirmService rdtConfirmService = new RDTConfirmService();
	RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	
	private final String TABLE_NAME = "MD_RDT_Confirm_Reports";
	private final String MAIN_MENU = " CONFIRM/APPROVE";
	private final String MENU_GROUP = " CONFIRM/APPROVE";
	private final String MENU = "CONFIRM";
	
	static Map<String, String> props;

	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/confirm", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME, MAIN_MENU, MENU_GROUP, MENU, req);
		return "confirmReports";
	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/confirm/list", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String list(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = (String) request.getSession().getAttribute("userRole");
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String deptCode = (String) request.getSession().getAttribute("userSection");
		String userName = (String) request.getSession().getAttribute("userName");	
		JSONArray list = rdtConfirmService.get(role.replace("'", ""),userName,objReq);	
		for (int i = 0 ; i < list.size(); i++) {
			JSONObject object = (JSONObject) list.get(i);
			String page = (String) object.get("ABBR");
			object.put("page",page.replace("DER_", ""));
			
		}
		json.put("list", list);

		return json.toJSONString();
	}
	private static String convertStringArrayToString(String[] strArr, String delimiter) {
		StringBuilder sb = new StringBuilder();
		for (String str : strArr)
			sb.append(str).append(delimiter);
		return sb.substring(0, sb.length() - 1);
	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/confirm/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String checkRunGraph(@RequestBody String req, HttpServletRequest request) throws Exception {
		String permGrp = (String) request.getSession().getAttribute("userSection");
		

//		String[] arrOfPermGrp = permGrp.split(",");
//		permGrp = arrOfPermGrp[0];
		
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String role = (String) request.getSession().getAttribute("userRole");
		String userId = (String) request.getSession().getAttribute("userName");

		String remark = (String) objReq.get("remark");	
		String data_date = (String) objReq.get("data_date");
		String confirmStatus = (String) objReq.get("confirmStatus");
		
		JSONArray dataList = (JSONArray) objReq.get("dataList");
		String[] idList = new String[dataList.size()];
		String[] idList2 = new String[dataList.size()];
		for (int i = 0 ; i < dataList.size(); i++) {
			JSONObject object = (JSONObject) dataList.get(i);
			System.out.println("object : "+object);
	
			String id = (String) object.get("ID")+"|"+(String) object.get("dept_code");
			
			idList[i] = id;
			idList2[i] = (String) object.get("ID");
		}
		JSONObject objReqLog = new JSONObject();
		objReqLog.put("group","*");
		objReqLog.put("frequency","ALL");
		objReqLog.put("data_date",data_date);
		
		List<Map<String, String>> resultsBF = rdtConfirmService.get2(role.replace("'", ""),userId,objReqLog);	

		String strIdList = convertStringArrayToString(idList, ",");
		System.out.println("strIdList : "+strIdList);
		String res = rdtConfirmService.Confirm(role.replace("'", ""),strIdList,Process.toDateSqlFormat(data_date) ,userId,confirmStatus,remark);
		System.out.println("Confirm : "+res);

		//if(res == "" || res == null ) {
			json.put("status", Action.SUCCESS);
			json.put("msg", "");
			
			Map<String, String> newValue = new HashMap<String, String>();
			Map<String, String> oldValue = new HashMap<String, String>();
			newValue.put("objid", Process.generateToken());
			oldValue.put("objid", Process.generateToken());
			newValue.put("data_date", data_date);
			oldValue.put("data_date", data_date);
			newValue.put("id", idList.toString());
			oldValue.put("id", idList.toString());
			newValue.put("status", confirmStatus);
			oldValue.put("status", confirmStatus);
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

			String actionText = "CONFIRM";
			if (!confirmStatus.equals("C")) {
				actionText = "UNCONFIRM";
			}
			
			List<Map<String, String>> results = rdtConfirmService.get2(role.replace("'", ""),userId,objReqLog);	
			Set<String> idSet = new HashSet<>(Arrays.asList(idList2));
			System.out.println("idSet : "+idSet);
			
			System.out.println("results log : "+results);
			
			Logger.setLogHdr(request, props, actionText, "", "S");
			
			List<Map<String, String>> filteredResults = new ArrayList<>();
			for (Map<String, String> map : results) {
				if (idSet.contains(map.get("ID"))) {
					filteredResults.add(map);
				}
			}
			int i = 1;
			System.out.println("filteredResults : "+filteredResults);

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
				data.setFieldName(data_date +"-"+result.get("Group")+"-"+result.get("Frequency")+"-"+result.get("Entity_name"));
				if(resultBF != null) {
					//data.setOldValue(resultBF.get("Lock_State"));
					String Lock_State = resultBF.get("Confirm_Status");
					if(Lock_State.equals("Confirmed")) {
						Lock_State = "CONFIRM";
					}else {
						Lock_State = "UNCONFIRM";
					}
					data.setOldValue(Lock_State);
				}
				
				String Lock_State_New = result.get("Confirm_Status");
				if(Lock_State_New.equals("Confirmed")) {
					Lock_State_New = "CONFIRM";
				}else {
					Lock_State_New = "UNCONFIRM";
				}
				data.setNewValue(Lock_State_New);
				//data.setNewValue(result.get("Lock_State"));
				Logger.setLogDtl(request, data);
				i++;
			}
//		
//		}else {
//			json.put("status", Action.FAIL);
//			json.put("msg", res);
//		}
		return json.toJSONString();
	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/confirm/getremark", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String getRemark(@RequestBody String req, HttpServletRequest request) throws Exception {
		String permGrp = (String) request.getSession().getAttribute("userSection");
		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		String data_date = (String) objReq.get("data_date");
		String data_id = (String) objReq.get("id");
		String dept_code = (String) objReq.get("dept_code");
		
		JSONArray list = rdtConfirmService.getRemark(dept_code,data_date,data_id);	
	
		json.put("list", list);

		return json.toJSONString();
	
	}
}
