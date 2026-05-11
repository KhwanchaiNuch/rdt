package com.rdt.model;

public class RoleTable {
    private String roleId;
    private String tableId;
    private String permissionType;
    private String readGroup;
    private String maintenanceGroup;
    
    public RoleTable() { };
    
    public RoleTable(String roleId,String tableId,String permissionType,String readGroup,String maintenaceGroup){
        setRoleId(roleId);
        setTableId(tableId);
        setPermissionType(permissionType);
        setReadGroup(readGroup);
        setMaintenanceGroup(maintenaceGroup);
    }
    
    public String getRoleId() {
        return roleId;
    }
    public void setRoleId(String roleId) {
        this.roleId = roleId;
    }
    public String getTableId() {
        return tableId;
    }
    public void setTableId(String tableId) {
        this.tableId = tableId;
    }
    public String getPermissionType() {
        return permissionType;
    }
    public void setPermissionType(String permissionType) {
        this.permissionType = permissionType;
    }
    public String getReadGroup() {
        return readGroup;
    }
    public void setReadGroup(String readGroup) {
        this.readGroup = readGroup;
    }
    public String getMaintenanceGroup() {
        return maintenanceGroup;
    }
    public void setMaintenanceGroup(String maintenanceGroup) {
        this.maintenanceGroup = maintenanceGroup;
    }
    
    
}
