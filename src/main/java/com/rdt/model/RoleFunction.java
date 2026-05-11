package com.rdt.model;

public class RoleFunction {
    private String appId;
    private String roleId;
    private String fcnCode;
    private String fcnPermission;
    private String readGrp;
    private String maintenanceGrp;
    private String createDate;
    private String createBy;
    
    public String getAppId() {
        return appId;
    }
    public void setAppId(String appId) {
        this.appId = appId;
    }
    public String getRoleId() {
        return roleId;
    }
    public void setRoleId(String roleId) {
        this.roleId = roleId;
    }
    public String getFcnCode() {
        return fcnCode;
    }
    public void setFcnCode(String fcnCode) {
        this.fcnCode = fcnCode;
    }
    public String getFcnPermission() {
        return fcnPermission;
    }
    public void setFcnPermission(String fcnPermission) {
        this.fcnPermission = fcnPermission;
    }
    public String getReadGrp() {
        return readGrp;
    }
    public void setReadGrp(String readGrp) {
        this.readGrp = readGrp;
    }
    public String getMaintenanceGrp() {
        return maintenanceGrp;
    }
    public void setMaintenanceGrp(String maintenanceGrp) {
        this.maintenanceGrp = maintenanceGrp;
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
    
}
