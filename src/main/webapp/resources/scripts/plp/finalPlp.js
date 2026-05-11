
var configData = {};
var validator;
var mode = 'add';
var classification = {};
//var str010 = '';var str014 = '';var str015 = '';var str035 = '';var str022 = '';var str056 = '';
var str010 = ''; var str014 = ''; var str015 = ''; var str035 = ''; var str022 = ''; var str027 = '';
var str056 = ''; var strJCP13 = ''; var str028 = ''; var str027 = ''; var str043 = ''; var str052 = '';
var strP022 = ''; var strADJUST = '';
var rdt014 = {}; var rdt014 = {}; var rdt015 = {}; var rdt035 = {}; var rdt022 = {}; var rdt027 = {};
var rdt056 = {}; var rdtJCP13 = {}; var rdt028 = {}; var rdt027 = {}; var rdt043 = {}; var rdt052 = {};
var rdtP022 = {}; var rdtADJUST = {};
var listCounterpartyXId = [];
var listBusinessLoanProfile = [];
var listCounterpartyEntity = [];
var listRelationshipToReporter = [];
var listPersonalLoanProfile = [];
var juristicCounterparty = {};
var ordinaryCounterparty = {};
var finalJuristicCounterparty = {};
var permRunGraph = [];
var numPage = 1;
var data_type = 'Ordinary';
var tbFinal = 'MD_Final_Personal_Loan_Profile';

var strHtmlDeptCodeOCP = '';
var strHtmlDeptCodeJCP = '';
var strHtmlDeptCodeCPID = '';
var strHtmlDeptCodePLP = '';
var strHtmlDeptCodeBLP = '';
var strHtmlDeptCodeRTR = '';
var strHtmlDeptCodeCPEN = '';

var page = function() {

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }], "pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationjuristicdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatecounterpartyxid').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatecancelBusinessLoanProfile').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatecounterpartyEntity').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateRelationshipToReporter').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatecancelPersonalLoanProfile').datetimepicker({ format: 'DD/MM/YYYY', });

			$('#ordinary_reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#ordinary_reservationbirthdate').datetimepicker({ format: 'DD/MM/YYYY', });

			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../counterparty/plp/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if (res.permAdd == true) {
						document.getElementById("btn_addOrdinary").disabled = false;
					} else {
						document.getElementById("btn_addOrdinary").disabled = true;
					}
					if (res.permRunGraph.length > 0) {
						document.getElementById("btn_refreshData").disabled = false;
					} else {
						document.getElementById("btn_refreshData").disabled = true;
					}

					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="' + permArray[i] + '">' + permArray[i] + '</option>';
					}
					document.getElementById("search_dept_code").innerHTML = strHtml;

					strHtml = '';
					var permGrp = res.permGrp;
					if (permGrp != '' && permGrp != null) {
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {
							strHtml += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>';
						}
					}
					document.getElementById("ordinary_dept_code").innerHTML = strHtml;
					
					strHtmlDeptCodeOCP = '';
					var permGrp = res.permGrpOCP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeOCP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					//document.getElementById("counterpartyxid_dept_code").innerHTML = strHtmlDeptCodeOCP;

					strHtmlDeptCodeJCP = '';
					var permGrp = res.permGrpJCP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeJCP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					//document.getElementById("counterpartyxid_dept_code").innerHTML = strHtmlDeptCodeJCP;

					strHtmlDeptCodeCPID = '';
					var permGrp = res.permGrpCPID;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeCPID += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("counterpartyxid_dept_code").innerHTML = strHtmlDeptCodeCPID;
					
					strHtmlDeptCodePLP = '';
					var permGrp = res.permGrpPLP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodePLP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("personalloanprofile_dept_code").innerHTML = strHtmlDeptCodePLP;
					
					strHtmlDeptCodeBLP = '';
					var permGrp = res.permGrpBLP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeBLP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("businessloanprofile_dept_code").innerHTML = strHtmlDeptCodeBLP;
					
					strHtmlDeptCodeRTR = '';
					var permGrp = res.permGrpRTR;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeRTR += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("relationshipToReporter_dept_code").innerHTML = strHtmlDeptCodeRTR;
					
					strHtmlDeptCodeCPEN = '';
					var permGrp = res.permGrpCPEN;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeCPEN += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("counterpartyentity_dept_code").innerHTML = strHtmlDeptCodeCPEN;

					//strHtml = '';
					//for (var i = 0; i < permArray.length; i++) {
					//	strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					//}
					//document.getElementById("dept_code").innerHTML = strHtml;

					//2022.02.22 
					//rdt014 = classification.rdt014;

					//str014 = '<option value="">--Select Option--</option>';
					//rdt014.forEach(obj014 => {str014 += '<option value="'+obj014.cls_code+'">'+obj014.cls_code+' - '+obj014.description+'</option>';});
					//document.getElementById("search_counterparty_type").innerHTML= str014;

					//$("#search_counterparty_type").val('').change();

					//2022.02.24
					rdt028 = classification.rdt028;

					str028 = '<option value="">--Select Option--</option>';
					//rdt028.forEach(obj028 => {str028 += '<option value="'+obj028.cls_code+'">'+obj028.cls_code+' - '+obj028.description+'</option>';});
					rdt028.forEach(obj028 => { str028 += '<option value="' + obj028.cls_code + '">' + obj028.cls_code + ' - ' + obj028.description + '</option>'; });
					document.getElementById("search_employment_status").innerHTML = str028;

					$("#search_employment_status").val('').change();



				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#search_employment_status').select2();  /*2022.02.24 pong*/
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();

			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);

		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';


			var data_date = $("#search_data_date").val() || '';

			if (data_date == '') {
				$("#search_data_date").addClass("is-invalid");
				toastr.error('Required Data');
				return
			}


			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			rdt014 = classification.rdt014;
			rdt015 = classification.rdt015;
			rdt028 = classification.rdt028;
			rdt022 = classification.rdt022;
			rdt027 = classification.rdt027;
			rdt043 = classification.rdt043;
			rdtP022 = classification.rdtP022;

			numPage = p;
			configData.page = numPage;



			configData.data_date = $("#search_data_date").val() || '';
			configData.employment_status = $("#search_employment_status").val() || '';
			configData.counterparty_id = $("#search_counterparty_id").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';


			$.ajax({
				url: '../counterparty/plp/search',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (numPage == 1) { document.getElementById("actionPrevious").style.display = "none"; }
					else { document.getElementById("actionPrevious").style.display = ""; }

					var pageAmount = res.range.pageAmount;
					if (numPage == pageAmount) { document.getElementById("actionNext").style.display = "none"; }
					else { document.getElementById("actionNext").style.display = ""; }

					var strHtml = '';
					var data = res.data;
					if (data.length > 0) {
						for (var i = 0; i < data.length; i++) {
							data[i].counterparty_id_mask = textMask(data[i].counterparty_id);
							var obj = JSON.stringify(data[i]);

							var validation = data[i].validation;

							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							strHtml += '<td>';

							var stateDes = "Created";
							//if(data[i].state == 'c'){stateDes = "Updated"}
							//strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';


							if (validation == '0') {
								strHtml += '<div class="status status-validation validation-0" data-toggle="tooltip" data-placement="right" title="Success"><i class="fa fa-check"> </i></div>';
							} else {
								if (data[i].upd_dte_tme == '' || data[i].upd_dte_tme == null) {
									strHtml += "<div class='status status-validation validation-1' data-toggle='tooltip' data-placement='right' title='Error'><i class='fa fa-exclamation' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
								} else {
									strHtml += "<div class='status status-validation validation-2' data-toggle='tooltip' data-placement='right' title='Fixing'><i class='fa fa-tools' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
								}
							}


							strHtml += '</td>';
							strHtml += '<td>' + data[i].data_date + '</td>';

							strHtml += '<td><span>' + data[i].counterparty_id + '</span></td>';

							strHtml += '<td>' + data[i].display_name_rdt + '</td>';

							//strHtml += '<td><span>' + data[i].counterparty_id + '</span></td>'; 

							var employment_status_obj = rdt028.find(obj => obj.cls_code == data[i].employment_status);
							if (employment_status_obj) {
								strHtml += '<td>' + employment_status_obj.cls_code + " - " + employment_status_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].employment_status + '</td>';
							}

							var occupation_obj = rdt043.find(obj => obj.cls_code == data[i].occupation);
							if (occupation_obj) {
								strHtml += '<td>' + occupation_obj.cls_code + " - " + occupation_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].occupation + '</td>';
							}

							strHtml += '<td>' + data[i].dept_code + '</td>';
							strHtml += '</tr>';
						}
						document.getElementById("dataTable").innerHTML = strHtml;
						page.updateTable()

					} else {
						page.updateTable();
					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					page.updateTable();
					toastr.error("Search Data Error");
				}
			});

		},
		updateTable: function() {
$.fn.dataTable.moment('DD/MM/YYYY');
			var table = $("#table").DataTable({
				"order": [[2, "asc"], [4, "asc"], [5, "asc"]],
				"columnDefs": [
					{ width: 40, targets: 0 },
					{ width: 70, targets: 1 }
				], "pageLength": paginationMax
			});

			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });

			});


			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);


		},
		nextPage: function(action) {
			if (action == 'Next') {
				numPage = numPage + 1;
			} else if (action == 'Previous') {
				numPage = numPage - 1;
			} else {
				numPage = 1;
			}
			page.search(numPage);

		},
		view: function(obj) {
			juristicCounterparty = obj;
			ordinaryCounterparty = obj;
			console.log('obj_pong', obj);
			listCounterpartyXId = [];
			listBusinessLoanProfile = [];
			listCounterpartyEntity = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			data_type = "Ordinary";
			rdt014 = classification.rdt014;
			rdt015 = classification.rdt015;
			rdt010 = classification.rdt010;
			rdt035 = classification.rdt035;
			rdt022 = classification.rdt022;
			rdt056 = classification.rdt056;

			rdtJCP13 = classification.rdtJCP13;
			rdt052 = classification.rdt052;
			rdt028 = classification.rdt028;
			rdt027 = classification.rdt027;
			rdt043 = classification.rdt043;
			//rdt010 = classification.rdt010;
			//rdt035 = classification.rdt035;
			//rdt022 = classification.rdt022;
			//rdt056 = classification.rdt056;

			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;


			var employment_status_obj = rdt028.find(eml => eml.cls_code == obj.employment_status);
			if (employment_status_obj) {
				document.getElementById("txt_employment_status").innerHTML = employment_status_obj.cls_code + " - " + employment_status_obj.description;
			} else {
				document.getElementById("txt_employment_status").innerHTML = obj.employment_status;
			}

			var employment_characteristic_obj = rdt027.find(eml => eml.cls_code == obj.employment_characteristic);
			if (employment_characteristic_obj) {
				document.getElementById("txt_employment_characteristic").innerHTML = employment_characteristic_obj.cls_code + " - " + employment_characteristic_obj.description;
			} else {
				document.getElementById("txt_employment_characteristic").innerHTML = obj.employment_characteristic;
			}

			var occupation_obj = rdt043.find(eml => eml.cls_code == obj.occupation);
			if (occupation_obj) {
				document.getElementById("txt_occupation").innerHTML = occupation_obj.cls_code + " - " + occupation_obj.description;
			} else {
				document.getElementById("txt_occupation").innerHTML = obj.occupation;
			}

			document.getElementById("txt_counterparty_id").innerHTML = '<span>' + obj.counterparty_id + '</span>';
			$("span").tooltip({ container: 'body' });
			//pong 
			document.getElementById("txt_original_occupation").innerHTML = obj.original_occupation;
			document.getElementById("txt_income_in_baht").innerHTML = obj.income_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
			document.getElementById("txt_other_debt_burden_in_baht").innerHTML = obj.other_debt_burden_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");

			var contact_location_obj = rdtP022.find(eml => eml.cls_code == obj.contact_location);
			if (contact_location_obj) {
				document.getElementById("txt_contact_location").innerHTML = contact_location_obj.cls_code + " - " + contact_location_obj.description;
			} else {
				document.getElementById("txt_contact_location").innerHTML = obj.contact_location;
			}


			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Counterparty ID : ' + obj.counterparty_id + ' ' + obj.display_name_rdt;



			var data = {};
			data.counterparty_id = obj.counterparty_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.freq = obj.freq;
			$.ajax({
				url: '../counterparty/plp/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("Get datail");
					console.log(res);
					if (res.permUpdate == true) {
						document.getElementById("btn_editOrdinary").disabled = false;
						if (res.lockState == true) {
							document.getElementById("btn_editOrdinary").disabled = true;
						} else {
							document.getElementById("btn_editOrdinary").disabled = false;
						}
					} else {

						document.getElementById("btn_editOrdinary").disabled = true;

					}

					
				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				}
			});



			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
		},
		showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};
			data.id = obj.counterparty_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Personal_Loan_Profile";

			$.ajax({
				url: '../validation/getById',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					var strHtml = '';
					var data = res.data;
					if (data.length > 0) {
						for (var i = 0; i < data.length; i++) {
							strHtml += "<tr>";
							strHtml += '<td>' + data[i].rule_id + '</td>';
							strHtml += '<td>' + data[i].error_message_eng + '</td>';
							strHtml += "</tr>";
						}
					}
					document.getElementById("dataTableValidation").innerHTML = strHtml;

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			setTimeout(function() {
				$("#loadingModal").modal("hide");
				$("#validationModal").modal({ backdrop: "static", keyboard: false, show: true });
			}, 500);

		},
		showData: function(id) {
			console.log("ID : ", id);
			var element = document.querySelector('#' + id);
			var display = element.style.display;
			console.log("display : ", display);
			if (display == 'none') {
				document.getElementById(id).style.display = "";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-up"></i>';
			} else {
				document.getElementById(id).style.display = "none";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-down"></i>';
			}
		},

		refreshData: function() {
			var data_date = $("#search_data_date").val() || '';

			if (data_date == '') {
				$("#search_data_date").addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../counterparty/plp/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph, "PLP");
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});



		}


	};

}();
jQuery(document).ready(function() {
	page.init();

});