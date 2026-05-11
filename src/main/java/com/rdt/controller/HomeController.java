package com.rdt.controller;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.ResourceUtils;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.common.Environment;
import com.rdt.service.DefaultValue;
import com.rdt.service.Logger;
import com.rdt.service.MenuService;
import com.rdt.service.Process;
import com.rdt.service.ReleaseNotesDMS;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;
import com.rdt.utils.CiphersUtil;


@Controller
public class HomeController {

    @Value("${logon.mode}")                     private String mode;

    static List<Map<String,String>> testUser = new ArrayList<Map<String,String>>();
    private static final String HOME = "home_";
   // static Environment env = Environment.getInstance();
    @RequestMapping(value = "/home", method = RequestMethod.GET)
    public String home(HttpServletRequest request, HttpServletResponse response) throws Exception {
    	System.out.println("=====  RDT : Home Controller =====");
    	System.out.println("****** RDT mode :" + mode);
    	//mode = "production";
    	
        HttpSession session = request.getSession();
        String  currentServer = "";
 
        if(mode.equals(DefaultValue.DEV)){
            if(request.getSession().getAttribute("userName") == null){
                response.sendRedirect("logon");
            }
            
            session.setAttribute("currentServer", currentServer);

            return HOME;
        }else if(mode.equals(DefaultValue.PRODUCTION)){
            boolean find = false;
            boolean findRole = false;
            String RoleSession = "";
            String Section = "";
            RoleTableService roleService = new RoleTableService();

            if(request.getCookies() != null){
            	System.out.println("****** RDT Found Cookie ");
                for (int i = 0; i < request.getCookies().length; i++) {
                    if("ID".equals(request.getCookies()[i].getName())){
                        find = true;
                    	request.setAttribute("user", CiphersUtil.decrypt(request.getCookies()[i].getValue()));
                    	request.setAttribute("mode", mode);

                    	System.out.println("****** RDT  Found UserId Cookie :" + request.getCookies()[i].getName());
                    	System.out.println("****** RDT Set User :" + CiphersUtil.decrypt(request.getCookies()[i].getValue()));
                    }

                    if("Role".equals(request.getCookies()[i].getName())) {
                    	findRole = true;
                    	RoleSession = CiphersUtil.decrypt(request.getCookies()[i].getValue());
                    	RoleSession = RoleSession.replace(",", "','");
                    	RoleSession = "'" + RoleSession +  "'" ;
                    	request.setAttribute("role", RoleSession);

                    	System.out.println("****** RDT Found Role Cookie");
                    	System.out.println("****** RDT Set Role :" + RoleSession);
                    }
                }

                Section = roleService.getDeptCode(RoleSession, "DEPT_CODE");
                request.setAttribute("section", Section);
            	System.out.println("****** RDT Set Section :" + Section);

                if(!find) System.out.println("****** RDT Not Found UserId Cookie ");
                if(!findRole) System.out.println("****** RDT Not Found Role Cookie ");

                try{
                    SessionControl.setup(request);
                }catch(Exception err) {
                    Logger.debug("Error Logon : "+err.toString());
                }
                
                Environment env = Environment.getInstance();
	             if(env.getProperty("current_server") != null) {
	            	currentServer = env.getProperty("current_server");
	            }
            }
           

            session.setAttribute("currentServer", currentServer);
            
            if(!find){
                response.sendRedirect("../portal");
            }else{
                return HOME;
            }
        }
        return null;
    }

    @SuppressWarnings("unchecked")
	@RequestMapping(value = "/getMode", method = RequestMethod.GET, produces={"application/json; charset=UTF-8"})
    public @ResponseBody String getMode(HttpServletRequest req) throws Exception {

    	String strStatus = "fail";
    	String strMessage = "This server is not allowed to see Release Notes.";
    	String strEntServer = mode.toLowerCase();

    	if(mode.equals(DefaultValue.DEV) || mode.equals(DefaultValue.PRODUCTION)){
    		strStatus = "pass";
    		strMessage = "This server is "+strEntServer.substring(0, 1).toUpperCase() + strEntServer.substring(1)+".";
    	}

    	JSONObject json = new JSONObject();
    	json.put("status", strStatus);
    	json.put("message", strMessage);
    	return json.toString();
    }

    @SuppressWarnings("unchecked")
   	@RequestMapping(value = "/getReleaseNotes", method = RequestMethod.GET, produces={"application/json; charset=UTF-8"})
       public @ResponseBody String getReleaseNotes(HttpServletRequest req) throws Exception {
       	JSONObject json = new JSONObject();
       	json.put("data", new ReleaseNotesDMS().getReleaseNotes());
       	return json.toString();
    }

    @RequestMapping(value = "/releasenoteV1", method = RequestMethod.GET)
    public String releasenoteV1(Model model, HttpServletRequest request, HttpServletResponse response) throws Exception {

    	String filePath = "/release-note/release-note.txt";
    	String text = "";

    	FileInputStream fstream = new FileInputStream(request.getSession().getServletContext().getRealPath(filePath));
    	List<String> arrReleaseNoteReturn = new ArrayList<String>();
    	InputStreamReader i = new InputStreamReader(fstream, "UTF-8");
    	BufferedReader in = new BufferedReader(i);

		String strReleaseNoteReturn = "";
		String flagHeader = "head-";
		String flagDetail = "detail-";
		String strClass = "";

		while((text = in.readLine()) != null){
			strClass = "release-note";
			strReleaseNoteReturn = text;
			if(text.toLowerCase().startsWith(flagHeader)){
				strClass = flagHeader+strClass;
				text = text.substring(5);
				text = text.substring(flagHeader.length());
			}else if(text.toLowerCase().startsWith(flagDetail)){
				strClass = flagDetail+strClass;
				text = text.substring(flagDetail.length());
			}
			//strLine = Process.toThai(strLine);
			strReleaseNoteReturn = "<div class='"+strClass+"'>"+text+"</div>";
			arrReleaseNoteReturn.add(strReleaseNoteReturn);
		}
		in.close();
		/*
		while ((strLine = br.readLine()) != null){
			strClass = "release-note";
			strReleaseNoteReturn = strLine;
			if(strLine.toLowerCase().startsWith(flagHeader)){
				strClass = flagHeader+strClass;
				strLine = strLine.substring(5);
				strLine = strLine.substring(flagHeader.length());
			}else if(strLine.toLowerCase().startsWith(flagDetail)){
				strClass = flagDetail+strClass;
				strLine = strLine.substring(flagDetail.length());
			}
			//strLine = Process.toThai(strLine);
			strReleaseNoteReturn = "<div class='"+strClass+"'>"+strLine+"</div>";
			arrReleaseNoteReturn.add(strReleaseNoteReturn);
		}
		in.close();
		*/
    	model.addAttribute("arrReleaseNote", arrReleaseNoteReturn);
    	return "releasenote";
    }

    @RequestMapping(value = "/logon", method = RequestMethod.GET)
    public String logon(Model model,HttpServletRequest req, HttpServletResponse res) throws Exception {
        if(mode.equals(DefaultValue.DEV)){
            String referer = req.getHeader("Referer");
            model.addAttribute("users",testUser);
            model.addAttribute("referer",referer);
            return "logon";
        }else if(mode.equals(DefaultValue.PRODUCTION)){
            res.sendRedirect("../portal");
        }
        return null;
    }

    @RequestMapping(value = "/logon", method = RequestMethod.POST)
    public String submitLogon(Model model,HttpServletRequest req, HttpServletResponse res) throws Exception {
        if(req.getParameter("user") != null){
            for(Map<String,String> m : testUser){
                if(m.get("user").equals(req.getParameter("user"))){
                    req.setAttribute("user", m.get("user"));
                    req.setAttribute("role", m.get("role"));
                    req.setAttribute("section", m.get("section"));
                    req.setAttribute("mode", mode);
                    break;
                }
            }
            try{
                SessionControl.setup(req);
            }catch(Exception err)
            {
                Logger.debug("Error Logon : "+err.toString());
            }
            if(Process.isNullOrEmpty(req.getParameter("referer"))){
                res.sendRedirect("home");
            }else{
                String urlPrev = req.getParameter("referer");
                if(urlPrev.indexOf("rdt") < 0){
                    String url = req.getScheme() + "://" + req.getServerName() + ":" + req.getServerPort();
                    urlPrev = url + "/rdt/home";
                }
                res.sendRedirect(urlPrev);
            }
        }else{
            model.addAttribute("users",testUser);
            model.addAttribute("error", "Please select user.");
        }
        return "logon";
    }

    @SuppressWarnings("unchecked")
    public static void setUser(){
        testUser = new ArrayList<Map<String,String>>();
        try {
            String path = "classpath:users.json";
            File file = ResourceUtils.getFile(path);
            FileReader reader = new FileReader(file);
            JSONParser parser = new JSONParser();
            testUser = (List<Map<String,String>>) parser.parse(reader);
        } catch (Exception e) {
            Logger.debug("Error reading JSON :"+e);
        }

    }

    @RequestMapping(value = "/reload", method = RequestMethod.GET)
    public String refresh(HttpServletRequest req, HttpServletResponse res) throws Exception {
        Bootstrap.installData();
        MenuService.setUserMenu(req);
        res.sendRedirect("home");
        return HOME;
    }
    @RequestMapping(value = "/lang/{lang}", method = RequestMethod.GET)
    public void lang(@PathVariable String lang,HttpServletRequest req, HttpServletResponse res) throws Exception {
        SessionControl.switchLang(req, lang);
        String referer = req.getHeader("Referer");
        res.sendRedirect(referer);
    }
    @RequestMapping(value = "/report/reconcile", method = RequestMethod.GET)
    public String reconcile() throws Exception {
        return "rc";
    }
    @RequestMapping(value = "/report/execute", method = RequestMethod.GET)
    public String execute() throws Exception {
        return "execute";
    }

    @RequestMapping(value = "/tracksession", method = RequestMethod.GET)
    public @ResponseBody String sessionTracking(HttpServletRequest request) throws Exception {
    	Boolean sessionTimeout = false;
    	Boolean reqSessionTimeout = false;
    	Boolean sessionIDNull = false;
    	Boolean sessionInvalid = false;
    	JSONObject json = new JSONObject();
    	if (request.getRequestedSessionId() != null  && !request.isRequestedSessionIdValid()) {
    		reqSessionTimeout = true; }
    	if (request.getRequestedSessionId() == null ) {sessionIDNull = true;}
    	if (!request.isRequestedSessionIdValid()) {sessionInvalid = true;	}
    	if(request.getSession().getAttribute("userName") == null){sessionTimeout = true;}

    	System.out.println("===== Request Session Timeout : " + reqSessionTimeout.toString());
    	System.out.println("===== Session ID Null : " + sessionIDNull.toString());
    	System.out.println("===== Session Invalid : " + sessionInvalid.toString());
    	System.out.println("=====Session UserId Is Null : " + sessionTimeout.toString());

    	json.put("timeout", sessionTimeout);
    	json.put("reqSessionTimeout", reqSessionTimeout);
    	json.put("sessionIDNull", sessionIDNull);
    	json.put("sessionInvalid", sessionInvalid);

    	return json.toString();
    }
    @RequestMapping(value = "/logout", method = RequestMethod.GET)
    public void logout(HttpServletRequest req, HttpServletResponse res) throws Exception {
        HttpSession session = req.getSession();
        session.invalidate();

//  ===== remove  code : delete cookies ; thiraphat 2021-08-25
//        Cookie[] cookies = req.getCookies();
//        if (cookies != null){
//            for (Cookie cookie : cookies) {
//                cookie.setValue("");
//                cookie.setPath("/");
//                cookie.setMaxAge(0);
//                res.addCookie(cookie);
//            }
//        }

        res.sendRedirect("../portal/logout");
    }
}
