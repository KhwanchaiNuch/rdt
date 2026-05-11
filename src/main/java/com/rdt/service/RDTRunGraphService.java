package com.rdt.service;


import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.Socket;
import java.net.URL;
import java.net.URLEncoder;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Enumeration;
import java.util.Hashtable;
import java.util.List;
import java.util.Map;
import javax.net.ssl.HostnameVerifier;
import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLEngine;
import javax.net.ssl.SSLPeerUnverifiedException;
import javax.net.ssl.SSLSession;
import javax.net.ssl.SSLSocketFactory;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509ExtendedTrustManager;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.json.simple.parser.ParseException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import com.google.gson.Gson;
import com.rdt.dao.Query;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;


import java.security.cert.Certificate;
import java.security.cert.X509Certificate;

public class RDTRunGraphService {
	private static Logger logger = LogManager.getLogger(RDTRunGraphService.class);
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");
	
	private final static String JSESSIONID_COOKIE = "JSESSIONID";
	private final static String LTPA_TOKEN_COOKIE = "LtpaToken";
	private final static String LTPA_TOKEN2_COOKIE = "LtpaToken2";
	
	
	public JSONArray getGraphPermission(String role, String page) {
		return null;
	}
	public JSONArray getGraphPermission(String role, String page,String type) {
		System.out.println("getGraphPermission");
		System.out.println("role : " + role);
		System.out.println("page : " + page);
		System.out.println("type : " + type);
		JSONArray res = new JSONArray();
		List<String> permList = new ArrayList<String>();

		String sql = "SELECT * from [dbo].[getGraphPermission] (?,?,?)";
		permList.add(role.replace("'", ""));
		permList.add(page);
		permList.add(type);
		System.out.println("sql getGraphPermission : " + sql);
		List<Map<String, String>> results = query.list(permList, sql.toString());
		System.out.println("results : " + results);
		Gson gson = new Gson();
		if (results.size() > 0) {
			String json = gson.toJson(results.get(0).get("GRAPH_PERMISSION"));

			json = json.replace("\"", "");
			json = json.replace("\'", "");
			if (json.length() > 4) {
				String[] graphId = json.split(",");
				if (graphId.length > 0) {
					for (String string : graphId) {
						res.add(string);
					}
				}
			}
		}

		return res;
	}

	public Boolean checkRunGraph(String graphId,String processDate ) throws ParseException {
		Boolean status = true;
		System.out.println("+++++++graphId+++++++");
		System.out.println(graphId);
		String sql = "SELECT * from _JOBLOG_DTL where JOB_ST = 'R' and EXEC_GRAPH_NAME = (Select EXEC_GRAPH_NAME from _GRAPH_HDR where graph_id = ?) AND PCS_DT = ? ";
		System.out.print("sql : "+sql);
		List<String> permList = new ArrayList<String>();
		permList.add(graphId);
		permList.add(Process.toDateSqlFormat(processDate));

		System.out.println("graphId : "+graphId);
		System.out.println("processDate : "+Process.toDateSqlFormat(processDate));

		List<Map<String, String>> results = query.list(permList, sql.toString());
		if (results.size() > 0) {
			status = false;
		}
		System.out.println("status : "+status);
		return status;

	}

	public JSONObject getStatusRunGraph(String graphId,String processDate,String runID ) throws ParseException {
		JSONObject json = new JSONObject();

		String sql = "SELECT * from _JOBLOG_DTL where RUN_ID = ? AND JOB_ST <> 'R' and EXEC_GRAPH_NAME = (Select EXEC_GRAPH_NAME from _GRAPH_HDR where graph_id = ? ) AND PCS_DT = ?"
				+ " ORDER BY RUN_ID DESC";
		List<String> permList = new ArrayList<String>();
		permList.add(runID);
		permList.add(graphId);
		permList.add(Process.toDateSqlFormat(processDate));

		List<Map<String, String>> results = query.list(permList, sql.toString());
		Gson gson = new Gson();

		if (results.size() > 0) {
			String str = gson.toJson(results.get(0));
			JSONParser jsonParser = new JSONParser();
			json = (JSONObject) jsonParser.parse(str);

		}
		return json;

	}
	public String getRunID(String graphId,String processDate ) throws ParseException {
		String runID = "";
		String sql = "SELECT top 1 * from _JOBLOG_DTL where EXEC_GRAPH_NAME = (Select EXEC_GRAPH_NAME from _GRAPH_HDR where graph_id = ?) AND PCS_DT = ? "
				+ " ORDER BY RUN_ID DESC";
		System.out.print("sql : "+sql);
		List<String> permList = new ArrayList<String>();
		permList.add(graphId);
		permList.add(Process.toDateSqlFormat(processDate));

		System.out.println("graphId : "+graphId);
		System.out.println("processDate : "+Process.toDateSqlFormat(processDate));
		List<Map<String, String>> results = query.list(permList, sql.toString());
		if (results.size() > 0) {
			Gson gson = new Gson();
			String str = gson.toJson(results.get(0));
			JSONParser jsonParser = new JSONParser();
			JSONObject json = (JSONObject) jsonParser.parse(str);
			runID = (String) json.get("RUN_ID");
		}
		return runID;

	}

	/*** Comment to modify by Surasak M. - To trace BOFA incident ***/	
	/***
	@SuppressWarnings({ "unused", "rawtypes", "unchecked" })
	public JSONObject runGraph(String graphId, String processDate, String userID, String role, String page,HttpServletRequest request)  {
		JSONObject json = new JSONObject();
		json.put("msg", "");
		json.put("status", Action.SUCCESS);
		String uri = request.getScheme() + "://" +  
	             request.getServerName() +     
	             ":" + 
	             request.getServerPort() ;    
		 

		String postEndpoint = uri+"/AF1ProjectWeb/webapi/batchjob/v1/rungraph";
		System.out.println("postEndpoint : "+postEndpoint);

		String jsonString = "{ \"processDate\":\"" + processDate + "\", \"graphID\":\"" + graphId + "\", \"userID\":\""
				+ userID + "\", \"userRoles\" : \"" + role.replace("'", "") + "\" }";
		  System.out.println("jsonString : "+jsonString);
		try {
			URL url = new URL(postEndpoint);
			HttpURLConnection conn = (HttpURLConnection) url.openConnection();
			conn.setRequestMethod("POST");
			conn.setRequestProperty("Content-Type", "application/json");
			conn.setRequestProperty("Accept", "application/json");
			conn.setConnectTimeout(600000);
			conn.setDoOutput(true);
			conn.setDoInput(true);

		    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
	        out.write(jsonString);
	        out.close();

	        if (conn.getResponseCode() != 200) {
	        	json.put("msg", "Error Run Graph");
	    		json.put("status", Action.FAIL);
	    		conn.disconnect();
	    		System.out.println("Status != 200");
	    		return json;
    		}else {
    			conn.disconnect();
    			System.out.println("Status = 200");
    			return json;
    		}
	

		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			json.put("msg", e.getMessage());
    		json.put("status", Action.FAIL);
    		
    		System.out.println("Error - "+e.getMessage());
    		return json;
		}

	}
    ***/	
	
	@SuppressWarnings({ "unused", "rawtypes", "unchecked" })
	public JSONObject runGraph(String graphId, String processDate, String userID, String role, String page, HttpServletRequest request)  {
		JSONObject json = new JSONObject();
		json.put("msg", "");
		json.put("status", Action.SUCCESS);
		String uri = request.getScheme() + "://" +  
	             request.getServerName() +     
	             ":" + 
	             request.getServerPort() ;   
		
		String jSessionId = request.getSession().getId();
		
		logger.info("build : 2022.02.22-01");
		logger.info("getScheme : "+request.getScheme());
		logger.info("getServerName : "+request.getServerName());
		logger.info("getServerPort : "+request.getServerPort());
		logger.info("JSSESSIONID : "+jSessionId);
		
		String postEndpoint = uri+"/AF1ProjectWeb/webapi/batchjob/v1/rungraph";
		logger.info("postEndpoint : "+postEndpoint);

		String jsonString = "{ \"processDate\":\"" + processDate + "\", \"graphID\":\"" + graphId + "\", \"userID\":\""
				+ userID + "\", \"userRoles\" : \"" + role.replace("'", "") + "\" }";
		logger.info("jsonString : "+jsonString);
		
		try {

    		/*** >>> Pre-processing ***/  
			logger.info("Pre-processing >>>");
			
			trustAllHosts();
			
		    String authHeader = request.getHeader("Authorization");
		    logger.info("DEBUG: getHeader Authorization="+authHeader);
		    
		    //Get Cookies from response header and load them into cookieManager:
		    Hashtable theCookies = new Hashtable();
			List<String> cookiesList;
			String[] cookiePairs = new String[request.getCookies().length];
			logger.info("Start extract HttpServletRequest Cookie >>>");
			int i=0;
	        for (Cookie c : request.getCookies()) {
	        	logger.info(c.getName()+"="+c.getValue());
	        	cookiePairs[i] =c.getName()+"="+c.getValue();
	        	theCookies.put(c.getName(), c.getValue());
	        	i++;
	        }
	        cookiesList = Arrays.asList(cookiePairs);
	        logger.info("Convert Cookie to List<String>="+cookiesList.toString());
	        logger.info("End extract HttpServletRequest Cookie <<<");

			URL url = new URL(postEndpoint);
			
			logger.info("Pre-processing <<<");
			/*** Pre-processing <<< ***/
			
			if (request.getScheme().equalsIgnoreCase("https")) {
				/*** >>> Test CERT ***/
				/***
				 * Refer result: J:\PSP\Products\AF1 & BDCC\AF1-Gen3\01. Project\02.02 Issue Logs\2022-AF-BAY&KS-014\Evidence_2023.02.22_1301\SystemOut (8).log
				 */
//				HttpsURLConnection tCon = (HttpsURLConnection) url.openConnection();
//				
//				//dumpl all cert info
//				print_https_cert(tCon);
//				
//				//dump all the content
//				print_content(tCon);
				/*** Test CERT <<< ***/
				
				/***
				 * Exception
				 * Message=connect in progress
				 */
//				logger.info("DEBUG:"+" "+">>> Use original algorithm");
//				try {
//					HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//			        if (conn.getResponseCode() != 200) {
//			        	json.put("msg", "Error Run Graph");
//			    		json.put("status", Action.FAIL);
//			    		conn.disconnect();
//			    		logger.info("DEBUG:"+" "+"Status != 200"+" ("+conn.getResponseCode()+")");
//			    		//return json;
//		    		}else {
//		    			conn.disconnect();
//		    			logger.info("DEBUG:"+" "+"Status = 200");
//		    			//return json;
//		    		}
//					conn.setRequestMethod("POST");
//					conn.setRequestProperty("Content-Type", "application/json");
//					conn.setRequestProperty("Accept", "application/json");
//					conn.setConnectTimeout(600000);
//					conn.setDoOutput(true);
//					conn.setDoInput(true);
//					logger.info("DEBUG:"+" "+"finish properties setting");
//					
//				    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
//			        out.write(jsonString);
//			        logger.info("DEBUG:"+" "+"finish jsonString writing");
//			        
//			        out.close();
//			        logger.info("DEBUG:"+" "+"finish connection closing");
//				} catch (IOException e) {
//					// TODO Auto-generated catch block
//					e.printStackTrace();
//					json.put("msg", e.getMessage());
//		    		json.put("status", Action.FAIL);
//		    		
//		    		logger.info("DEBUG:"+" "+"Error-"+e.getMessage());
//		    		//return json;
//		 		} catch (Exception e) {
//					logger.info("Exception");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Hide error as this version just testing 
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} finally {
//					logger.info("DEBUG:"+" "+"<<< END Use original algorithm");
//					logger.info("DEBUG:");
//		 		}

				
				/*** TRY#1R2 ********************************************************************************
				 * - Fix TRY#1
				 * - HTTPS
				 * - Allow redirect
				 * - Add more cookies - Pattern 1: "Set-Cookie" with split
				 * -
				 * - Result: <title>Page Expired</title>
				 * - Refer: J:\PSP\Products\AF1 & BDCC\AF1-Gen3\01. Project\02.02 Issue Logs\2022-AF-BAY&KS-014\Evidence_2023.02.22_1301\SystemOut (8).log
				 * ***/  
//				try {
//					logger.info("DEBUG:"+" "+">>> Try#1R2");
//					
//					System.setProperty("http.keepAlive", "true");
//					HttpsURLConnection.setFollowRedirects(true);
//					
//					// Open Https connection - This is the point where we'll know if the connection was successfully established.
//					logger.info("DEBUG:"+" "+"Start open Secured URL Connection");
//					HttpsURLConnection conn = (HttpsURLConnection) url.openConnection();
//					logger.info("DEBUG:"+" "+"End open Secured URL Connection");
//					
//					// To ensure no redirect which although the default value set by the static method setFollowRedirect above
//					conn.setInstanceFollowRedirects(true);
//					
//					conn.setRequestMethod("POST");
//					conn.setRequestProperty("Content-Type", "application/json");
//					conn.setRequestProperty("Accept", "application/json");
//					
//			        if (request.getCookies() != null) {
//			            for (String cookie : cookiesList) {
//			                conn.addRequestProperty("Set-Cookie", cookie.split(";", 1)[0]);
//			                logger.info("Add request properties: "+cookie.split(";", 1)[0]);
//			            }
//			        }
//					
//					conn.setConnectTimeout(600000);
//					conn.setDoOutput(true); // Ensure the Connection Will Be Used to Send Content
//					conn.setDoInput(true);
//					conn.setUseCaches(false); 
//					
//					// Create the Request Body
//				    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
//			        out.write(jsonString);
//			        
//			        out.flush();
//			        out.close();
//			        
//			        /*** Firing the request ***/
//			        logger.info("DEBUG:"+" "+"Start connect");
//			        conn.connect(); 
//			        logger.info("DEBUG:"+" "+"End connect");
//			        
//			        logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
//			        
//			        try {
//						logger.info("HTTPS Response content >>>");
//						logger.info("Response status after submit connect= "+conn.getResponseCode());
//						
//				        BufferedReader reader;
//				        reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
//				        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//				        	logger.info("DEBUG:"+" "+"Get error stream...");
//				        	
//				        	// Surasak M. - Just hide error
//				        	//json.put("msg", "Error Run Graph");
//				    		//json.put("status", Action.FAIL);
//				        	
//				    		if (conn.getErrorStream()!=null) 
//				    			reader = new BufferedReader(new InputStreamReader(conn.getErrorStream()));
//			    		} else {
//			    			logger.info("DEBUG:"+" "+"Get input stream...");
//			    		}
//				        
//					    try {
//			 	    		String line = reader.readLine();
//				    		while (line != null) {
//				    			logger.info(" -"+line);
//				    			line = reader.readLine();
//				    		}
//					    } catch (Exception e) {
//				        	logger.info("Try1#R2 Exception");
//				        	e.printStackTrace();
//				        } finally {
//					    	reader.close();
//					    }
//			        	
//					    logger.info("Response Cookie >>>");
//					    Map cookiesTest = conn.getHeaderFields();
//					    String headerKeys[] = new String[cookiesTest.size()];
//					    String headerValues[] = new String[cookiesTest.size()];
//					    for(int x = 0;x<cookiesTest.size(); x++) {
//					        headerKeys[x] = conn.getHeaderFieldKey(x);
//					        headerValues[x] = conn.getHeaderField(x);
//					        logger.info(x + ". " + headerKeys[x] + " : " + headerValues[x]);
//					    }
//					    logger.info("Response Cookie <<<");
//					    
//			        } catch (Exception e) {
//						logger.info("Message="+e.getMessage());
//						logger.info("Cause="+e.getCause());
//			        	e.printStackTrace();
//			        } finally {
//					    logger.info("HTTPS Response content <<<");
//			        }
//			        
//			        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//			        	// Surasak M. - Just hide error
//			        	//json.put("msg", "Error Run Graph");
//			    		//json.put("status", Action.FAIL);
//			        	logger.info("Not success, Response code="+conn.getResponseCode());
//			        	
//		    		}else {
//		    			// Do nothing in case success
//		    		}
//			        conn.disconnect();
//					
//				} catch (IOException e) {
//					logger.info("IOException");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} catch (Exception e) {
//					logger.info("Exception");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} finally {
//					logger.info("DEBUG:"+" "+"<<< END TRY#1R2");
//					logger.info("DEBUG:");
//		 		}
				
				
				/*** TRY#1R3 ********************************************************************************
				 * - Fix TRY#1
				 * - HTTPS
				 * - Allow redirect
				 * - Add more cookies - Pattern 2: "Cookie" with split
				 * -
				 * - Result: <title>Page Expired</title>
				 * - Refer: J:\PSP\Products\AF1 & BDCC\AF1-Gen3\01. Project\02.02 Issue Logs\2022-AF-BAY&KS-014\Evidence_2023.02.22_1301\SystemOut (8).log
				 * ***/  
//				try {
//					logger.info("DEBUG:"+" "+">>> Try#1R3");
//					
//					System.setProperty("http.keepAlive", "true");
//					HttpsURLConnection.setFollowRedirects(true);
//					
//					// Open Https connection - This is the point where we'll know if the connection was successfully established.
//					logger.info("DEBUG:"+" "+"Start open Secured URL Connection");
//					HttpsURLConnection conn = (HttpsURLConnection) url.openConnection();
//					logger.info("DEBUG:"+" "+"End open Secured URL Connection");
//					
//					// To ensure no redirect which although the default value set by the static method setFollowRedirect above
//					conn.setInstanceFollowRedirects(true);
//					
//					conn.setRequestMethod("POST");
//					conn.setRequestProperty("Content-Type", "application/json");
//					conn.setRequestProperty("Accept", "application/json");
//					
//			        if (request.getCookies() != null) {
//			            for (String cookie : cookiesList) {
//			                conn.addRequestProperty("Cookie", cookie.split(";", 1)[0]);
//			                logger.info("DEBUG:"+" "+"Add request properties: "+cookie.split(";", 1)[0]);
//			            }
//			        }
//					
//					conn.setConnectTimeout(600000);
//					conn.setDoOutput(true); // Ensure the Connection Will Be Used to Send Content
//					conn.setDoInput(true);
//					conn.setUseCaches(false); 
//					
//					// Create the Request Body
//				    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
//			        out.write(jsonString);
//			        
//			        out.flush();
//			        out.close();
//			        
//			        /*** Firing the request ***/
//			        logger.info("DEBUG:"+" "+"Start connect");
//			        conn.connect(); 
//			        logger.info("DEBUG:"+" "+"End connect");
//			        
//			        logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
//			        
//			        try {
//						logger.info("DEBUG:"+" "+"HTTPS Response content >>>");
//						logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
//						
//				        BufferedReader reader;
//				        reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
//				        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//				        	logger.info("DEBUG:"+" "+"Get error stream...");
//				        	
//				        	// Surasak M. - Just hide error
//				        	//json.put("msg", "Error Run Graph");
//				    		//json.put("status", Action.FAIL);
//				        	
//				    		if (conn.getErrorStream()!=null) 
//				    			reader = new BufferedReader(new InputStreamReader(conn.getErrorStream()));
//			    		} else {
//			    			logger.info("DEBUG:"+" "+"Get input stream...");
//			    		}
//				        
//					    try {
//			 	    		String line = reader.readLine();
//				    		while (line != null) {
//				    			logger.info(" -"+line);
//				    		   line = reader.readLine();
//				    		}
//					    } catch (Exception e) {
//				        	logger.info("DEBUG:"+" "+"TRY1#R3 Exception");
//				        	e.printStackTrace();
//				        } finally {
//					    	reader.close();
//					    }
//			        	
//					    logger.info("Response Cookie >>>");
//					    Map cookiesTest = conn.getHeaderFields();
//					    String headerKeys[] = new String[cookiesTest.size()];
//					    String headerValues[] = new String[cookiesTest.size()];
//					    for(int x = 0;x<cookiesTest.size(); x++) {
//					        headerKeys[x] = conn.getHeaderFieldKey(x);
//					        headerValues[x] = conn.getHeaderField(x);
//					        logger.info("DEBUG:"+" "+ x + ". " + headerKeys[x] + " : " + headerValues[x]);
//					    }
//					    logger.info("DEBUG:"+" "+"Response Cookie <<<");
//					    
//			        } catch (Exception e) {
//						logger.info("DEBUG:"+" "+"Message="+e.getMessage());
//						logger.info("DEBUG:"+" "+"Cause="+e.getCause());
//			        	e.printStackTrace();
//			        } finally {
//					    logger.info("DEBUG:"+" "+"HTTPS Response content <<<");
//			        }
//			        
//			        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//			        	// Surasak M. - Just hide error
//			        	//json.put("msg", "Error Run Graph");
//			    		//json.put("status", Action.FAIL);
//			        	logger.info("DEBUG:"+" "+"Not success, response code="+conn.getResponseCode());
//		    		}else {
//		    			// Do nothing in case success
//		    		}
//			        conn.disconnect();
//				} catch (IOException e) {
//					logger.info("IOException");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} catch (Exception e) {
//					logger.info("Exception");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} finally {
//					logger.info("DEBUG:"+" "+"<<< END TRY#1R3");
//					logger.info("DEBUG:");
//		 		}
				
				
				/*** TRY#1R4 ********************************************************************************
				 * - Fix TRY#1
				 * - HTTPS
				 * - Allow redirect
				 * - Add more cookies - Pattern 3: "Cookie" with manual
				 * - 
				 * - Result: Able consume AF1
				 * - Refer : J:\PSP\Products\AF1 & BDCC\AF1-Gen3\01. Project\02.02 Issue Logs\2022-AF-BAY&KS-014\Evidence_2023.02.22_1301\SystemOut (8).log
				 * ***/  
				try {
					logger.info("DEBUG:"+" "+">>> Try#1R4");
					
					System.setProperty("http.keepAlive", "true");
					HttpsURLConnection.setFollowRedirects(true);
					
					// Open Https connection - This is the point where we'll know if the connection was successfully established.
					logger.info("DEBUG:"+" "+"Start open Secured URL Connection");
					HttpsURLConnection conn = (HttpsURLConnection) url.openConnection();
					logger.info("DEBUG:"+" "+"End open Secured URL Connection");
					
					// To ensure no redirect which although the default value set by the static method setFollowRedirect above
					conn.setInstanceFollowRedirects(true);
					
					conn.setRequestMethod("POST");
					conn.setRequestProperty("Content-Type", "application/json");
					conn.setRequestProperty("Accept", "application/json");
					
					String cookieString = "";
					Enumeration keys = theCookies.keys();
					while (keys.hasMoreElements()) {
						String key = (String)keys.nextElement();
					    cookieString += key + "=" + theCookies.get(key);
					    if (keys.hasMoreElements())
					        cookieString += "; ";
					 }
					conn.setRequestProperty("Cookie", cookieString);
					logger.info("Set request property 'Cookie': " + cookieString);
					
					conn.setConnectTimeout(600000);
					conn.setDoOutput(true); // Ensure the Connection Will Be Used to Send Content
					conn.setDoInput(true);
					
					conn.setUseCaches(false); 
					
					// Create the Request Body
				    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
			        out.write(jsonString);
			        
			        out.flush();
			        out.close();
			        
			        /*** Firing the request ***/
			        logger.info("DEBUG:"+" "+"Start connect");
			        conn.connect(); 
			        logger.info("DEBUG:"+" "+"End connect");
			        
			        logger.info("Response status after submit connect= "+conn.getResponseCode());
			        
			        try {
						logger.info("DEBUG:"+" "+"HTTPS Response content >>>");
						logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
						
				        BufferedReader reader;
				        reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
				        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
				        	logger.info("DEBUG:"+" "+"Get error stream...");
				        	
				        	// Surasak M. - Just hide error
				        	//json.put("msg", "Error Run Graph");
				    		//json.put("status", Action.FAIL);
				        	
				    		if (conn.getErrorStream()!=null) 
				    			reader = new BufferedReader(new InputStreamReader(conn.getErrorStream()));
			    		} else {
			    			logger.info("DEBUG:"+" "+"Get input stream...");
			    		}
				        
					    try {
			 	    		String line = reader.readLine();
				    		while (line != null) {
				    			logger.info(" -"+line);
				    		   line = reader.readLine();
				    		}
					    } catch (Exception e) {
				        	logger.info("TRY1#R4 Exception");
				        	e.printStackTrace();
				        } finally {
					    	reader.close();
					    }
			        	
					    logger.info("DEBUG:"+" "+"Response Cookie >>>");
					    Map cookiesTest = conn.getHeaderFields();
					    String headerKeys[] = new String[cookiesTest.size()];
					    String headerValues[] = new String[cookiesTest.size()];
					    for(int x = 0;x<cookiesTest.size(); x++) {
					        headerKeys[x] = conn.getHeaderFieldKey(x);
					        headerValues[x] = conn.getHeaderField(x);
					        logger.info(x + ". " + headerKeys[x] + " : " + headerValues[x]);
					    }
					    logger.info("DEBUG:"+" "+"Response Cookie <<<");
			        } catch (Exception e) {
						logger.info("DEBUG:"+" "+"Message="+e.getMessage());
						logger.info("DEBUG:"+" "+"Cause="+e.getCause());
			        	e.printStackTrace();
			        } finally {
					    logger.info("DEBUG:"+" "+"HTTPS Response content <<<");
			        }
			        
			        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
			        	// Surasak M. - Just hide error
			        	//json.put("msg", "Error Run Graph");
			    		//json.put("status", Action.FAIL);
			        	logger.info("DEBUG:"+" "+"Not success, response code="+conn.getResponseCode());
		    		}else {
		    			// Do nothing in case success
		    		}
			        conn.disconnect();
					
				} catch (IOException e) {
					logger.info("IOException");
					logger.info(" Message="+e.getMessage());
					logger.info(" Cause="+e.getCause());
					logger.info(e.getStackTrace());
					
					// Surasak M. - Just hide error
					//json.put("msg", e.getMessage());
		    		//json.put("status", Action.FAIL);
		    		
		 		} catch (Exception e) {
					logger.info("Exception");
					logger.info(" Message="+e.getMessage());
					logger.info(" Cause="+e.getCause());
					logger.info(e.getStackTrace());
					
					// Surasak M. - Just hide error
					//json.put("msg", e.getMessage());
		    		//json.put("status", Action.FAIL);
		    		
		 		} finally {
					logger.info("DEBUG:"+" "+"<<< END TRY#1R4");
					logger.info("DEBUG:");
		 		}
				
				/*** TRY#1R5 ********************************************************************************
				 * - Fix TRY#1
				 * - HTTPS
				 * - Allow redirect
				 * - Add more cookies - Pattern 4: "Cookie" with encrypt JSESSIONID that get from HTTPServletRequest
				 * - 
				 * - Result: <title>Page Expired</title>
				 * - Refer: J:\PSP\Products\AF1 & BDCC\AF1-Gen3\01. Project\02.02 Issue Logs\2022-AF-BAY&KS-014\Evidence_2023.02.22_1301\SystemOut (8).log
				 * ***/  
//				try {
//					logger.info("DEBUG:"+" "+">>> Try#1R5");
//					
//					System.setProperty("http.keepAlive", "true");
//					HttpsURLConnection.setFollowRedirects(true);
//					
//					// Open Https connection - This is the point where we'll know if the connection was successfully established.
//					logger.info("DEBUG:"+" "+"Start open Secured URL Connection");
//					HttpsURLConnection conn = (HttpsURLConnection) url.openConnection();
//					logger.info("DEBUG:"+" "+"End open Secured URL Connection");
//					
//					// To ensure redirect which although the default value set by the static method setFollowRedirect above
//					conn.setInstanceFollowRedirects(true);
//					
//					conn.setRequestMethod("POST");
//					conn.setRequestProperty("Content-Type", "application/json");
//					conn.setRequestProperty("Accept", "application/json");
//					
//			        if (request.getCookies() != null) {
//			            for (String cookie : cookiesList) {
//			            	String pair = cookie.split(";", 1)[0];
//			            	String[] pairArr = pair.split("=");
//			            	if (pairArr[0].trim().equalsIgnoreCase(JSESSIONID_COOKIE)) {
//			            		conn.addRequestProperty("Cookie", JSESSIONID_COOKIE+"=" + URLEncoder.encode(jSessionId, "UTF-8"));
//			            		logger.info("DEBUG:"+" "+"Add request properties: JSESSIONID="+URLEncoder.encode(jSessionId, "UTF-8"));
//			            	}
//			            	else {
//			            		conn.addRequestProperty("Cookie", cookie.split(";", 1)[0]);
//			            		logger.info("DEBUG:"+" "+"Add request properties: "+cookie.split(";", 1)[0]);
//			            	}
//			            }
//			           
//			        }
//					
//					conn.setConnectTimeout(600000);
//					conn.setDoOutput(true); // Ensure the Connection Will Be Used to Send Content
//					conn.setDoInput(true);
//					
//					conn.setUseCaches(false); 
//					
//					// Create the Request Body
//				    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
//			        out.write(jsonString);
//			        
//			        out.flush();
//			        out.close();
//			        
//			        /*** Firing the request ***/
//			        logger.info("DEBUG:"+" "+"Start connect");
//			        conn.connect(); 
//			        logger.info("DEBUG:"+" "+"End connect");
//			        
//			        logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
//			        
//			        try {
//						logger.info("DEBUG:"+" "+"HTTPS Response content >>>");
//						logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
//						
//				        BufferedReader reader;
//				        reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
//				        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//				        	logger.info("DEBUG:"+" "+"Get error stream...");
//				        	
//				        	// Surasak M. - Just hide error
//				        	//json.put("msg", "Error Run Graph");
//				    		//json.put("status", Action.FAIL);
//				    		if (conn.getErrorStream()!=null) 
//				    			reader = new BufferedReader(new InputStreamReader(conn.getErrorStream()));
//			    		} else {
//			    			logger.info("DEBUG:"+" "+"Get input stream...");
//			    		}
//				        
//					    try {
//			 	    		String line = reader.readLine();
//				    		while (line != null) {
//				    			logger.info(" -"+line);
//				    		   line = reader.readLine();
//				    		}
//					    } catch (Exception e) {
//				        	logger.info("DEBUG:"+" "+"TRY1#R5 Exception");
//				        	e.printStackTrace();
//				        } finally {
//					    	reader.close();
//					    }
//			        	
//					    logger.info("DEBUG:"+" "+"Response Cookie >>>");
//					    Map cookiesTest = conn.getHeaderFields();
//					    String headerKeys[] = new String[cookiesTest.size()];
//					    String headerValues[] = new String[cookiesTest.size()];
//					    for(int x = 0;x<cookiesTest.size(); x++) {
//					        headerKeys[x] = conn.getHeaderFieldKey(x);
//					        headerValues[x] = conn.getHeaderField(x);
//					        logger.info(x + ". " + headerKeys[x] + " : " + headerValues[x]);
//					    }
//					    logger.info("DEBUG:"+" "+"Response Cookie <<<");
//			        } catch (Exception e) {
//						logger.info("DEBUG:"+" "+"Message="+e.getMessage());
//						logger.info("DEBUG:"+" "+"Cause="+e.getCause());
//			        	e.printStackTrace();
//			        } finally {
//					    logger.info("DEBUG:"+" "+"HTTPS Response content <<<");
//			        }
//			        
//			        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//			        	// Surasak M. - Just hide error
//			        	//json.put("msg", "Error Run Graph");
//			    		//json.put("status", Action.FAIL);
//			        	logger.info("DEBUG:"+" "+"Not success, response code="+conn.getResponseCode());
//		    		}else {
//		    			// Do nothing in case success
//		    		}
//			        conn.disconnect();
//					
//				} catch (IOException e) {
//					logger.info("IOException");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} catch (Exception e) {
//					logger.info("Exception");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} finally {
//					logger.info("DEBUG:"+" "+"<<< END TRY#1R5");
//					logger.info("DEBUG:");
//		 		}
				
				
				/*** TRY#1R6 ********************************************************************************
				 * - Fix TRY#1
				 * - HTTPS
				 * - Dont allow redirect
				 * - Add more cookies - Pattern 4: "Cookie" with encrypt JSESSIONID that get from HTTPServletRequest
				 * -
				 * - Result: 302
				 * - Refer: J:\PSP\Products\AF1 & BDCC\AF1-Gen3\01. Project\02.02 Issue Logs\2022-AF-BAY&KS-014\Evidence_2023.02.22_1301\SystemOut (8).log
				 * ***/  
//				try {
//					logger.info("DEBUG:"+" "+">>> Try#1R6");
//					
//					System.setProperty("http.keepAlive", "true");
//					HttpsURLConnection.setFollowRedirects(false);
//					
//					// Open Https connection - This is the point where we'll know if the connection was successfully established.
//					logger.info("DEBUG:"+" "+"Start open Secured URL Connection");
//					HttpsURLConnection conn = (HttpsURLConnection) url.openConnection();
//					logger.info("DEBUG:"+" "+"End open Secured URL Connection");
//					
//					// To ensure no redirect which although the default value set by the static method setFollowRedirect above
//					conn.setInstanceFollowRedirects(false);
//					
//					conn.setRequestMethod("POST");
//					conn.setRequestProperty("Content-Type", "application/json");
//					conn.setRequestProperty("Accept", "application/json");
//					
//			        if (request.getCookies() != null) {
//			            for (String cookie : cookiesList) {
//			            	String pair = cookie.split(";", 1)[0];
//			            	String[] pairArr = pair.split("=");
//			            	if (pairArr[0].trim().equalsIgnoreCase(JSESSIONID_COOKIE)) {
//			            		conn.addRequestProperty("Cookie", JSESSIONID_COOKIE+"=" + URLEncoder.encode(jSessionId, "UTF-8"));
//			            		logger.info("DEBUG:"+" "+"Add request properties: JSESSIONID="+URLEncoder.encode(jSessionId, "UTF-8"));
//			            	}
//			            	else {
//			            		conn.addRequestProperty("Cookie", cookie.split(";", 1)[0]);
//			            		logger.info("DEBUG:"+" "+"Add request properties: "+cookie.split(";", 1)[0]);
//			            	}
//			            }
//			        }
//					
//					conn.setConnectTimeout(600000);
//					conn.setDoOutput(true); // Ensure the Connection Will Be Used to Send Content
//					conn.setDoInput(true);
//					conn.setUseCaches(false); 
//					
//					// Create the Request Body
//				    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
//			        out.write(jsonString);
//			        
//			        out.flush();
//			        out.close();
//			        
//			        /*** Firing the request ***/
//			        logger.info("DEBUG:"+" "+"Start connect");
//			        conn.connect(); 
//			        logger.info("DEBUG:"+" "+"End connect");
//			        
//			        logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
//			        
//			        try {
//						logger.info("DEBUG:"+" "+"HTTPS Response content >>>");
//						logger.info("DEBUG:"+" "+"Response status after submit connect= "+conn.getResponseCode());
//						
//				        BufferedReader reader;
//				        reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
//				        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//				        	logger.info("DEBUG:"+" "+"Get error stream...");
//				        	
//				        	// Surasak M. - Just hide error
//				        	//json.put("msg", "Error Run Graph");
//				    		//json.put("status", Action.FAIL);
//				    		if (conn.getErrorStream()!=null) 
//				    			reader = new BufferedReader(new InputStreamReader(conn.getErrorStream()));
//			    		} else {
//			    			logger.info("DEBUG:"+" "+"Get input stream...");
//			    		}
//				        
//					    try {
//			 	    		String line = reader.readLine();
//				    		while (line != null) {
//				    			logger.info(" -"+line);
//				    		   line = reader.readLine();
//				    		}
//					    } catch (Exception e) {
//				        	logger.info("TRY1#R6 Exception");
//				        	e.printStackTrace();
//				        } finally {
//					    	reader.close();
//					    }
//			        	
//					    logger.info("DEBUG:"+" "+"Response Cookie >>>");
//					    Map cookiesTest = conn.getHeaderFields();
//					    String headerKeys[] = new String[cookiesTest.size()];
//					    String headerValues[] = new String[cookiesTest.size()];
//					    for(int x = 0;x<cookiesTest.size(); x++) {
//					        headerKeys[x] = conn.getHeaderFieldKey(x);
//					        headerValues[x] = conn.getHeaderField(x);
//					        logger.info(x + ". " + headerKeys[x] + " : " + headerValues[x]);
//					    }
//					    logger.info("DEBUG:"+" "+"Response Cookie <<<");
//			        } catch (Exception e) {
//						logger.info("Message="+e.getMessage());
//						logger.info("Cause="+e.getCause());
//			        	e.printStackTrace();
//			        } finally {
//					    logger.info("DEBUG:"+" "+"HTTPS Response content <<<");
//			        }
//			        
//			        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
//			        	// Surasak M. - Just hide error
//			        	//json.put("msg", "Error Run Graph");
//			    		//json.put("status", Action.FAIL);
//			        	logger.info("DEBUG:"+" "+"Not success, response code="+conn.getResponseCode());
//		    		}else {
//		    			// Do nothing in case success
//		    		}
//			        conn.disconnect();
//					
//				} catch (IOException e) {
//					logger.info("IOException");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} catch (Exception e) {
//					logger.info("Exception");
//					logger.info(" Message="+e.getMessage());
//					logger.info(" Cause="+e.getCause());
//					logger.info(e.getStackTrace());
//					
//					// Surasak M. - Just hide error
//					//json.put("msg", e.getMessage());
//		    		//json.put("status", Action.FAIL);
//		    		
//		 		} finally {
//					logger.info("DEBUG:"+" "+"<<< END TRY#1R6");
//					logger.info("DEBUG:");
//		 		}
				
			} else { /*** ------------------------ HTTP -------------------------------------------- ***/
				logger.info("Post request to Non-Secured URL Connection");
				
				/***
				// Test to see all re-direct URL
				postEndpoint = recurseHTTPLocation(postEndpoint);
				logger.info("final/submit postEndpoint : "+postEndpoint);
				***/
				
				/*** Dont keep connection If the HTTP response code is -1, 
				   * then something went wrong with connection and response handling. ***/
				System.setProperty("http.keepAlive", "false");
				
				// Open HTTP connection - This is the point where we'll know if the connection was successfully established.
				logger.info("Start open non-Secured URL Connection");
				HttpURLConnection conn = (HttpURLConnection) url.openConnection();
				logger.info("End open non-Secured URL Connection");
				
				// Setting the auto redirection to false, to avoid 
				/* If automatic redirection is enabled, and this request is redirected to another destination, 
				 * then the caller must also have permission to connect to the redirected host/URL. */
				HttpURLConnection.setFollowRedirects(false);
				
				// To ensure no redirect which although the default value set by the static method setFollowRedirect above
				conn.setInstanceFollowRedirects(false);
				
				conn.setRequestMethod("POST");
				conn.setRequestProperty("Content-Type", "application/json");
				conn.setRequestProperty("Accept", "application/json");
				
				// Forward current Session in HttpURLConnection
				conn.setRequestProperty("Cookie", "JSESSIONID=" + URLEncoder.encode(jSessionId, "UTF-8"));
				
				conn.setConnectTimeout(600000);
				conn.setDoOutput(true);
				conn.setDoInput(true);
				
				conn.setUseCaches(false); 
				
				// Create the Request Body
			    BufferedWriter out =  new BufferedWriter(new OutputStreamWriter(conn.getOutputStream()));
		        out.write(jsonString);
		        
		        // All data were sent, Only the outputStream is closed at this point, not the actual connection
		        out.flush();
		        out.close();
		        
				conn.connect(); 
				
		        logger.info("Response Status = "+conn.getResponseCode());
		        BufferedReader reader;
		        if (conn.getResponseCode() != HttpURLConnection.HTTP_OK) {
		        	json.put("msg", "Error Run Graph");
		    		json.put("status", Action.FAIL);
		    		reader = new BufferedReader(new InputStreamReader(conn.getErrorStream()));
	    		} else {
	    			reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
	    		}
		        
		        logger.info("Start get server message...");
			    try {
	 	    		String line = reader.readLine();
		    		while (line != null) {
		    			logger.info(line);
		    			line = reader.readLine();
		    		}
			    } finally {
			    	reader.close();
			    }
			    logger.info("End get server message...");
	 	        
	    		conn.disconnect();
				
	    		logger.info("End Post request to Non-Secured URL Connection");
	    		
			}
			
			
			
		}  catch (RuntimeException e) {
			logger.info("RuntimeException");
			logger.info(" Message="+e.getMessage());
			logger.info(" Cause="+e.getCause());
		    e.printStackTrace();
			
			json.put("msg", e.getMessage());
			json.put("status", Action.FAIL);
			
		} catch (Exception e) {
			logger.info("Exception");
			logger.info(" Message="+e.getMessage());
			logger.info(" Cause="+e.getCause());
		    e.printStackTrace();
			
			json.put("msg", e.getMessage());
			json.put("status", Action.FAIL);
		} 

		return json;
		
	}

	/*** This methos should not used in Production ***/
	public void trustAllHosts() {
        try {
        	logger.info("Start trustAllHosts");
        	
            	TrustManager[] trustAllCerts = new TrustManager[]{ new X509ExtendedTrustManager() {
	            	@Override
	                public java.security.cert.X509Certificate[] getAcceptedIssuers() {
	            		return null;
	                }
	
	                @Override
	                public void checkClientTrusted(java.security.cert.X509Certificate[] certs, String authType) { 
	                	
	                }
	
	                @Override
	                public void checkServerTrusted(java.security.cert.X509Certificate[] certs, String authType) {
	                	
	                }
	
	                @Override
	                public void checkClientTrusted(java.security.cert.X509Certificate[] xcs, String string, Socket socket) {
	                	
	                }
	
	                @Override
	                public void checkServerTrusted(java.security.cert.X509Certificate[] xcs, String string, Socket socket) {
	                	
	                }
	
	                @Override
	                public void checkClientTrusted(java.security.cert.X509Certificate[] xcs, String string, SSLEngine ssle) {
	                	
	                }
	
	                @Override
	                public void checkServerTrusted(java.security.cert.X509Certificate[] xcs, String string, SSLEngine ssle) {
	                	
	                }
            	}
            };

            SSLContext sc = SSLContext.getInstance("SSL");
            sc.init(null, trustAllCerts, new java.security.SecureRandom());
            HttpsURLConnection.setDefaultSSLSocketFactory(sc.getSocketFactory());

            // Create all-trusting host name verifier
            HostnameVerifier allHostsValid = new  HostnameVerifier()
            {
                @Override
                public boolean verify(String hostname, SSLSession session)
                {
                    return true;
                }
            };
            // Install the all-trusting host verifier
            HttpsURLConnection.setDefaultHostnameVerifier(allHostsValid);
        }
        catch (Exception e)
        {
        	logger.error("Error occurred",e);
        	e.printStackTrace();
        } finally {
        	logger.info("End trustAllHosts");
        }
    }
	
	public String recurseHTTPLocation(String location) {
		String newLocation = null;
		try {
			URL url = new URL(location);
		    HttpURLConnection connection = (HttpURLConnection) url.openConnection();
		    connection.setInstanceFollowRedirects(false);
		    connection.connect();
		    newLocation = connection.getHeaderField("Location");

		    if (newLocation != null) {
		        newLocation = recurseHTTPLocation(newLocation);
		    } else {
		        newLocation = location;
		    }

		} catch (MalformedURLException e) {
			logger.info("recurseHTTPLocation: MalformedURLException");
			logger.info(e.getMessage());
			logger.info(e.getCause());
			logger.info(e.getStackTrace());
			e.printStackTrace();
		} catch (IOException e) {
			logger.info("recurseHTTPLocation: IOException");
			logger.info(e.getMessage());
			logger.info(e.getCause());
			logger.info(e.getStackTrace());
			e.printStackTrace();
		}
		
		logger.info("recurseHTTPLocation : From URL: "+location);
		logger.info("recurseHTTPLocation :   To URL: "+newLocation);
		
	    return newLocation;
	}	
	
	
	public String recurseHTTPSLocation(String location) {
		String newLocation = null;
		try {
			URL url = new URL(location);
		    HttpsURLConnection conn = (HttpsURLConnection) url.openConnection();
		    conn.setInstanceFollowRedirects(false);
		    
			conn.setRequestMethod("POST");
			conn.setRequestProperty("Content-Type", "application/json");
			conn.setRequestProperty("Accept", "application/json");
		    
			conn.connect();
		    newLocation = conn.getHeaderField("Location");

		    if (newLocation != null) {
		        newLocation = recurseHTTPSLocation(newLocation);
		    } else {
		        newLocation = location;
		    }

		} catch (MalformedURLException e) {
			logger.info("MalformedURLException");
			logger.info(e.getMessage());
			logger.info(e.getCause());
			logger.info(e.getStackTrace());
			e.printStackTrace();
		} catch (IOException e) {
			logger.info("IOException");
			logger.info(e.getMessage());
			logger.info(e.getCause());
			logger.info(e.getStackTrace());
			e.printStackTrace();
		}
		
		logger.info("From URL: "+location);
		logger.info("To URL: "+newLocation);
		
	    return newLocation;
	}	
	
	int loop = 1;
	public String testHTTPSLocation(boolean allowRedirect, String location, int loop) {
		String newLocation = null;
		try {
			URL url = new URL(location);
		    HttpsURLConnection conn = (HttpsURLConnection) url.openConnection();
		    conn.setInstanceFollowRedirects(allowRedirect);
		    
			conn.setRequestMethod("POST");
			conn.setRequestProperty("Content-Type", "application/json");
			conn.setRequestProperty("Accept", "application/json");
		    
			logger.info(loop+". "+"Request URL: "+location);
			logger.info(loop+". "+"Status: "+conn.getResponseCode());
			
			newLocation = conn.getHeaderField("Location");
			logger.info(loop+". "+"Location: "+newLocation);

			logger.info(loop+". "+"Cookie >>>");
		    for (int i = 0;; i++) {
		        String headerName = conn.getHeaderFieldKey(i);
		        String headerValue = conn.getHeaderField(i);

		        logger.info("  headerName="+headerName+", value="+headerValue);
		        
		        if (headerName == null && headerValue == null) {
		          break;
		        }
		        if ("Set-Cookie".equalsIgnoreCase(headerName)) {
		          String[] fields = headerValue.split(";\\s*");
		          logger.info("  fields="+fields);
		          for (int j = 1; j < fields.length; j++) {
		            if ("secure".equalsIgnoreCase(fields[j])) {
		            	logger.info("  secure=true");
		            } else if (fields[j].indexOf('=') > 0) {
		              String[] f = fields[j].split("=");
		              if ("expires".equalsIgnoreCase(f[0])) {
		            	  logger.info("  expires"+ f[1]);
		              } else if ("domain".equalsIgnoreCase(f[0])) {
		            	  logger.info("  domain"+ f[1]);
		              } else if ("path".equalsIgnoreCase(f[0])) {
		            	  logger.info("  path"+ f[1]);
		              }
		            }
		          }
		        }
		    }
		    logger.info(loop+". "+"Cookie <<<");
			
		    if (newLocation != null) {
		    	conn.disconnect();
		    	loop++;
		        newLocation = testHTTPSLocation(allowRedirect, newLocation, loop);
		    } else {
		        newLocation = location;
		    }
		    conn.disconnect();
		} catch (MalformedURLException e) {
			logger.info("MalformedURLException");
			logger.info(e.getMessage());
			logger.info(e.getCause());
			logger.info(e.getStackTrace());
			e.printStackTrace();
		} catch (IOException e) {
			logger.info("IOException");
			logger.info(e.getMessage());
			logger.info(e.getCause());
			logger.info(e.getStackTrace());
			e.printStackTrace();
		}
		logger.info("Final Location: "+newLocation);
		
	    return newLocation;
	}	
	
	@SuppressWarnings({ "unused", "rawtypes", "unchecked" })
	public JSONObject refreshData(String[] graphIDs, String processDate, String userId, String role, String page,HttpServletRequest request)   {
		JSONObject json = new JSONObject();
		json.put("msg", "");
		json.put("status", Action.SUCCESS);
		json.put("index", null);
		System.out.println("graphIDslength : "+graphIDs.length);
		try {
			for(int i = 0 ; i < graphIDs.length ; i++) {
				String g = graphIDs[i];
				System.out.println("g : "+g);
				Boolean  check = checkRunGraph(g,processDate);
				if(check) {
					JSONObject jsonRunGraph = runGraph(g,processDate, userId, role, page,request);
					System.out.println("jsonRunGraph : "+jsonRunGraph);
					if(jsonRunGraph.get("status").equals(Action.SUCCESS)) {
						Thread.sleep(5000);
						String runID = getRunID(g, processDate);
						if(runID != "") {
							JSONObject jsonGetStatus = new JSONObject();
							int num = 1;
							while (jsonGetStatus.get("RUN_ID") == null) {
								Thread.sleep(5000);
								jsonGetStatus = getStatusRunGraph(g,processDate,runID);
								
								String runId = (String) jsonGetStatus.get("RUN_ID");
								String jobSt = (String) jsonGetStatus.get("JOB_ST");
								String exexGraphName = (String) jsonGetStatus.get("EXEC_GRAPH_NAME");
								String errMsg = (String) jsonGetStatus.get("ERR_MSG");
								if(jobSt.equals("F")) {
									json.put("msg", errMsg);
						    		json.put("status", Action.FAIL);
						    		json.put("index", i);
						    		json.put("graphID", g);

						    		System.out.println("Status == F");
									break;  
								}else {
									System.out.println("Status != F");

								}
								num++;
							}
						}else {
							json.put("msg", "This process not running");
				    		json.put("status", Action.FAIL);
				    		json.put("index", i);
				    		json.put("graphID", g);
							break;
						}

					}else {
						json.put("msg", jsonRunGraph.get("msg"));
			    		json.put("status", Action.FAIL);
			    		json.put("index", i);
			    		json.put("graphID", g);
			    		
			    		logger.info("DEBUG: "+ " " + "FAILED");
			    		
						break;
					}
				}else {
					json.put("msg", "This process is running by another users, Please wait or skip ?");
		    		json.put("status", Action.FAIL);
		    		json.put("index", i);
		    		json.put("graphID", g);
					break;
				}
		
				if(json.get("status").equals(Action.FAIL)) {
					break; 
				}
				
			}
			
			
			logger.info("DEBUG: "+ " " + "After FOR loop");
			
			
		} catch ( InterruptedException | ParseException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
			json.put("msg", e.getMessage());
    		json.put("status", Action.FAIL);
    		json.put("index", null);
    		json.put("graphID", null);
    		return json;
		}

		
		logger.info("DEBUG: "+ " " + "Before return of method");
		
		
		return json;

	}
	
	
	/***
	 * Ref: https://mkyong.com/java/java-https-client-httpsurlconnection-example/
	 * @param con
	 */
	private void print_https_cert (HttpsURLConnection con) {
	   if(con!=null){
		   try {
	    	  logger.info("DEBUG:"+" "+"Response Code : " + con.getResponseCode());
	    	  logger.info("DEBUG:"+" "+"Cipher Suite : " + con.getCipherSuite());
	    	  logger.info("DEBUG:"+" "+"Peers : " + con.getPeerPrincipal());
	    	  Certificate[] certs = con.getServerCertificates();
	    	  for(Certificate cert : certs){
	    		  logger.info("DEBUG:"+" "+"Cert is: " + cert);
	    		  logger.info("DEBUG:"+" "+"Cert Type: " + cert.getType());
	    		  logger.info("DEBUG:"+" "+"Cert Hash Code: " + cert.hashCode());
	    		  logger.info("DEBUG:"+" "+"Cert Public Key: "+ cert.getPublicKey());
	    		  logger.info("DEBUG:"+" "+"Cert Public Key Algorithm: "+ cert.getPublicKey().getAlgorithm());
	    		  logger.info("DEBUG:"+" "+"Cert Public Key Format: "+ cert.getPublicKey().getFormat());
	    		  
	    		  if(cert instanceof X509Certificate) {
    		    	 X509Certificate x = (X509Certificate ) cert;
	    		     logger.info("DEBUG:"+" "+"X509Certificate IssuerDN: "+ x.getIssuerDN());
	    		  }
	    		  
	    	  }
			} catch (SSLPeerUnverifiedException e) {
				e.printStackTrace();
			} catch (IOException e){
				e.printStackTrace();
			}
	   }
	}
			
	/***
	 * Ref: https://mkyong.com/java/java-https-client-httpsurlconnection-example/
	 * @param con
	 */
	private void print_content (HttpsURLConnection con) {
		if (con!=null) {
			try {
			   BufferedReader br = new BufferedReader(new InputStreamReader(con.getInputStream()));
			   String input;
			   while ((input = br.readLine()) != null) {
			      System.out.println(input);
			   }
			   br.close();
			} catch (IOException e) {
			   e.printStackTrace();
			}
		}
	}
}
