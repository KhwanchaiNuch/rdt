package com.rdt.controller;

import java.util.HashMap;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import com.rdt.service.AF1LogonService;
import com.rdt.service.Process;
import com.rdt.utils.PasswordCrypto;
// import com.rdtapi.util.Action;  // ถ้าคุณมี Action เหมือนตัวอย่าง portfolio

@Controller
@RequestMapping("/utilities/af1logon")
public class AF1LogonController {

	private AF1LogonService af1Service = new AF1LogonService();

	private static final String TABLE_NAME = "_AF1_LOGON";

	@RequestMapping(value = "", method = RequestMethod.GET)
	public String af1logonPage() {
		return "af1logon";
	}

	// =========================
	// SEARCH (ต้อง include OBJID กลับไปด้วย)
	// =========================
	@RequestMapping(value = "/search", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String search(@RequestBody String req) throws Exception {

		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String effdate = objReq.get("effdate") == null ? ""
				: Process.toDateSqlFormat(objReq.get("effdate").toString().trim());
		String userid = objReq.get("userid") == null ? "" : objReq.get("userid").toString().trim();

		StringBuilder sqlCondition = new StringBuilder(" 1=1 ");

		if (effdate != null && !effdate.isEmpty()) {
			sqlCondition.append(" and effdate = '").append(effdate).append("' ");
		}

		if (userid != null && !userid.isEmpty()) {
			sqlCondition.append(" and userid like '%").append(userid).append("%' ");
		}

		JSONArray lists = af1Service.findList(TABLE_NAME, sqlCondition.toString());
		return lists.toJSONString();
	}

	@SuppressWarnings("unchecked")
	@RequestMapping(
	    value = "/processing",
	    method = RequestMethod.POST,
	    produces = { "application/json; charset=UTF-8" }
	)
	public @ResponseBody String processing(@RequestBody String req, HttpServletRequest request) throws Exception {

	    JSONObject json = new JSONObject();
	    json.put("status", "SUCCESS");
	    json.put("msg", "");

	    JSONObject objReq = (JSONObject) new JSONParser().parse(req);

	    String modeReq = objReq.get("mode") == null ? "" : objReq.get("mode").toString().trim().toLowerCase();
	    JSONObject data = (JSONObject) new JSONParser().parse(objReq.get("data").toString());

	    Map<String, String> newValue = new HashMap<>();
	    Map<String, String> oldValue = new HashMap<>();

	    // ====== โหลด config policy (จาก _SYSTEM_CONFIG) ======
	    JSONArray arr = af1Service.getAll("_SYSTEM_CONFIG");
	    JSONObject cfg = new JSONObject();
	    for (Object o : arr) {
	        JSONObject row = (JSONObject) o;
	        String key = row.get("PROP_KEY") == null ? "" : row.get("PROP_KEY").toString();
	        String value = row.get("PROP_VALUE") == null ? "" : row.get("PROP_VALUE").toString();
	        if (!key.isEmpty()) cfg.put(key, value);
	    }

	    // ====== รับค่าจากหน้า ======
	    String userid    = data.get("userid") == null ? "" : data.get("userid").toString().trim();
	    String username  = data.get("username") == null ? "" : data.get("username").toString().trim();
	    String effdate   = data.get("effdate") == null ? "" : data.get("effdate").toString().trim();
	    String expdate   = data.get("expdate") == null ? "" : data.get("expdate").toString().trim();
	    String accLocked = data.get("acc_locked") == null ? "" : data.get("acc_locked").toString().trim();
	    String remark    = data.get("remark") == null ? "" : data.get("remark").toString().trim();
	    String forceChangePwd    = data.get("force_change_pwd") == null ? "" : data.get("force_change_pwd").toString().trim();

	    
	    
	    // ✅ plain password จากหน้าจอ (เอาไว้ validate)
	    String plainPassword = data.get("password") == null ? "" : data.get("password").toString().trim();

	    // ====== validate required ======
	    if (userid.isEmpty() || effdate.isEmpty()) {
	        json.put("status", "FAIL");
	        json.put("msg", "Required Data (userid, effdate)");
	        return json.toJSONString();
	    }
	    if (!userid.isEmpty() && plainPassword.toLowerCase().contains(userid.toLowerCase())) {
	        json.put("status", "FAIL");
	        json.put("msg", "Password ห้ามมี User Id อยู่ในรหัสผ่าน");
	        return json.toJSONString();
	    }

	    // ====== policy ======
	    int PWD_MINLEN = parseIntSafe(cfg.get("PWD_MINLEN") == null ? "" : cfg.get("PWD_MINLEN").toString(), 0);
	    int PWD_HIST   = parseIntSafe(cfg.get("PWD_HIST") == null ? "" : cfg.get("PWD_HIST").toString(), 0);
	    String PWD_CPX = cfg.get("PWD_CPX") == null ? "NO" : cfg.get("PWD_CPX").toString();

	    // ====== Validate password ตาม policy (เช็คด้วย plain เท่านั้น) ======
	    if (!plainPassword.isEmpty()) {

	        if (PWD_MINLEN > 0 && plainPassword.length() < PWD_MINLEN) {
	            json.put("status", "FAIL");
	            json.put("msg", "Password อย่างน้อย " + PWD_MINLEN + " ตัวอักษร");
	            return json.toJSONString();
	        }

	        if ("YES".equalsIgnoreCase(PWD_CPX)) {
	            boolean ok =
	                plainPassword.matches(".*[A-Z].*") &&
	                plainPassword.matches(".*[a-z].*") &&
	                plainPassword.matches(".*[0-9].*") &&
	                plainPassword.matches(".*[^A-Za-z0-9].*");

	            if (!ok) {
	                json.put("status", "FAIL");
	                json.put("msg", "Password ต้องมี A-Z, a-z, 0-9 และอักขระพิเศษ");
	                return json.toJSONString();
	            }
	        }
	    }

	    // ====== โหลด oldValue เพื่อทำ log + เอา old_pwd ไปใส่ history ======
	    String oldPwdInLogon = "";
	    JSONArray arrOld = af1Service.getByUserId(userid, TABLE_NAME);
	    if (arrOld != null && arrOld.size() > 0) {
	        // ถ้า af1Service.getByUserId return JSONArray ของ JSONObject
	        JSONObject oldObj = (JSONObject) arrOld.get(0);

	        // ถ้าคุณต้องใช้ oldValue เป็น Map
	        oldValue = (Map<String, String>) oldObj;

	        Object oldPwdObj = oldObj.get("password");
	        oldPwdInLogon = oldPwdObj == null ? "" : oldPwdObj.toString();
	    }

	    // ====== encrypt (เฉพาะตอนมีการส่ง password มา) ======
	    String encPassword = "";
        String encryptKey = cfg.get("PWD_ENCRYPTKEY") == null ? "" : cfg.get("PWD_ENCRYPTKEY").toString();

	    if (!plainPassword.isEmpty()) {
	        if (encryptKey.isEmpty()) {
	            json.put("status", "FAIL");
	            json.put("msg", "Missing config: PWD_ENCRYPTKEY");
	            return json.toJSONString();
	        }
	        encPassword = PasswordCrypto.encryptToBase64(plainPassword, encryptKey);
	    }

	    // ====== ใส่ newValue ======
	    newValue.put("userid", userid);
	    newValue.put("username", username);
	    newValue.put("effdate", effdate);
	    newValue.put("expdate", expdate);
	    newValue.put("acc_locked", accLocked);
	    newValue.put("remark", remark);
	    newValue.put("force_change_pwd", forceChangePwd);
	    

	    // ✅ ใส่ password เฉพาะตอนเปลี่ยนรหัสจริง ๆ
	    if (!plainPassword.isEmpty()) {
	        newValue.put("password", encPassword);
	    } else {
	        // กันบาง service/update ไป set password = '' (ถ้า query.update ใช้ map ทั้งก้อน)
	        newValue.remove("password");
	    }

	    // ====== เช็คซ้ำกับ password history (PWD_HIST) ======
	    // เช็คเฉพาะตอนมีการเปลี่ยน password เท่านั้น
	    if (!plainPassword.isEmpty() && PWD_HIST > 0) {
	        // ส่ง encPassword ไปเทียบ เพราะใน hist เก็บ new_pwd เป็น encrypted
	        boolean reused = af1Service.isPasswordReuse(userid, plainPassword, PWD_HIST,encryptKey);
	        System.out.println("reused isPasswordReuse : "+reused);
	        System.out.println("reused plainPassword : "+plainPassword);

	        System.out.println("reused encPassword : "+encPassword);

	        
	        if (reused) {
	            json.put("status", "FAIL");
	            json.put("msg", "ห้ามมี password ซ้ำ ภายใน " + PWD_HIST + " ครั้งที่เปลี่ยนก่อนหน้านี้");
	            return json.toJSONString();
	        }
	    }

	    // ====== ตัดสินใจ add/edit ======
	    String result = "error";

	    if ("add".equals(modeReq)) {

	        JSONArray dup = af1Service.getByUserIdEffDate(userid, effdate, TABLE_NAME);
	        if (dup != null && dup.size() > 0) {
	            json.put("status", "FAIL");
	            json.put("msg", "Key fields Duplicate (userid, effdate)");
	            return json.toJSONString();
	        }
	        result = af1Service.add(newValue, "", request, TABLE_NAME);

	    } else if ("edit".equals(modeReq)) {

	        result = af1Service.edit(newValue, "", request, TABLE_NAME);

	    } else {
	        JSONArray dup = af1Service.getByUserIdEffDate(userid, effdate, TABLE_NAME);
	        if (dup != null && dup.size() > 0) result = af1Service.edit(newValue, "", request, TABLE_NAME);
	        else result = af1Service.add(newValue, "", request, TABLE_NAME);
	    }

	    if (!"success".equalsIgnoreCase(result)) {
	        json.put("status", "FAIL");
	        json.put("msg", "An error AF1 Logon data.");
	        return json.toJSONString();
	    }

	    // ====== หลัง save สำเร็จ: insert history + trim ======
	    // ทำเฉพาะกรณีเปลี่ยน password จริง ๆ
	    if (!plainPassword.isEmpty()) {
	        String effDateHist = effdate;
	        af1Service.insertPwdHist(userid, effDateHist, oldPwdInLogon, encPassword);
	        if (PWD_HIST > 0) {
	            af1Service.trimPwdHist(userid, PWD_HIST);
	        }
	    }

	    json.put("status", "SUCCESS");
	    json.put("msg", "Save Data Successfully");
	    return json.toJSONString();
	}


	// ===== helper =====
	private int parseIntSafe(String s, int def) {
	    try {
	        return Integer.parseInt(s == null ? "" : s.trim());
	    } catch (Exception e) {
	        return def;
	    }
	}


	// =========================
	// REMOVE (เหมือน portfolio)
	// รับ payload: { "objIds": "id1,id2,id3" }
	// =========================
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/remove", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String remove(@RequestBody String req, HttpServletRequest request) throws Exception {

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String objIds = objReq.get("userids") == null ? "" : objReq.get("userids").toString();
		String[] objIDsArray = objIds.split(",");

		if (objIDsArray.length <= 0) {
			json.put("status", "FAIL");
			json.put("msg", "An error not data select.");
			return json.toJSONString();
		}

		for (int i = 0; i < objIDsArray.length; i++) {
			String objid = objIDsArray[i].trim();
			if (objid.isEmpty())
				continue;

			JSONArray arr = af1Service.getByUserId(objid, TABLE_NAME);
			if (arr.size() <= 0) {
				json.put("status", "FAIL");
				json.put("msg", "An error not data select.");
				return json.toJSONString();
			}

			// oldValue สำหรับ log
			// Map<String,String> oldValue = (Map<String,String>)arr.get(0);

			String sql = af1Service.scriptDelete(TABLE_NAME, " WHERE userid ='" + objid + "'");
			int flag = af1Service.runScriptDelete(sql, objid);

			if (flag > 0) {
				json.put("status", "SUCCESS");
				json.put("msg", "Success");
				// Logger.write(...,"S");
			} else {
				json.put("status", "FAIL");
				json.put("msg", "Not success.");
				// Logger.write(...,"F");
				return json.toJSONString();
			}
		}

		return json.toJSONString();
	}

	@RequestMapping(value = "/getConfigMap", method = RequestMethod.GET, produces = "application/json; charset=UTF-8")
	public @ResponseBody String getConfigMap() throws Exception {

		JSONArray arr = af1Service.getAll("_SYSTEM_CONFIG");

		JSONObject result = new JSONObject();

		for (Object o : arr) {
			JSONObject row = (JSONObject) o;
			String key = (String) row.get("PROP_KEY");
			String value = (String) row.get("PROP_VALUE");
			result.put(key, value);
		}

		return result.toJSONString();
	}
	
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/history", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String history(@RequestBody String req) throws Exception {

	    JSONObject objReq = (JSONObject) new JSONParser().parse(req);
	    String userId = objReq.get("userId") == null ? "" : objReq.get("userId").toString().trim();

	    // กันเคสไม่ส่ง userId
	    JSONArray empty = new JSONArray();
	    if (userId.isEmpty()) return empty.toJSONString();

	
		JSONArray rows = af1Service.getByUserId(userId, "_AF1_PWDHIST");


	    

	    return rows.toJSONString();
	}
	@SuppressWarnings("unchecked")
	@RequestMapping(value = "/clearUser", method = RequestMethod.POST, produces = { "application/json; charset=UTF-8" })
	public @ResponseBody String clearUser(@RequestBody String req, HttpServletRequest request) throws Exception {

		JSONObject json = new JSONObject();
		JSONObject objReq = (JSONObject) new JSONParser().parse(req);

		String userid = (String) objReq.get("userid") ;
	
			// oldValue สำหรับ log
			// Map<String,String> oldValue = (Map<String,String>)arr.get(0);

			String sql = af1Service.scriptDelete("_AF1_LOGON_BADPWDCNT", " WHERE userid ='" + userid + "'");
			int flag = af1Service.runScriptDelete(sql, userid);

			if (flag >= 0) {
				json.put("status", "SUCCESS");
				json.put("msg", "Success");
				// Logger.write(...,"S");
			} else {
				json.put("status", "FAIL");
				json.put("msg", "Not success.");
				// Logger.write(...,"F");
				return json.toJSONString();
			}
	

		return json.toJSONString();
	}



}
