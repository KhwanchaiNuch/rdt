window.addEventListener("load", jobExeDefaultSearch);

function jobExeDefaultSearch() {

	var date = new Date();
	var newdate = date.getDate().toString().padStart(2, '0') + '/' + (date.getMonth() + 1).toString().padStart(2, '0') + '/' + date.getFullYear();
	console.log("newdate : ", newdate);
	$('#jobExeDate').val(newdate);
	$('#reservationdateE').datetimepicker({ format: 'DD/MM/YYYY', });
	$('#reportSubmissionDate').val(newdate);
	$('#reservationdatereportS').datetimepicker({ format: 'DD/MM/YYYY', });

	$('#reportValidationDate').val(newdate);
	$('#reservationdatereportV').datetimepicker({ format: 'DD/MM/YYYY', });


	/*var today = new Date();
	var date = today.getDate()+'/'+(today.getMonth()+1)+'/'+today.getFullYear();
	angular.element(document.getElementById('main')).scope().inpJobExeDate = date;
	angular.element(document.getElementById('main')).scope().inpReportValDate = date;
	angular.element(document.getElementById('main')).scope().inpReportSubmissionDate = date;

	angular.element(document.getElementById('main')).scope().inpReportValEntity = "CTP";
	angular.element(document.getElementById('main')).scope().inpReportSubmissionEntity = "CTP";
	angular.element(document.getElementById('main')).scope().inpReportSubmissionFreq= "D";*/

	//			angular.element(document.getElementById('main')).scope().reportValShowAll = true;
	//			angular.element(document.getElementById('main')).scope().reportSubShowAll = true;
	//			angular.element(document.getElementById('main')).scope().inpReportValShowAll = "true";
	//			angular.element(document.getElementById('main')).scope().inpReportSubmissionShowAll = "true";

	document.getElementById("btnJobExecution").click();
	jobExecutionSearch();

	//document.getElementById("btnReportValidation").click();
	//reportValidationSearch();

	//document.getElementById("btnReportsSubmission").click();
	//reportSubmissionSearch();


}

function jobExecutionSearch() {

	/*	home.searchJobExecution();*/

}

function reportValidationSearch() {

	/*	inpReportValEntity = "CTP";
				
		home.searchReportValSetEntity(inpReportValEntity);*/
	home.searchReportValidation();

}

function reportSubmissionSearch() {
	/*		angular.element(document.getElementById('main')).scope().searchReportSubmission();*/
	home.searchReportSubmission();
}

function openTabDashboard(evt, tabName) {
	// Declare all variables
	var i, tabcontent, tablinks;

	// Get all elements with class="tabcontent" and hide them
	tabcontent = document.getElementsByClassName("tabcontent");
	console.log("=== tabcontent.length : " + tabcontent.length);
	for (i = 0; i <= tabcontent.length; i++) {
		try {
			tabcontent[i].style.display = "none";
		}
		catch (er) { }
		// tabcontent[i].classList.add("tabhide");
	}

	// Get all elements with class="tablinks" and remove the class "active"
	tablinks = document.getElementsByClassName("tablink");
	for (i = 0; i < tablinks.length; i++) {
		// tablinks[i].className = tablinks[i].className.replace(" active", "");
		tablinks[i].classList.remove("tabactive");
	}

	// Show the current tab, and add an "active" class to the button that opened the tab
	// document.getElementById(cityName).style.display = "block";
	// evt.currentTarget.className += " tabactive";
	evt.currentTarget.classList.add("tabactive");

	tabDisplay = document.getElementsByClassName(tabName);
	for (i = 0; i < tabDisplay.length; i++) {
		tabDisplay[i].style.display = "block";
		// tabDisplay[i].classList.remove("tabhide");
	}

	// console.log('=== tabDisplay.length>>> ',tabDisplay.length);
	// https://www.w3schools.com/howto/howto_js_tabs.asp
	// http://132.148.160.146:9080/rdt/counterparty/cpid
}

$(function() {
	$("#tooltip-1").tooltip();
	$("#tooltip-2").tooltip();
});

var arrObjField = [
	{ "scale": 0, "isNull": false, "length": 0, "type": "date", "fieldName": "pcsDte" }
];


var inpDataSet = "30/04/2021"
var inpDataSet = "";
var results = [];
var resultSelected = [];
var detailEdit = {};
var de = {};
var pageNum = 1, pageNumAmount = 1, pageCurrent = 1, countAll = 1;
var cAll = false;
var searchAction = false, rowAction = false;

var resultsReportValidation = [];

var isSubmit = false;
var running = false;
var runningRole = "row-select";
var inpReportValEntity = "CTP";
var inpReportSubmissionEntity = "CTP";
var inpReportValDate = $('#reportValidationDate').val();
var classification = {};
var home = function() {

	return {

		init: function() {
			var date = new Date();
			var newdate = date.getDate().toString().padStart(2, '0') + '/' + (date.getMonth() + 1).toString().padStart(2, '0') + '/' + date.getFullYear();
			$('#jobExeDate').val(newdate);
			home.loadContent();

		},
		loadContent: function() {


			$.ajax({
				url: "report/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					classification = res;
					var home01 = classification.home01;
					var strHtml = '';
					var strHtmlDataType = '<option value="*">All</option>';
					for (var i = 0; i < home01.length; i++) {
						strHtml += '<option value="' + home01[i].cls_code + '">' + home01[i].description + '</option>';
						strHtmlDataType += '<option value="' + home01[i].cls_code + '">' + home01[i].description + '</option>';

					}
					document.getElementById("data_type").innerHTML = strHtmlDataType;
					document.getElementById("data_type_sub").innerHTML = strHtml;

					$('#data_type').select2();
					$('#data_type_sub').select2();
					$("#data_type").val('CTP').change();
					$("#data_type_sub").val('CTP').change();

					home.searchJobExecution();
					home.setReportValSetEntity();

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});


		},
		exportTableToExcel: function() {
			let table = document.getElementById("tableJob"); // ดึงตารางจาก ID
			let wb = XLSX.utils.book_new(); // สร้าง Workbook ใหม่
			let ws = XLSX.utils.table_to_sheet(table, { raw: true }); // ใช้ raw: true เพื่อให้ค่าคงเดิม


			XLSX.utils.book_append_sheet(wb, ws, "Job Schedule"); // เพิ่ม Sheet ลงใน Workbook
			XLSX.writeFile(wb, "Job_Schedule.xlsx"); // ดาวน์โหลดไฟล์ Excel
		},
		exportReportValidation: function() {
			let table = document.getElementById("tableValidation"); // ดึงตารางจาก ID
			let wb = XLSX.utils.book_new(); // สร้าง Workbook ใหม่
			let ws = XLSX.utils.table_to_sheet(table, { raw: true }); // ใช้ raw: true เพื่อให้ค่าคงเดิม

			XLSX.utils.book_append_sheet(wb, ws, "Report Validation Status"); // เพิ่ม Sheet ลงใน Workbook
			XLSX.writeFile(wb, "Report_Validation_Status.xlsx"); // ดาวน์โหลดไฟล์ Excel
		},
		exportReportSubmission: function() {
			let table = document.getElementById("tableSub"); // ดึงตารางจาก ID
			let wb = XLSX.utils.book_new(); // สร้าง Workbook ใหม่
			let ws = XLSX.utils.table_to_sheet(table, { raw: true }); // ใช้ raw: true เพื่อให้ค่าคงเดิม

			XLSX.utils.book_append_sheet(wb, ws, "Reports Submission Status"); // เพิ่ม Sheet ลงใน Workbook
			XLSX.writeFile(wb, "Reports_Submission_Status.xlsx"); // ดาวน์โหลดไฟล์ Excel
		},
		searchJobExecution: function() {
			$("#loadingModal").modal({ backdrop: "true", keyboard: false, show: true });
			var inpSysBatJob = $('#sysBatJob').is(':checked');
			var inpJobExeDate = $('#jobExeDate').val();
			console.log(inpJobExeDate);
			var resultSelected = [];
			var results = [];
			var cAll = false;
			var searchAction = true;

			document.getElementById("dataTableJob").innerHTML = '';

			/*var url="report/jobexecution/search?ds="+inpJobExeDate+"&bat="+ inpSysBatJob+"&p="+pageNum+" ";
			console.log("=== url >>",url);
			console.log("=== inpSysBatJob >>",$('#sysBatJob').is(':checked'));*/

			if (inpJobExeDate != null && inpJobExeDate != '') {


				$.ajax({
					url: 'report/jobexecution/search?ds=' + inpJobExeDate + "&bat=" + inpSysBatJob + "&p=" + pageNum + " ",
					type: "GET",
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Detail : ", res);
						var strHtml = '';
						var data = res.data;
						console.log(data);
						if (data.length > 0) {


							for (var i = 0; i < data.length; i++) {
								/*var obj = JSON.stringify(data[i]);*/
								strHtml += "<tr>";
								strHtml += '<td class="text-center">' + data[i].execDte + '</td>';
								strHtml += '<td>' + data[i].jobName + '</td>';
								strHtml += '<td class="text-center">' + data[i].freq + '</td>';



								strHtml += '<td class="text-center">' + data[i].jobType + '</td>';
								strHtml += '<td class="text-center">' + data[i].pcsDte + '</td>';

								strHtml += '<td class="text-center">' + data[i].schdTime + '</td>';
								strHtml += '<td class="text-center">' + data[i].deptCode + '</td>';
								strHtml += '<td  class="text-center">'
								if (data[i].jobStatus == 'W') {
									strHtml += '<span title="Waiting"><img src="resources/assets/images/status_waiting.jpg" style="width:20px;height:20px"></span>';
								} else if (data[i].jobStatus == 'F') {
									strHtml += '<span  title="Failed"><img src="resources/assets/images/status_Failed.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].jobStatus == 'P') {
									strHtml += '<span  title="Pending"><img src="resources/assets/images/status_Pending.png" style="width:17px;height:17px"></span>';
								} else if (data[i].jobStatus == 'S') {
									strHtml += '<span  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>';
								} else if (data[i].jobStatus == 'I') {
									strHtml += '<span  title="In-Progress"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].jobStatus == 'R') {
									strHtml += '<span  title="Running"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].jobStatus == 'C') {
									strHtml += '<span  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>';
								}
								
								if (data[i].jobStatus == 'W') {
								strHtml += '<span style="display: none;">W-Waiting</span>';
								} else if (data[i].jobStatus == 'F') {
								strHtml += '<span style="display: none;">F-Failed</span>';
								} else if (data[i].jobStatus == 'P') {
								strHtml += '<span style="display: none;">P-Pending</span>';
								} else if (data[i].jobStatus == 'S') {
								strHtml += '<span style="display: none;">S-Completed</span>';
								} else if (data[i].jobStatus == 'I') {
								strHtml += '<span style="display: none;">I-In-Progress</span>';
								} else if (data[i].jobStatus == 'R') {
								strHtml += '<span style="display: none;">R-Running</span>';
								} else if (data[i].jobStatus == 'C') {
								strHtml += '<span style="display: none;">C-Completed</span>';
								}
								
								
								+ '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTableJob").innerHTML = strHtml;
							setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);

						}


					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed  data ! Please inform the relevant person.');
						setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);
					}
				});
			} else {
				toastr.error('Invalid  Process Date ! ');
			}

			setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);


		},

		/*searchPage: function(page) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			resultSelected = [];
			cAll = false;
			var dateSet = inpDataSet;
			var ipTyp = inpIpTypDcd;
			var ostRng = inpOstRng;
			var arrT = inpArrTyp;

			var url = "ari/search?ds=" + inpDataSet + "&arr=" + inpArrTyp + "&p=" + page + " ";
			$http.get(url).success(function(result) {
				results = result.data;
				pageNumAmount = result.range.pageAmount;
				countAll = result.range.countAll;
				detail = [];
				lang = result.lang;
				pageNum = page;
				pageCurrent = page;
				hideMetroDialog('#loading');
			}).error(function(err, val) {
				hideMetroDialog('#loading');
				showException(err, "Error");
			});
		},
*/
		searchReportValidation: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			resultSelected = [];
			results = [];
			data = {};
			cAll = false;
			searchAction = true;

			inpReportValDate = $('#reportValidationDate').val();

			document.getElementById("dataTableValidation").innerHTML = '';


			data.pcsDate = inpReportValDate;
			data.entity = inpReportValEntity;
			data.showall = $('#inpReportValShowAll').is(':checked');
			data.frequency = $('#searc_frequency_val').val();
			data.status = $('#searc_status_val').val();
			data.url = url;
			console.log("data : ", data);
			var isValid = home.validateReportValidationParam();
			var url = "report/reportvalidation/search";
			console.log("F Data : " + JSON.stringify(data));

			if (isValid) {

				$.ajax({
					url: url,
					type: "POST",
					data: JSON.stringify(data),
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Detail : ", res);
						var strHtml = '';
						var data = res.data;
						console.log(data);
						if (data.length > 0) {


							for (var i = 0; i < data.length; i++) {
								/*var obj = JSON.stringify(data[i]);*/
								strHtml += "<tr>";
								strHtml += '<td class="text-center">' + data[i].seq_No + '</td>';
								strHtml += '<td class="text-center">' + data[i].Entity_Group + '</td>';
								strHtml += '<td class="text-center">' + data[i].ABBR + '</td>';


								strHtml += '<td >' + data[i].Entity_name + '</td>';
								strHtml += '<td class="text-center">' + data[i].Freq + '</td>';

								strHtml += '<td class="text-center">' + data[i].DEPT_CODE + '</td>';



								strHtml += '<td  class="text-center">'
								if (data[i].Val_Status == '1') {
									strHtml += '<span  title="Error" ><img src="resources/assets/images/status_Failed.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].Val_Status == '2') {
									strHtml += '<span  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:20px;height:20px"></span>';
								} else if (data[i].Val_Status == '3') {
									strHtml += '<span  title="Waiting"><img src="resources/assets/images/status_waiting.jpg" style="width:20px;height:20px"></span>';
								} else if (data[i].Val_Status == 'W') {
									strHtml += '<span title="Waiting"><img src="resources/assets/images/status_waiting.jpg" style="width:20px;height:20px"></span>';
								} else if (data[i].Val_Status == 'F') {
									strHtml += '<span  title="Failed"><img src="resources/assets/images/status_Failed.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].Val_Status == 'P') {
									strHtml += '<span  title="Pending"><img src="resources/assets/images/status_Pending.png" style="width:17px;height:17px"></span>';
								} else if (data[i].Val_Status == 'S') {
									strHtml += '<span  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>';
								} else if (data[i].Val_Status == 'I') {
									strHtml += '<span  title="In-Progress"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].Val_Status == 'R') {
									strHtml += '<span  title="Running"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].Val_Status == 'C') {
									strHtml += '<span  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>';
								}
								
								if (data[i].Val_Status == '1') {
								strHtml += '<span style="display: none;">1-Error</span>';
								} else if (data[i].Val_Status == '2') {
								strHtml += '<span style="display: none;">2-Completed</span>';
								} else if (data[i].Val_Status == '3') {
								strHtml += '<span style="display: none;">3-Waiting</span>';
								} else if (data[i].Val_Status == 'W') {
								strHtml += '<span style="display: none;">W-Waiting</span>';
								} else if (data[i].Val_Status == 'F') {
								strHtml += '<span style="display: none;">F-Failed</span>';
								} else if (data[i].Val_Status == 'P') {
								strHtml += '<span style="display: none;">P-Pending</span>';
								} else if (data[i].Val_Status == 'S') {
								strHtml += '<span style="display: none;">S-Completed</span>';
								} else if (data[i].Val_Status == 'I') {
								strHtml += '<span style="display: none;">I-In-Progress</span>';
								} else if (data[i].Val_Status == 'R') {
								strHtml += '<span style="display: none;">R-Running</span>';
								} else if (data[i].Val_Status == 'C') {
								strHtml += '<span style="display: none;">C-Completed</span>';
								}
								strHtml += '</td>';

								strHtml += '<td onclick= "home.reportValidationErrorMessage(';
								strHtml += "'";
								strHtml += data[i].DATA_ENTITY;
								strHtml += "'";
								strHtml += ')"; class="text-center" >';
								if (data[i].Val_Status == '1') {
									strHtml += '<span style="text-decoration: underline;">' + data[i].No_Error + '</span>';
								}
								+'</td>';

								/*	strHtml += '<td class="text-center" >'  
									if(data[i].Val_Status=='1'){
										strHtml += data[i].No_Error;
									}*/
								+'</td>';
								strHtml += '<td class="text-center">' + home.toCommas(Number(data[i].record_count)) + '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTableValidation").innerHTML = strHtml;
							setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);

						} else {

						}


					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
						setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);
					}
				});

				setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);
			}
		},

		toCommas: function(value) {
			return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
		},

		searchReportValSetEntity: function(entity) {

			inpReportValEntity = entity;

			/*	home.searchReportValidation();*/
		},
		setReportValSetEntity: function() {

			//inpReportValEntity = entity;
			var data_type = document.getElementById("data_type").value;
			inpReportValEntity = data_type;
			console.log('inpReportValEntity : ', inpReportValEntity);

		},


		searchReportSubmission: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			resultSelected = [];
			results = [];
			data = {};
			cAll = false;
			searchAction = true;
			document.getElementById("dataTableSub").innerHTML = '';
			inpReportSubmissionDate = $('#reportSubmissionDate').val();

			data.pcsDate = inpReportSubmissionDate;
			data.entity = inpReportSubmissionEntity;
			data.frequency = $('#searc_report_sub').val();/*inpReportSubmissionFreq;*/
			data.showall = $('#inpReportSubmissionShowAll').is(':checked');
			data.status = $('#searc_status_sub').val();
			data.url = url;

			var isValid = home.validateReportSubmissionParam();
			var url = "report/reportsubmission/search";

			if (isValid) {

				console.log("data : ", data);
				$.ajax({
					url: url,
					type: "POST",
					data: JSON.stringify(data),
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Detail : ", res);
						var strHtml = '';
						var data = res.data;
						console.log(data);
						if (data.length > 0) {


							for (var i = 0; i < data.length; i++) {
								/*var obj = JSON.stringify(data[i]);*/
								strHtml += "<tr>";
								strHtml += '<td class="text-center">' + data[i].seq_No + '</td>';
								strHtml += '<td class="text-center">' + data[i].ABBR + '</td>';
								strHtml += '<td ><span style="padding-left:20px;">' + data[i].Entity_name + '</span></td>';


								strHtml += '<td class="text-center">' + data[i].Freq + '</td>';


								strHtml += '<td  class="text-center">'

								if (data[i].Submit_Status == 'W') {
									strHtml += '<span title="Waiting"><img src="resources/assets/images/status_waiting.jpg" style="width:20px;height:20px"></span>';
								} else if (data[i].Submit_Status == 'F') {
									strHtml += '<span  title="Failed"><img src="resources/assets/images/status_Failed.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].Submit_Status == 'P') {
									strHtml += '<span  title="Pending"><img src="resources/assets/images/status_Pending.png" style="width:17px;height:17px"></span>';
								} else if (data[i].Submit_Status == 'S') {
									strHtml += '<span  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>';
								} else if (data[i].Submit_Status == 'I') {
									strHtml += '<span  title="In-Progress"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].Submit_Status == 'R') {
									strHtml += '<span  title="Running"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>';
								} else if (data[i].Submit_Status == 'C') {
									strHtml += '<span  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>';
								}
								if (data[i].Submit_Status == 'W') {
								strHtml += '<span style="display: none;">W-Waiting</span>';
								} else if (data[i].Submit_Status == 'F') {
								strHtml += '<span style="display: none;">F-Failed</span>';
								} else if (data[i].Submit_Status == 'P') {
								strHtml += '<span style="display: none;">P-Pending</span>';
								} else if (data[i].Submit_Status == 'S') {
								strHtml += '<span style="display: none;">S-Completed</span>';
								} else if (data[i].Submit_Status == 'I') {
								strHtml += '<span style="display: none;">I-In-Progress</span>';
								} else if (data[i].Submit_Status == 'R') {
								strHtml += '<span style="display: none;">R-Running</span>';
								} else if (data[i].Submit_Status == 'C') {
								strHtml += '<span style="display: none;">C-Completed</span>';
								}
								+ '</td>';

								if (data[i].Current_Stage.indexOf("2") >= 0) {
									strHtml += '<td class="text-center" style="color: red;">' + data[i].Current_Stage + '</td>';
								} else if (data[i].Current_Stage.indexOf("4") >= 0) {
									strHtml += '<td class="text-center" style="color: red;">' + data[i].Current_Stage + '</td>';
								} else {
									strHtml += '<td class="text-center" >' + data[i].Current_Stage + '</td>';

								}
								+'</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTableSub").innerHTML = strHtml;
							setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);

						} else {

						}


					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
						setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);
					}
				});

				setTimeout(function() { $("#loadingModal").modal("hide"); }, 3000);
			}

		},

		searchReportSubEntity: function(entity) {
			inpReportSubmissionEntity = entity;


		},
		setReportSubEntity: function() {

			//inpReportValEntity = entity;
			var data_type = document.getElementById("data_type_sub").value;
			inpReportSubmissionEntity = data_type;
			console.log('inpReportSubmissionEntity : ', inpReportSubmissionEntity);

		},

		validateReportValidationParam: function() {
			var validateResult = true;
			//console.clear();
			console.log("=== data ReportValidation>>");

			if (!inpReportValDate) {
				toastr.error('Invalid  Process Date ! ');
				return false;
			}

			if (!inpReportValEntity) {
				if (!inpReportValShowAll) {
					toastr.error('Please Select Entiry Group ! ');
					return false;
				}
			}



			return validateResult;
		},

		validateReportSubmissionParam: function() {
			var validateResult = true;
			//console.clear();
			console.log("=== data ReportSubmission>>", data);

			if (!inpReportSubmissionDate) {
				toastr.error('Invalid Process Date ! ');
				return false;
			}

			if (!inpReportSubmissionEntity) {
				if (!inpReportSubmissionShowAll) {
					toastr.error('Please Select Entiry Group ! ');
					return false;
				}
			}

			return validateResult;
		},

		reportValidationErrorMessage: function(entity) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			console.log("Error Message : " + entity);
			resultValMsg = [];
			data = {};
			cAll = false;
			searchAction = true;
			data.pcsDate = inpReportValDate;
			data.entity = entity;
			data.showall = $('#inpReportValShowAll').is(':checked');
			var url = "report/reportvalidation/err_msg";
			document.getElementById("dataTableValidationMsg").innerHTML = '';
			console.log(data);
			$.ajax({
				url: url,
				type: "POST",
				data: JSON.stringify(data),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					var strHtml = '';
					console.log(res);
					var data = res.data;
					for (var i = 0; i < data.length; i++) {

						strHtml += "<tr>";
						strHtml += '<td class="text-center">' + data[i].Data_Date + '</td>';
						strHtml += '<td >' + data[i].ID.replaceAll('|', '<br/>') + '</td>';
						strHtml += '<td >' + data[i].Description_ID.replaceAll('|', '<br/>') + '</td>';
						strHtml += '<td class="text-center">' + data[i].Rule_ID + '</td>';
						strHtml += '<td class="text-left">' + data[i].Message + '</td>';
						strHtml += '<td  class="text-center">' + data[i].Dept_Code + '</td>';
						strHtml += '</tr>';
					}
					document.getElementById("dataTableValidationMsg").innerHTML = strHtml;

					setTimeout(function() {
						$("#loadingModal").modal("hide");
						$("#validationErrMsgModal").modal({ backdrop: "static", show: true });
					}, 1000);

				}, error: function(xhr, ajaxOptions, thrownError) {

					setTimeout(function() {
						$("#loadingModal").modal("hide");
						toastr.error('Data Invalid! ');
					}, 1000);
				}
			});
		},
	}
}();
jQuery(document).ready(function() {
	home.init();

});
	/*app.controller("homeDialogController", ['$scope', '$http', '$compile', function($scope,$http,$compile){
Message="";
}]);*/

