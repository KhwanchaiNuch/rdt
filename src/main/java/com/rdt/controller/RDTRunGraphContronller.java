package com.rdt.controller;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.service.RDTRunGraphService;

@Controller
public class RDTRunGraphContronller {
	RDTRunGraphService service = new RDTRunGraphService();
//	String role = (String) req.getSession().getAttribute("userRole");
//	String userId = (String) req.getSession().getAttribute("userName");
//	rdtRunGraphService.runGraph("10/10/2021",userId,role,"JCP");
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "management/graph/run", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String runGraph(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		String role = (String) request.getSession().getAttribute("userRole");
		String userId = (String) request.getSession().getAttribute("userName");
		String graphIDs = (String) objReq.get("graphIDs");
		String processDate = (String) objReq.get("processDate");
		String page = (String) objReq.get("page");
		System.out.println("graphIDs : "+graphIDs);
		String[] graphIDsArray = graphIDs.split(",");
		System.out.println("graphIDsArray : "+graphIDsArray);
		
		json = service.refreshData(graphIDsArray,processDate, userId, role, page,request);
		
		
		return json.toJSONString();
	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "management/graph/check", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String checkRunGraph(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String graphId = (String) objReq.get("graphId");	
		String processDate = (String) objReq.get("processDate");
		json.put("status", service.checkRunGraph(graphId,processDate));
		return json.toJSONString();
	}

}
