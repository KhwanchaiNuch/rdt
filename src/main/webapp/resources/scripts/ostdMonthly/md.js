var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str042 = ''; var str060 = ''; var str020 = ''; var str032 = ''; var str015 = ''; var str051 = ''; var str038 = '';
var str030 = ''; var str057 = ''; var str037 = ''; var str041 = ''; var str053 = ''; var str009 = ''; var str031 = '';

var rdt042 = {}; var rdt060 = {}; var rdt020 = {}; var rdt032 = {}; var rdt015 = {}; var rdt051 = {}; var rdt038 = {};
var rdt030 = {}; var rdt057 = {}; var rdt037 = {}; var rdt041 = {}; var rdt053 = {}; var rdt009 = {}; var rdt031 = {};

var rdt006 = {}; var rdt007 = {}; var rdt019 = {};
var permRunGraph = [];
var numPage = 1;


var ostdMonthly = {};
var objDetail = null;
//var listRelatedLoanorInvestment = [];
//var listBOTReferenceDocument = [];
//var listRelatedDepositAccount = [];
var finalOutstaningMonthly = {};
var mmode = '';
var PrgMode = 'MANAGEMENT';
var LKFieldsConfig = [];

var page = function() {


	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }], "pageLength": paginationMax
			});


			page.loadContent();

		}, loadContent: function() {
			_showLoading();

			$.ajax({
				url: "../crd/outstandingmonthly/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					LKFieldsConfig = res.lkFieldsConfig;
					console.log(res);
					if (res.permAdd == true) {
						document.getElementById("btn_add").disabled = false;
					} else {
						document.getElementById("btn_add").disabled = true;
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

					rdt019 = classification.rdt019;
					str019 = '<option value="">--Select Option--</option>';
					rdt019.forEach(obj019 => { str019 += '<option value="' + obj019.cls_code + '">' + obj019.cls_code + ' - ' + obj019.description + '</option>'; });
					document.getElementById("search_account_status").innerHTML = str019;

					$("#search_account_status").val('').change();



					$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
					$('#search_account_id').text();
					$("#search_account_status").select2();
					$('#search_dept_code').select2();
					$('#dept_code').select2();

					if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';
							strHtml += '<span id="">' + ostdMonthly[LKFieldsConfig[i].fields_name] + '</span>';
							strHtml += '</div>';
							strHtml += '</div>';
							strHtml += '</div>';
						}
						document.getElementById("viewLKFieldsConfig").innerHTML = strHtml;

						strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += ' <div class="col-sm-7 col-form-label">';
								strHtml += ' <div class="input-group date" id="reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-target-input="nearest">';
								strHtml += ' <input type="text"';
								strHtml += ' class="form-control datetimepicker-input form-control-sm"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '" id="' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' name="data_date" />';
								strHtml += ' <div class="input-group-append"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-toggle="datetimepicker">';
								strHtml += ' <div class="input-group-text">';
								strHtml += ' <i class="fa fa-calendar"></i>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += '</div>';
								document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
							//	$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

								
							}else{
							
							
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += '<div class="col-sm-7 col-form-label">';
								strHtml += '<input type="text" class="form-control  form-control-sm" id="' + LKFieldsConfig[i].fields_name + '">';
								strHtml += '</div>';
								strHtml += '</div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;

							}
						}
document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
							for (var i = 0; i < LKFieldsConfig.length; i++) {
								if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
																	$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
}
						}

						// FIX #2: set ค่ากลับให้ edit fields จาก window.ostdMonthly
						for (var __si = 0; __si < LKFieldsConfig.length; __si++) {
							var __sfn = LKFieldsConfig[__si].fields_name;
							if (window.ostdMonthly && window.ostdMonthly[__sfn] !== undefined && window.ostdMonthly[__sfn] !== null && window.ostdMonthly[__sfn] !== '') {
								$("#" + __sfn).val(window.ostdMonthly[__sfn]);
							}
						}
					}else{
						document.getElementById("viewLKFieldsConfig").innerHTML = "";
						document.getElementById("editLKFieldsConfig").innerHTML = "";
					}

					_hideLoading();

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
					_hideLoading();
				}
			});




		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = "";

			var counterparty_id = $("#search_counterparty_id").val() || '';


			_showLoading();
			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			rdt006 = classification.rdt006;
			rdt007 = classification.rdt007;
			rdt019 = classification.rdt019;
			rdt020 = classification.rdt020;

			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			//configData.transaction_id = $("#search_transaction_id").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			configData.account_status = $("#search_account_status").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';


			$.ajax({
				url: '/rdt/maintenance/crd/outstandingmonthly/search',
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
							var obj = JSON.stringify(data[i]);
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							strHtml += '<td>';

							if (data[i].permRemove == "true" || data[i].permRemove == "Y") {
								strHtml += '<input type="checkbox" name="selectRow" value="' + data[i].OBJID + '" onchange="management.selectRowDelete()">';
							} else {
								strHtml += '<input type="checkbox" disabled>';
							}
							if (data[i].permAdd == "true") {
								//strHtml += "<div class='status circle circle-copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy(" + obj + ")'></i></div>";
							} else {
								//strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
								strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
							}

							var stateDes = "Created";
							if (data[i].state == 'c') { stateDes = "Updated" }
							strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="' + stateDes + ' : ' + data[i].text + '"><span >' + data[i].state + '</span></div>';


							strHtml += '</td>';
							strHtml += '<td>' + data[i].data_date + '</td>';
							strHtml += '<td>' + data[i].account_id + '</td>';
							var currency = data[i].currency;
							var currency_obj = rdt020.find(eml => eml.cls_code == data[i].currency);
							if (currency_obj) { currency = currency_obj.cls_code + " - " + currency_obj.description; }
							strHtml += '<td>' + currency + '</td>';
							strHtml += '<td style="text-align: right;">' + toCurrency(data[i].outstanding_amount_in_baht) + '</td>';
							var accstatus = data[i].account_status;
							var accstatus_obj = rdt019.find(eml => eml.cls_code == data[i].account_status);
							if (accstatus_obj) { accstatus = accstatus_obj.cls_code + " - " + accstatus_obj.description; }
							strHtml += '<td>' + accstatus + '</td>';
							strHtml += '<td>' + data[i].counterparty_name + '</td>';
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
				"columnDefs": [
					{ width: 100, targets: 0, orderable: false, searchable: false },
					{ width: 80, targets: 1 }
				], "pageLength": paginationMax,
				"order": [[1, "asc"]]

			});
			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });
			});

			setTimeout(function() {
				_hideLoading();
				if (mode == "edit") {
					page.view(objDetail);
				}
			}, 1000);


		},
		nextPage: function(action) {
			mode = "add";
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
			management.getListOstdMonthly(obj.data_date, function() {

			objDetail = obj;
			_showLoading();
			rdt006 = classification.rdt006;
			rdt007 = classification.rdt007;
			rdt019 = classification.rdt019;
			rdt020 = classification.rdt020;
			rdt042 = classification.rdt042;


			ostdMonthly = {};

			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];


			var data = {};
			data.account_id = obj.account_id;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID;
			data.account_status = obj.account_status;


			$.ajax({
				url: '/rdt/maintenance/crd/outstandingmonthly/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("detail : ", res);
					ostdMonthly = res.ostdMonthly;
					finalOutstaningMonthly = res.finalOutstaningMonthly;
					LKFieldsConfig = res.lkFieldsConfig;
					//listRelatedLoanorInvestment = res.listRelatedLoanorInvestment;
					//listBOTReferenceDocument = res.listBOTReferenceDocument;
					//listRelatedDepositAccount = res.listRelatedDepositAccount;
					/*################history#####################*/
					var history = res.history;
					var strHtml = '';

					if (history.length > 0) {
						history.forEach(element => {
							var obj = JSON.stringify(element);
							strHtml += "<li class='nav-item'><a  class='av-link' onclick='pageHistory.showHistory(" + obj + ");'> <i class='nav-link-icon lnr-inbox'></i><span>&nbsp;version " + element.value + "</span></a></li>";
						});
						document.getElementById("listHistory").innerHTML = strHtml;
						document.getElementById("btn_history").disabled = false;
					} else {
						document.getElementById("listHistory").innerHTML = "";
						document.getElementById("btn_history").disabled = true;
					}

					if (res.permUpdate == true) {
						document.getElementById("btn_edit").disabled = false;
					} else {

						document.getElementById("btn_edit").disabled = true;
					}


					document.getElementById("txt_cre_dte_tme").innerHTML = ostdMonthly.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = ostdMonthly.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = ostdMonthly.user_id;
					document.getElementById("txt_dept_code").innerHTML = ostdMonthly.dept_code;
					document.getElementById("txt_sys_id").innerHTML = ostdMonthly.sys_id;

					document.getElementById("data-title").innerHTML = 'Account ID : ' + ostdMonthly.account_id + ' ' + objDetail.counterparty_name;

					document.getElementById("txt_data_date").innerHTML = ostdMonthly.data_date;
					document.getElementById("txt_account_id").innerHTML = ostdMonthly.account_id;
					var aacc_obj = rdt006.find(eml => eml.cls_code == ostdMonthly.asset_and_contingent_class);
					if (aacc_obj) {
						document.getElementById("txt_asset_and_contingent_class").innerHTML = aacc_obj.cls_code + " - " + aacc_obj.description;
					} else {
						document.getElementById("txt_asset_and_contingent_class").innerHTML = ostdMonthly.asset_and_contingent_class;
					}
					var aaccr_obj = rdt007.find(eml => eml.cls_code == ostdMonthly.asset_and_contingent_class_reason);
					if (aaccr_obj) {
						document.getElementById("txt_asset_and_contingent_class_reason").innerHTML = aaccr_obj.cls_code + " - " + aaccr_obj.description;
					} else {
						document.getElementById("txt_asset_and_contingent_class_reason").innerHTML = ostdMonthly.asset_and_contingent_class_reason;
					}
					var currency_obj = rdt020.find(eml => eml.cls_code == ostdMonthly.currency);
					if (currency_obj) {
						document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
					} else {
						document.getElementById("txt_currency").innerHTML = ostdMonthly.currency;
					}

					document.getElementById("txt_outstanding_amount_in_original_currency").innerHTML = '<span>' + ostdMonthly.outstanding_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_outstanding_amount_in_baht").innerHTML = '<span>' + ostdMonthly.outstanding_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_credit_equivalent_amount_in_baht").innerHTML = '<span>' + ostdMonthly.credit_equivalent_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_accrued_fee_amount_in_baht").innerHTML = '<span>' + ostdMonthly.accrued_fee_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_accrued_interest_receivables_in_baht").innerHTML = '<span>' + ostdMonthly.accrued_interest_receivables_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_undue_interest_receivables_in_baht").innerHTML = '<span>' + ostdMonthly.undue_interest_receivables_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_contractual_interest_receivables_in_baht").innerHTML = '<span>' + ostdMonthly.contractual_interest_receivables_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_current_effective_interest_rate").innerHTML = '<span>' + ostdMonthly.current_effective_interest_rate.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_unearned_revenue_in_original_currency").innerHTML = '<span>' + ostdMonthly.unearned_revenue_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_unearned_revenue_in_baht").innerHTML = '<span>' + ostdMonthly.unearned_revenue_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_total_interest_and_fee_rate").innerHTML = '<span>' + ostdMonthly.total_interest_and_fee_rate.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_suspended_interest_amount_in_baht").innerHTML = '<span>' + ostdMonthly.suspended_interest_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_days_past_due").innerHTML = '<span>' + ostdMonthly.days_past_due.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';

					var account_status_obj = rdt019.find(eml => eml.cls_code == ostdMonthly.account_status);
					if (account_status_obj) {
						document.getElementById("txt_account_status").innerHTML = account_status_obj.cls_code + " - " + account_status_obj.description;
					} else {
						document.getElementById("txt_account_status").innerHTML = ostdMonthly.account_status;
					}
					document.getElementById("txt_unamortized_modification_gain_loss_amount_in_baht").innerHTML = '<span>' + ostdMonthly.unamortized_modification_gain_loss_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_unamortized_loan_related_fee_amount_in_baht").innerHTML = '<span>' + ostdMonthly.unamortized_loan_related_fee_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_unamortized_loan_related_cost_amount_in_baht").innerHTML = '<span>' + ostdMonthly.unamortized_loan_related_cost_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_below_market_rate_loan_adjusted_amount_in_baht").innerHTML = '<span>' + ostdMonthly.below_market_rate_loan_adjusted_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
				
					

					if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';

							if(ostdMonthly[LKFieldsConfig[i].fields_name] != null && ostdMonthly[LKFieldsConfig[i].fields_name] != ''){
								
							
								if (LKFieldsConfig[i].display_name_type.toUpperCase() == "DECIMAL") {
									strHtml += '<span id="">' + parseFloat(ostdMonthly[LKFieldsConfig[i].fields_name])
									    .toFixed(2) // เพิ่ม .00
									    .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") // ใส่คอมมา
									    + '</span>';
	
								} else if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
										var data = ostdMonthly[LKFieldsConfig[i].fields_name] || "";
										if(data != ""){
											var parts = data.split("-");
											var formattedDate = parts[2] + "/" + parts[1] + "/" + parts[0];
											ostdMonthly[LKFieldsConfig[i].fields_name] = formattedDate;
									strHtml += '<span id="">' + formattedDate + '</span>';
										}
								}else{
									strHtml += '<span id="">' + ostdMonthly[LKFieldsConfig[i].fields_name] + '</span>';
	
								}
							}

							strHtml += '</div>';
							strHtml += '</div>';
							strHtml += '</div>';
						}
						document.getElementById("viewLKFieldsConfig").innerHTML = strHtml;

						strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += ' <div class="col-sm-7 col-form-label">';
								strHtml += ' <div class="input-group date" id="reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-target-input="nearest">';
								strHtml += ' <input type="text"';
								strHtml += ' class="form-control datetimepicker-input form-control-sm"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '" id="' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' name="data_date" />';
								strHtml += ' <div class="input-group-append"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-toggle="datetimepicker">';
								strHtml += ' <div class="input-group-text">';
								strHtml += ' <i class="fa fa-calendar"></i>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
								//$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

								
							}else{
							
							
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += '<div class="col-sm-7 col-form-label">';
								strHtml += '<input type="text" class="form-control  form-control-sm" id="' + LKFieldsConfig[i].fields_name + '">';
								strHtml += '</div>';
								strHtml += '</div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;

							}
						}
						document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
							for (var i = 0; i < LKFieldsConfig.length; i++) {
								if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
																	$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
}
						}

						// FIX #2: set ค่ากลับให้ edit fields จาก window.ostdMonthly
						for (var __si2 = 0; __si2 < LKFieldsConfig.length; __si2++) {
							var __sfn2 = LKFieldsConfig[__si2].fields_name;
							if (window.ostdMonthly && window.ostdMonthly[__sfn2] !== undefined && window.ostdMonthly[__sfn2] !== null && window.ostdMonthly[__sfn2] !== '') {
								$("#" + __sfn2).val(window.ostdMonthly[__sfn2]);
							}
						}

					}else{
						document.getElementById("viewLKFieldsConfig").innerHTML = "";
						document.getElementById("editLKFieldsConfig").innerHTML = "";
					}

					document.getElementById("detail").style.display = 'block';


				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				},
				complete: function() { _hideLoading(); }
			});

			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
		
			});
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


	};

}();
jQuery(document).ready(function() {
	page.init();

});