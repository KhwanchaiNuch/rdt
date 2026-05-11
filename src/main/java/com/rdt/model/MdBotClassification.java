package com.rdt.model;

import java.util.Date;

//OBJID         varchar
//start_dte     date
//end_dte       date
//cls_id        varchar
//dts           varchar
//cls_code      varchar
//fix_code      char
//description   varchar
//alt_desc      varchar
//org_tp        varchar
//GRPHID        int

public class MdBotClassification {
    private String odjid;
    private Date startDte;
    private Date endDte;
    private String clsId;
    private String dts;
    private String clsCode;
    private String fixCode;
    private String description;
    private String altDesc;
    private String orgTp;
    private int grphid;
    
    public MdBotClassification(String odjid,Date startDte,Date endDte,String clsId,String dts,String clsCode,String fixCode,
            String description,String altDesc,String orgTp,int grphId){
        setOdjid(odjid);
        setStartDte(startDte);
        setEndDte(endDte);
        setClsId(clsId);
        setDts(dts);
        setClsCode(clsCode);
        setFixCode(fixCode);
        setDescription(description);
        setAltDesc(altDesc);
        setOrgTp(orgTp);
        setGrphid(grphId);
    }
    
    public String getOdjid() {
        return odjid;
    }
    public void setOdjid(String odjid) {
        this.odjid = odjid;
    }
    public Date getStartDte() {
        return startDte;
    }
    public void setStartDte(Date startDte) {
        this.startDte = startDte;
    }
    public Date getEndDte() {
        return endDte;
    }
    public void setEndDte(Date endDte) {
        this.endDte = endDte;
    }
    public String getClsId() {
        return clsId;
    }
    public void setClsId(String clsId) {
        this.clsId = clsId;
    }
    public String getDts() {
        return dts;
    }
    public void setDts(String dts) {
        this.dts = dts;
    }
    public String getClsCode() {
        return clsCode;
    }
    public void setClsCode(String clsCode) {
        this.clsCode = clsCode;
    }
    public String getFixCode() {
        return fixCode;
    }
    public void setFixCode(String fixCode) {
        this.fixCode = fixCode;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public String getAltDesc() {
        return altDesc;
    }
    public void setAltDesc(String altDesc) {
        this.altDesc = altDesc;
    }
    public String getOrgTp() {
        return orgTp;
    }
    public void setOrgTp(String orgTp) {
        this.orgTp = orgTp;
    }
    public int getGrphid() {
        return grphid;
    }
    public void setGrphid(int grphid) {
        this.grphid = grphid;
    }
    
}
