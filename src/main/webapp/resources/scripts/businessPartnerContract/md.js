var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str035 = ''; var strBPC10 = '';
var rdt035 = {}; var rdtBPC10 = {};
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
				url: "../../maintenance/bpn/bpc/getList?ds=",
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



					var rdt035 = res.rdt035;
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < rdt035.length; i++) {
						strHtml += '<option value="' + rdt035[i].cls_code + '">' + rdt035[i].cls_code + ' - ' + rdt035[i].description + '</option>';
					}
					document.getElementById("search_counterparty_identification_type").innerHTML = strHtml;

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
					

					setTimeout(function() { $('#search_counterparty_identification_type').select2();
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
			configData.counterparty_identification_type = $("#search_counterparty_identification_type").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.contract_number = $("#search_contract_number").val() || '';
			configData.validation_status = $("#search_validation_status").val() || '';
			configData.pageType = pageType;

			console.log("configData : ", configData);
			$.ajax({
				url: '../../maintenance/bpn/bpc/search',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("bpc : ", res);
					if (numPage == 1) { document.getElementById("actionPrevious").style.display = "none"; }
					else { document.getElementById("actionPrevious").style.display = ""; }
					var pageAmount = res.range.pageAmount;
					if (numPage == pageAmount) { document.getElementById("actionNext").style.display = "none"; }
					else { document.getElementById("actionNext").style.display = ""; }
					var strHtml = '';
					var data = res.data;
					if (data.length > 0) {
						for (var i = 0; i < data.length; i++) {
							data[i].contract_number_masking = textMask(data[i].contract_number);
							data[i].contractor_identification_masking = textMask(data[i].contractor_identification);
							data[i].counterparty_identification_masking = textMask(data[i].counterparty_identification);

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


							}else{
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
							
							strHtml += '<td>';
							strHtml += '<span type="text" class="dataMask" id="txt_contractor_identification_' + i + '_masking" >' + data[i].contractor_identification_masking + '</span>';
							strHtml += '<span type="text" class="dataDetail" id="txt_contractor_identification_' + i + '" style="display: none;" > ' + data[i].contractor_identification + '</span>';
							strHtml += '</td>';
							
							strHtml += '<td>' + data[i].commercial_name + '</td>';
							strHtml += '<td>';
							strHtml += '<span type="text" class="dataMask" id="txt_counterparty_identification_' + i + '_masking" >' + data[i].counterparty_identification_masking + '</span>';
							strHtml += '<span type="text" class="dataDetail" id="txt_counterparty_identification_' + i + '" style="display: none;" > ' + data[i].counterparty_identification + '</span>';
							strHtml += '</td>';
							
							strHtml += '<td>' + data[i].counterparty_name + '</td>';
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
					{ width: 70, targets: 0 },
					{ width: 70, targets: 1 }
				],"pageLength": paginationMax
		
			});
			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });
			});

			setTimeout(function() { 
				$("#loadingModal").modal("hide"); 
					if(mode == "edit"){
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

			rdt035 = classification.rdt035;
			rdtBPC10 = classification.rdtBPC10;


			finalguarantororEndorser = {};
			var data = {};
			data = obj;
			console.log("guarantororEndorser : ", obj);
			$.ajax({
				url: '../../maintenance/bpn/bpc/detail',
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
					
					
					obj.contract_number_masking = textMask(obj.contract_number);
					obj.contractor_identification_masking = textMask(obj.contractor_identification);
					obj.counterparty_identification_masking = textMask(obj.counterparty_identification);
							
					document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = obj.user_id;
					document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
					document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

					document.getElementById("data-title").innerHTML = 'Contract Number : <span id="title_contract_number_masking" class="dataMask">' + obj.contract_number_masking + '</span><span id="title_contract_number" class="dataDetail" style="display: none;">' + obj.contract_number + '</span>';

					document.getElementById("txt_data_date").innerHTML = obj.data_date;
					
					document.getElementById("txt_contract_number_masking").innerHTML = obj.contract_number_masking;
					document.getElementById("txt_contract_number").innerHTML = obj.contract_number;
					
					document.getElementById("txt_contractor_identification_masking").innerHTML = obj.contractor_identification_masking;
					document.getElementById("txt_contractor_identification").innerHTML = obj.contractor_identification;

					var contractor_identification_type_obj = rdt035.find(eml => eml.cls_code == obj.contractor_identification_type);
					if (contractor_identification_type_obj) {
						document.getElementById("txt_contractor_identification_type").innerHTML = contractor_identification_type_obj.cls_code + " - " + contractor_identification_type_obj.description;
					} else {
						document.getElementById("txt_contractor_identification_type").innerHTML = obj.contractor_identification_type;
					}
					
					document.getElementById("txt_counterparty_identification_masking").innerHTML = obj.counterparty_identification_masking;
					document.getElementById("txt_counterparty_identification").innerHTML = obj.counterparty_identification;

					var counterparty_identification_type_obj = rdt035.find(eml => eml.cls_code == obj.counterparty_identification_type);
					if (counterparty_identification_type_obj) {
						document.getElementById("txt_counterparty_identification_type").innerHTML = counterparty_identification_type_obj.cls_code + " - " + counterparty_identification_type_obj.description;
					} else {
						document.getElementById("txt_counterparty_identification_type").innerHTML = obj.contractor_identification_type;
					}
					document.getElementById("txt_commercial_name").innerHTML = obj.commercial_name;
					document.getElementById("txt_co_agent_appointer_name").innerHTML = obj.co_agent_appointer_name;

					var open_ended_contract_flag_obj = rdtBPC10.find(eml => eml.cls_code == obj.open_ended_contract_flag);
					if (open_ended_contract_flag_obj) {
						document.getElementById("txt_open_ended_contract_flag").innerHTML = open_ended_contract_flag_obj.cls_code + " - " + open_ended_contract_flag_obj.description;
					} else {
						document.getElementById("txt_open_ended_contract_flag").innerHTML = obj.open_ended_contract_flag;
					}
					document.getElementById("txt_contract_start_date").innerHTML = obj.contract_start_date;
					document.getElementById("txt_contract_end_date").innerHTML = obj.contract_end_date;
					document.getElementById("txt_bot_approval_date").innerHTML = obj.bot_approval_date;
					document.getElementById("txt_bot_reference_letter_no").innerHTML = obj.bot_reference_letter_no;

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
			data.id = obj.contract_number+'|'+obj.counterparty_identification+'|'+obj.counterparty_identification_type;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Business_Partner_Contract";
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