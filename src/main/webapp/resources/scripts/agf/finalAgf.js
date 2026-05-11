
	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var str020 = '';var str040 = '';var str055 = '';var str057 = '';var str058 = '';var strAPPS_09 = '';
	var str003 = '';var str013 = '';var str019 = '';var str042 = '';var rdt042 = '';

	var listCreditAccount = [];
	var listCounterpartyEntity = [];
	var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/
	var permRunGraph = [];
	var numPage = 1;

	var rdt = [];
	var aggregatedFlow = {};

var page = function() {

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],
				"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateCreditAccount').datetimepicker({format: 'DD/MM/YYYY',});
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
				url: "../creditmovement/agf/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCreditMovementAgf").disabled = false;
					}else{
						document.getElementById("btn_addCreditMovementAgf").disabled = true;
					}
					if(res.permRunGraph.length  > 0){
						document.getElementById("btn_refreshData").disabled = false;
					}else{
						document.getElementById("btn_refreshData").disabled = true;
					}
					
					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
					document.getElementById("search_dept_code").innerHTML = strHtml;
					
					strHtml = '';
					var permGrp = res.permGrp;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {
							strHtml += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';
						}
					}
					document.getElementById("dept_code").innerHTML = strHtml;
					
	
					rdt042 = classification.rdt042;
										
					str042 = '<option value="">--Select Option--</option>';
			        rdt042.forEach(obj042 => {str042 += '<option value="'+obj042.cls_code+'">'+obj042.cls_code+' - '+obj042.description+'</option>';});
			        document.getElementById("search_movement_type").innerHTML= str042;
					
			        $("#search_movement_type").val('').change();


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_application_id').text(); 
			$('#search_movement_type').select2(); 
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();
			
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
		
		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			
			
			var data_date = $("#search_data_date").val() || '';
			
				if(data_date == ''){
					$( "#search_data_date" ).addClass("is-invalid");
					toastr.error('Required Data');
					return
				}
					
			
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$( "#search_data_date" ).removeClass("is-invalid");

				var table = $('#table').DataTable();
				document.getElementById("dataTable").innerHTML = '';
				table.clear().draw();
				table.destroy();
	
				//rdt019 = classification.rdt019; 
				rdt042 = classification.rdt042; 
				//rdtAPP_17 = classification.rdtAPP_17;
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.account_id = $("#search_account_id").val() || '';
					configData.movement_type = $("#search_movement_type").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../creditmovement/agf/search',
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
							
								var stateDes = "Created";
/*								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
*/								
								
									if (validation == '0') {
										strHtml += '<div class="status status-validation validation-0" data-toggle="tooltip" data-placement="right" title="Success"><i class="fa fa-check"> </i></div>';
									} else {
										if(data[i].upd_dte_tme == '' || data[i].upd_dte_tme == null){
											strHtml += "<div class='status status-validation validation-1' data-toggle='tooltip' data-placement='right' title='Error'><i class='fa fa-exclamation' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
										}else{
											strHtml += "<div class='status status-validation validation-2' data-toggle='tooltip' data-placement='right' title='Fixing'><i class='fa fa-tools' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
										}
									}
								
	
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
								strHtml += '<td><span>' + data[i].account_id + '</span></td>'; 
								var movement_type_obj = rdt042.find(obj => obj.cls_code == data[i].movement_type);
								if (movement_type_obj) {
                                  strHtml += '<td>' + movement_type_obj.cls_code + " - " + movement_type_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].movement_type + '</td>';
								} 
								strHtml += '<td align ="right">' +  data[i].movement_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
								 								 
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
				"order": [[ 2, "asc" ],[ 3, "asc" ],[ 4, "asc" ]],
				"columnDefs" : [
					{ width: 40, targets: 0 },
		            { width: 70, targets: 1 }
		        ],
				"pageLength": paginationMax
			});
			
			$(document).ready(function () {
			    $("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});

			});
	
		
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);


		},
		nextPage: function(action) {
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
			CreditAccount = obj;
			//listCounterpartyXId = [];
			listCounterpartyEntity = [];
			listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt042 = classification.rdt042;
			//rdt019 = classification.rdt019;
			//rdt007 = classification.rdt007;
			//rdt006 = classification.rdt006;
			//rdt040 = classification.rdt040;			
			//rdt055 = classification.rdt055;
			//rdt057 = classification.rdt057;
			//rdt058 = classification.rdt058;
			//rdtAPPS_09 = classification.rdtAPPS_09;


			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_account_id").innerHTML = '<span>'+obj.account_id+'</span>';

			var movement_type_obj = rdt042.find(eml => eml.cls_code == obj.movement_type);
			if (movement_type_obj) {
				document.getElementById("txt_movement_type").innerHTML = movement_type_obj.cls_code + " - " + movement_type_obj.description;
			} else {
				document.getElementById("txt_movement_type").innerHTML = obj.movement_type;
			}	
             
            document.getElementById("txt_movement_amount_in_baht").innerHTML = '<span>'+obj.movement_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            

 

  		
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Account ID : '+ obj.account_id + ' '+ obj.display_name_rdt;
			

			
				var data = {};
				data.counterparty_id = obj.counterparty_id;
				data.account_id = obj.account_id;
				data.OBJID = obj.OBJID;
				data.pcs_dte = obj.pcs_dte;
				data.data_date = obj.data_date
				data.dept_code = obj.dept_code;
				data.movement_type = obj.movement_type;
				data.freq = obj.freq;
				$.ajax({
					url: '../creditmovement/agf/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						aggregatedFlow = res.aggregatedFlow;

						if(res.permUpdate == true){
							document.getElementById("btn_editCreditMovementAgf").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editCreditMovementAgf").disabled = true;
							}else{
								document.getElementById("btn_editCreditMovementAgf").disabled = false;
							}
			
						}else{
							
							document.getElementById("btn_editCreditMovementAgf").disabled = true;
							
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
			
			var account_id = obj.account_id || '';
			var movement_type = obj.movement_type || '';
			
			data.id = account_id+'|'+movement_type;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Aggregated_Flow";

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
		
		refreshData : function(){
			var data_date = $("#search_data_date").val() || '';
			
			if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../creditmovement/agf/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"AGF");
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