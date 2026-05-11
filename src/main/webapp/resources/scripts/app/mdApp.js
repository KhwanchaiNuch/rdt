var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str020 = ''; var strAPP08 = ''; var str035 = ''; var str015 = ''; var str005 = ''; var str010 = ''; var str040 = ''; var str003 = '';
var rdt020 = {}; var rdtAPP08 = {}; var rdt035 = {}; var rdt015 = {}; var rdt005 = {}; var rdt010 = {}; var rdt040 = {}; var rdt003 = {};
var permRunGraph = [];
var numPage = 1;

var listApplicationPurpose = [];
var listApplicationLendingBusiness = [];
var listApplicationLoanType = [];
var listApplicationStatus = [];
var applicationCustomer = {};
var application = {};
var finalApplication = {};

var mmode = '';
var PrgMode = 'MANAGEMENT';

var page = function() {


	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],
				"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationapplicationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			page.loadContent();

		}, loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../crd/application/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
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



					$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });


					setTimeout(function() {
						$('#search_dept_code').select2();
						$('#dept_code').select2(); 
						$("#loadingModal").modal("hide");
					}, 1000);

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});




		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = "";

			var counterparty_id = $("#search_counterparty_id").val() || '';


			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			rdt020 = classification.rdt020;
			rdt003 = classification.rdt003;
			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.application_id = $("#search_application_id").val() || '';
			configData.counterparty_name = $("#search_counterparty_name").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';


			$.ajax({
				url: '/rdt/maintenance/crd/application/search',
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
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							strHtml += '<td>';

							strHtml += '<input type="checkbox" name="selectRow" value="' + data[i].OBJID + '" onchange="management.selectRowDelete()">';
							if (data[i].permAdd == "true") {
								strHtml += "<div class='status circle circle-copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy(" + obj + ")'></i></div>";
							} else {
								strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

							}

							var stateDes = "Created";
							if (data[i].state == 'c') { stateDes = "Updated" }
							strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="' + stateDes + ' : ' + data[i].text + '"><span >' + data[i].state + '</span></div>';


							strHtml += '</td>';
							strHtml += '<td>' + data[i].data_date + '</td>';
							strHtml += '<td>' + data[i].counterparty_name + '</td>';
							strHtml += '<td>' + data[i].application_id + '</td>';
							var currency = data[i].currency;
							var currency_obj = rdt020.find(eml => eml.cls_code == data[i].currency);
							if (currency_obj) { currency = currency_obj.cls_code + " - " + currency_obj.description; }

							var application_status = data[i].application_status;
							var application_status_obj = rdt003.find(eml => eml.cls_code == data[i].application_status);
							if (application_status_obj) { application_status = application_status_obj.cls_code + " - " + application_status_obj.description; }


							strHtml += '<td>' + currency + '</td>';
							strHtml += '<td style="text-align: right;">' + toCurrency(data[i].application_amount_in_original_currency) + '</td>';
							strHtml += '<td>' + application_status + '</td>';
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
				"order": [[3, "asc"]],
				"columnDefs": [
					{ width: 40, targets: 0 },
					{ width: 70, targets: 1 },
					{ width: 250, targets: 2 },
					{ width: 250, targets: 3 },
					{ width: 180, targets: 4 },
					{ width: 220, targets: 5 },
					{ width: 220, targets: 6 },
					{ width: 100, targets: 7 }
				],
				"pageLength": paginationMax
			});

			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });

			});


			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);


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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			rdt020 = classification.rdt020;
			rdtAPP08 = classification.rdtAPP08;
			rdt035 = classification.rdt035;
			rdt015 = classification.rdt015;
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt040 = classification.rdt040;
			rdt003 = classification.rdt003;
			rdtAPPS09 = classification.rdtAPPS09;

			listApplicationPurpose = [];
			listApplicationLendingBusiness = [];
			listApplicationLoanType = [];
			listApplicationStatus = [];

			var data = {};
			data.application_id = obj.application_id;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID;

			$.ajax({
				url: '/rdt/maintenance/crd/application/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("detail : ", res);
					application = res.application;
					applicationCustomer = res.applicationCustomer;
					finalApplication = res.finalApplication;

					listApplicationPurpose = res.listApplicationPurpose;
					listApplicationLendingBusiness = res.listApplicationLendingBusiness;
					listApplicationLoanType = res.listApplicationLoanType;
					listApplicationStatus = res.listApplicationStatus;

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

					document.getElementById("data-title").innerHTML = 'Application ID : ' + application.application_id + ' ' + applicationCustomer.counterparty_name

					document.getElementById("txt_cre_dte_tme").innerHTML = application.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = application.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = application.user_id;
					document.getElementById("txt_dept_code").innerHTML = application.dept_code;
					document.getElementById("txt_sys_id").innerHTML = application.sys_id;



					document.getElementById("txt_data_date").innerHTML = application.data_date;
					document.getElementById("txt_application_id").innerHTML = application.application_id;

					var currency_obj = rdt020.find(eml => eml.cls_code == application.currency);
					if (currency_obj) {
						document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
					} else {
						document.getElementById("txt_currency").innerHTML = application.currency;
					}
					document.getElementById("txt_application_date").innerHTML = application.application_date;
					document.getElementById("txt_branch_number").innerHTML = application.branch_number;
					document.getElementById("txt_application_amount_in_original_currency").innerHTML = toCurrency(application.application_amount_in_original_currency);
					var online_flag_obj = rdtAPP08.find(eml => eml.cls_code == application.online_flag);
					if (online_flag_obj) {
						document.getElementById("txt_online_flag").innerHTML = online_flag_obj.cls_code + " - " + online_flag_obj.description;
					} else {
						document.getElementById("txt_online_flag").innerHTML = application.online_flag;
					}

					var customer_identification_type_obj = rdt035.find(eml => eml.cls_code == applicationCustomer.customer_identification_type);
					if (customer_identification_type_obj) {
						document.getElementById("txt_customer_identification_type").innerHTML = customer_identification_type_obj.cls_code + " - " + customer_identification_type_obj.description;
					} else {
						document.getElementById("txt_customer_identification_type").innerHTML = applicationCustomer.customer_identification_type;
					}
					var customer_identification_type_country_obj = rdt015.find(eml => eml.cls_code == applicationCustomer.customer_identification_type_country);
					if (customer_identification_type_country_obj) {
						document.getElementById("txt_customer_identification_type_country").innerHTML = customer_identification_type_country_obj.cls_code + " - " + customer_identification_type_country_obj.description;
					} else {
						document.getElementById("txt_customer_identification_type_country").innerHTML = aapplicationCustomer.customer_identification_type_country;
					}

					var customer_identification_number_masking = replaceAtMask(applicationCustomer.customer_identification_number);
					document.getElementById("txt_customer_identification_number_masking").innerHTML = customer_identification_number_masking;
					document.getElementById("txt_customer_identification_number").innerHTML = applicationCustomer.customer_identification_number;

					$(".dataMask").hover(function() {
						var id_Mask = this.id
						var id = id_Mask.replace("_masking", "");
						$('#' + id).css("display", "inline-block");
						$('#' + id_Mask).css("display", "none");

					});
					$(".dataDetail").hover(
						function() {
							var id = this.id;
							var id_Mask = this.id + "_masking";

							$("#" + id).css("display", "inline-block");
							$("#" + id_Mask).css("display", "none");
						}, function() {
							var id = this.id;
							var id_Mask = this.id + "_masking";
							$("#" + id).css("display", "none");
							$("#" + id_Mask).css("display", "inline-block");
						}
					);


					document.getElementById("txt_counterparty_name").innerHTML = applicationCustomer.counterparty_name;

					if (listApplicationPurpose.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listApplicationPurpose.length; i++) {
							var application_purpose = listApplicationPurpose[i].application_purpose;
							var application_purpose_obj = rdt005.find(eml => eml.cls_code == listApplicationPurpose[i].application_purpose);
							if (application_purpose_obj) {
								application_purpose = application_purpose_obj.cls_code + " - " + application_purpose_obj.description;
							}

							strHtml += "<tr>";
							strHtml += '<td>' + listApplicationPurpose[i].data_date + '</td>';
							strHtml += '<td>' + application_purpose + '</td>';

							strHtml += "</tr>";
						}
						document.getElementById("dataTableApplicationPurpose").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableApplicationPurpose").innerHTML = '';
					}

					if (listApplicationLendingBusiness.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listApplicationLendingBusiness.length; i++) {
							var lending_business_type = listApplicationLendingBusiness[i].lending_business_type;
							var lending_business_type_obj = rdt010.find(eml => eml.cls_code == listApplicationLendingBusiness[i].lending_business_type);
							if (lending_business_type_obj) {
								lending_business_type = lending_business_type_obj.cls_code + " - " + lending_business_type_obj.description;
							}

							strHtml += "<tr>";
							strHtml += '<td>' + listApplicationLendingBusiness[i].data_date + '</td>';
							strHtml += '<td>' + lending_business_type + '</td>';

							strHtml += "</tr>";
						}
						document.getElementById("dataTableApplicationLendingBusiness").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableApplicationLendingBusiness").innerHTML = '';
					}
					if (listApplicationLoanType.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listApplicationLoanType.length; i++) {
							var loan_and_contingent_type = listApplicationLoanType[i].loan_and_contingent_type;
							var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listApplicationLoanType[i].loan_and_contingent_type);
							if (loan_and_contingent_type_obj) {
								loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
							}

							strHtml += "<tr>";
							strHtml += '<td>' + listApplicationLoanType[i].data_date + '</td>';
							strHtml += '<td>' + loan_and_contingent_type + '</td>';
							strHtml += '<td>' + listApplicationLoanType[i].original_loan_and_contingent_type + '</td>';

							strHtml += "</tr>";
						}
						document.getElementById("dataTableApplicationLoanType").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableApplicationLoanType").innerHTML = '';
					}
					if (listApplicationStatus.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listApplicationStatus.length; i++) {
							var loan_and_contingent_type = listApplicationStatus[i].loan_and_contingent_type;
							var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listApplicationStatus[i].loan_and_contingent_type);
							if (loan_and_contingent_type_obj) {
								loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
							}

							var application_status = listApplicationStatus[i].application_status;
							var application_status_obj = rdt003.find(eml => eml.cls_code == listApplicationStatus[i].application_status);
							if (application_status_obj) {
								application_status = application_status_obj.cls_code + " - " + application_status_obj.description;
							}

							var group_approval_flag = listApplicationStatus[i].group_approval_flag;
							var group_approval_flag_obj = rdtAPPS09.find(eml => eml.cls_code == listApplicationStatus[i].loan_and_contingent_type);
							if (group_approval_flag_obj) {
								group_approval_flag = group_approval_flag_obj.cls_code + " - " + group_approval_flag_obj.description;
							}

							strHtml += "<tr>";
							strHtml += '<td>' + listApplicationStatus[i].data_date + '</td>';
							strHtml += '<td>' + loan_and_contingent_type + '</td>';
							strHtml += '<td>' + listApplicationStatus[i].original_loan_and_contingent_type + '</td>';
							strHtml += '<td>' + application_status + '</td>';
							strHtml += '<td>' + listApplicationStatus[i].approval_amount_in_original_currency + '</td>';
							strHtml += '<td>' + group_approval_flag + '</td>';

							strHtml += "</tr>";
						}
						document.getElementById("dataTableApplicationStatus").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableApplicationStatus").innerHTML = '';
					}

					document.getElementById("detail").style.display = 'block';


				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				}
			});



			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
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