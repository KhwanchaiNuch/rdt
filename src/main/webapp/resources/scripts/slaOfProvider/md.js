var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str066 = ''; var str062 = ''; var str059 = ''; var strSLAP07 = '';
var rdt066 = {}; var rdt062 = {}; var rdt059 = {}; var rdtSLAP07 = {}; 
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
				url: "../../maintenance/mkc/slap/getList?ds=",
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



					rdt066 = classification.rdt066;
					rdt062 = classification.rdt062;
					rdt059 = classification.rdt059;

					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < rdt066.length; i++) {
						strHtml += '<option value="' + rdt066[i].cls_code + '">' + rdt066[i].cls_code + ' - ' + rdt066[i].description + '</option>';
					}
					document.getElementById("search_service_type_by_sla").innerHTML = strHtml;


					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < rdt062.length; i++) {
						strHtml += '<option value="' + rdt062[i].cls_code + '">' + rdt062[i].cls_code + ' - ' + rdt062[i].description + '</option>';
					}
					document.getElementById("search_complaint_channel").innerHTML = strHtml;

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
					$('#search_service_type_by_sla').select2();
					$('#search_complaint_channel').select2();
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
			configData.service_type_by_sla = $("#search_service_type_by_sla").val() || '';
			configData.complaint_channel = $("#search_complaint_channel").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.pageType = pageType;

			console.log("configData : ", configData);
			$.ajax({
				url: '../../maintenance/mkc/slap/search',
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


							var service_type_by_sla_obj = rdt066.find(eml => eml.cls_code == data[i].service_type_by_sla);
							if (service_type_by_sla_obj) {
								strHtml += '<td>' + service_type_by_sla_obj.cls_code + " - " + service_type_by_sla_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].service_type_by_sla + '</td>';
							}


							var complaint_channel_obj = rdt062.find(eml => eml.cls_code == data[i].complaint_channel);
							if (complaint_channel_obj) {
								strHtml += '<td>' + complaint_channel_obj.cls_code + " - " + complaint_channel_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].complaint_channel + '</td>';
							}
														
							strHtml += '<td>' + data[i].sla_limit + '</td>';
		
							var sla_limit_time_unit_obj = rdt059.find(eml => eml.cls_code == data[i].sla_limit_time_unit);
							if (sla_limit_time_unit_obj) {
								strHtml += '<td>' + sla_limit_time_unit_obj.cls_code + " - " + sla_limit_time_unit_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].sla_limit_time_unit + '</td>';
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
					{ width: 250, targets: 2 },
					{ width: 250, targets: 3 },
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

			rdt066 = classification.rdt066;
			rdt062 = classification.rdt062;
			rdt059 = classification.rdt059;
			rdtSLAP07 = classification.rdtSLAP07;


			finalguarantororEndorser = {};
			var data = {};
			data = obj;
			console.log("guarantororEndorser : ", obj);
			$.ajax({
				url: '../../maintenance/mkc/slap/detail',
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

					document.getElementById("data-title").innerHTML = 'Service Type by SLA : <span>' + obj.service_type_by_sla + '</span>';


					document.getElementById("txt_data_date").innerHTML = obj.data_date;




					var service_type_by_sla_obj = rdt066.find(eml => eml.cls_code == obj.service_type_by_sla);
					if (service_type_by_sla_obj) {
						document.getElementById("txt_service_type_by_sla").innerHTML = service_type_by_sla_obj.cls_code + " - " + service_type_by_sla_obj.description;
					} else {
						document.getElementById("txt_service_type_by_sla").innerHTML = obj.service_type_by_sla;
					}

					var complaint_channel_obj = rdt062.find(eml => eml.cls_code == obj.complaint_channel);
					if (complaint_channel_obj) {
						document.getElementById("txt_complaint_channel").innerHTML = complaint_channel_obj.cls_code + " - " + complaint_channel_obj.description;
					} else {
						document.getElementById("txt_complaint_channel").innerHTML = obj.complaint_channel;
					}					
					
					document.getElementById("txt_sla_limit").innerHTML = obj.sla_limit;
					
					var sla_limit_time_unit_obj = rdt059.find(eml => eml.cls_code == obj.sla_limit_time_unit);
					if (sla_limit_time_unit_obj) {
						document.getElementById("txt_sla_limit_time_unit").innerHTML = sla_limit_time_unit_obj.cls_code + " - " + sla_limit_time_unit_obj.description;
					} else {
						document.getElementById("txt_sla_limit_time_unit").innerHTML = obj.sla_limit_time_unit;
					}
					

					var business_day_flag_obj = rdtSLAP07.find(eml => eml.cls_code == obj.business_day_flag);
					if (business_day_flag_obj) {
						document.getElementById("txt_business_day_flag").innerHTML = business_day_flag_obj.cls_code + " - " + business_day_flag_obj.description;
					} else {
						document.getElementById("txt_business_day_flag").innerHTML = obj.business_day_flag;
					}
					
					document.getElementById("txt_sla_time_limit").innerHTML = obj.sla_time_limit;
					document.getElementById("txt_effective_date").innerHTML = obj.effective_date;
					document.getElementById("txt_end_date").innerHTML = obj.end_date;



					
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