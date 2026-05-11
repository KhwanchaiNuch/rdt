var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;

var rdt006 = {}; var rdt026 = {}; var rdt025 = {};
var str006 = ''; var str026 = ''; var str025 = '';

var listdebtRestructuringMethod = [];
var debtRestructuring = {};
var finalDebtRestructuring = {};

var permRunGraph = [];
var numPage = 1;

var perm_CAC = "";
var perm_CACD = "";
var perm_CC = "";
var perm_MGL = "";
var perm_PJF = "";
var perm_FXL = "";
var perm_SHM = "";
var perm_ACXAC = "";
var perm_PLC = "";
var perm_GRPD = "";

var page = function() {
	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }], "pageLength": paginationMax
			});
			$('#datadate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#debtrestructuringdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#newmoneydate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateDebtRestructuring').datetimepicker({ format: 'DD/MM/YYYY', });

			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../creditaccount/dr/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					perm_CAC = res.perm_CAC;
					perm_CACD = res.perm_CACD;
					perm_CC = res.perm_CC;
					perm_MGL = res.perm_MGL;
					perm_PJF = res.perm_PJF;
					perm_FXL = res.perm_FXL;
					perm_SHM = res.perm_SHM;
					perm_ACXAC = res.perm_ACXAC;
					perm_PLC = res.perm_PLC;
					perm_GRPD = res.perm_GRPD;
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
					$('#datetimesearch_debt_restructuring_date').datetimepicker({ format: 'DD/MM/YYYY', });
					$('#search_account_id').text();
					$('#search_validation_status').select2();
					$('#search_dept_code').select2();

					setTimeout(function() {
						$("#loadingModal").modal("hide");
					}, 1000);

					if (perm_CAC == 'F' || perm_CACD == 'F' || perm_CC == 'F' || perm_MGL == 'F' || perm_PJF == 'F' ||
						perm_FXL == 'F') {
						document.getElementById("btn-save").disabled = false;

					} else {
						document.getElementById("btn-save").disabled = true;

					}

					if (perm_CAC != 'F') {
						var element = document.getElementById("perm_CAC");
						element.classList.add("click-disabled");
					}
					if (perm_CACD != 'F') {
						var element = document.getElementById("perm_CACD");
						element.classList.add("click-disabled");
					}
					if (perm_CC != 'F') {
						var element = document.getElementById("perm_CC");
						element.classList.add("click-disabled");
					}
					if (perm_MGL != 'F') {
						var element = document.getElementById("perm_MGL");
						element.classList.add("click-disabled");
					}
					if (perm_PJF != 'F') {
						var element = document.getElementById("perm_PJF");
						element.classList.add("click-disabled");
					}
					if (perm_FXL != 'F') {
						var element = document.getElementById("perm_FXL");
						element.classList.add("click-disabled");
					}
					if (perm_SHM != 'F') {
						var element = document.getElementById("perm_SHM");
						element.classList.add("click-disabled");
					}
					if (perm_ACXAC != 'F') {
						var element = document.getElementById("perm_ACXAC");
						element.classList.add("click-disabled");
					}
					if (perm_PLC != 'F') {
						var element = document.getElementById("perm_PLC");
						element.classList.add("click-disabled");
					}
					if (perm_GRPD != 'F') {
						var element = document.getElementById("perm_GRPD");
						element.classList.add("click-disabled");
					}
					console.log(res);
					if (res.permAdd == true) {
						document.getElementById("btn_addDebtRestructuring").disabled = false;
					} else {
						document.getElementById("btn_addDebtRestructuring").disabled = true;
					}
					if (res.permRunGraph.length > 0) {
						document.getElementById("btn_refreshData").disabled = false;
					} else {
						document.getElementById("btn_refreshData").disabled = true;
					}

					


					//2022.02.23 
					/*					rdt033 = classification.rdt033;
															
										str033 = '<option value="">--Select Option--</option>';
										rdt033.forEach(obj033 => {str033 += '<option value="'+obj033.cls_code+'">'+obj033.cls_code+' - '+obj033.description+'</option>';});
										document.getElementById("search_grace_period_type").innerHTML= str033;
										
										$("#search_grace_period_type").val('').change();
					*/

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});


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

			//rdt033 = classification.rdt033;



			numPage = p;
			configData.page = numPage;



			configData.data_date = $("#search_data_date").val() || '';
			configData.debt_restructuring_date = $("#search_debt_restructuring_date").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';

			console.log("configData", configData);
			$.ajax({
				url: '../creditaccount/dr/search',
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

						/*							for (var i = 0; i < data.length; i++) {
														data[i].account_id_mask = textMask(data[i].account_id);
														var obj = JSON.stringify(data[i]);
														
														var validation = data[i].validation;
														
							
														strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
														strHtml += '<td>';
													
														var stateDes = "Created"; */
						/*								if(data[i].state == 'c'){stateDes = "Updated"}
														strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
						*/

						/*									if (validation == '0') {
																strHtml += '<div class="status status-validation validation-0" data-toggle="tooltip" data-placement="right" title="Success"><i class="fa fa-check"> </i></div>';
															} else {
																if(validation != '0' || data[i].upd_dte_tme == '' || data[i].upd_dte_tme == null){
																	strHtml += "<div class='status status-validation validation-1' data-toggle='tooltip' data-placement='right' title='Error'><i class='fa fa-exclamation' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
																}else{
																	strHtml += "<div class='status status-validation validation-2' data-toggle='tooltip' data-placement='right' title='Fixing'><i class='fa fa-tools' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
																}
															}
						*/

						for (var i = 0; i < data.length; i++) {
							var obj = JSON.stringify(data[i]);
							var validation = data[i].validation;

							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							strHtml += '<td>';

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
							strHtml += '<td>' + data[i].debt_restructuring_date + '</td>';
							strHtml += '<td><span>' + data[i].account_id + '</span></td>';
							strHtml += '<td align ="right">' + data[i].post_dr_outstanding_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
							strHtml += '<td align ="right">' + data[i].post_dr_interest_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';

							/*								var grace_period_type_obj = rdt033.find(obj => obj.cls_code == data[i].grace_period_type);
															if (grace_period_type_obj) {
																strHtml += '<td>' + grace_period_type_obj.cls_code + " - " + grace_period_type_obj.description + '</td>';
															} else {
																strHtml += '<td>' + data[i].grace_period_type + '</td>';
															}	*/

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
				"order": [[2, "asc"], [3, "asc"]],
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
			debtRestructuring = obj;
			finalDebtRestructuring = obj;

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			rdt006 = classification.rdt006;
			rdt026 = classification.rdt026;
			rdt025 = classification.rdt025;

			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_debt_restructuring_date").innerHTML = obj.debt_restructuring_date;
			document.getElementById("txt_account_id").innerHTML = '<span>' + obj.account_id + '</span>';

			var pre_dr_asset_and_contingent_class_obj = rdt006.find(eml => eml.cls_code == obj.pre_dr_asset_and_contingent_class);
			if (pre_dr_asset_and_contingent_class_obj) {
				document.getElementById("txt_pre_dr_asset_and_contingent_class").innerHTML = pre_dr_asset_and_contingent_class_obj.cls_code + " - " + pre_dr_asset_and_contingent_class_obj.description;
			} else {
				document.getElementById("txt_pre_dr_asset_and_contingent_class").innerHTML = obj.pre_dr_asset_and_contingent_class;
			};

			document.getElementById("txt_post_dr_outstanding_amount_in_baht").innerHTML = '<span>' + obj.post_dr_outstanding_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			document.getElementById("txt_post_dr_interest_amount_in_baht").innerHTML = '<span>' + obj.post_dr_interest_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			document.getElementById("txt_days_past_due").innerHTML = '<span>' + obj.days_past_due + '</span>';
			document.getElementById("txt_principal_hair_cut_amount_in_baht").innerHTML = '<span>' + obj.principal_hair_cut_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			document.getElementById("txt_interest_hair_cut_amount_in_baht").innerHTML = '<span>' + obj.interest_hair_cut_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			document.getElementById("txt_conditional_principal_hair_cut_amount_in_baht").innerHTML = '<span>' + obj.conditional_principal_hair_cut_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			document.getElementById("txt_conditional_interest_hair_cut_amount_in_baht").innerHTML = '<span>' + obj.conditional_interest_hair_cut_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			document.getElementById("txt_modification_gain_loss_amount_in_baht").innerHTML = '<span>' + obj.modification_gain_loss_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
			var dr_policy_group_obj = rdt026.find(eml => eml.cls_code == obj.dr_policy_group);
			if (dr_policy_group_obj) {
				document.getElementById("txt_dr_policy_group").innerHTML = dr_policy_group_obj.cls_code + " - " + dr_policy_group_obj.description;
			} else {
				document.getElementById("txt_dr_policy_group").innerHTML = obj.dr_policy_group;
			};
			document.getElementById("txt_new_money_date").innerHTML = obj.new_money_date;

			document.getElementById("detail").style.display = 'block';
			document.getElementById("data-title").innerHTML = 'Account ID : ' + obj.account_id + ' ' + obj.display_name_rdt;


			//debtRestructuring = {};
			//listdebtRestructuringMethod = [];

			var data = {};
			data.account_id = debtRestructuring.account_id;
			data.debt_restructuring_date = debtRestructuring.debt_restructuring_date;
			data.OBJID = debtRestructuring.OBJID;
			data.data_date = debtRestructuring.data_date;
			data.pcs_dte = debtRestructuring.pcs_dte;
			data.dept_code = debtRestructuring.dept_code;
			data.freq = debtRestructuring.freq;
			$.ajax({
				url: '../creditaccount/dr/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("Get datail");
					console.log(res);
					console.log("Dept_code :", res.dept_code);
					debtRestructuring = res.debtRestructuring;

					if (res.permUpdate == true) {
						document.getElementById("btn_editDebtRestructuring").disabled = false;
						if (res.lockState == true) {
							document.getElementById("btn_editDebtRestructuring").disabled = true;
						} else {
							document.getElementById("btn_editDebtRestructuring").disabled = false;
						}
					} else {
						document.getElementById("btn_editDebtRestructuring").disabled = true;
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

			var debt_restructuring_date = obj.debt_restructuring_date || '';
			var arr = debt_restructuring_date.split("/");
			if (arr.length >= 3) {
				debt_restructuring_date = arr[2] + '-' + arr[1] + '-' + arr[0];
			}

			data.id = debt_restructuring_date + '|' + obj.account_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Debt_Restructuring";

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
				url: "../creditaccount/dr/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph, "DR");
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