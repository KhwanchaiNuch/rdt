var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str065 = ''; var str061 = ''; var str067 = ''; var strSUGG11 = '';
var rdt065 = {}; var rdt061 = {}; var rdt067 = {}; var rdtSUGG11 = {}; 
var permRunGraph = [];
var numPage = 1;
var model = {};
var pageType = '';
var objDetail = null;
var page = function() {


	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});


			page.loadContent();

		}, loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../../maintenance/mkc/sugg/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('res : ', res);
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if (res.permAdd == true) {
						document.getElementById("btn_add").disabled = false;
					} else {
						document.getElementById("btn_add").disabled = true;
					}
					if (pageType != 'maintenance') {
						if (res.permRunGraph.length > 0) {
							document.getElementById("btn_refreshData").disabled = false;
						} else {
							document.getElementById("btn_refreshData").disabled = true;
						}
					}

					rdt065 = classification.rdt065;
					rdt061 = classification.rdt061;
					rdt067 = classification.rdt067;
					rdtSUGG11 = classification.rdtSUGG11;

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
					$('#datetimesearch_suggestion_date').datetimepicker({ format: 'DD/MM/YYYY', });
				
					$('#search_dept_code').select2();
					$('#dept_code').select2();

					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});




		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = "";

			if (pageType != 'maintenance') {
				var data_date = $("#search_data_date").val() || '';

				if (data_date == '') {
					$("#search_data_date").addClass("is-invalid");
					toastr.error('Required Data');
					return
				}
			}
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();


			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.suggestion_id = $("#search_suggestion_id").val() || '';
			configData.suggestion_date = $("#search_suggestion_date").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.pageType = pageType;

			console.log("configData : ", configData);
			$.ajax({
				url: '../../maintenance/mkc/sugg/search',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("bad : ", res);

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
							strHtml += '<input type="checkbox" name="selectRow" value="' + data[i].OBJID + '" onchange="management.selectRowDelete()">';
							if (pageType == 'maintenance') {
								if (data[i].permAdd == "true") {
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy(" + obj + ")'></i></div>";
								} else {
									strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
								}

								var stateDes = "Created";
								if (data[i].state == 'c') { stateDes = "Updated" }
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="' + stateDes + ' : ' + data[i].text + '"><span >' + data[i].state + '</span></div>';

							} else {
								var validation = data[i].validation;
								if (validation == '0') {
									strHtml += '<div class="status status-validation validation-0" data-toggle="tooltip" data-placement="right" title="Success"><i class="fa fa-check"> </i></div>';
								} else {
									if (data[i].upd_dte_tme == '' || data[i].upd_dte_tme == null) {
										strHtml += "<div class='status status-validation validation-1' data-toggle='tooltip' data-placement='right' title='Error'><i class='fa fa-exclamation' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
									} else {
										strHtml += "<div class='status status-validation validation-2' data-toggle='tooltip' data-placement='right' title='Fixing'><i class='fa fa-tools' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
									}
								}
							}

							strHtml += '</td>';
							strHtml += '<td>' + data[i].data_date + '</td>';
							strHtml += '<td>' + data[i].suggestion_id + '</td>';
							strHtml += '<td>' + data[i].suggestion_date + '</td>';

							var product_or_service_type_obj = rdt065.find(eml => eml.cls_code == data[i].product_or_service_type);
							if (product_or_service_type_obj) {
								strHtml += '<td>' + product_or_service_type_obj.cls_code + " - " + product_or_service_type_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].product_or_service_type + '</td>';
							}


							var suggestion_type_obj = rdt067.find(eml => eml.cls_code == data[i].suggestion_type);
							if (suggestion_type_obj) {
								strHtml += '<td>' + suggestion_type_obj.cls_code + " - " + suggestion_type_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].suggestion_type + '</td>';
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
				"columnDefs": [
					{ width: 70, targets: 0 },
					{ width: 100, targets: 1 },
					{ width: 150, targets: 2 },
					{ width: 100, targets: 3 },
					{ width: 150, targets: 4 },
					{ width: 100, targets: 6 }
				],"pageLength": paginationMax
			});
			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });
			});

			setTimeout(function() {
				$("#loadingModal").modal("hide");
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
			console.log("pageType : ", pageType);
			objDetail = obj;
			model = {};
			//var guarantororEndorser = obj;
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			rdt065 = classification.rdt065;
			rdt061 = classification.rdt061;
			rdt067 = classification.rdt067;
			rdtSUGG11 = classification.rdtSUGG11;


			finalguarantororEndorser = {};
			var data = {};
			data = obj;
			console.log("guarantororEndorser : ", obj);
			$.ajax({
				url: '../../maintenance/mkc/sugg/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'guarantororEndorser/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					var history = res.history;
					var strHtml = '';
					if (res.dataMaintenance) {
						model = res.dataMaintenance;
					}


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

					document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = obj.user_id;
					document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
					document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

					document.getElementById("data-title").innerHTML = 'Suggestion : <span>' + obj.suggestion_id + '</span>';


					document.getElementById("txt_data_date").innerHTML = obj.data_date;
					document.getElementById("txt_suggestion_id").innerHTML = obj.suggestion_id;
					document.getElementById("txt_suggestion_date").innerHTML = obj.suggestion_date;
					document.getElementById("txt_customer_counterparty_id").innerHTML = obj.customer_counterparty_id;
					document.getElementById("txt_suggester_counterparty_id").innerHTML = obj.suggester_counterparty_id;
	
					var product_or_service_type_obj = rdt065.find(eml => eml.cls_code == obj.product_or_service_type);
					if (product_or_service_type_obj) {
						document.getElementById("txt_product_or_service_type").innerHTML = product_or_service_type_obj.cls_code + " - " + product_or_service_type_obj.description;
					} else {
						document.getElementById("txt_product_or_service_type").innerHTML = obj.product_or_service_type;
					}

					var service_channel_type_obj = rdt061.find(eml => eml.cls_code == obj.service_channel_type);
					if (service_channel_type_obj) {
						document.getElementById("txt_service_channel_type").innerHTML = service_channel_type_obj.cls_code + " - " + service_channel_type_obj.description;
					} else {
						document.getElementById("txt_service_channel_type").innerHTML = obj.service_channel_type;
					}					
					
					
					var suggestion_type_obj = rdt067.find(eml => eml.cls_code == obj.suggestion_type);
					if (suggestion_type_obj) {
						document.getElementById("txt_suggestion_type").innerHTML = suggestion_type_obj.cls_code + " - " + suggestion_type_obj.description;
					} else {
						document.getElementById("txt_suggestion_type").innerHTML = obj.suggestion_type;
					}
					
					document.getElementById("txt_original_suggestion_type").innerHTML = obj.original_suggestion_type;

					var aggregation_flag_obj = rdtSUGG11.find(eml => eml.cls_code == obj.aggregation_flag);
					if (aggregation_flag_obj) {
						document.getElementById("txt_aggregation_flag").innerHTML = aggregation_flag_obj.cls_code + " - " + aggregation_flag_obj.description;
					} else {
						document.getElementById("txt_aggregation_flag").innerHTML = obj.aggregation_flag;
					}

					document.getElementById("txt_aggregate_suggestion_amount").innerHTML = toCurrency(obj.aggregate_suggestion_amount);



					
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
		showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};
			data.id = obj.contract_number+'|'+obj.banking_agent_type;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Banking_Agent_Detail";
			console.log("data : ",data);

			$.ajax({
				url: '../../validation/getById',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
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

	};

}();
jQuery(document).ready(function() {
	page.init();

});