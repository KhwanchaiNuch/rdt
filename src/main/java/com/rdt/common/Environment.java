package com.rdt.common;

import javax.naming.InitialContext;
import javax.naming.NamingException;



import java.util.*;
import java.util.logging.Logger;

public class Environment {
	public static final String CTX_USERID="CTX_USERID"; 		
	private static final String INSTALL_ROOT="install.root";
	private final static String propertyFile = "af1.conf";
	private static final String INSTALL_SUB_ROOT="bin";
	public static final String log="logdelete"; 		
	public static final String logvalue="YES";
	private static IniFile env;
	private static InitialContext initContext;
	private static final Environment me=new Environment();
	public static final int CONTAINER_LIBERTY = 4;
	public static final int CONTAINER_JBOSS = 3;
	public static final int CONTAINER_WEBSPHERE = 2;
	public static final int CONTAINER_TOMCAT = 1;
	public static final int CONTAINER_NONE = 0;
	private static ThreadLocal<Object> threadLocal;
	private boolean standalone;
	
	private final Logger logger=Logger.getLogger(this.getClass().getName());
	
	protected Environment() {
		Locale.setDefault(Locale.US);
	
		String installRoot=System.getProperty(INSTALL_ROOT);
		if (installRoot==null)
			throw new RuntimeException("System variable 'install.root' is not set!");
		
		String ppname=installRoot+"/"+INSTALL_SUB_ROOT+"/"+propertyFile;
		
		try {
			env=new IniFile();
			env.load(ppname);
			Set<String> keys=env.keySet();
			env.resolve();
			System.out.println("Current Server: "+getProperty("current_server"));
		
		} catch(Exception ex) {
			System.out.println("Error: Environment initialization exception");
			ex.printStackTrace();
		}
	}
	
	public static Environment getInstance() {
		return me;
	}

	private Map<String,Object> getEnv() {
		return env.getMap();
	}
	
	public String getInstallRoot() {
		return (String)env.get(INSTALL_ROOT);
	}
	
	public String getUserId() {
		return (String)getThreadContext().get(CTX_USERID);
	}

	public void setUserId(String userid) {
		if (userid!=null)
			getThreadContext().put(CTX_USERID,userid);
		else
			getThreadContext().remove(CTX_USERID);
	}

	public void removeUserId() {
		getThreadContext().remove(CTX_USERID);
	}

	public void loadContext(Map<String,Object> map) {
		Set<String> keys = map.keySet();
		for (String key:keys) {
			getThreadContext().put(key,map.get(key));
		}
	}
	
	public InitialContext getInitialContext() {
		if (initContext == null) {
			try {
				initContext = new InitialContext();
			} catch (NamingException e) {
				System.out.println(
					"Error retrieving the initial context: " + e.getMessage());
			} // endtry
		}
		return initContext;
	}

	public String getProperty(String key) {
		String prop=(String)getEnv().get(key);
		return prop;
	}

	public void setProperty(String name, String value) {
		getEnv().put(name, value);
	}
	
	public boolean isStandAlone() {
		return standalone;
	}

	public void setStandalone(boolean standalone) {
		this.standalone=standalone;
	}	

	private int container=-1;
	public int getContainerType() {
		if (container==-1) {
			String con=(String)env.get("was.install.root");
			if (con!=null) 
				container = CONTAINER_WEBSPHERE;
			else {
				// Surasak M. - Consequence verify container type have to check JBoss before Tomcat
				con=(String)env.get("jboss.home.dir");
				if (con!=null)
					container=CONTAINER_JBOSS;
				else {
					con=(String)env.get("catalina.home");
					if (con!=null)
						container=CONTAINER_TOMCAT;
					else {
						con = (String)env.get("wlp.install.dir");
						if (con!=null)
							container=CONTAINER_LIBERTY;
						else
							container=CONTAINER_NONE;
					}
				}
			}
		}
		return container;
	} 

	public Map<String,Object> getThreadContext() {
		@SuppressWarnings("unchecked")
		Map<String,Object> context=(Map<String,Object>)getThreadLocal().get();
		if (context==null) {
			context=new HashMap<>();
			getThreadLocal().set(context);
		}
		return context;
	}

	private ThreadLocal<Object> getThreadLocal() {
		if (threadLocal==null) {
			threadLocal = new ThreadLocal<>();
		}
		return threadLocal;
	}



	
	
	
    

	public static void main(String[] args) {
		try {
			Environment env=Environment.getInstance();
		} catch(Throwable ex) {
			ex.printStackTrace();
		}
	}
}
