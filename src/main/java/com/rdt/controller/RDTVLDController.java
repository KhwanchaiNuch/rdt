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
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.model.AuditLogDtl;
import com.rdt.service.Action;
import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;
import com.rdt.service.RDTConfigService;
import com.rdt.service.RDTRunGraphService;
import com.rdt.service.RDTVLDService;

@Controller
//@RequestMapping(value = "/vld")
@RequestMapping(value = "/confirmapprove")
public class RDTVLDController {
	private RDTVLDService rdtVLDService = new RDTVLDService();
	RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	private RDTConfigService rdtConfigService = new RDTConfigService();
	
	private final String TABLE_NAME = "SUBMISSION_CONTROL";
	private final String MAIN_MENU = "CONFIRM/APPROVE";
	private final String MENU_GROUP = "CONFIRM/APPROVE";
	private final String MENU = "APPROVE";
	static Map<String, String> props;

	
	@Value("${jdbc.schema.rdt}") private String DB_NAME;
	@RequestMapping(value = "/approve", method = RequestMethod.GET)
	public String justicCounterpartyFinal(Model model, HttpServletRequest req, HttpServletResponse res)
			throws Exception {
		props = Process.setProperties(DB_NAME, TABLE_NAME,MAIN_MENU,MENU_GROUP,MENU, req);       
		return "approveReports";
	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/approve/list", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String list(@RequestBody String req, HttpServletRequest request) throws Exception {
		String role = (String) request.getSession().getAttribute("userRole");
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String deptCode = (String) request.getSession().getAttribute("userSection");
		String userName = (String) request.getSession().getAttribute("userName");	
		String data_date = (String) objReq.get("data_date");	
		JSONArray list = rdtVLDService.get(role.replace("'", ""),userName,objReq);	
		
		System.out.println("objReq : "+objReq);
		for (int i = 0 ; i < list.size(); i++) {
			JSONObject object = (JSONObject) list.get(i);
			
			String page = (String) object.get("ABBR");
			String frequency = (String) object.get("Frequency");
//			String graphFreq = "*";
//			if(frequency.equals("Daily")) { graphFreq = "D" ; } else if(frequency.equals("Monthly")) { graphFreq = "M" ; } 			
//			JSONObject objApproveGraph = rdtVLDService.getApproveGraph(role.replace("'", ""),page.replace("DER_", ""),graphFreq);
//			object.put("graphIDs", objApproveGraph.get("GRAPH_PERMISSION"));
			//getSUBMISSIONCONTROL.()
			String ABBR =  (String) object.get("ABBR");
			String entity = ABBR.replace("DER_", "");
			String  submitType = frequency.substring(0, 1);
			
			JSONObject res = rdtVLDService.getSUBMISSIONCONTROL(data_date,entity,submitType);
	
			if(res.get("approve_userid")!= null) {
				object.put("approve_userid", res.get("approve_userid").toString());
			}else {
				object.put("approve_userid", "");
			}
			
			if(res.get("approve_date")!= null) {
				object.put("approve_date", res.get("approve_date").toString());
			}else {
				object.put("approve_date", "");
			}
			
			System.out.println("res : "+res);
			object.put("page",page.replace("DER_", ""));
			
		}
		json.put("list", list);
		String resConfig = "N";
		resConfig = rdtConfigService.getConfigVal1("Approve");
		json.put("status_check_approve", resConfig);
		

		return json.toJSONString();
	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/approve/processing", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String checkRunGraph(@RequestBody String req, HttpServletRequest request) throws Exception {
		String permGrp = (String) request.getSession().getAttribute("userSection");
		

		String[] arrOfPermGrp = permGrp.split(",");
		permGrp = arrOfPermGrp[0];
		
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		String role = (String) request.getSession().getAttribute("userRole");
		String userId = (String) request.getSession().getAttribute("userName");

		String remark = (String) objReq.get("remark");	
		String data_date = (String) objReq.get("data_date");
		JSONArray dataList = (JSONArray) objReq.get("dataList");
		
		for (int i = 0 ; i < dataList.size(); i++) {
			JSONObject object = (JSONObject) dataList.get(i);
			String page = (String) object.get("page");
			String graphIDs = (String) object.get("Graph_Id");
			String frequency = (String) object.get("Frequency");
			String[] graphIDsArray = graphIDs.split(",");
			json = rdtRunGraphService.refreshData(graphIDsArray,data_date, userId, role, page,request);
			System.out.println("frequency : "+frequency);
			if(frequency.equals("Monthly")) {
				frequency = "M";
			}else if(frequency.equals("As Request")) {
				frequency = "R";
			}else if(frequency.equals("As Occur")) {
				frequency = "A";
			}else if(frequency.equals("Quarterly")) {
				frequency = "Q";
			}else if(frequency.equals("Yearly")) {
				frequency = "Y";
			}else {
				frequency = "D";
			}		
			Map<String, String> newValue = new HashMap<String, String>();
			newValue.put("remark", remark);
			newValue.put("entity", page);
			newValue.put("data_date", data_date);
			newValue.put("userId", userId);
			newValue.put("frequency", frequency);
			JSONObject resBF = rdtVLDService.getSUBMISSIONCONTROL(data_date,page,frequency);

			String res = rdtVLDService.Approve(newValue,permGrp,request,"SUBMISSION_CONTROL");
			
			JSONObject resNEW = rdtVLDService.getSUBMISSIONCONTROL(data_date,page,frequency);

			System.out.println("Approve : "+res);
			String status = (String) json.get("status");
			if(status == Action.FAIL) {
				json.put("page_index", i);
				json.put("page_data", object);
				break;
			}else {
				json.put("page_index", "");
				json.put("page_data", "");
				
				Map<String, String> newValueLog = new HashMap<String, String>();
				Map<String, String> oldValueLog = new HashMap<String, String>();
				newValueLog.put("objid", Process.generateToken());
				oldValueLog.put("objid", Process.generateToken());
				newValueLog.put("data_date", data_date);
				oldValueLog.put("data_date", data_date);
				newValueLog.put("id", resNEW.get("entity").toString());
				oldValueLog.put("id", resBF.get("entity").toString());
				newValueLog.put("status", resNEW.get("state").toString());
				oldValueLog.put("status", resBF.get("state").toString());
				newValueLog.put("remark", remark);
				oldValueLog.put("REMARK", remark);
				
				newValueLog.put("pcs_dte", "");
				oldValueLog.put("pcs_dte", "");
				newValueLog.put("start_dte", "");
				oldValueLog.put("start_dte", "");
				newValueLog.put("end_dte", "");
				oldValueLog.put("end_dte", "");
				newValueLog.put("data_date", "");
				oldValueLog.put("data_date", "");
				newValueLog.put("remark_1", "");
				oldValueLog.put("remark_1", "");
				newValueLog.put("remark_2", "");
				oldValueLog.put("remark_2", "");
				newValueLog.put("remark_3", "");
				oldValueLog.put("remark_3", "");
				newValueLog.put("remark_4", "");
				oldValueLog.put("remark_4", "");
				newValueLog.put("remark_5", "");
				oldValueLog.put("remark_5", "");
				newValueLog.put("sys_id", "");
				oldValueLog.put("sys_id", "");
				newValueLog.put("GRPHID", "");
				oldValueLog.put("GRPHID", "");
				
				String actionText = "APPROVE";
				Logger.setLogHdr(request, props, actionText, "", "S");
				
				AuditLogDtl data = new AuditLogDtl();
				data.setSeqNo(i);
				data.setSeqField(1);
				data.setFieldName(data_date +"-"+page+"-"+page);
				if(resBF != null) {
					//data.setOldValue(resultBF.get("Lock_State"));
					String Lock_State = resBF.get("state").toString();
					if(Lock_State.equals("6")) {
						Lock_State = "APPROVE";
					}else {
						Lock_State = "UNAPPROVE";
					}
					data.setOldValue(Lock_State);
				}
				
				String Lock_State_New = resNEW.get("state").toString();
				if(Lock_State_New.equals("6")) {
					Lock_State_New = "APPROVE";
				}else {
					Lock_State_New = "UNAPPROVE";
				}
				data.setNewValue(Lock_State_New);
				//data.setNewValue(result.get("Lock_State"));
				Logger.setLogDtl(request, data);

				
			}
			
		}
		
		return json.toJSONString();
	}
}
