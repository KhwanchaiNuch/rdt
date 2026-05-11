package com.rdt.model;

public class AuditLogHdr {
    private String logId;
    private String logType;
    private String clientIp;
    private String mainMenu;
    private String subMenu;
    private String logAction;
    private String dbName;
    private String tableName;
    private String logStatus;
    private String createDate;
    private String createBy;
    private String keyValue;
    private String ref;
    private String remark;
    private String department;
    
    public AuditLogHdr(String logId,String logType,String clientIp,String mainMenu,String subMenu,String logAction,String dbName,
            String tableName,String logStatus,String createDate,String createBy,String keyValue,String ref,String remark,String department){
        setLogId(logId);
        setLogType(logType);
        setClientIp(clientIp);
        setMainMenu(mainMenu);
        setSubMenu(subMenu);
        setLogAction(logAction);
        setDbName(dbName);
        setTableName(tableName);
        setLogStatus(logStatus);
        setCreateDate(createDate);
        setCreateBy(createBy);
        setKeyValue(keyValue);
        setRef(ref);
        setDepartment(department);
    }
    
    public AuditLogHdr(String logId,String logType,String clientIp,String mainMenu,String subMenu,String logAction,String dbName,
            String tableName,String logStatus,String createBy,String keyValue,String ref,String remark,String department){
        setLogId(logId);
        setLogType(logType);
        setClientIp(clientIp);
        setMainMenu(mainMenu);
        setSubMenu(subMenu);
        setLogAction(logAction);
        setDbName(dbName);
        setTableName(tableName);
        setLogStatus(logStatus);
        setCreateBy(createBy);
        setKeyValue(keyValue);
        setRef(ref);
        setRemark(remark);
        setDepartment(department);
    }
    
    public String getRef() {
        return ref;
    }

    public void setRef(String ref) {
        this.ref = ref;
    }

    public String getLogId() {
        return logId;
    }
    public void setLogId(String logId) {
        this.logId = logId;
    }
    public String getLogType() {
        return logType;
    }
    public void setLogType(String logType) {
        this.logType = logType;
    }
    public String getClientIp() {
        return clientIp;
    }
    public void setClientIp(String clientIp) {
        this.clientIp = clientIp;
    }
    public String getMainMenu() {
        return mainMenu;
    }
    public void setMainMenu(String mainMenu) {
        this.mainMenu = mainMenu;
    }
    public String getSubMenu() {
        return subMenu;
    }
    public void setSubMenu(String subMenu) {
        this.subMenu = subMenu;
    }
    public String getLogAction() {
        return logAction;
    }
    public void setLogAction(String logAction) {
        this.logAction = logAction;
    }
    public String getDbName() {
        return dbName;
    }
    public void setDbName(String dbName) {
        this.dbName = dbName;
    }
    public String getTableName() {
        return tableName;
    }
    public void setTableName(String tableName) {
        this.tableName = tableName;
    }
    public String getLogStatus() {
        return logStatus;
    }
    public void setLogStatus(String logStatus) {
        this.logStatus = logStatus;
    }
    public String getCreateDate() {
        return createDate;
    }
    public void setCreateDate(String createDate) {
        this.createDate = createDate;
    }
    public String getCreateBy() {
        return createBy;
    }
    public void setCreateBy(String createBy) {
        this.createBy = createBy;
    }
    public String getKeyValue() {
        return keyValue;
    }
    public void setKeyValue(String keyValue) {
        this.keyValue = keyValue;
    }

    public String getRemark() {
        return remark;
    }

    public void setRemark(String remark) {
        this.remark = remark;
    }
    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
    
    
}
