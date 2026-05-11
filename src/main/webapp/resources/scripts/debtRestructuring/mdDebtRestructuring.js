var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str006 = ''; var str025 = ''; var str026 = '';
var rdt006 = {}; var rdt025 = {}; var rdt026 = {};

var listdebtRestructuringMethod = [];
var debtRestructuring = {};
var finalDebtRestructuring = {};

var permRunGraph = [];
var numPage = 1;
/*var data_type = 'Juristic';*/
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

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "/rdt/maintenance/crd/dr/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_add").disabled = false;
					}else{
						document.getElementById("btn_add").disabled = true;
					}
				
					
					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
					document.getElementById("search_dept_code").innerHTML = strHtml;
								
					/*strHtml = '<option value="">--Select Option--</option>';
					res.rdt014.forEach(obj014 => {strHtml += '<option value="'+obj014.cls_code+'">'+obj014.cls_code+' - '+obj014.description+'</option>';});
					document.getElementById("search_counterparty_type").innerHTML= strHtml;
					*/
					strHtml = '';
					var permGrp = res.permGrp;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {
							strHtml += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';
						}
					}
					
					document.getElementById("dept_code").innerHTML = strHtml;
					
					$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
					$('#search_dept_code').select2();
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
			
					
			
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$( "#search_data_date" ).removeClass("is-invalid");

				var table = $('#table').DataTable();
				document.getElementById("dataTable").innerHTML = '';
				table.clear().draw();
				table.destroy();
	
				rdt006 = classification.rdt006;
				rdt026 = classification.rdt026;
				rdt025 = classification.rdt025;
				
				numPage = p;
				configData.page = numPage;
				configData.management = management;
				configData.data_date = $("#search_data_date").val() || '';
				configData.account_id = $("#search_account_id").val() || '';
				configData.dept_code = $("#search_dept_code").val() || '';
				
				console.log(configData);
				$.ajax({
					url: '/rdt/maintenance/crd/dr/search',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);
						
						if(numPage == 1){ document.getElementById("actionPrevious").style.display="none";}
						else{document.getElementById("actionPrevious").style.display="";}
						
						var pageAmount = res.range.pageAmount;
						if(numPage == pageAmount){  document.getElementById("actionNext").style.display="none";}
						else{document.getElementById("actionNext").style.display="";}
						
						var strHtml = '';
						var data = res.data;
						if (data.length > 0) {
							for (var i = 0; i < data.length; i++) {
								data[i].account_id_mask = textMask(data[i].account_id);
								var obj = JSON.stringify(data[i]);
								
								var validation = data[i].validation;
	
								strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
					
								strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								if(data[i].permAdd == "true"){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copyDebt("+obj+")'></i></div>";
								}else{
									strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

								}
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
							
								strHtml += '<td><span>' + data[i].debt_restructuring_date + '</span></td>';
								strHtml += '<td>' + data[i].account_id + '</td>';
								
								var pre_dr_asset_and_contingent_class_obj = rdt006.find(obj => obj.cls_code == data[i].pre_dr_asset_and_contingent_class);
								if (pre_dr_asset_and_contingent_class_obj) {
									strHtml += '<td>' + pre_dr_asset_and_contingent_class_obj.cls_code + " - " + pre_dr_asset_and_contingent_class_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].pre_dr_asset_and_contingent_class + '</td>';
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
				"pageLength": paginationMax
			});
			
			$(document).ready(function () {
			    $("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});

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
			if(action == 'Next'){
				numPage = numPage + 1;
			}else if(action == 'Previous'){
				numPage = numPage - 1;
			}else{
				numPage = 1;
			}
			page.search(numPage);
			
		},
		view: function(obj) {
			
			/*juristicCounterparty = obj;*/
			objDetail = obj;
			data_type = obj.data_type;
			console.log("data_type : ",data_type);
			
			
			listdebtRestructuringMethod = [];

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt039 = classification.rdt039;
			rdt025 = classification.rdt025;
	
			console.log(obj);
			var data = {};
			data.account_id = obj.account_id;
			//data.debt_restructuring_date = obj.debt_restructuring_date;
			data.OBJID = obj.OBJID;			
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			
				$.ajax({
					url: '/rdt/maintenance/crd/dr/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail View : ",res);
						debtRestructuring = res.debtRestructuring;
					    /*################history#####################*/

						var history = res.history;
						var strHtml = '';
						
						if(history.length > 0 ){
							history.forEach(element => {
								var obj = JSON.stringify(element);
							    strHtml += "<li class='nav-item'><a  class='av-link' onclick='pageHistory.showHistory("+obj+");'> <i class='nav-link-icon lnr-inbox'></i><span>&nbsp;version "+element.value+"</span></a></li>";
							});
							document.getElementById("listHistory").innerHTML = strHtml;
							document.getElementById("btn_history")//.disabled = false;
						}else{
							document.getElementById("listHistory").innerHTML = "";
							document.getElementById("btn_history").disabled = true;
						}
						
						if(res.permUpdate == true){							
							document.getElementById("btn_edit").disabled = false;					
						}else{						
							document.getElementById("btn_edit").disabled = true;
						}		
						
						document.getElementById("data-title").innerHTML = 'Account ID : '+ debtRestructuring.account_id;
				
					
						rdt039 = classification.rdt039;
						rdt025 = classification.rdt025;
						rdt006 = classification.rdt006;
							
							document.getElementById("txt_cre_dte_tme").innerHTML = debtRestructuring.cre_dte_tme;
							document.getElementById("txt_upd_dte_tme").innerHTML = debtRestructuring.upd_dte_tme;
							document.getElementById("txt_user_id").innerHTML = debtRestructuring.user_id;
							document.getElementById("txt_dept_code").innerHTML = debtRestructuring.dept_code;
							document.getElementById("txt_sys_id").innerHTML = debtRestructuring.sys_id;
				
							document.getElementById("txt_data_date").innerHTML = debtRestructuring.data_date;
							document.getElementById("txt_debt_restructuring_date").innerHTML = '<span>'+debtRestructuring.debt_restructuring_date+'</span>';
							document.getElementById("txt_account_id").innerHTML = debtRestructuring.account_id;
							var pre_dr_asset_and_contingent_class_obj = rdt006.find(obj => obj.cls_code == debtRestructuring.pre_dr_asset_and_contingent_class);
								if (pre_dr_asset_and_contingent_class_obj) {
									document.getElementById("txt_pre_dr_asset_and_contingent_class").innerHTML = pre_dr_asset_and_contingent_class_obj.cls_code + " - " + pre_dr_asset_and_contingent_class_obj.description;
								} else {
									document.getElementById("txt_pre_dr_asset_and_contingent_class").innerHTML = pre_dr_asset_and_contingent_class_obj.cls_code + " - " + pre_dr_asset_and_contingent_class_obj.description;
								}				
							
							document.getElementById("txt_days_past_due").innerHTML = debtRestructuring.days_past_due;
							document.getElementById("txt_post_dr_outstanding_amount_in_baht").innerHTML = debtRestructuring.post_dr_outstanding_amount_in_baht;
							document.getElementById("txt_post_dr_interest_amount_in_baht").innerHTML = debtRestructuring.post_dr_interest_amount_in_baht;
							document.getElementById("txt_principal_hair_cut_amount_in_baht").innerHTML = debtRestructuring.principal_hair_cut_amount_in_baht;
							document.getElementById("txt_interest_hair_cut_amount_in_baht").innerHTML = debtRestructuring.interest_hair_cut_amount_in_baht;
							document.getElementById("txt_conditional_principal_hair_cut_amount_in_baht").innerHTML = debtRestructuring.conditional_principal_hair_cut_amount_in_baht;
							document.getElementById("txt_conditional_interest_hair_cut_amount_in_baht").innerHTML = debtRestructuring.conditional_interest_hair_cut_amount_in_baht;
							document.getElementById("txt_modification_gain_loss_amount_in_baht").innerHTML = debtRestructuring.modification_gain_loss_amount_in_baht;
							document.getElementById("txt_dr_policy_group").innerHTML = debtRestructuring.dr_policy_group;
							document.getElementById("txt_new_money_date").innerHTML = debtRestructuring.new_money_date;
							
						
						
						
						document.getElementById("detail").style.display = 'block';
						
						document.getElementById("dataTableDebtRestructuringMethod").innerHTML = '';
						
						listdebtRestructuringMethod = res.debtRestructuringMethod;

			/*			if(res.permUpdate == true){
							document.getElementById("btn_editJuristic").disabled = false;
						}else{
						
							document.getElementById("btn_editJuristic").disabled = true;
							
						}*/
						
						console.log("listdebtRestructuringMethod.length : ",listdebtRestructuringMethod.length);
						if (listdebtRestructuringMethod.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listdebtRestructuringMethod.length; i++) {
								var dr_method = listdebtRestructuringMethod[i].dr_method;
								var dr_method_obj = rdt025.find(eml => eml.cls_code == listdebtRestructuringMethod[i].dr_method);
								if (dr_method_obj) {
									dr_method = dr_method_obj.cls_code + " - " + dr_method_obj.description;
								} 
								
				
								strHtml += "<tr>";
								strHtml += '<td>' + listdebtRestructuringMethod[i].data_date + '</td>';
								strHtml += '<td>' + listdebtRestructuringMethod[i].debt_restructuring_date + '</td>';
								strHtml += '<td>' + listdebtRestructuringMethod[i].account_id + '</td>';
								strHtml += '<td>' + dr_method + '</td>';
								strHtml += '<td>' + listdebtRestructuringMethod[i].other_dr_method_description + '</td>';
						
								strHtml += "</tr>";
							}
							document.getElementById("dataTableDebtRestructuringMethod").innerHTML = strHtml;
		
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
			data.id = obj.counterparty_id;
			data.pcs_dte = obj.pcs_dte;
/*			data.data_entity = "JURISTIC_COUNTERPARTY";*/

			$.ajax({
				url: '../validation/getById',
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
		
		
		showData : function(id){
			console.log("ID : ",id);
			var element = document.querySelector('#'+id);
			var display = element.style.display;
			console.log("display : ",display);
			if(display == 'none'){
				document.getElementById(id).style.display = "";
				document.getElementById(id+'-icon').innerHTML='<i class="fas fa-angle-up"></i>';
			}else{
				document.getElementById(id).style.display = "none";
				document.getElementById(id+'-icon').innerHTML='<i class="fas fa-angle-down"></i>';
			}
		},
		

	};

}();

jQuery(document).ready(function() {
	page.init();

});
	
		console.log("XXXXXXXXXXXXXXXXXXXX");
