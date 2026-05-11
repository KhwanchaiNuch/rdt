package com.rdt.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.parser.JSONParser;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.google.gson.Gson;
import com.rdt.dao.Query;
import com.rdt.utils.PasswordCrypto;

public class AF1LogonService {
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private Query query = (Query) context.getBean("queryAF1");

	// ใช้กับ DataTable: ต้องส่ง OBJID กลับไปด้วย
	@SuppressWarnings("unchecked")
	public JSONArray findList(String tb, String sqlCondition) throws org.json.simple.parser.ParseException {

		List<String> params = new ArrayList<String>();

		String sql = " SELECT userid, username, password, effdate, expdate, acc_locked, remark,force_change_pwd " + " FROM " + tb
				+ " WHERE " + sqlCondition + " ORDER BY userid ";

		List<Map<String, String>> results = query.list(params, sql);

		Gson gson = new Gson();
		String json = gson.toJson(results);
		return (JSONArray) new JSONParser().parse(json);
	}

	public String add(Map<String, String> newValue, String permGrp, HttpServletRequest request, String tb) {

		Map<String, String> m = new HashMap<String, String>();
		m.putAll(newValue);

		m.put("user_id", (String) request.getSession().getAttribute("userName"));
		m.put("cre_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));
		m.put("upd_dte_tme", null);

		int flag = query.insert(m, tb);
		return (flag == 1) ? "success" : "error";
	}

	public String edit(Map<String, String> newValue, String permGrp, HttpServletRequest request, String tb) {

		Map<String, String> m = new HashMap<String, String>();
		m.putAll(newValue);

		m.put("user_id", (String) request.getSession().getAttribute("userName"));
		m.put("upd_dte_tme", Process.toDateSqlFormat(Process.dateTimeNow()));

		int flag = query.updateByKey(m, tb, "userid");
		return (flag == 1) ? "success" : "error";
	}

	@SuppressWarnings("unchecked")
	public JSONArray getByUserId(String userid, String tb) throws org.json.simple.parser.ParseException {

		List<String> permList = new ArrayList<String>();
		String sql = " SELECT * FROM " + tb + " WHERE 1=1 AND userid = ? ";
		permList.add(userid);

		List<Map<String, String>> results = query.list(permList, sql);

		Gson gson = new Gson();
		String json = gson.toJson(results);
		return (JSONArray) new JSONParser().parse(json);
	}

	// ✅ ใช้เช็ค duplicate + query กลับหลัง add
	@SuppressWarnings("unchecked")
	public JSONArray getByUserIdEffDate(String userid, String effdate, String tb)
			throws org.json.simple.parser.ParseException {

		List<String> params = new ArrayList<String>();

		String sql = " SELECT * FROM " + tb + " WHERE 1=1 " + " AND userid = ? " + " AND effdate = ? ";

		params.add(userid);
		params.add(Process.toDateSqlFormat(effdate));

		List<Map<String, String>> results = query.list(params, sql);

		Gson gson = new Gson();
		String json = gson.toJson(results);
		return (JSONArray) new JSONParser().parse(json);
	}

	public String scriptDelete(String Table, String condition) {
		String sql = "\nDELETE " + Table + " " + condition;
		return sql;
	}

	public int runScriptDelete(String sql, String mainObjId) {
		int flag = 0;
		flag = query.deleteRecord(sql, mainObjId);
		return flag;
	}

	@SuppressWarnings("unchecked")
	public JSONArray getAll(String tb) throws Exception {
		String sql = "SELECT PROP_KEY, PROP_VALUE FROM " + tb;
		List<String> params = new ArrayList<>();

		List<Map<String, String>> results = query.list(params, sql);

		Gson gson = new Gson();
		String json = gson.toJson(results);

		return (JSONArray) new JSONParser().parse(json);
	}

	// ✅ เช็คว่ารหัสใหม่ซ้ำกับ N ครั้งล่าสุดไหม (true=ซ้ำ)
	public boolean isPasswordReuse(String userid, String newPwdValue, int histCount, final String encryptKey) {
		if (userid == null)
			userid = "";
		if (newPwdValue == null)
			newPwdValue = "";
		if (histCount <= 0)
			return false;

		// normalize กันช่องว่าง/CRLF
		final String newNorm = newPwdValue.trim();

		System.out.println("DEBUG newPwdValue=[" + newPwdValue + "] len=" + newPwdValue.length());
		System.out.println("DEBUG newNorm    =[" + newNorm + "] len=" + newNorm.length());

		String sql = "SELECT TOP (" + histCount + ") new_pwd " + "FROM [dbo].[_AF1_PWDHIST] " + "WHERE userid = ? "
				+ "ORDER BY effdate DESC";

		List<String> params = new ArrayList<>();
		params.add(userid);

		List<Map<String, String>> rows = query.list(params, sql);
		if (rows == null || rows.isEmpty())
			return false;

		for (Map<String, String> r : rows) {
			String enc = r.get("new_pwd");
			if (enc == null)
				enc = r.get("NEW_PWD"); // กัน key case
			if (enc == null || enc.trim().isEmpty())
				continue;

			try {
				String oldPlain = PasswordCrypto.decryptFromBase64(enc, encryptKey);

				String oldNorm = (oldPlain == null ? "" : oldPlain.trim());

				System.out.println("oldPlain=[" + oldPlain + "] len=" + (oldPlain == null ? 0 : oldPlain.length()));
				System.out.println("COMPARE equal=" + newNorm.equals(oldNorm));

				if (newNorm.equals(oldNorm)) {
					System.out.println("MATCH FOUND -> reused=true");
					return true;
				}
			} catch (Exception ex) {
				System.out.println("PWDHIST decrypt failed userid=" + userid + " err=" + ex.getMessage());
			}
		}

		return false;
	}

	// ✅ insert history (เรียกหลัง update password สำเร็จ)
	public int insertPwdHist(String userid, String effdate, String oldPwd, String newPwd) {

		Map<String, String> m = new HashMap<>();
		m.put("userid", userid);
		m.put("effdate", Process.toDateSqlFormat(effdate));
		m.put("old_pwd", oldPwd != null ? oldPwd : "");
		m.put("new_pwd", newPwd);

		// table name
		return query.insert(m, "_AF1_PWDHIST");
	}

	// ✅ trim ให้เหลือ N ล่าสุด (ลบที่เก่ากว่า)
	public int trimPwdHist(String userid, int histCount) {

		if (histCount <= 0)
			return 0;

		String sql = "DELETE FROM [dbo].[_AF1_PWDHIST] " + "WHERE userid = '" + userid + "' " + "AND effdate NOT IN ( "
				+ "   SELECT TOP " + histCount + " effdate " + "   FROM [dbo].[_AF1_PWDHIST] " + "   WHERE userid = '"
				+ userid + "' " + "   ORDER BY effdate DESC " + ")";

		return query.deleteRecord(sql, userid);
	}

}
