package com.rdt.model;

import java.text.SimpleDateFormat;
import java.util.List;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

public class ReleaseNote {
	
	public SimpleDateFormat sdfReleaseDate = new SimpleDateFormat("dd/MM/yyyy");

	private String strReleaseDate;
	private String strVersion;
	private ReleaseNoteDetail releaseNoteDetail;
	
	private static JSONArray jsonArrayReleaseNote = null;
	private static JSONObject jsonObjectReleaseNote = null;
	private static JSONObject jsonObjectReleaseNoteDetail  = null;
	private static JSONArray jsonArrayStepReproduce = null;
	
	public ReleaseNote(){}

	public ReleaseNote(String d, String v){
		this.strReleaseDate = d;
		this.strVersion = v;
	}
	
	public String getReleaseDate() {
		return strReleaseDate;
	}
	public void setReleaseDate(String strReleaseDate) {
		this.strReleaseDate = strReleaseDate;
	}
	public String getVersion() {
		return strVersion;
	}
	public void setVersion(String strVersion) {
		this.strVersion = strVersion;
	}
	public ReleaseNoteDetail getReleaseNoteDetail() {
		return releaseNoteDetail;
	}
	public void setReleaseNoteDetail(ReleaseNoteDetail rnDetail) {
		this.releaseNoteDetail = rnDetail;
	}
	
	@SuppressWarnings("unchecked")
	public static JSONArray convertlistReleaseNotesToJSONObject(String app_name, List<ReleaseNote> listReleaseNotes){
		jsonArrayReleaseNote = new JSONArray();
	    for (int i = 0; i < listReleaseNotes.size(); i++){
	    	jsonObjectReleaseNote = new JSONObject();
	    	jsonObjectReleaseNote.put("app_name", app_name);
	    	jsonObjectReleaseNote.put("release_date", listReleaseNotes.get(i).getReleaseDate().toString());
	    	jsonObjectReleaseNote.put("version", listReleaseNotes.get(i).getVersion());
	    	
	    	jsonObjectReleaseNoteDetail = new JSONObject();
	    	jsonObjectReleaseNoteDetail.put("release_no", String.valueOf(listReleaseNotes.get(i).getReleaseNoteDetail().getReleaseNo()));
	    	jsonObjectReleaseNoteDetail.put("issue_no", listReleaseNotes.get(i).getReleaseNoteDetail().getIssueNo());
	    	jsonObjectReleaseNoteDetail.put("issue_desc", listReleaseNotes.get(i).getReleaseNoteDetail().getIssueDesc());
	    	jsonArrayStepReproduce = new JSONArray();
	    	for(String step : listReleaseNotes.get(i).getReleaseNoteDetail().getListStepReproduce()){
	    		jsonArrayStepReproduce.add(step);
	    	}
	    	jsonObjectReleaseNoteDetail.put("step_reporduce", jsonArrayStepReproduce);
	    	
	    	jsonObjectReleaseNote.put("detail", jsonObjectReleaseNoteDetail);
			jsonArrayReleaseNote.add(jsonObjectReleaseNote);
	    }
	    return jsonArrayReleaseNote;
	}
}
