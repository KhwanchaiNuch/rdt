package com.rdt.controller;

import java.util.Arrays;
import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.servlet.handler.HandlerInterceptorAdapter;

import com.rdt.model.RoleFunction;
import com.rdt.service.DefaultValue;
import com.rdt.service.Logger;
import com.rdt.service.MenuService;
import com.rdt.service.Process;
import com.rdt.service.RoleTableService;
import com.rdt.service.SessionControl;

public class HandlerInterceptor extends HandlerInterceptorAdapter {

    @Value("${logon.mode}")                     private String mode;
    
    public static final String CSP_POLICY_DEFAULT_SRC_SELF = "default-src 'self'";
	public static final String CSP_POLICY_FRAME_ANCESTORS_SELF = "frame-ancestors 'self'";
	public static final String CSP_POLICY_FORM_ACTION_SELF = "form-action 'self'";
	public static final String CSP_POLICY_SCRIPT_ACTION_SELF = "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googleusercontent.com";
	public static final String CSP_POLICY_STYLE_ACTION_SELF = "style-src 'self' 'unsafe-inline' https://*.googleusercontent.com";
	public static final String CSP_POLICY_FONT_ACTION_SELF = "font-src 'self' https://*.googleusercontent.com";
	public static final String CSP_POLICY_CONTECT_SECURITY_SELF = "img-src * 'self' data: https:;";

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        boolean setup = true;
        
        String cspPolicy = String.join(";"
				, CSP_POLICY_DEFAULT_SRC_SELF 
				, CSP_POLICY_SCRIPT_ACTION_SELF
				, CSP_POLICY_STYLE_ACTION_SELF
				, CSP_POLICY_FONT_ACTION_SELF,
				CSP_POLICY_CONTECT_SECURITY_SELF
				);
//		
		response.addHeader("Cache-Control", "no-cache, no-store, max-age=0");
		response.addHeader("X-Frame-Options", "SAMEORIGIN");
		response.addHeader("Content-Security-Policy", cspPolicy);
        
        String uri = request.getRequestURI();
        if(mode.equals(DefaultValue.DEV)){
            if(request.getSession().getAttribute("setup")!=null)
                if(!(boolean)request.getSession().getAttribute("setup"))
                    setup = false;
            else
                setup = false;
            if(setup){
                SessionControl.setup(request); 
                response.sendRedirect(request.getContextPath() + "/home");
                return false;
            }
        }else if(mode.equals(DefaultValue.PRODUCTION) && uri.indexOf("home") < 1 && uri.indexOf("resources") < 1 && uri.indexOf("rdt_service") < 1){
            boolean find = false;
            if(request.getCookies() != null)
                for (int i = 0; i < request.getCookies().length; i++) {
                    if("ID".equals(request.getCookies()[i].getName()))
                        find = true;
                }
            if(find){
                if(request.getSession().getAttribute("userName")==null){
                    response.sendRedirect("/rdt");
                    return false;
                }
            }else{
                response.sendRedirect("/portal");
                return false;
            }
        }
        if(uri.indexOf(".") < 1 && uri.indexOf("resources") < 1 && uri.indexOf("rdt_service") < 1){
            String[] uriSplit = uri.split("/");
            if(uriSplit.length >= 4){
                String nav = MenuService.menuNav.get(uriSplit[2]+"/"+uriSplit[3]);
                if(nav != null){
                    String[] navSplit = nav.split("/");
                    int dddd = navSplit.length;
                    dddd = dddd-1;
                    RoleTableService roleService = new RoleTableService();
                    RoleFunction role = roleService.getRole((String) request.getSession().getAttribute("userRole"), navSplit[dddd]);
                    
                    if(role.getFcnCode()==null){
                        response.sendRedirect(request.getContextPath() + "/home");
                        return false;
                    }
                }
            }
        }
        

		
        return true;
    }
    
    @Override
    public void postHandle(HttpServletRequest request, HttpServletResponse response, Object object, ModelAndView modelAndView) throws Exception {
        
    }
    
    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object object, Exception exception) throws Exception {
        
    }

}
