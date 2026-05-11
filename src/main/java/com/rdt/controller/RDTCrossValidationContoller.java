package com.rdt.controller;

import java.util.HashMap;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.service.Logger;
import com.rdt.service.Process;
import com.rdt.service.RDTCrossValidationService;
import com.rdt.service.RDTRunGraphService;


@Controller
@RequestMapping(value = "/validation")
public class RDTCrossValidationContoller {
	private RDTCrossValidationService rdtCVLDservice = new RDTCrossValidationService();
	private RDTRunGraphService rdtRunGraphService = new RDTRunGraphService();
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cvld/list", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String list(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
	
		JSONArray list = rdtCVLDservice.get(objReq);	
		for (int i = 0 ; i < list.size(); i++) {
			JSONObject object = (JSONObject) list.get(i);


			
		}
		json.put("list", list);

		return json.toJSONString();
	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cvld/listvalidate", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8"})
	public @ResponseBody String listRevalidate(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
	
		JSONArray list = rdtCVLDservice.getRevlidate(objReq);	
		for (int i = 0 ; i < list.size(); i++) {
			JSONObject object = (JSONObject) list.get(i);


			
		}
		json.put("list", list);

		return json.toJSONString();
	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/cvld/getList", method = RequestMethod.GET, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getList(@RequestParam("fq") String frequenCy,@RequestParam("ds") String dataSet, HttpServletRequest req) throws Exception {

		JSONObject json = new JSONObject();	
		if (Process.isNullOrEmpty(dataSet))
			dataSet = Process.dateNow();
		System.out.println("FREQ : "+frequenCy);
		System.out.println("json : "+json.toJSONString());
		json.put("Frequency",frequenCy);	
		

        
		String role = (String) req.getSession().getAttribute("userRole");
		Map<String, String> param = new HashMap<String, String>();
		param.put("roleId", role);
	
		
		
		json.put("permRunGraph", rdtRunGraphService.getGraphPermission(role,"XVAL",frequenCy));
		
	
		
		return json.toJSONString();

	}

}
