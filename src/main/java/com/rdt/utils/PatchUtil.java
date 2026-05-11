//package th.co.psp.af.security.ciphers;
package com.rdt.utils;

import java.util.Map;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
//import javax.crypto.Cipher;
//import javax.crypto.spec.IvParameterSpec;
//import javax.crypto.spec.SecretKeySpec;
//import java.nio.charset.StandardCharsets;
//import java.util.Base64;

import com.rdt.service.Process;

public class PatchUtil {


	public String replaceBothDeptCode(HttpServletRequest request) {
		String deptCode = null;
		try {
        	System.out.println("userSection : " + (String) request.getSession().getAttribute("userSection"));
        	String section = (String) request.getSession().getAttribute("userSection");
        	String[] sectionList = section.replaceAll("(?i)BOTH,", "").replaceAll("(?i),BOTH", "").replace("'", "").split(",");
        	if(sectionList.length > 0){
        		//newValue.put("dept_code", sectionList[0]);
        		deptCode = sectionList[0];
        	}

		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException(e);
		}

		System.out.println("replaceBothDeptCode : " + deptCode);

		return deptCode;
	}


	public void log(Map<String, String> map) {
    	int i=1;
        for(Map.Entry<String, String> entry : map.entrySet()){
        	System.out.println("===== processing map Key "+  i  + "  :  " + entry.getKey() + " value = " + entry.getValue() ); i++;
        }

	}

}

