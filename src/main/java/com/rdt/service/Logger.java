package com.rdt.service;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rdt.dao.AuditLogDtlDao;
import com.rdt.dao.AuditLogHdrDao;
import com.rdt.field.DisplayField;
import com.rdt.model.AuditLogDtl;
import com.rdt.model.AuditLogHdr;

public class Logger {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private static AuditLogHdrDao logHdrDao = (AuditLogHdrDao) context.getBean("logHdrDao");
	private static AuditLogDtlDao logDtlDao = (AuditLogDtlDao) context.getBean("logDtlDao");

//	static final org.apache.log4j.Logger debug = org.apache.log4j.Logger.getLogger("debug");
//	static final org.apache.log4j.Logger logs = org.apache.log4j.Logger.getLogger("access");
//	static final org.apache.log4j.Logger reports = org.apache.log4j.Logger.getLogger("report");
	static final org.apache.logging.log4j.Logger debug = org.apache.logging.log4j.LogManager.getLogger("debug");
	static final org.apache.logging.log4j.Logger logs = org.apache.logging.log4j.LogManager.getLogger("access");
	static final org.apache.logging.log4j.Logger reports = org.apache.logging.log4j.LogManager.getLogger("report");

	public static String LOG_TYPE_EXECUTE = "E";
	public static String LOG_TYPE_VIEW = "V";
	public static String LOG_TYPE_COMMON = "C";
	public static String LOG_TYPE_NEW = "N";
	public static String LOG_TYPE_UPDATE = "U";
	public static String LOG_TYPE_DELETE = "D";
	public static String LOG_TYPE_LOCK = "L";
	public static String LOG_TYPE_UNLOCK = "UL";

//	public static String logStatus = "S";
	private static String LOG_ID = "";
	private static int SEQ_NO = 1;

	private static List<AuditLogDtl> logDtl = new ArrayList<AuditLogDtl>();

	public static Map<String, String> LOG_TYPE = new HashMap<String, String>();

	public static void setupLogType() {
		LOG_TYPE.put(Action.SEARCH, LOG_TYPE_COMMON);
		LOG_TYPE.put(Action.IMPORT, LOG_TYPE_COMMON);
		LOG_TYPE.put(Action.EXPORT, LOG_TYPE_COMMON);
		LOG_TYPE.put(Action.INSERT, LOG_TYPE_NEW);
		LOG_TYPE.put(Action.INSERT_SWAP, LOG_TYPE_NEW);
		LOG_TYPE.put(Action.UPDATE, LOG_TYPE_UPDATE);
		LOG_TYPE.put(Action.UPDATE_SWAP, LOG_TYPE_UPDATE);
		LOG_TYPE.put(Action.DELETE, LOG_TYPE_DELETE);
		LOG_TYPE.put(Action.LOCK, LOG_TYPE_LOCK);
		LOG_TYPE.put(Action.UNLOCK, LOG_TYPE_UNLOCK);
	}

	// LOG4J
	public static void push(String MESSAGE) {
		RequestAttributes requestAttributes = RequestContextHolder.currentRequestAttributes();
		ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
		HttpServletRequest request = attributes.getRequest();
		HttpSession session = request.getSession(true);
		logs.info(Process.getCallerClassName() + " :: " + session.getAttribute("userName") + " ("
				+ session.getAttribute("ip") + ") :: " + MESSAGE);
	}

	public static void debug(String MESSAGE) {
		RequestAttributes requestAttributes = RequestContextHolder.currentRequestAttributes();
		ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
		HttpServletRequest request = attributes.getRequest();
		HttpSession session = request.getSession(true);
		debug.debug(session.getAttribute("ip") + " :: " + MESSAGE);
	}

	public static void println(String MESSAGE) {
		debug.debug(MESSAGE);
	}

	public static void action(String action) {
		RequestAttributes requestAttributes = RequestContextHolder.currentRequestAttributes();
		ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
		HttpServletRequest request = attributes.getRequest();
		String msg = request.getSession().getAttribute("SUB_MENU") + " doing action " + action;
		push(msg);
	}

	public static void error(Exception EXCRPTION) {
		reports.error("Please read exception under this line.", EXCRPTION);
	}

	public static void error(ExceptionInInitializerError EXCRPTION) {
		reports.error("Please read exception under this line.", EXCRPTION);
	}

	// ACTION SEARCH
	public static void write(HttpServletRequest req, Map<String, String> props, String action) {
		setLogHdr(req, props, action, null,"");
		action(action);
	}

	// ACTION IMPORT,EXPORT
	public static void write(HttpServletRequest req, Map<String, String> props, String action, String remark) {
		if (Process.isNullOrEmpty(remark))
			remark = null;
		
		remark = remark.toString().replace("{", "");
		remark = remark.toString().replace("}", "");
		remark = remark.toString().replace(":", "=");
		remark = remark.toString().replace("\"", "");
//		req.setAttribute("remark", remark);
		setLogHdr(req, props, action, null,"");
	}
	public static void writeAF1(HttpServletRequest req, Map<String, String> props, String action, String remark) {
		if (Process.isNullOrEmpty(remark))
			remark = null;
		
		remark = remark.toString().replace("{", "");
		remark = remark.toString().replace("}", "");
		remark = remark.toString().replace(":", "=");
		remark = remark.toString().replace("\"", "");
//		req.setAttribute("remark", remark);
		setLogHdrAF1(req, props, action, null,"");
	}

	// ACTION SWAP
	public static void write(HttpServletRequest req, Map<String, String> props, String action, String ref,String remark,String logStatus) {
		if (Process.isNullOrEmpty(remark))
			remark = null;
		remark = remark.toString().replace("{", "");
		remark = remark.toString().replace("}", "");
		remark = remark.toString().replace(":", "=");
		remark = remark.toString().replace("\"", "");
		req.setAttribute("remark", remark);
		setLogHdr(req, props, action, ref, logStatus);
	}

	public static void write(HttpServletRequest req, Map<String, String> newData, Map<String, String> oldData,
			Map<String, String> props, String action,String logStatus) throws Exception {
		// String objid = newData.get("objid") == null ? newData.get("objId") :
		// newData.get("objid");
		String objid = "";
		if (newData.get("objid") != null) {
			objid = newData.get("objid");
		}
		if (newData.get("objId") != null) {
			objid = newData.get("objId");
		}
		if (newData.get("OBJID") != null) {
			objid = newData.get("OBJID");
		}
		if (objid == null || objid.equals("") ) {
			objid = oldData.get("OBJID");
		}
		newData.remove("pcs_dte");oldData.remove("pcs_dte");
		newData.remove("start_dte");oldData.remove("start_dte");
		newData.remove("end_dte");oldData.remove("end_dte");
//		newData.remove("data_date");oldData.remove("data_date");
		newData.remove("remark_1");oldData.remove("remark_1");
		newData.remove("remark_2");oldData.remove("remark_2");
		newData.remove("remark_3");oldData.remove("remark_3");
		newData.remove("remark_4");oldData.remove("remark_4");
		newData.remove("remark_5");oldData.remove("remark_5");
//		newData.remove("sys_id");oldData.remove("sys_id");
		newData.remove("GRPHID");oldData.remove("GRPHID");
		
		setLogHdr(req, props, action, objid,logStatus);
		setLogDtl(req, newData, oldData, action);
	}
	public static void writeAF1(HttpServletRequest req, Map<String, String> newData, Map<String, String> oldData,
			Map<String, String> props, String action,String logStatus) throws Exception {
		// String objid = newData.get("objid") == null ? newData.get("objId") :
		// newData.get("objid");
		String objid = "";
		if (newData.get("objid") != null) {
			objid = newData.get("objid");
		}
		if (newData.get("objId") != null) {
			objid = newData.get("objId");
		}
		if (newData.get("OBJID") != null) {
			objid = newData.get("OBJID");
		}
		if (objid == null || objid.equals("") ) {
			objid = oldData.get("OBJID");
		}
		newData.remove("pcs_dte");oldData.remove("pcs_dte");
		newData.remove("start_dte");oldData.remove("start_dte");
		newData.remove("end_dte");oldData.remove("end_dte");
//		newData.remove("data_date");oldData.remove("data_date");
		newData.remove("remark_1");oldData.remove("remark_1");
		newData.remove("remark_2");oldData.remove("remark_2");
		newData.remove("remark_3");oldData.remove("remark_3");
		newData.remove("remark_4");oldData.remove("remark_4");
		newData.remove("remark_5");oldData.remove("remark_5");
//		newData.remove("sys_id");oldData.remove("sys_id");
		newData.remove("GRPHID");oldData.remove("GRPHID");
		
		setLogHdrAF1(req, props, action, objid,logStatus);
		setLogDtl(req, newData, oldData, action);
	}

	public static void writeLog(HttpServletRequest req, Map<String, String> newData, Map<String, String> oldData,
			Map<String, String> props, String action) throws Exception {
		// String objid = newData.get("objid") == null ? newData.get("objId") :
		// newData.get("objid");
		String objid = "";
		if (oldData.get("objid") != null) {
			objid = oldData.get("objid");
		}
		if (oldData.get("objId") != null) {
			objid = oldData.get("objId");
		}
		if (oldData.get("OBJID") != null) {
			objid = oldData.get("OBJID");
		}
		setLogHdr(req, props, action, objid,"");
		setLogDtl(req, newData, oldData, action);
	}

	@SuppressWarnings("rawtypes")
	public static void write(HttpServletRequest req, Map<String, String> newData, Map<String, String> oldData,
			List<Map<String, Map>> list, Map<String, String> props, String action) throws Exception {
		String objid = newData.get("objid") == null ? newData.get("objId") : newData.get("objid");
		if (Process.isNullOrEmpty(objid))
			objid = newData.get("OBJID");
		setLogHdr(req, props, action, objid,"");
		setLogDtl(req, newData, oldData, list, action);
	}

	public static void write(HttpServletRequest req, Object newObj, Object oldObj, Map<String, String> props,
			String action, String logStatus) throws Exception {
		Map<String, String> newData = toMap(newObj);
		Map<String, String> oldData = toMap(oldObj);
		String objid = newData.get("objid") == null ? newData.get("objId") : newData.get("objid");
		if (Process.isNullOrEmpty(objid))
			objid = newData.get("OBJID");
		setLogHdr(req, props, action, objid, logStatus);
		setLogDtl(req, newData, oldData, action);
	}

	@SuppressWarnings("rawtypes")
	public static void write(HttpServletRequest req, Object newObj, Object oldObj, List<Map<String, Map>> list,
			Map<String, String> props, String action,String logStatus) throws Exception {
		Map<String, String> newData = toMap(newObj);
		Map<String, String> oldData = toMap(oldObj);
		String objid = newData.get("objid") == null ? newData.get("objId") : newData.get("objid");
		if (Process.isNullOrEmpty(objid))
			objid = newData.get("OBJID");
		setLogHdr(req, props, action, objid,logStatus);
		setLogDtl(req, newData, oldData, list, action);
	}

	private static int setLogHdr(HttpServletRequest req, Map<String, String> props, String action, String ref,
			String remark,String logStatus) {
		String keyValue = null;
		String dbName = props.get("dbName");
		String tableName = props.get("tableName");
		String RDT_DBNAME = "";
		Configuration.setup();
		RDT_DBNAME = Configuration.getConfig("rdt_dbname");
		
		dbName = RDT_DBNAME;
		
		if (action.equals(Action.EXPORT) || action.equals(Action.IMPORT)) {
			remark = (String) req.getAttribute("remark");
			dbName = null;
			tableName = null;
		}
		LOG_ID = Process.getNowTypeId();
		if (action.equals(Action.SEARCH)) {
			dbName = null;
			tableName = null;
		}
		AuditLogHdr logHdr = new AuditLogHdr(
				LOG_ID, 
				LOG_TYPE.get(action), 
				(String) req.getSession().getAttribute("ip"),
				props.get("menuGroup"), props.get("subMenu"), 
				action, 
				dbName, 
				tableName, 
				logStatus,
				(String) req.getSession().getAttribute("userName"), 
				keyValue, 
				ref, 
				remark,
				(String) req.getSession().getAttribute("userSection"));
		int result = logHdrDao.insert(logHdr);
		return result;
	}
	public static int setLogHdrAF1(HttpServletRequest req, Map<String, String> props, String action, String ref,String logStatus) {
		String keyValue = null;
		String dbName = props.get("dbName");
		String tableName = props.get("tableName");
		String remark = (String) req.getAttribute("remark");

//		if (action.equals(Action.INSERT_SWAP)) {
//			remark = (String) req.getAttribute("remark");
//		}
		LOG_ID = Process.getNowTypeId();
//		if (action.equals(Action.SEARCH)) {
//			dbName = null;
//			tableName = null;
//		}
		
		System.out.println("action : "+action);
		System.out.println("LOG_TYPE.get(action) : "+LOG_TYPE.get(action));
		System.out.println("userSection 2 : "+(String) req.getSession().getAttribute("userSection"));
		Configuration.setup();
		String RDT_DBNAME = "";
		RDT_DBNAME = Configuration.getConfig("af1_dbname");
	
		
		AuditLogHdr logHdr = new AuditLogHdr(
				LOG_ID, 
				LOG_TYPE.get(action), 
				(String) req.getSession().getAttribute("ip"),
				props.get("menuGroup").toUpperCase(), 
				props.get("subMenu").toUpperCase(), 
				action.toUpperCase(), 
				RDT_DBNAME, 
				tableName, 
				logStatus,
				(String) req.getSession().getAttribute("userName"), 
				ref, 
				ref, 
				remark,
				(String) req.getSession().getAttribute("userSection"));
		
		int result = logHdrDao.insert(logHdr);
		return result;
	}
	public static int setLogHdr(HttpServletRequest req, Map<String, String> props, String action, String ref,String logStatus) {
		String keyValue = null;
		String dbName = props.get("dbName");
		String tableName = props.get("tableName");
		String remark = (String) req.getAttribute("remark");

//		if (action.equals(Action.INSERT_SWAP)) {
//			remark = (String) req.getAttribute("remark");
//		}
		LOG_ID = Process.getNowTypeId();
//		if (action.equals(Action.SEARCH)) {
//			dbName = null;
//			tableName = null;
//		}
		
		System.out.println("action : "+action);
		System.out.println("LOG_TYPE.get(action) : "+LOG_TYPE.get(action));
		System.out.println("userSection 2 : "+(String) req.getSession().getAttribute("userSection"));
		Configuration.setup();
		String RDT_DBNAME = "";
		RDT_DBNAME = Configuration.getConfig("rdt_dbname");
	
		
		AuditLogHdr logHdr = new AuditLogHdr(
				LOG_ID, 
				LOG_TYPE.get(action), 
				(String) req.getSession().getAttribute("ip"),
				props.get("menuGroup").toUpperCase(), 
				props.get("subMenu").toUpperCase(), 
				action.toUpperCase(), 
				RDT_DBNAME, 
				tableName, 
				logStatus,
				(String) req.getSession().getAttribute("userName"), 
				ref, 
				ref, 
				remark,
				(String) req.getSession().getAttribute("userSection"));
		
		int result = logHdrDao.insert(logHdr);
		return result;
	}

	@SuppressWarnings("rawtypes")
	private static int setLogDtl(HttpServletRequest req, Map<String, String> newData, Map<String, String> oldData,
			String action) throws Exception {
		return setLogDtl(req, newData, oldData, new ArrayList<Map<String, Map>>(), action);
	}
	@SuppressWarnings("unused")
	public static int setLogDtl(HttpServletRequest req, AuditLogDtl data) throws Exception {
		logDtl = new ArrayList<AuditLogDtl>();
		AuditLogDtl m = new AuditLogDtl();
		   m.setLogId(LOG_ID);
		   m.setSeqNo(data.getSeqNo());
		   m.setSeqField(data.getSeqField());
		   m.setFieldName(data.getFieldName());
		   m.setOldValue(data.getOldValue());
		   m.setNewValue(data.getNewValue());
		   m.setCreateDate(Process.toDateSqlFormat(Process.dateTimeNow()));
		   m.setCreateBy((String) req.getSession().getAttribute("userSection"));
		   
		   logDtl.add(m);
		   int result = logDtlDao.insert(logDtl);
		return result;
	}

	@SuppressWarnings({ "rawtypes", "unchecked" })
	private static int setLogDtl(HttpServletRequest req, Map<String, String> newData, Map<String, String> oldData,
			List<Map<String, Map>> list, String action) throws Exception {
		System.out.println("newData");
		System.out.println(newData);
		System.out.println("oldData");
		System.out.println(oldData);

		int stat = 1;
		String mode = "";
		if (action.equals(Action.UPDATE) || action.equals(Action.UPDATE_SWAP)) {
			mode = "edit";
		} else if (action.equals(Action.INSERT)) {
			mode = "new";
		} else if (action.equals(Action.DELETE)) {
			mode = "del";
		}
		logDtl = new ArrayList<AuditLogDtl>();
		List<String> writed = new ArrayList<String>();
		int i = 1;
//		newData.put(DisplayField.CREATE_DATE, Process.dateTimeNow());
//		newData.put(DisplayField.CREATE_BY, (String) req.getSession().getAttribute("userName"));
		if (!mode.equals("")) {
			if(!mode.equals("del")) {
				for (Map.Entry<String, String> newEntry : newData.entrySet()) {
				

					String oldValue = null;
					String newValue = newEntry.getValue();

					oldValue = oldData.get(newEntry.getKey());

					String field = capitalizeString(newEntry.getKey());

					AuditLogDtl log = new AuditLogDtl(LOG_ID, SEQ_NO, i, field, oldValue, newValue,
							Process.toDateSqlFormat(Process.dateTimeNow()),
							(String) req.getSession().getAttribute("userName"));

					logDtl.add(log);
					writed.add(field);
					i++;

				}
			}else {
				for (Map.Entry<String, String> oldEntry : oldData.entrySet()) {
					

					String newValue = null;
					String oldValue = oldEntry.getValue();


					String field = capitalizeString(oldEntry.getKey());

					AuditLogDtl log = new AuditLogDtl(LOG_ID, SEQ_NO, i, field, oldValue, newValue,
							Process.toDateSqlFormat(Process.dateTimeNow()),
							(String) req.getSession().getAttribute("userName"));

					logDtl.add(log);
					writed.add(field);
					i++;

				}
			}
			
//	

			if (list.size() > 0) {
				for (Map<String, Map> m : list) {

					for (Map.Entry<String, Map> mapL1 : m.entrySet()) {
						Map<String, List> inMap = (Map<String, List>) mapL1.getValue();
						List<Map<String, String>> newValue = inMap.get("newValue");
						List<Map<String, String>> oldValue = inMap.get("oldValue");
						int round = newValue.size();
						String type = "new";
						if (newValue.size() < oldValue.size()) {
							round = oldValue.size();
							type = "old";
						}
						for (int x = 0; x < round; x++) {
							Map<String, String> less = new HashMap();
							if (newValue.size() > oldValue.size() || newValue.size() == oldValue.size()) {
								try {
									less = oldValue.get(x);
								} catch (Exception e) {
								}
								setDataFromList(req, newValue.get(x), less, type, writed, i);
								i += newValue.get(x).size();
							} else {
								try {
									less = newValue.get(x);
								} catch (Exception e) {
								}
								setDataFromList(req, oldValue.get(x), less, type, writed, i);
								i += oldValue.get(x).size();
							}
						}
					}
				}
			}
			logDtlDao.insert(logDtl);
		} else {
			stat = -1;
		}
		return stat;
	}

	public static String capitalizeString(String str) {
		String retStr = "";
		try {
			String[] arrOfStr = str.split("_");

			for (String string : arrOfStr) {
				retStr += string.substring(0, 1).toUpperCase() + string.substring(1) + " ";
			}

		} catch (Exception e) {
		}
		return retStr;
	}

	private static void setDataFromList(HttpServletRequest req, Map<String, String> moreData,
			Map<String, String> lessData, String type, List<String> writed, int i) {

		for (Entry<String, String> mapMore : moreData.entrySet()) {
			String field = DisplayField.field.get(mapMore.getKey());

			if (!Process.isNullOrEmpty(field) && !writed.contains(field)) {

				String moreVal = mapMore.getValue();
				String lessVal = "";
				if (lessData.size() > 0) {
					lessVal = lessData.get(mapMore.getKey());
				}
				String newVal = null;
				String oldVal = null;
				if (type.equals("new")) {
					newVal = moreVal;
					oldVal = lessVal;
				} else {
					newVal = lessVal;
					oldVal = moreVal;
				}

				AuditLogDtl log = new AuditLogDtl(LOG_ID, SEQ_NO, i, field, oldVal, newVal,
						Process.toDateSqlFormat(Process.dateTimeNow()),
						(String) req.getSession().getAttribute("userName"));
				logDtl.add(log);
				i++;
			}
		}
	}

	@SuppressWarnings("rawtypes")
	private static Map<String, String> toMap(Object o) {
		Map<String, String> map = new HashMap<String, String>();
		Class oClass = o.getClass();
		while (oClass != null) {
			Field[] fields = oClass.getDeclaredFields();
			for (int i = 0; i < fields.length; i++) {
				fields[i].setAccessible(true);
				try {
					Object value = fields[i].get(o);
					if (value != null) {
						if (value.getClass().isPrimitive() || value.getClass() == java.lang.Long.class
								|| value.getClass() == java.lang.String.class
								|| value.getClass() == java.lang.Integer.class
								|| value.getClass() == java.lang.Boolean.class) {
							map.put(fields[i].getName(), value.toString());
						}
					} else {
						map.put(fields[i].getName(), "");
					}
				} catch (IllegalAccessException e) {
					Logger.debug(e.toString());
				}
			}
			oClass = oClass.getSuperclass();
		}
		return map;
	}

	@SuppressWarnings("rawtypes")
	public static void write(HttpServletRequest req, Map<String, String> newData, Map<String, String> oldData,
			List<Map<String, Map>> list, Map<String, String> props, String action, String remark) throws Exception {
		String objid = newData.get("objid") == null ? newData.get("objId") : newData.get("objid");
		setLogHdr(req, props, action, objid, remark);
		setLogDtl(req, newData, oldData, list, action);
	}

}
