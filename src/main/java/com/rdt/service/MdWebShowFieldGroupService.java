package com.rdt.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

import com.rdt.dao.MdWebShowFieldGroupDao;
import com.rdt.field.MdWebShowFieldGroupField;

public class MdWebShowFieldGroupService {
	
	private static ApplicationContext context = new ClassPathXmlApplicationContext("datasource.xml");
	private static MdWebShowFieldGroupDao mdWebShowFieldGroupDao = (MdWebShowFieldGroupDao) context.getBean("mdWebShowFieldGroupDao");

	private static String enabled;
	
	public static void setupEnableStgIntCustRelStatus(){
	    enabled = mdWebShowFieldGroupDao.getIsEnableBtnStgIntCustRel();
	}
	
	public static String isEnableBtnStgIntCustRel() {
		return enabled;
	}
	
	public static List<Map<String, String>> getDsBdaPosibleDescription() {
		return mdWebShowFieldGroupDao.getDetailByDataset("BDA", "Description");
	}

	public static List<Map<String, String>> getDsDarPosibleDescription(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndProductTyp("dar", "defaultDesc", pcsDte);
	}

	public static String getDsBdaDescriptionTyp(String pcsDte) {
		String strReturn = "";
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("bda", "description", pcsDte);
		if(data.size() > 0){
			strReturn = data.get(0).get(MdWebShowFieldGroupField.VALIDATE_FIELD);
		}
		return strReturn;
	}
	
	public static Map<String, String> getDsDarDepAcTyp(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		//String strReturn = "";
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("dar", "dep_ac_typ", pcsDte);
		if(data.size() > 0){
			//strReturn = data.get(0).get(MdWebShowFieldGroupField.VALIDATE_FIELD);
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	
	public static List<Map<String, String>> ddlArrTypOlb2017Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndProductTyp("olb", "arr_typ", pcsDte);
	}
	
	public static List<Map<String, String>> ddlUndrPurpTypeOlb2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("OLB", "undrPurpType", pcsDte);
	}	
	
	public static List<Map<String, String>> ddlSourceCdEpe2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("EPE", "sourceCd", pcsDte);
	}	
	
	public static List<Map<String, String>> ddlUseCdEpe2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("EPE", "useCd", pcsDte);
	}	
	
	public static List<Map<String, String>> canclTypesFTX2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("FTX", "canclReasTyp", pcsDte);
	}	
	
	public static List<Map<String, String>> invtPurpTypIVP2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("IVP", "invtPurpTyp", pcsDte);
	}	
	
	public static List<Map<String, String>> invtTypIVP2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("IVP", "invtTyp", pcsDte);
	}	
	
	public static List<Map<String, String>> assCsfTypIdTCS2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("TCS", "assCsfTypId", pcsDte);
	}	
	
	public static List<Map<String, String>> tdrTypIdTCS2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("TCS", "tdrTypId", pcsDte);
	}
	
	public static List<Map<String, String>> assCsfTypIdSMD2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("SMD", "assCsfTypId", pcsDte);
	}
	
	public static List<Map<String, String>> tfrs9AssCsfTypIdCAR2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("CAR", "tfrs9_ass_csf_typ_id", pcsDte);
	}
	
	public static List<Map<String, String>> tfrs9AssetClassRsnCAR2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("CAR", "tfrs9_asset_class_rsn", pcsDte);
	}
	
	public static List<Map<String, String>> tfrs9AssCsfTypIdLAR2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("LAR", "assCsfTypId", pcsDte);
	}
	
	public static List<Map<String, String>> tfrs9AssetClassRsnLAR2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("LAR", "tfrs9_asset_class_rsn", pcsDte);
	}
	
	public static List<Map<String, String>> tfrs9TdrTypIdLAR2019Mapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("LAR", "tdrTypId", pcsDte);
	}
	
	public static Map<String, String> getDsOlbArrTypProductTyp(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("olb", "arr_typ", pcsDte);
		if(data.size() > 0){
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	public static Map<String, String> getDsSlbArrTypProductTyp(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("SLB", "arr_typ", pcsDte);
		if(data.size() > 0){
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	
	public static Map<String, String> getDsOlbCustIntType(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("olb", "cust_inv_type", pcsDte);
		if(data.size() > 0){
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	
	public static Map<String, String> getDsOlbUndrPurpType(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("OLB", "undrPurpType", pcsDte);
		if(data.size() > 0){
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	
	public static Map<String, String> getDsEpeSourceCd(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("EPE", "sourceCd", pcsDte);
		if(data.size() > 0){
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	
	public static Map<String, String> getDsEpeUseCd(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("EPE", "useCd", pcsDte);
		if(data.size() > 0){
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	
	public static Map<String, String> getDsFTXCanclType(String pcsDte) {
		Map<String,String> mapReturn = new HashMap<String,String>();
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getDetailByDatasetAndConditionField("FTX", "canclReasTyp", pcsDte);
		if(data.size() > 0){
			mapReturn.putAll(data.get(0));
		}
		return mapReturn;
	}
	
	public static String getDsOlbArrTypMapValue(String arrTyp) {
		String strReturn = "";
		List<Map<String, String>> data = mdWebShowFieldGroupDao.getValidateFieldByDatasetAndConditionField("olb", "arr_typ", arrTyp);
		if(data.size() > 0){
			strReturn = data.get(0).get(MdWebShowFieldGroupField.VALIDATE_FIELD);
		}
		
		return strReturn;
	}

	@SuppressWarnings("unchecked")
	public static JSONArray getDsFxaBranchNumber(String dataSet) {
		
		JSONArray array = new JSONArray();
		
		if(!Process.isNullOrEmpty(dataSet)){
			if(dataSet.indexOf("/") > -1){
				dataSet = Process.toDateSqlFormat(dataSet);
			}
			
			List<Map<String, String>> listBrnNbr = mdWebShowFieldGroupDao.getDsFxaBranchNumber("fxa", "BranchNumber", dataSet);
			
			JSONObject json = new JSONObject();
			if(listBrnNbr.size() > 0){
				for(int i = 0; i < listBrnNbr.size(); i++){
					json = new JSONObject();
					json.put("key", listBrnNbr.get(i).get(MdWebShowFieldGroupField.CONDITION_FIELD));
		            json.put("value", listBrnNbr.get(i).get(MdWebShowFieldGroupField.CONDITION_FIELD) + " - " +listBrnNbr.get(i).get(MdWebShowFieldGroupField.VALIDATE_FIELD));
		            array.add(json);
				}
			}
		}
		
		return array;
	}
	
	
	public static List<Map<String, String>> fxmYearlyEnhanceMapping(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		return mdWebShowFieldGroupDao.getDetailByDatasetAndProductTyp("FXM", "YearlyEnhance", pcsDte);
	}
	
	@SuppressWarnings("unchecked")
	public static JSONObject fxmYearlyEnhanceMapJson(String pcsDte) {
		if(pcsDte.indexOf("/") >= 0){
			pcsDte = Process.toDateSqlFormat(pcsDte);
		}
		List<Map<String, String>> xmYearlyEnhanceMapping = mdWebShowFieldGroupDao.getDetailByDatasetAndProductTyp("FXM", "YearlyEnhance", pcsDte);
		
		JSONObject jsonM = new JSONObject();
        for(Map<String,String> m : xmYearlyEnhanceMapping){
        	jsonM.put(m.get("webShowFieldGroupConditionField"), m.get("webShowFieldGroupValidateField"));
        }
        return jsonM;
	}
	
	@SuppressWarnings("unchecked")
	public static JSONObject yearlyEnhanceMapJson(String dataSet, String pcsDte) {
		JSONObject jsonM = new JSONObject();
		if(!Process.isNullOrEmpty(pcsDte)){
			if(pcsDte.indexOf("/") >= 0){
				pcsDte = Process.toDateSqlFormat(pcsDte);
			}
		List<Map<String, String>> xmYearlyEnhanceMapping = mdWebShowFieldGroupDao.getDetailByDatasetAndProductTyp(dataSet, "YearlyEnhance", pcsDte);
		
	        for(Map<String,String> m : xmYearlyEnhanceMapping){
	        	jsonM.put(m.get("webShowFieldGroupConditionField"), m.get("webShowFieldGroupValidateField"));
	        }
		}
        return jsonM;
	}
}
