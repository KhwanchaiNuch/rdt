
var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str046 = ''; var strAPPS_09 = '';
var str003 = ''; var str013 = ''; var strINTP_11 = ''; var strINTP_14 = '';
//var listCreditAccount = [];
//var listCounterpartyEntity = [];
//var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/

var str001 = ''; var str002 = ''; var str005 = ''; var str010 = ''; var str015 = ''; var str016 = ''; var str020 = ''; var str022 = '';
var str029 = ''; var str033 = ''; var str036 = ''; var str040 = ''; var str047 = ''; var str048 = ''; var str055 = ''; var str057 = '';
var str058 = ''; var strCACD11 = ''; var strCACD12 = ''; var strCACD13 = ''; var strCACD14 = ''; var strCACD15 = ''; var strCACD16 = ''; var strCACD17 = '';
var strCAC17 = ''; var strCAC26 = ''; var strCAC27 = ''; var strMGL07 = ''; var strFXL09 = ''; var strFXL10 = ''; var strSHM05 = ''; var strGRPD08 = '';
var strINTP11 = ''; var strINTP14 = ''; var strINTP15 = '';

var rdt001 = {}; var rdt002 = {}; var rdt005 = {}; var rdt010 = {}; var rdt015 = {}; var rdt016 = {}; var rdt020 = {}; var rdt022 = {};
var rdt029 = {}; var rdt033 = {}; var rdt036 = {}; var rdt040 = {}; var rdt047 = {}; var rdt048 = {}; var rdt055 = {}; var rdt057 = {};
var rdt058 = {}; var rdtCACD11 = {}; var rdtCACD12 = {}; var rdtCACD13 = {}; var rdtCACD14 = {}; var rdtCACD15 = {}; var rdtCACD16 = {}; var rdtCACD17 = {};
var rdtCAC17 = {}; var rdtCAC26 = {}; var rdtCAC27 = {}; var rdtMGL07 = {}; var rdtFXL09 = {}; var rdtFXL10 = {}; var rdtSHM05 = {}; var rdtGRPD08 = {};
var rdtINTP11 = {}; var rdtINTP14 = {}; var rdtINTP15 = {};

var listShareLendingMember = [];
var listAccountxAccount = [];
var listPolicyAdoption = [];
var listGracePeriod = [];
var listInterestPlan = [];
var creditAccount = {};
var creditAccountDetail = {};
var creditCard = {};
var mortgageLoan = {};
var projectFinance = {};
var fXLoan = {};
var listInterestPlan = [];

var permRunGraph = [];
var numPage = 1;

var interestplan = {};
var finalinterestplan = {};



var page = function() {

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }], "pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateCreditAccount').datetimepicker({ format: 'DD/MM/YYYY', });
			/*$('#reservationdatejuristiccounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateordinarycounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationjuristicdate').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdatecancelBusinessLoanProfile').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterpartyEntity').datetimepicker({format: 'DD/MM/YYYY',});*/

			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../interest/intp/getList?fq=D&ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if (res.permAdd == true) {
						document.getElementById("btn_addInterestIntp").disabled = false;
					} else {
						document.getElementById("btn_addInterestIntp").disabled = true;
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
					document.getElementById("dept_code").innerHTML = strHtml;


					/*rdt046 = classification.rdt046;
										
					str046 = '<option value="">--Select Option--</option>';
					rdt046.forEach(obj046 => {str046 += '<option value="'+obj046.cls_code+'">'+obj046.cls_code+' - '+obj046.description+'</option>';});
					document.getElementById("search_payment_type").innerHTML= str046;
					
					$("#search_payment_type").val('').change();  */

					rdt036 = classification.rdt036;

					rdtINTP11 = classification.rdtINTP11;
					rdtINTP14 = classification.rdtINTP14;
					rdtINTP15 = classification.rdtINTP15;

					str036 = '<option value="">--Select Option--</option>';
					rdt036.forEach(obj => { str036 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });


					trINTP11 = '<option value="">--Select Option--</option>';
					rdtINTP11.forEach(obj => { strINTP11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strINTP14 = '<option value="">--Select Option--</option>';
					rdtINTP14.forEach(obj => { strINTP14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strINTP15 = '<option value="">--Select Option--</option>';
					rdtINTP15.forEach(obj => { strINTP15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });



				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#search_account_id').text();
			$('#search_reference_rate_id').text();
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();
			$('#search_Frequency').select2();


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

			var data_Frequency = $("#search_Frequency").val() || '';

			$.ajax({
				url: "../interest/intp/getList?fq=" + data_Frequency + "&ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					permRunGraph = res.permRunGraph;

					if (res.permRunGraph.length > 0) {
						document.getElementById("btn_refreshData").disabled = false;
					} else {
						document.getElementById("btn_refreshData").disabled = true;
					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});


			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			//rdt019 = classification.rdt019; 
			//rdt046 = classification.rdt046; 
			//rdtAPP_17 = classification.rdtAPP_17;

			numPage = p;
			configData.page = numPage;



			configData.data_date = $("#search_data_date").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			configData.reference_rate_id = $("#search_reference_rate_id").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.Frequency = $("#search_Frequency").val() || '';

			$.ajax({
				url: '../interest/intp/search',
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
							data[i].account_id_mask = textMask(data[i].account_id);
							var obj = JSON.stringify(data[i]);

							var validation = data[i].validation;


							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							strHtml += '<td>';

							var stateDes = "Created";
							/*								if(data[i].state == 'c'){stateDes = "Updated"}
															strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
							*/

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
							strHtml += '<td><span>' + data[i].account_id + '</span></td>';
							strHtml += '<td><span>' + data[i].interest_rate_effective_date + '</span></td>';
							strHtml += '<td><span>' + data[i].interest_rate_end_date + '</span></td>';
							strHtml += '<td><span>' + data[i].reference_rate_id + '</span></td>';
							strHtml += '<td><span>' + data[i].margin_or_interest_rate + '</span></td>';

							strHtml += '<td>' + data[i].display_name_rdt + '</td>';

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
				//	"order": [[ 1, "desc" ],[ 3, "asc" ],[ 4, "asc" ] ],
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
			CreditAccount = obj;
			finalinterestplan = obj;
			//interestplan = obj;

			listCounterpartyEntity = [];
			listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });


			var data = JSON.stringify(obj);

			$.ajax({
				url: '../interest/intp/detail',
				type: "POST",
				data: data, // look data
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					interestplan = res.interestplan;
					
					if(res.permUpdate == true){
						document.getElementById("btn_editInterestIntp").disabled = false;	
						
						if(res.lockState == true){
							document.getElementById("btn_editInterestIntp").disabled = true;
						}else{
							document.getElementById("btn_editInterestIntp").disabled = false;
						}		
					}else{							
						document.getElementById("btn_editInterestIntp").disabled = true;							
					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					
				}
			});

			rdtINTP_11 = classification.rdtINTP_11
			rdtINTP_14 = classification.rdtINTP_14

			rdt001 = classification.rdt001;
			rdt002 = classification.rdt002;
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt015 = classification.rdt015;
			rdt016 = classification.rdt016;
			rdt020 = classification.rdt020;
			rdt022 = classification.rdt022;
			rdt029 = classification.rdt029;
			rdt033 = classification.rdt033;
			rdt036 = classification.rdt036;
			rdt040 = classification.rdt040;
			rdt047 = classification.rdt047;
			rdt048 = classification.rdt048;
			rdt055 = classification.rdt055;
			rdt057 = classification.rdt057;
			rdt058 = classification.rdt058;
			rdtCACD11 = classification.rdtCACD11;
			rdtCACD12 = classification.rdtCACD12;
			rdtCACD13 = classification.rdtCACD13;
			rdtCACD14 = classification.rdtCACD14;
			rdtCACD15 = classification.rdtCACD15;
			rdtCACD16 = classification.rdtCACD16;
			rdtCACD17 = classification.rdtCACD17;
			rdtCAC17 = classification.rdtCAC17;
			rdtCAC26 = classification.rdtCAC26;
			rdtCAC27 = classification.rdtCAC27;
			rdtMGL07 = classification.rdtMGL07;
			rdtFXL09 = classification.rdtFXL09;
			rdtFXL10 = classification.rdtFXL10;
			rdtSHM05 = classification.rdtSHM05;
			rdtGRPD08 = classification.rdtGRPD08;
			rdtINTP11 = classification.rdtINTP11;
			rdtINTP14 = classification.rdtINTP14;
			rdtINTP15 = classification.rdtINTP15;

			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_account_id").innerHTML = '<span>' + obj.account_id + '</span>';
			document.getElementById("txt_interest_rate_effective_date").innerHTML = '<span>' + obj.interest_rate_effective_date + '</span>';
			document.getElementById("txt_interest_rate_end_date").innerHTML = '<span>' + obj.interest_rate_end_date + '</span>';
			document.getElementById("txt_tier_by_balance_threshold").innerHTML = '<span>' + obj.tier_by_balance_threshold.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			document.getElementById("txt_reference_rate_id").innerHTML = '<span>' + obj.reference_rate_id + '</span>';

			var interest_calculation_obj = rdt036.find(eml => eml.cls_code == obj.interest_calculation);
			if (interest_calculation_obj) {
				document.getElementById("txt_interest_calculation").innerHTML = interest_calculation_obj.cls_code + " - " + interest_calculation_obj.description;
			} else {
				document.getElementById("txt_interest_calculation").innerHTML = obj.interest_calculation;
			}

			document.getElementById("txt_other_interest_calculation_description").innerHTML = '<span>' + obj.other_interest_calculation_description + '</span>';
			document.getElementById("txt_margin_or_interest_rate").innerHTML = '<span>' + obj.margin_or_interest_rate + '</span>';

			//document.getElementById("txt_whole_amount_interest_calculation_flag").innerHTML = '<span>'+obj.whole_amount_interest_calculation_flag+'</span>'; 
			var whole_amount_interest_calculation_flag_obj = rdtINTP_11.find(eml => eml.cls_code == obj.whole_amount_interest_calculation_flag);
			if (whole_amount_interest_calculation_flag_obj) {
				document.getElementById("txt_whole_amount_interest_calculation_flag").innerHTML = whole_amount_interest_calculation_flag_obj.cls_code + " - " + whole_amount_interest_calculation_flag_obj.description;
			} else {
				document.getElementById("txt_whole_amount_interest_calculation_flag").innerHTML = obj.whole_amount_interest_calculation_flag;
			}

			document.getElementById("txt_fixed_rate_quoted_from_reference_rate_id").innerHTML = '<span>' + obj.fixed_rate_quoted_from_reference_rate_id + '</span>';
			document.getElementById("txt_fixed_rate_quoted_from_reference_rate_margin").innerHTML = '<span>' + obj.fixed_rate_quoted_from_reference_rate_margin + '</span>';

			var flat_rate_flag_obj = rdtINTP_14.find(eml => eml.cls_code == obj.flat_rate_flag);
			if (flat_rate_flag_obj) {
				document.getElementById("txt_flat_rate_flag").innerHTML = flat_rate_flag_obj.cls_code + " - " + flat_rate_flag_obj.description;
			} else {
				document.getElementById("txt_flat_rate_flag").innerHTML = obj.flat_rate_flag;
			}

			var billing_interest_flag_obj = rdtINTP15.find(eml => eml.cls_code == obj.billing_interest_flag);
			if (billing_interest_flag_obj) {
				document.getElementById("txt_billing_interest_flag").innerHTML = billing_interest_flag_obj.cls_code + " - " + billing_interest_flag_obj.description;
			} else {
				document.getElementById("txt_billing_interest_flag").innerHTML = obj.billing_interest_flag;
			}

			$("span").tooltip({ container: 'body' });

			document.getElementById("detail").style.display = 'block';
			document.getElementById("data-title").innerHTML = 'Account ID : ' + obj.account_id + ' ' + obj.display_name_rdt;



			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 4500);
		},
		showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};

			var interest_rate_effective_date = obj.interest_rate_effective_date || '';
			var arr = interest_rate_effective_date.split("/");
			if (arr.length >= 3) {
				interest_rate_effective_date = arr[2] + '-' + arr[1] + '-' + arr[0];
			}

			var account_id = obj.account_id || '';
			var tier_by_balance_threshold = obj.tier_by_balance_threshold || '';
			var reference_rate_id = obj.reference_rate_id || '';
			var billing_interest_flag = obj.billing_interest_flag || '';

			data.id = account_id + '|' + interest_rate_effective_date + '|' + tier_by_balance_threshold + '|' + reference_rate_id + '|' + billing_interest_flag;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Interest_Plan_" + $("#search_Frequency").val();

			$.ajax({
				url: '../../validation/getById',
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
			var data_Frequency = $("#search_Frequency").val() || '';

			if (data_date == '') {
				$("#search_data_date").addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../interest/intp/getList?" + "fq=" + data_Frequency + "&ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					//console.log('Frequency',data_Frequency);				
					//console.log('res ds',res);
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph, "INTP");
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