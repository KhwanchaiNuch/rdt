package com.rdt.controller;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.service.FinalCounterpartyEntityService;
import com.rdt.service.FinalCounterpartyWEBService;
import com.rdt.service.Logger;
import com.rdt.service.SessionControl;

@Controller
@RequestMapping(value = "/counterpartyweb")
public class FinalCounterpartyWEBController {
	private FinalCounterpartyWEBService finalCounterpartyWEBService = new FinalCounterpartyWEBService();
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/getdatalist", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String getDataList(@RequestBody String req, HttpServletRequest request) throws Exception {
		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String entity = (String) objReq.get("entity");
		try {
			json.put("data", finalCounterpartyWEBService.getDataList(entity));

		} catch (ExceptionInInitializerError ex) {
			Logger.error(ex);
			ex.printStackTrace();
		}
		
		return json.toJSONString();

	}
}
