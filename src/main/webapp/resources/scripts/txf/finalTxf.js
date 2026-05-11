
var configData = {};
var validator;
var mode = 'add';
var classification = {};
//var str020 = '';var str040 = '';var str051 = '';var str057 = '';var str058 = '';var strAPPS_09 = '';
//var str060 = '';var str032 = '';var str015 = '';var str042 = '';

var str042 = ''; var str060 = ''; var str020 = ''; var str032 = ''; var str015 = ''; var str051 = ''; var str038 = '';
var str030 = ''; var str057 = ''; var str037 = ''; var str041 = ''; var str053 = ''; var str009 = ''; var str031 = '';

var rdt042 = {}; var rdt060 = {}; var rdt020 = {}; var rdt032 = {}; var rdt015 = {}; var rdt051 = {}; var rdt038 = {};
var rdt030 = {}; var rdt057 = {}; var rdt037 = {}; var rdt041 = {}; var rdt053 = {}; var rdt009 = {}; var rdt031 = {};

//var listCreditAccount = [];
//var listCounterpartyEntity = [];
//var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/
var permRunGraph = [];
var numPage = 1;

var transactionFlow = {};
var finaltransactionFlow = {};

var listRelatedLoanorInvestment = [];
var listBOTReferenceDocument = [];
var listRelatedDepositAccount = [];

var mmode = '';
var PrgMode = 'FINAL';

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
				url: "../creditmovement/txf/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if (res.permAdd == true) {
						document.getElementById("btn_addCreditMovementTxf").disabled = false;
					} else {
						document.getElementById("btn_addCreditMovementTxf").disabled = true;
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



					rdt042 = classification.rdt042;
					str042 = '<option value="">--Select Option--</option>';
					rdt042.forEach(obj => { str042 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					document.getElementById("search_movement_type").innerHTML = str042; $('#search_movement_type').select2();



				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#search_transaction_id').text();
			$('#search_application_id').text();
			//$('#search_currency').select2(); 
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

			//rdt019 = classification.rdt019; 
			rdt020 = classification.rdt020;
			rdt042 = classification.rdt042;
			//rdtAPP_17 = classification.rdtAPP_17;

			numPage = p;
			configData.page = numPage;



			configData.data_date = $("#search_data_date").val() || '';
			configData.transaction_id = $("#search_transaction_id").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			//configData.currency = $("#search_currency").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.movement_type = $("#search_movement_type").val() || '';


			$.ajax({
				url: '../creditmovement/txf/search',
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

							var newObj = {};
							newObj.transaction_id = data[i].transaction_id;
							newObj.data_date = data[i].data_date;
							newObj.dept_code = data[i].dept_code;
							newObj.OBJID = data[i].OBJID;
							newObj.display_name_rdt = data[i].display_name_rdt.replace("'", "-");
							newObj.freq = data[i].freq;
			


							strHtml += "<tr ondblclick='page.view(" + JSON.stringify(newObj) + ")'>";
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
							strHtml += '<td><span>' + data[i].transaction_id + '</span></td>';
							strHtml += '<td><span>' + data[i].account_id + '</span></td>';

							var movement_type = data[i].movement_type;
							var movement_type_obj = rdt042.find(eml => eml.cls_code == data[i].movement_type);
							if (movement_type_obj) { movement_type = movement_type_obj.cls_code + " - " + movement_type_obj.description; }
							strHtml += '<td>' + movement_type + '</td>';


							var currency_obj = rdt020.find(obj => obj.cls_code == data[i].currency);
							if (currency_obj) {
								strHtml += '<td>' + currency_obj.cls_code + " - " + currency_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].currency + '</td>';
							}

							strHtml += '<td align ="right">' + data[i].transaction_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';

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
				"order": [[2, "asc"], [3, "asc"], [4, "asc"], [5, "asc"]],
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
			var objRow = obj;
			CreditAccount = obj;
			//listCounterpartyXId = [];
			//listCounterpartyEntity = [];
			//listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			rdt042 = classification.rdt042;
			rdt060 = classification.rdt060;
			rdt020 = classification.rdt020;
			rdt032 = classification.rdt032;
			rdt015 = classification.rdt015;
			rdt051 = classification.rdt051;
			rdt038 = classification.rdt038;
			rdt030 = classification.rdt030;
			rdt057 = classification.rdt057;
			rdt037 = classification.rdt037;
			rdt041 = classification.rdt041;
			rdt053 = classification.rdt053;
			rdt009 = classification.rdt009;
			rdt031 = classification.rdt031;

			transactionFlow = {};

			listRelatedLoanorInvestment = [];
			listBOTReferenceDocument = [];
			listRelatedDepositAccount = [];
			
			var display_name_rdt = obj.display_name_rdt.replace("-", "'"); 


			var data = {};
			data.transaction_id = obj.transaction_id;
			data.dept_code = obj.dept_code;
			data.data_date = obj.data_date;
			data.freq = obj.freq;
			data.OBJID = obj.OBJID;
			
			console.log("obj : ",obj);
			console.log("data : ",data);
			
			$.ajax({
				url: '../creditmovement/txf/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("Get datail");
					console.log(res);

					/*	var data = {};
						data.transaction_id = obj.transaction_id;
						data.data_date = obj.data_date;
						data.dept_code = obj.dept_code;*/

					obj = res.transactionFlowFianl;

					document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = obj.user_id;
					document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
					document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

					document.getElementById("txt_data_date").innerHTML = obj.data_date;
					document.getElementById("txt_transaction_id").innerHTML = '<span>' + obj.transaction_id + '</span>';
					document.getElementById("txt_account_id").innerHTML = '<span>' + obj.account_id + '</span>';
					var movement_type_obj = rdt042.find(eml => eml.cls_code == obj.movement_type);
					if (movement_type_obj) {
						document.getElementById("txt_movement_type").innerHTML = movement_type_obj.cls_code + " - " + movement_type_obj.description;
					} else {
						document.getElementById("txt_movement_type").innerHTML = obj.movement_type;
					}
					var transaction_purpose_obj = rdt060.find(eml => eml.cls_code == obj.transaction_purpose);
					if (transaction_purpose_obj) {
						document.getElementById("txt_transaction_purpose").innerHTML = transaction_purpose_obj.cls_code + " - " + transaction_purpose_obj.description;
					} else {
						document.getElementById("txt_transaction_purpose").innerHTML = obj.transaction_purpose;
					}
					document.getElementById("txt_other_transaction_purpose_description").innerHTML = '<span>' + obj.other_transaction_purpose_description + '</span>';
					document.getElementById("txt_installment_number").innerHTML = '<span>' + obj.installment_number + '</span>';
					var currency_obj = rdt020.find(eml => eml.cls_code == obj.currency);
					if (currency_obj) {
						document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
					} else {
						document.getElementById("txt_currency").innerHTML = obj.currency;
					}
					document.getElementById("txt_transaction_amount_in_original_currency").innerHTML = '<span>' + obj.transaction_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					var from_or_to_transaction_type_obj = rdt032.find(eml => eml.cls_code == obj.from_or_to_transaction_type);
					if (from_or_to_transaction_type_obj) {
						document.getElementById("txt_from_or_to_transaction_type").innerHTML = from_or_to_transaction_type_obj.cls_code + " - " + from_or_to_transaction_type_obj.description;
					} else {
						document.getElementById("txt_from_or_to_transaction_type").innerHTML = obj.from_or_to_transaction_type;
					}
					document.getElementById("txt_beneficiary_or_sender_name").innerHTML = '<span>' + obj.beneficiary_or_sender_name + '</span>';
					var country_of_beneficiary_or_sender_obj = rdt015.find(eml => eml.cls_code == obj.country_of_beneficiary_or_sender);
					if (country_of_beneficiary_or_sender_obj) {
						document.getElementById("txt_country_of_beneficiary_or_sender").innerHTML = country_of_beneficiary_or_sender_obj.cls_code + " - " + country_of_beneficiary_or_sender_obj.description;
					} else {
						document.getElementById("txt_country_of_beneficiary_or_sender").innerHTML = obj.country_of_beneficiary_or_sender;
					}
					var relationship_with_beneficiary_or_sender_obj = rdt051.find(eml => eml.cls_code == obj.relationship_with_beneficiary_or_sender);
					if (relationship_with_beneficiary_or_sender_obj) {
						document.getElementById("txt_relationship_with_beneficiary_or_sender").innerHTML = relationship_with_beneficiary_or_sender_obj.cls_code + " - " + relationship_with_beneficiary_or_sender_obj.description;
					} else {
						document.getElementById("txt_relationship_with_beneficiary_or_sender").innerHTML = obj.relationship_with_beneficiary_or_sender;
					}
					document.getElementById("txt_underlying_owner_name").innerHTML = '<span>' + obj.underlying_owner_name + '</span>';



					$("span").tooltip({ container: 'body' });
					/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
								document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/

					document.getElementById("detail").style.display = 'block';


					document.getElementById("data-title").innerHTML = 'Transaction ID : ' + obj.transaction_id + ' ' + display_name_rdt;





					transactionFlow = res.transactionFlow;

					listRelatedLoanorInvestment = res.listRelatedLoanorInvestment;
					listBOTReferenceDocument = res.listBOTReferenceDocument;
					listRelatedDepositAccount = res.listRelatedDepositAccount;

					if (res.permUpdate == true) {
						document.getElementById("btn_editCreditMovementTxf").disabled = false;
						if (res.lockState == true) {
							document.getElementById("btn_editCreditMovementTxf").disabled = true;
						} else {
							document.getElementById("btn_editCreditMovementTxf").disabled = false;
						}

					} else {

						document.getElementById("btn_editCreditMovementTxf").disabled = true;

					}

					
				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				}
			});



			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1500);
		},
		showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};
			data.id = obj.transaction_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Transaction_Flow";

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

			if (data_date == '') {
				$("#search_data_date").addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../creditmovement/txf/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph, "TXF");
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