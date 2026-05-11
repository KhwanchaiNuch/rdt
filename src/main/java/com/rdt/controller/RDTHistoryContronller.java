package com.rdt.controller;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

//import com.rdt.service.HistoryService;
import com.rdt.service.LogService;
import com.rdt.service.RDTRunGraphService;

@Controller
public class RDTHistoryContronller {
	LogService service = new LogService();

	@SuppressWarnings("unchecked")
	@RequestMapping(value = "maintenance/history", method = RequestMethod.POST, produces = {
			"application/json; charset=UTF-8" })
	public @ResponseBody String checkRunGraph(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String id = (String) objReq.get("id");	
//		String processDate = (String) objReq.get("processDate");
//		json.put("status", service.checkRunGraph(graphId,processDate));
		json = service.getHistory(id);
		
		return json.toJSONString();
	}

}
