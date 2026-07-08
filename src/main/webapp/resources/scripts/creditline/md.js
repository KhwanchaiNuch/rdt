var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str035 = ''; var strCL10 = ''; var strCL11 = ''; var str018 = ''; var str017 = ''; var str020 = ''; var str040 = ''; var str034 = '';
var strGE06 = ''; var str045 = '';


var rdt035 = {}; var rdtCL10 = {}; var rdtCL11 = {}; var rdt018 = {}; var rdt017 = {}; var rdt020 = {}; var rdt040 = {}; var rdt034 = {};
var rdtGE06 = {}; var rdt045 = {};
var permRunGraph = [];
var numPage = 1;


var creditLine = {};

var listCreditLineLoanType = [];
var listCreditLineProtection = [];
var listOverrideOrDeviation = [];
var objDetail = null;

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
				url: "../crd/creditline/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					LKFieldsConfig = res.lkFieldsConfig;

					console.log(res);
					/*if(res.permAdd == true){
						document.getElementById("btn_add").disabled = false;
					}else{
						document.getElementById("btn_add").disabled = true;
					}*/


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


					$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });

					$('#search_dept_code').select2();
					$('#dept_code').select2();
					
					if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';
							strHtml += '<span id="">' + creditLine[LKFieldsConfig[i].fields_name] + '</span>';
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

							// FIX #2: set ค่ากลับให้ edit fields จาก window.creditLine
							for (var __si = 0; __si < LKFieldsConfig.length; __si++) {
								var __sfn = LKFieldsConfig[__si].fields_name;
								if (window.creditLine && window.creditLine[__sfn] !== undefined && window.creditLine[__sfn] !== null && window.creditLine[__sfn] !== '') {
									$("#" + __sfn).val(window.creditLine[__sfn]);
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

			rdt020 = classification.rdt020;
			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.credit_line_id = $("#search_Line_id").val() || '';
			configData.entity_id = $("#search_entity_id").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.root_credit_line_id = $("#search_root_credit_line_id").val() || '';

			console.log("configData : ", configData);
			$.ajax({
				url: '/rdt/maintenance/crd/creditline/search',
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
								strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy(" + obj + ")'></i></div>";
							} else {
								strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

							}

							var stateDes = "Created";
							if (data[i].state == 'c') { stateDes = "Updated" }
							strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="' + stateDes + ' : ' + data[i].text + '"><span >' + data[i].state + '</span></div>';


							strHtml += '</td>';
							strHtml += '<td>' + data[i].data_date + '</td>';
							strHtml += '<td>' + data[i].counterparty_name + '</td>';
							strHtml += '<td>' + data[i].credit_line_id + '</td>';
							strHtml += '<td>' + data[i].root_credit_line_id + '</td>';

							strHtml += '<td>' + data[i].level_number + '</td>';
							var currency = data[i].currency;
							/*var currency_obj = rdt020.find(eml => eml.cls_code == data[i].currency);
							if(currency_obj){currency = currency_obj.cls_code + " - " + currency_obj.description;}  */
							strHtml += '<td>' + currency + '</td>';
							strHtml += '<td style="text-align: right;">' + toCurrency(data[i].credit_line_amount_in_original_currency) + '</td>';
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
					{ width: 70, targets: 1 }
				],
				"pageLength": paginationMax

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
			management.getListCreditLine(obj.data_date, function() {

			objDetail = obj;
			_showLoading();


			rdt035 = classification.rdt035;
			rdtCL10 = classification.rdtCL10;
			rdtCL11 = classification.rdtCL11;
			rdt018 = classification.rdt018;
			rdt017 = classification.rdt017;
			rdt020 = classification.rdt020;
			rdt040 = classification.rdt040;
			rdt034 = classification.rdt034;
			rdtGE06 = classification.rdtGE06;
			rdt045 = classification.rdt045;

			creditLine = {};
			listCreditLineLoanType = [];
			listcreditLineProtection = [];
			listOverrideOrDeviation = [];



			var data = {};
			data.credit_line_id = obj.credit_line_id;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID;

			$.ajax({
				url: '/rdt/maintenance/crd/creditline/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					console.log("res : ", res);
					creditLine = res.creditLine;
					console.log("creditLine : ", res.creditLine);
					listCreditLineLoanType = res.listCreditLineLoanType;
					listCreditLineProtection = res.listCreditLineProtection;
					listOverrideOrDeviation = res.listOverrideOrDeviation;
					
										LKFieldsConfig = res.lkFieldsConfig;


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


					document.getElementById("txt_cre_dte_tme").innerHTML = creditLine.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = creditLine.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = creditLine.user_id;
					document.getElementById("txt_dept_code").innerHTML = creditLine.dept_code;
					document.getElementById("txt_sys_id").innerHTML = creditLine.sys_id;

					document.getElementById("data-title").innerHTML = 'Credit Line ID : ' + creditLine.credit_line_id + ' ' + objDetail.counterparty_name;

					document.getElementById("txt_data_date").innerHTML = creditLine.data_date;
					document.getElementById("txt_credit_line_id").innerHTML = creditLine.credit_line_id;
					document.getElementById("txt_entity_id").innerHTML = creditLine.entity_id;
					document.getElementById("txt_parent_credit_line_id").innerHTML = creditLine.parent_credit_line_id;
					document.getElementById("txt_root_credit_line_id").innerHTML = creditLine.root_credit_line_id;
					document.getElementById("txt_level_number").innerHTML = creditLine.level_number;
					document.getElementById("txt_credit_line_approval_branch_number").innerHTML = creditLine.credit_line_approval_branch_number;
					document.getElementById("txt_credit_line_branch_number").innerHTML = creditLine.credit_line_branch_number;

				//	document.getElementById("txt_closed_date").innerHTML = creditLine.closed_date;
					document.getElementById("txt_availability_period_end_date").innerHTML = creditLine.availability_period_end_date;

					/*	document.getElementById("txt_joint_flag").innerHTML = creditLine.joint_flag;*/
					var obj = rdtCL10.find(eml => eml.cls_code == creditLine.joint_flag);
					if (obj) {
						document.getElementById("txt_joint_flag").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_joint_flag").innerHTML = creditLine.joint_flag;
					}
					/*document.getElementById("txt_share_flag").innerHTML = creditLine.share_flag;*/
					var obj = rdtCL11.find(eml => eml.cls_code == creditLine.share_flag);
					if (obj) {
						document.getElementById("txt_share_flag").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_share_flag").innerHTML = creditLine.share_flag;
					}
					/*document.getElementById("txt_credit_line_revolving_type").innerHTML = creditLine.credit_line_revolving_type;*/
					var obj = rdt018.find(eml => eml.cls_code == creditLine.credit_line_revolving_type);
					if (obj) {
						document.getElementById("txt_credit_line_revolving_type").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_credit_line_revolving_type").innerHTML = creditLine.credit_line_revolving_type;
					}
					/*document.getElementById("txt_credit_line_committed_type").innerHTML = creditLine.credit_line_committed_type;*/
					var obj = rdt017.find(eml => eml.cls_code == creditLine.credit_line_committed_type);
					if (obj) {
						document.getElementById("txt_credit_line_committed_type").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_credit_line_committed_type").innerHTML = creditLine.credit_line_committed_type;
					}
					document.getElementById("txt_application_id").innerHTML = creditLine.application_id;
					document.getElementById("txt_credit_line_approve_date").innerHTML = creditLine.credit_line_approve_date;
					document.getElementById("txt_credit_line_effective_date").innerHTML = creditLine.credit_line_effective_date;
					document.getElementById("txt_delegation_level_authority").innerHTML = creditLine.delegation_level_authority;
					/*document.getElementById("txt_currency").innerHTML = creditLine.currency;*/
					var obj = rdt020.find(eml => eml.cls_code == creditLine.currency);
					if (obj) {
						document.getElementById("txt_currency").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_currency").innerHTML = creditLine.currency;
					}
					document.getElementById("txt_credit_line_amount_in_original_currency").innerHTML = toCurrency(creditLine.credit_line_amount_in_original_currency);


					if (listCreditLineLoanType.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listCreditLineLoanType.length; i++) {
							var loan_and_contingent_type = listCreditLineLoanType[i].loan_and_contingent_type;
							var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listCreditLineLoanType[i].loan_and_contingent_type);
							if (loan_and_contingent_type_obj) {
								loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
							}

							strHtml += "<tr>";
							strHtml += '<td>' + listCreditLineLoanType[i].data_date + '</td>';
							strHtml += '<td>' + loan_and_contingent_type + '</td>';
							strHtml += '<td>' + listCreditLineLoanType[i].original_loan_and_contingent_type + '</td>';

							strHtml += "</tr>";
						}
						document.getElementById("dataTableCreditLineLoanType").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableCreditLineLoanType").innerHTML = '';
					}

					if (listCreditLineProtection.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listCreditLineProtection.length; i++) {

							strHtml += "<tr>";
							strHtml += '<td>' + listCreditLineProtection[i].data_date + '</td>';
							strHtml += '<td>' + listCreditLineProtection[i].pledge_or_endorsement_id + '</td>';
							strHtml += '<td>' + listCreditLineProtection[i].protection_amount_in_baht + '</td>';

							strHtml += "</tr>";
						}
						document.getElementById("dataTableCreditLineProtection").innerHTML = strHtml;

					} else {
						document.getElementById("dataTableCreditLineProtection").innerHTML = '';
					}
					/* cut Override or Deviation 2022.09.12 
					if (listOverrideOrDeviation.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listOverrideOrDeviation.length; i++) {
							var override_and_deviation_type = listOverrideOrDeviation[i].override_and_deviation_type;
							var override_and_deviation_type_obj = rdt045.find(eml => eml.cls_code == listOverrideOrDeviation[i].override_and_deviation_type);
							if (override_and_deviation_type_obj) {
								override_and_deviation_type = override_and_deviation_type_obj.cls_code + " - " + override_and_deviation_type_obj.description;
							} 
							strHtml += "<tr>";
							strHtml += '<td>' + listOverrideOrDeviation[i].data_date + '</td>';
							strHtml += '<td>' + override_and_deviation_type + '</td>';
							strHtml += '<td>' + listOverrideOrDeviation[i].reason + '</td>';
							strHtml += '<td>' + listOverrideOrDeviation[i].reason_code + '</td>';
							strHtml += "</tr>";
						}
						document.getElementById("dataTableOverrideOrDeviation").innerHTML = strHtml;
						
					}else{
						document.getElementById("dataTableOverrideOrDeviation").innerHTML = '';
					} 
					*/
					
					if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';
							if(creditLine[LKFieldsConfig[i].fields_name] != null && creditLine[LKFieldsConfig[i].fields_name] != ''){
								
							
								if (LKFieldsConfig[i].display_name_type.toUpperCase() == "DECIMAL") {
									strHtml += '<span id="">' + parseFloat(creditLine[LKFieldsConfig[i].fields_name])
									    .toFixed(2) // เพิ่ม .00
									    .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") // ใส่คอมมา
									    + '</span>';
	
								} else if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
										var data = creditLine[LKFieldsConfig[i].fields_name] || "";
										if(data != ""){
											var parts = data.split("-");
											var formattedDate = parts[2] + "/" + parts[1] + "/" + parts[0];
											creditLine[LKFieldsConfig[i].fields_name] = formattedDate;
									strHtml += '<span id="">' + formattedDate + '</span>';
										}
								}else{
									strHtml += '<span id="">' + creditLine[LKFieldsConfig[i].fields_name] + '</span>';
	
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

						// FIX #2: set ค่ากลับให้ edit fields จาก window.creditLine
						for (var __si2 = 0; __si2 < LKFieldsConfig.length; __si2++) {
							var __sfn2 = LKFieldsConfig[__si2].fields_name;
							if (window.creditLine && window.creditLine[__sfn2] !== undefined && window.creditLine[__sfn2] !== null && window.creditLine[__sfn2] !== '') {
								$("#" + __sfn2).val(window.creditLine[__sfn2]);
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