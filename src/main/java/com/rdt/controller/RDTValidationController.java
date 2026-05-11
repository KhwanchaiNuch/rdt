package com.rdt.controller;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.service.Logger;
import com.rdt.service.RDTValidationService;

@Controller
@RequestMapping(value = "/validation")
public class RDTValidationController {
	private RDTValidationService service = new RDTValidationService();
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getById", method = RequestMethod.POST, produces = {"application/json; charset=UTF-8" })
	public @ResponseBody String getById(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);
		
		String id = (String) objReq.get("id");
		String pcs_dte = (String) objReq.get("pcs_dte");
		String data_entity = (String) objReq.get("data_entity");
		try {
			json.put("data", service.getById(id,pcs_dte,data_entity));
		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		return json.toJSONString();
	}


}
