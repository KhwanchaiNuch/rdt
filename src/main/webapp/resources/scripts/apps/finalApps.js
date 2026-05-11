 
	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var str020 = '';var str040 = '';var str055 = '';var str057 = '';var str058 = '';var strAPP_08 = '';
	var str035 = '';var str015 = '';var str005 = '';var str010 = '';var str003 = '';var strAPPS09 = '';
	var strAPP08 = '';
	var listCreditAccount = [];
	var listCounterpartyEntity = [];
	var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/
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
var PrgMode = 'FINAL'; 

var page = function() {	

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateCreditAccount').datetimepicker({format: 'DD/MM/YYYY',});
			/*$('#reservationdatejuristiccounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateordinarycounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationjuristicdate').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdatecancelBusinessLoanProfile').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterpartyEntity').datetimepicker({format: 'DD/MM/YYYY',});*/
			
			//$('#application_date').datetimepicker({format: 'DD/MM/YYYY',});

			$('#reservationapplicationdate').datetimepicker({format: 'DD/MM/YYYY',});

			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../application/apps/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCreditApps").disabled = false;
					}else{
						document.getElementById("btn_addCreditApps").disabled = true;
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
					
	
					rdt003 = classification.rdt003;
										
					str003 = '<option value="">--Select Option--</option>';
			        rdt003.forEach(obj003 => {str003 += '<option value="'+obj003.cls_code+'">'+obj003.cls_code+' - '+obj003.description+'</option>';});
			        document.getElementById("search_application_status").innerHTML= str003;
					
			        $("#search_application_status").val('').change();


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_application_id').text(); 
			
			
			setTimeout(function() { $('#search_application_status').select2(); 
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();
			$("#loadingModal").modal("hide"); }, 1000);
		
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
	
				rdt020 = classification.rdt020; 
				rdtAPP_17 = classification.rdtAPP_17;
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.application_id = $("#search_application_id").val() || '';
					configData.application_status = $("#search_application_status").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../application/apps/search',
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
								strHtml += '<td><span>' + data[i].application_id + '</span></td>';
								var currency_obj = rdt020.find(obj => obj.cls_code == data[i].currency);
								if (currency_obj) {
                                  strHtml += '<td>' + currency_obj.cls_code + " - " + currency_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].currency + '</td>';
								} 
								strHtml += '<td align ="right">' +  data[i].approval_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
								var application_status_obj = rdt003.find(obj => obj.cls_code == data[i].application_status);
								if (application_status_obj) {
                                  strHtml += '<td>' + application_status_obj.cls_code + " - " + application_status_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].application_status + '</td>';
								} 								 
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
		        ],"pageLength": paginationMax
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
			
			//rdt020 = classification.rdt020;
			//rdt040 = classification.rdt040;
			//rdt003 = classification.rdt003;
			//rdt040 = classification.rdt040;			
			//rdt055 = classification.rdt055;
			//rdt057 = classification.rdt057;
			//rdt058 = classification.rdt058;
			//rdtAPP08 = classification.rdtAPP08;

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
			data.freq = obj.freq;

			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_application_id").innerHTML = '<span>'+obj.application_id+'</span>';

			var currency_obj = rdt020.find(eml => eml.cls_code == obj.currency);
			if (currency_obj) {
				document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
			} else {
				document.getElementById("txt_currency").innerHTML = obj.currency;
			}	

			var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == obj.loan_and_contingent_type);
			if (loan_and_contingent_type_obj) {
				document.getElementById("txt_loan_and_contingent_type").innerHTML = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
			} else {
				document.getElementById("txt_loan_and_contingent_type").innerHTML = obj.loan_and_contingent_type;
			}		

			var application_status_obj = rdt003.find(eml => eml.cls_code == obj.application_status);
			if (application_status_obj) {
				document.getElementById("txt_application_status").innerHTML = application_status_obj.cls_code + " - " + application_status_obj.description;
			} else {
				document.getElementById("txt_application_status").innerHTML = obj.application_status;
			}					

			document.getElementById("txt_approval_amount_in_original_currency").innerHTML = '<span>'+obj.approval_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            
			var group_approval_flag_obj = rdtAPPS09.find(eml => eml.cls_code == obj.group_approval_flag);
			if (group_approval_flag_obj) {
				document.getElementById("txt_group_approval_flag").innerHTML = group_approval_flag_obj.cls_code + " - " + group_approval_flag_obj.description;
			} else {
				document.getElementById("txt_group_approval_flag").innerHTML = obj.group_approval_flag;
			}	


			document.getElementById("txt_original_loan_and_contingent_type").innerHTML = '<span>'+obj.original_loan_and_contingent_type.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';

 

  		
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Application ID : '+ obj.application_id + ' '+ obj.display_name_rdt;
			

			
				//var data = {};
				//data.counterparty_id = obj.counterparty_id;
				//data.pcs_dte = obj.pcs_dte;
				//data.dept_code = obj.dept_code;
				$.ajax({
					url: '../application/apps/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
					    application = res.application;
						applicationCustomer = res.applicationCustomer;
						finalApplication = res.finalApplication;
						
						listApplicationPurpose = res.listApplicationPurpose;
						listApplicationLendingBusiness = res.listApplicationLendingBusiness;
						listApplicationLoanType = res.listApplicationLoanType;
						listApplicationStatus = res.listApplicationStatus;

						if(res.permUpdate == true){
							document.getElementById("btn_editCreditApps").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editCreditApps").disabled = true;
							}else{
								document.getElementById("btn_editCreditApps").disabled = false;
							}
						}else{
							
							document.getElementById("btn_editCreditApps").disabled = true;
							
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
			data.id = obj.application_id+'|'+obj.currency+'|'+obj.loan_and_contingent_type+'|'+obj.original_loan_and_contingent_type;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Application_Status";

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
				url: "../application/apps/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"APPS");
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