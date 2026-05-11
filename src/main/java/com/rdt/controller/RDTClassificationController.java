package com.rdt.controller;

import javax.servlet.http.HttpServletRequest;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.service.Process;
import com.rdt.service.RDTClassificationService;

@Controller
@RequestMapping(value = "/classification")
public class RDTClassificationController {
	private RDTClassificationService rdtClassification = new RDTClassificationService();	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/list", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String list(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		String clsId = (String) objReq.get("clsId");
		String dataSet = (String) objReq.get("dataSet");
		
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
		
		JSONArray list = rdtClassification.getByClsID(clsId, dataSet);
		json.put("list", list);

		return json.toJSONString();
	}
}
