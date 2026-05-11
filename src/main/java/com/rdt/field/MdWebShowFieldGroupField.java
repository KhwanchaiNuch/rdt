package com.rdt.field;

public class MdWebShowFieldGroupField {
	
	public static final String PREFIX_TABLE = "webShowFieldGroup";
	
	public static final String OBJID				= PREFIX_TABLE+"Objid";
	public static final String START_DTE			= PREFIX_TABLE+"StartDte";
	public static final String END_DTE				= PREFIX_TABLE+"EndDte";
	public static final String DATASET				= PREFIX_TABLE+"Dataset";
	public static final String PRODUCT_TYPE			= PREFIX_TABLE+"ProductType";
	public static final String CONDITION_FIELD		= PREFIX_TABLE+"ConditionField";
	public static final String VALIDATE_FIELD		= PREFIX_TABLE+"ValidateField";
	public static final String LEVEL				= PREFIX_TABLE+"Level";
	public static final String UPD_DTE_TME			= PREFIX_TABLE+"UpdDteTme";
	public static final String CRE_DTE_TME			= PREFIX_TABLE+"CreDteTme";
	public static final String USER_ID				= PREFIX_TABLE+"UserId";
	public static final String DEPT_CODE			= PREFIX_TABLE+"DeptCode";
	public static final String SYS_ID				= PREFIX_TABLE+"SysId";
	
	public static String getFieldName(String fieldName){
    	String strReturn = "";
    	fieldName = fieldName.substring(PREFIX_TABLE.length());
    	strReturn = fieldName.substring(0, 1).toLowerCase()+fieldName.substring(1);
    	return strReturn;
    }

}
