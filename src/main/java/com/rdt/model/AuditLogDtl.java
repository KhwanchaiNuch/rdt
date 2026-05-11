package com.rdt.model;

public class AuditLogDtl {
    private String logId;
    private int seqNo;
    private int seqField;
    private String fieldName;
    private String oldValue;
    private String newValue;
    private String createDate;
    private String createBy;
    
    public AuditLogDtl(){}
    
    public AuditLogDtl(String logId,int seqNo,int seqField,String fieldName,String oldValue,String newValue,String createDate,String createBy){
        setLogId(logId);
        setSeqNo(seqNo);
        setSeqField(seqField);
        setFieldName(fieldName);
        setOldValue(oldValue);
        setNewValue(newValue);
        setCreateDate(createDate);
        setCreateBy(createBy);
    }
    
    public String getLogId() {
        return logId;
    }
    public void setLogId(String logId) {
        this.logId = logId;
    }
    public int getSeqNo() {
        return seqNo;
    }
    public void setSeqNo(int seqNo) {
        this.seqNo = seqNo;
    }
    public int getSeqField() {
        return seqField;
    }
    public void setSeqField(int seqField) {
        this.seqField = seqField;
    }
    public String getFieldName() {
        return fieldName;
    }
    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }
    public String getOldValue() {
        return oldValue;
    }
    public void setOldValue(String oldValue) {
        this.oldValue = oldValue;
    }
    public String getNewValue() {
        return newValue;
    }
    public void setNewValue(String newValue) {
        this.newValue = newValue;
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
