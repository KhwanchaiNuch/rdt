package com.rdt.service;

import java.util.Enumeration;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

public class UserInfo {

//    public static boolean setup = false;
//    public static String ip;
//    public static String userAgent;
//    public static String userName;
//    public static String userRole;

    public static void setInfo(HttpServletRequest req){
        HttpSession session = req.getSession();
        String ip = getClientIpAddress(req);
        String userAgent = req.getHeader("User-Agent");
//        String userName = "TEST_USER";
//        String userRole = "BKK_BDCC_SUPER";
        session.setAttribute("setup", true);
        session.setAttribute("ip", ip);
        session.setAttribute("userAgent", userAgent);
        session.setAttribute("systemMode", req.getAttribute("mode"));
//        session.setAttribute("userName", userName);
//        session.setAttribute("userRole", userRole);
        session.setAttribute("userName", req.getAttribute("user"));
        session.setAttribute("userRole", req.getAttribute("role"));
        session.setAttribute("userSection", req.getAttribute("section"));
    }

    public static String getClientIpAddress(HttpServletRequest request) {
        final String[] HEADERS_TO_TRY = {
                "X-Forwarded-For",
                "Proxy-Client-IP",
                "WL-Proxy-Client-IP",
                "HTTP_X_FORWARDED_FOR",
                "HTTP_X_FORWARDED",
                "HTTP_X_CLUSTER_CLIENT_IP",
                "HTTP_CLIENT_IP",
                "HTTP_FORWARDED_FOR",
                "HTTP_FORWARDED",
                "HTTP_VIA",
                "REMOTE_ADDR" };
        for (String header : HEADERS_TO_TRY) {
            String ip = request.getHeader(header);
            if (ip != null && ip.length() != 0 && !"unknown".equalsIgnoreCase(ip)) {
                return ip;
            }
        }
        return request.getRemoteAddr();
    }
}
