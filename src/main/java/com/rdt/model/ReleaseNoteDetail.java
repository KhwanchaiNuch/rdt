package com.rdt.model;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ReleaseNoteDetail {
	
	private String strReleaseNo;
	private String strIssueNo;
	private String strIssueDesc;
	private List<String> listStepReproduce = new ArrayList<String>();
	
	public String getReleaseNo() {
		return strReleaseNo;
	}
	public void setReleaseNo(String strReleaseNo) {
		this.strReleaseNo = strReleaseNo;
	}
	public String getIssueNo() {
		return strIssueNo;
	}
	public void setIssueNo(String strIssueNo) {
		this.strIssueNo = strIssueNo;
	}
	public String getIssueDesc() {
		return strIssueDesc;
	}
	public void setIssueDesc(String strIssueDesc) {
		this.strIssueDesc = strIssueDesc;
	}
	public List<String> getListStepReproduce() {
		return listStepReproduce;
	}
	public void setListStepReproduce(List<String> listStepReproduce) {
		this.listStepReproduce = listStepReproduce;
	}
	public void setListStepReproduce(String[] arrStepReproduce) {
		this.listStepReproduce = Arrays.asList(arrStepReproduce);
	}
}
