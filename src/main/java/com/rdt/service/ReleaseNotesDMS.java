package com.rdt.service;

import java.util.ArrayList;
import java.util.List;

import com.rdt.model.ReleaseNote;
import com.rdt.model.ReleaseNoteDetail;

public class ReleaseNotesDMS {

	private static final String APP_NAME = "DMS";
	private ReleaseNote rn = null;
	private ReleaseNoteDetail rnDetail = null;
	
	private List<String> listStepReproduce = null;
	String[] arrStepReproduce = null;
	
	private static List<ReleaseNote> listReleaseNotes = null;
	
	public ReleaseNotesDMS() {
		listReleaseNotes = new ArrayList<ReleaseNote>();
		
		/*LOOP*/
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("3");
		rnDetail.setIssueNo("Issue_SSD_015");
		rnDetail.setIssueDesc("Issue_SSD_015_DESCRIPTION_NO_REPRODUCE");
		rn = new ReleaseNote("15/10/2560", "1.0.0");
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
		
		/*LOOP*/
		arrStepReproduce = new String[5];
		arrStepReproduce[0] = "Click A";
		arrStepReproduce[1] = "Click B";
		arrStepReproduce[2] = "Click C";
		arrStepReproduce[3] = "Click D";
		arrStepReproduce[4] = "Click E";
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("2");
		rnDetail.setIssueNo("Issue_SSD_009");
		rnDetail.setIssueDesc("Issue_SSD_009_DESCRIPTION");
		rnDetail.setListStepReproduce(arrStepReproduce);
		rn = new ReleaseNote("15/10/2560", "1.0.0");
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
		
		/*LOOP*/
		rn = new ReleaseNote("15/10/2560", "1.0.0");
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("1");
		rnDetail.setIssueNo("Issue_SSD_002");
		rnDetail.setIssueDesc("Issue_SSD_002_DESCRIPTION");
		listStepReproduce = new ArrayList<String>();
		listStepReproduce.add("Step 1 Click a");
		listStepReproduce.add("Step 2 Click b");
		listStepReproduce.add("Step 3 Click c");
		listStepReproduce.add("Step 4 Click d");
		rnDetail.setListStepReproduce(listStepReproduce);
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
		
		/*LOOP*/
		rn = new ReleaseNote("15/10/2560", "1.0.0");
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("4");
		rnDetail.setIssueNo("Issue_SSD_006");
		rnDetail.setIssueDesc("Issue_SSD_006_DESCRIPTION");
		listStepReproduce = new ArrayList<String>();
		listStepReproduce.add("Step 1 Click a");
		listStepReproduce.add("Step 2 Click b");
		rnDetail.setListStepReproduce(listStepReproduce);
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
		
		/*LOOP*/
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("3");
		rnDetail.setIssueNo("Issue_SSD_015");
		rnDetail.setIssueDesc("Issue_SSD_015_DESCRIPTION_NO_REPRODUCE");
		rn = new ReleaseNote("1/10/2560", "1.0.0");
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
		
		/*LOOP*/
		arrStepReproduce = new String[5];
		arrStepReproduce[0] = "Click A";
		arrStepReproduce[1] = "Click B";
		arrStepReproduce[2] = "Click C";
		arrStepReproduce[3] = "Click D";
		arrStepReproduce[4] = "Click E";
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("2");
		rnDetail.setIssueNo("Issue_SSD_009");
		rnDetail.setIssueDesc("Issue_SSD_009_DESCRIPTION");
		rnDetail.setListStepReproduce(arrStepReproduce);
		rn = new ReleaseNote("1/10/2560", "1.0.0");
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
		
		/*LOOP*/
		rn = new ReleaseNote("1/10/2560", "1.0.0");
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("1");
		rnDetail.setIssueNo("Issue_SSD_002");
		rnDetail.setIssueDesc("Issue_SSD_002_DESCRIPTION");
		listStepReproduce = new ArrayList<String>();
		listStepReproduce.add("Step 1 Click a");
		listStepReproduce.add("Step 2 Click b");
		listStepReproduce.add("Step 3 Click c");
		listStepReproduce.add("Step 4 Click d");
		rnDetail.setListStepReproduce(listStepReproduce);
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
		
		/*LOOP*/
		rn = new ReleaseNote("1/10/2560", "1.0.0");
		rnDetail = new ReleaseNoteDetail();
		rnDetail.setReleaseNo("4");
		rnDetail.setIssueNo("Issue_SSD_006");
		rnDetail.setIssueDesc("Issue_SSD_006_DESCRIPTION");
		listStepReproduce = new ArrayList<String>();
		listStepReproduce.add("Step 1 Click a");
		listStepReproduce.add("Step 2 Click b");
		rnDetail.setListStepReproduce(listStepReproduce);
		rn.setReleaseNoteDetail(rnDetail);
		listReleaseNotes.add(rn);
	}
	
	public Object getReleaseNotes() {
		return ReleaseNote.convertlistReleaseNotesToJSONObject(APP_NAME, listReleaseNotes);
	}
}
