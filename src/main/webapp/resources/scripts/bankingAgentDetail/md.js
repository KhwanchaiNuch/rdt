var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str068 = ''; var strBAD06 = '';
var rdt068 = {}; var rdtBAD06 = {};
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
				url: "../../maintenance/bpn/bad/getList?ds=",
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



					rdt068 = classification.rdt068;
					rdtBAD06 = classification.rdtBAD06;

					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < rdt068.length; i++) {
						strHtml += '<option value="' + rdt068[i].cls_code + '">' + rdt068[i].cls_code + ' - ' + rdt068[i].description + '</option>';
					}
					document.getElementById("search_banking_agent_type").innerHTML = strHtml;


					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < rdtBAD06.length; i++) {
						strHtml += '<option value="' + rdtBAD06[i].cls_code + '">' + rdtBAD06[i].cls_code + ' - ' + rdtBAD06[i].description + '</option>';
					}
					document.getElementById("search_fx_agent_flag").innerHTML = strHtml;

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
					

					setTimeout(function() { $('#search_banking_agent_type').select2();
					$('#search_fx_agent_flag').select2();
					$('#search_dept_code').select2();
					$('#dept_code').select2();
					$("#loadingModal").modal("hide"); }, 1000);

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
			configData.contract_number = $("#search_contract_number").val() || '';
			configData.banking_agent_type = $("#search_banking_agent_type").val() || '';
			configData.fx_agent_flag = $("#search_fx_agent_flag").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.pageType = pageType;

			console.log("configData : ", configData);
			$.ajax({
				url: '../../maintenance/bpn/bad/search',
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
							data[i].contract_number_masking = replaceAtMask(data[i].contract_number);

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

							strHtml += '<td>';
							strHtml += '<span type="text" class="dataMask" id="txt_contract_number_' + i + '_masking" >' + data[i].contract_number_masking + '</span>';
							strHtml += '<span type="text" class="dataDetail" id="txt_contract_number_' + i + '" style="display: none;" > ' + data[i].contract_number + '</span>';
							strHtml += '</td>';

							var banking_agent_type_obj = rdt068.find(eml => eml.cls_code == data[i].banking_agent_type);
							if (banking_agent_type_obj) {
								strHtml += '<td>' + banking_agent_type_obj.cls_code + " - " + banking_agent_type_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].banking_agent_type + '</td>';
							}
							/*	strHtml += '<td>' + data[i].fx_agent_flag + '</td>';*/


							var fx_agent_flag_obj = rdtBAD06.find(eml => eml.cls_code == data[i].fx_agent_flag);
							if (fx_agent_flag_obj) {
								strHtml += '<td>' + fx_agent_flag_obj.cls_code + " - " + fx_agent_flag_obj.description + '</td>';
							} else {
								strHtml += '<td>' + data[i].fx_agent_flag + '</td>';
							}

							strHtml += '<td>' + data[i].dept_code + '</td>';
							strHtml += '</tr>';

						}

						document.getElementById("dataTable").innerHTML = strHtml;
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
					{ width: 50, targets: 0 },
					{ width: 60, targets: 1 },
					{ width: 150, targets: 2 },
					{ width: 250, targets: 3 },
					{ width: 100, targets: 5 }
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

			rdt068 = classification.rdt068;
			rdtBAD06 = classification.rdtBAD06;


			finalguarantororEndorser = {};
			var data = {};
			data = obj;
			console.log("guarantororEndorser : ", obj);
			$.ajax({
				url: '../../maintenance/bpn/bad/detail',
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
						if(res.lockState == true){
								document.getElementById("btn_edit").disabled = true;
							}else{
								document.getElementById("btn_edit").disabled = false;
							}
					} else {

						document.getElementById("btn_edit").disabled = true;
					}
					
					obj.contract_number_masking = replaceAtMask(obj.contract_number);


					document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = obj.user_id;
					document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
					document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

					document.getElementById("data-title").innerHTML = 'Contract Number : <span id="title_contract_number_masking" class="dataMask">' + obj.contract_number_masking + '</span><span id="title_contract_number" class="dataDetail" style="display: none;">' + obj.contract_number + '</span>';


					document.getElementById("txt_data_date").innerHTML = obj.data_date;

					document.getElementById("txt_contract_number_masking").innerHTML = obj.contract_number_masking;
					document.getElementById("txt_contract_number").innerHTML = obj.contract_number;


					var banking_agent_type_obj = rdt068.find(eml => eml.cls_code == obj.banking_agent_type);
					if (banking_agent_type_obj) {
						document.getElementById("txt_banking_agent_type").innerHTML = banking_agent_type_obj.cls_code + " - " + banking_agent_type_obj.description;
					} else {
						document.getElementById("txt_banking_agent_type").innerHTML = obj.banking_agent_type;
					}
					document.getElementById("txt_banking_agent_type_description").innerHTML = obj.banking_agent_type_description;

					var fx_agent_flag_obj = rdtBAD06.find(eml => eml.cls_code == obj.fx_agent_flag);
					if (fx_agent_flag_obj) {
						document.getElementById("txt_fx_agent_flag").innerHTML = fx_agent_flag_obj.cls_code + " - " + fx_agent_flag_obj.description;
					} else {
						document.getElementById("txt_fx_agent_flag").innerHTML = obj.fx_agent_flag;
					}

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