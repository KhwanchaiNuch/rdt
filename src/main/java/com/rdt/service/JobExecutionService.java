package com.rdt.service;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.Period;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.regex.Pattern;
import java.util.Date;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.service.Process;
import com.google.gson.Gson;
import com.rdt.dao.Query;

public class JobExecutionService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");

	private final String TABLE_NAME_HDR = "_SHD_JOB_HDR";
	//private final String TABLE_NAME_DTL = "_SHD_JOB_DTL";

	@SuppressWarnings("unchecked")
	public List<Map<String, String>> list(String deptCodePerm, JSONObject objSearch, String mx) {

/*		System.out.println("==== objSearch ====");
		System.out.println(objSearch);
		System.out.println("");*/

		int page = Integer.parseInt(objSearch.get("page").toString());
		int max = Integer.parseInt(mx);
		if (page < 1) page = 1;
		int end = page * max;
		int sta = end - max + 1;

		Map<String, List<String>> gen = generateQuerySearch(deptCodePerm, objSearch);
		String gen_sql = gen.get("sql").get(0);
		//System.out.println("===genQuery : " + gen_sql);

		String sql = "";
				 	sql += "SELECT * FROM ( ";
					sql += "SELECT ";
					sql += "ROW_NUMBER () OVER (ORDER BY data.job_id ) AS r, ";
					sql += " * FROM ( ";
					sql += gen.get("sql").get(0);
					sql += ") data ";
					sql += ") elem ";
					sql += "WHERE elem.r BETWEEN " + sta + " AND " + end;
					sql += " ORDER BY elem.schdTime DESC ";


		// System.out.println("===sql : " + sql);

		//List<Map<String, String>> list = query.list(sql.toString());
		List<Map<String, String>> list = query.list(gen.get("params"), sql.toString());
		List<Map<String, String>> RESULT_SEARCH = new ArrayList<Map<String, String>>();
		Map<String, String> map = new HashMap<String, String>();
		String state = "";
		String text = "";
		String temp = "";
		for (Map<String, String> m : list) {
			map = new HashMap<String, String>();
			map.putAll(m);
			map.put("state", state);
			map.put("text", text);

			String jobId = m.get("JOB_ID");
			String jobStatus = "";
			//System.out.println("===job id : " + jobId);
			if(Process.isNotNull(jobId)) jobStatus = findJobStatus(jobId);
			if(Process.isNullOrEmpty(jobId)) jobStatus = "WAITING";
			/* map.put("jobStatus", jobStatus); */
			map.put("jobStatus", m.get("JOB_STATUS"));


			String jobType = "Auto";
	        String todayDate = Process.dateNow("yyyy-MM-dd");
			/*int yearDiff = dateDiff(todayDate, m.get("JOB_TYPE"),"y");
			if(yearDiff >= 3 ) jobType = "Manual";
			 map.put("jobType", jobType); */
			map.put("jobType", m.get("JOB_TYPE"));


			JSONObject jsonData = new JSONObject();
			jsonData.putAll(map);
			RESULT_SEARCH.add(jsonData);
		}

		return RESULT_SEARCH;// Process.addAction(RESULT_SEARCH);

	}

	public String findJobStatus(String jobId) {
		String sql = "SELECT  * FROM "
				+ " (SELECT "
				+ "		* , REVERSE(PARSENAME(REPLACE(REVERSE(RUN_ID), '-', '.'), 1)) AS [JOB_ID] "
				+ "		FROM _JOBLOG_DTL  "
				+ ") jdtl  "
				+ "WHERE jdtl.JOB_ID = '" + jobId + "'";

				//System.out.println("===sql : " + sql);
				List<Map<String, String>> list = query.list(sql.toString());
				Map<String, String> map = new HashMap<String, String>();
				String status = "COMPLETED";

				for (Map<String, String> m : list) {
					map = new HashMap<String, String>();
					map.putAll(m);

					String JOB_ST = m.get("JOB_ST");
					//System.out.println("===job status : " + JOB_ST);

					if(JOB_ST.equals("F")){
						status = "FAILED";
						break;
					}

					if(JOB_ST.equals("R")){
						status = "RUNING";
						break;
					}
				}

				//System.out.println("===status : " + status);
				//System.out.println("");

				return status;
	}

	@SuppressWarnings("unchecked")
	public Object listCount(String perm, JSONObject objSearch, String mx) {

		 Map<String, List<String>> gen = generateQuerySearch(perm, objSearch);
		 String sql = "SELECT " + "COUNT(*) AS range FROM ( " + gen.get("sql").get(0) + " ) data ";
		 List<Map<String, String>> list = query.list(gen.get("params"), sql.toString());
		 Double range = Double.parseDouble(list.get(0).get("range"));

		 int pageAmount = (int) Math.ceil(range / Double.parseDouble(mx));
		 if (pageAmount < 1)
			 pageAmount = 1;

		 //System.out.println("=== listCount sql : " + sql);
		// System.out.println("=== countAll : " + range);
		// System.out.println("=== pageAmount : " + pageAmount);
		// System.out.println("");

		JSONObject json = new JSONObject();
		 json.put("countAll", range);
		 json.put("pageAmount", pageAmount);

		return json;
	}

	@SuppressWarnings("unchecked")
	private Map<String, List<String>> generateQuerySearch(String deptPerm, JSONObject objSearch) {
 		Map<String, List<String>> m = new HashMap<String, List<String>>();
		Map<String, List<String>> deptParam = Process.generateDeptSqlParameter(deptPerm);
		List<String> param = new ArrayList<String>(); 		//deptParam.get("params");
 		List<String> listSql = new ArrayList<String>();

		String tb = TABLE_NAME_HDR;
 		String deptCodePrepare = deptParam.get("prepare").get(0);
		String todayDate = Process.dateNow("yyyy-MM-dd");
		String pcsDate = "";
		String deptCode = deptPerm;
		String sysBatchJob = "";

		if(Process.isNotNull(objSearch.get("pcsDate"))) {
			pcsDate = Process.toDateSqlFormat(objSearch.get("pcsDate").toString());
		}

 		if(objSearch.get("sysBatchJob").equals("true")) {
 			sysBatchJob = "true";
			//sql = "SELECT * FROM fnRDTJobExecutionStatus('" + deptCode + "','true','" + pcsDate +"')";
 		}

		/*for (int i = 0; i < deptParam.get("params").size(); i++) {
			if(i>0){deptCode += ",";}
			deptCode += deptParam.get("params").get(i).toString() ;
		}*/


		String sql = "SELECT * FROM fnRDTJobExecutionStatus('" + deptCode + "','" + sysBatchJob +"','" + pcsDate +"')";

		objSearch.put("sysBatchJob",sysBatchJob);
 		objSearch.put("deptPerm",deptPerm);
		objSearch.put("deptCode",deptCode);
		objSearch.put("sql",sql);
 		checkParam(objSearch);


		listSql.add(sql);
		m.put("sql", listSql);
		m.put("params", param);
		return m;
	}

	public static int dateDiff(String startDate,String endDate,String timeUnit)
	{
		SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd");
		int dayDiff = 0;
    	try {
			Date startdate = df.parse(startDate);
			Date enddate = df.parse(endDate);

			long diff = enddate.getTime() - startdate.getTime();
			if(timeUnit.equals("d"))	dayDiff = (int) (diff / (24 * 60 * 60 * 1000));
			if(timeUnit.equals("y"))	dayDiff = (int) (diff / (24 * 60 * 60 * 1000)/365);

			return dayDiff;

		} catch (ParseException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		return 0;
	}

	@SuppressWarnings("unused")
	private void checkParam(JSONObject objSearch) {

		System.out.println("" );
		System.out.println("" );
		System.out.println("----------------------------------------------------------");
		System.out.println("=== JOB EXECUTION  ===");
		System.out.println("=== SQL : " +objSearch.get("sql").toString());
		System.out.println("");

		//System.out.println("=== JOB EXECUTION Parameter ===");
		System.out.println("=== pcsDate : " + objSearch.get("pcsDate").toString());
		System.out.println("=== deptPerm : " + objSearch.get("deptPerm").toString());
		System.out.println("=== sysBatchJob : " + objSearch.get("sysBatchJob").toString());
		System.out.println("");
		System.out.println("=== role : " + objSearch.get("role").toString());
		System.out.println("=== fncCode : " + objSearch.get("fncCode").toString());
		System.out.println("=== getDeptCode  : select * from getSearchPermission('" +  objSearch.get("role").toString() +"','" +  objSearch.get("fncCode").toString() + "')");
		//System.out.println("===deptCodePrepare : " + deptCodePrepare);
		System.out.println("----------------------------------------------------------");
		System.out.println("" );


	}

}
