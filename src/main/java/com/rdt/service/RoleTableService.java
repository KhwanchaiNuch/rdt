package com.rdt.service;

import java.util.Enumeration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.json.simple.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rdt.dao.Query;
import com.rdt.dao.RoleTableDao;
import com.rdt.model.RoleFunction;
import com.rdt.model.RoleTable;
import com.rdt.service.Process;

public class RoleTableService {
    private ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
    private RoleTableDao role = (RoleTableDao)context.getBean("roleTableDao");
    private Query query = (Query) context.getBean("queryRDT");
    private String SystemMode = "dev";
    private Boolean DevMaintPerm = true;

    public RoleTable listRole(String roleId,String tableId){
        List<RoleTable> data = role.list(roleId, tableId);
        if(data.size() > 0){
            return data.get(0);
        }
        return new RoleTable();
    }

    public RoleFunction getRole(String roleId,String fcnCode){
        List<RoleFunction> data = role.list("RDT", roleId, fcnCode);
        if(data.size() > 0){
            return data.get(0);
        }
        return new RoleFunction();
    }

    public String getFncCode(){
        RequestAttributes requestAttributes = RequestContextHolder.currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        String fncCode = "";
        String uri = request.getRequestURI();
        String[] uriSplit = uri.split("/");
        if(uriSplit.length >= 4){
            if(uriSplit[3].indexOf("?")>0)
                uriSplit[3] = uriSplit[3].substring(0,uriSplit[3].indexOf("?"));
            String nav = MenuService.menuNav.get(uriSplit[2]+"/"+uriSplit[3]);
            if(nav != null){
                String[] navSplit = nav.split("/");
                RoleTableService roleService = new RoleTableService();
                RoleFunction role = roleService.getRole((String) request.getSession().getAttribute("userRole"), navSplit[1]);
                fncCode = role.getFcnCode() == null ? "" : role.getFcnCode();
            }
        }
        System.out.println("getFncCode() :"  + fncCode);

        return fncCode;
    }
	
    public Boolean getMaintenancePermission(String roleId,String fcnCode,String deptCode){
    	roleId = roleId.replace("'", "");
    	List<Map<String, String>> data = role.maintenancePerm( roleId, fcnCode,deptCode);
    	Boolean maintPerm= false;
    	String perm = "";

    	 for(Map<String,String> m : data){
    		 perm= m.get("FCN_PERMISSION");
    	 }

    	 if(perm.equals("Y")) maintPerm = true;
    	 else if(perm.equals("N")) maintPerm = false;

         //if(SystemMode.equals(DefaultValue.DEV))	 maintPerm = true;

//    	 System.out.println("Role :"  + roleId);
//    	 System.out.println("FcnCode :"  + fcnCode);
//    	 System.out.println("DeptCode :"  + deptCode);
//    	 System.out.println("Mode :"  + deptCode);
//    	 System.out.println("Permission :"  + perm + "(" + maintPerm + ")" );

       return maintPerm;
    }

    public Boolean permission(Map<String,String> param){

    	List<Map<String, String>> data = role.maintenancePerm( param);
    	Boolean maintPerm= false;
    	String perm = "";

    	 for(Map<String,String> m : data){
    		 perm= m.get("FCN_PERMISSION");
    	 }

    	 if(perm.equals("Y")) { maintPerm = true;}
    	 else if(perm.equals("N")) {maintPerm = false;}
    	 


       return maintPerm;
    }
    
    public Boolean getLockState(Map<String,String> param){

    	//List<Map<String, String>> data = query.getLockState( param);
    	
    	final String entity_group = param.get("entity_group");
    	final String frequency = param.get("frequency");
    	final String data_date = param.get("data_date");
    	 System.out.println("select * from dbo.getLockState('"+entity_group+"','"+frequency+"','"+Process.toDateSqlFormat(data_date)+"')");
    	List<Map<String, String>> data = query.list("select * from dbo.getLockState('"+entity_group+"','"+frequency+"','"+Process.toDateSqlFormat(data_date)+"')");
    	Boolean maintPerm= false;
    	String perm = "";

    	 for(Map<String,String> m : data){
    		 
    		 System.out.println("getLockState : "+m);
    		 perm= m.get("lock_state");
    	 }

    	 if(perm.equals("Y")) { maintPerm = true;}
    	 else if(perm.equals("N")) {maintPerm = false;}
    	 


       return maintPerm;
    }
    public JSONObject requestGetPerm(String role,String deptCode, String action, HttpServletRequest request) {
    	String mode = "";
    	if(Process.isNullOrEmpty(role))  role = (String) request.getSession().getAttribute("userRole");
    	if(Process.isNullOrEmpty(deptCode)) deptCode = (String) request.getSession().getAttribute("userSection");
    	if(Process.isNullOrEmpty(action))  action = "undefined";
        System.out.println("Action : " + action);
        if(action.toLowerCase().equals("new")) {
        	mode = "A";
        } else if(action.toLowerCase().equals("edit")) {
        	mode = "U";
        }
    	Map<String, String> param = new HashMap<String,String>();
    	param.put("roleId",role);
    	param.put("deptCode",deptCode);
    	param.put("fcnCode",getFncCode());
    	param.put("mode",mode);
        Boolean maintPerm = permission(param);
        JSONObject json = new JSONObject();
        String status = Action.FAIL;
        String msg = "You have no authorize";
        json.put("maintPerm", maintPerm);
        json.put("status", status);
        json.put("message", msg);
    	return json;
    }
    public Boolean requestGetDeletePerm(HttpServletRequest request,Map<String, String> removeValue) {
    	Boolean deletePerm = true;
    	String deptCode = null;
    	if(Process.isNotNull(removeValue.get("deptCode"))) deptCode = removeValue.get("deptCode");
    	if(Process.isNotNull(removeValue.get("dept_code"))) deptCode = removeValue.get("dept_code");
    	Map<String, String> param = new HashMap<String,String>();
    	param.put("roleId",(String) request.getSession().getAttribute("userRole"));
    	param.put("deptCode", deptCode);
    	param.put("fcnCode",getFncCode());
    	param.put("mode","D");
    	deletePerm = permission(param);
    	return deletePerm;
    }

    public Boolean editPerm(String roleId,String fcnCode,String deptCode,String mode){
    	Boolean maintPerm= getMaintenancePermission(roleId,fcnCode,deptCode);

       return maintPerm;
    }
    public List<Map<String, String>> getDeptCodeMaintenance(Map<String, String> param){
    	List<Map<String, String>> maintPerm= role.maintenancePerm(param);

       return maintPerm;
    }

    public Boolean editPerm(HttpServletRequest request,String fcnCode,String deptCode){
    	String roleId = (String) request.getSession().getAttribute("userRole");
    	Boolean maintPerm= getMaintenancePermission(roleId,fcnCode,deptCode);

       return maintPerm;
    }

    public Boolean editPerm(HttpServletRequest request,String fcnCode){
    	String deptCode = (String) request.getSession().getAttribute("userSection");
    	String roleId = (String) request.getSession().getAttribute("userRole");
    	Boolean maintPerm= getMaintenancePermission(roleId,fcnCode,deptCode);
    	//System.out.println("Get DeptCode From Session  :"  + deptCode);

       return maintPerm;
    }

    public String getSearchPermission(String roleId,String fcnCode){
    	List<Map<String, String>> data = role.searchPerm( roleId, fcnCode);
    	String perm= "";

    	 for(Map<String,String> m : data){
    		 perm= m.get("FCN_PERMISSION");
    	 }

       return perm;
    }

    public String getDeptCode(String roleId,String fcnCode){
    	roleId= roleId.replace("'", "");
    	List<Map<String, String>> data = role.searchPerm( roleId, fcnCode);
    	String deptCode= "";

    	 for(Map<String,String> m : data){
    		 deptCode= m.get("ROLE_DEPARTMENT");
    	 }

       return deptCode;
    }

    public String getSystemMode(HttpServletRequest request){
//    	Enumeration<String> attributes = request.getSession().getAttributeNames();
//    	while (attributes.hasMoreElements()) {
//    	    String attribute = (String) attributes.nextElement();
//    	    System.out.println(attribute+" : "+request.getSession().getAttribute(attribute));
//    	}

    	return (String) request.getSession().getAttribute("systemMode");

    }
}
