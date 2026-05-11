	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var management = true;
	
	//CAC
	var str020 = '';var str040 = '';var str055 = '';var str057 = '';var str058 = '';var strCAC17 = '';var strCAC26 = '';var strCAC27 = '';
	var rdt020 = {};var rdt040 = {};var rdt055 = {};var rdt057 = {};var rdt058 = {};var rdtCAC17 = {};var rdtCAC26 = {};var rdtCAC27 = {};
	//CACD
	var str005 = '';var str010 = '';var str048 = '';var str029 = '';var str015 = '';
	var rdt005 = {};var rdt010 = {};var rdt048 = {};var rdt029 = {};var rdt015 = {};
	var strCACD11 = '';var strCACD12 = '';var strCACD13 = '';var strCACD14 = '';var strCACD15 = '';var strCACD16 = '';var strCACD17 = '';
	var rdtCACD11 = {};var rdtCACD12 = {};var rdtCACD13 = {};var rdtCACD14 = {};var rdtCACD15 = {};var rdtCACD16 = {};var rdtCACD17 = {};
	//CC
	var str016 = '';
	var rdt016 = {};
	//MGL
	var strMGL07 = '';
	var rdtMGL07 = {};
	//PJF
	/*var str015 = '';*/var str022 = '';
	/*var rdt015 = {};*/var rdt022 = {};
	//FXL	
	var str001 = '';var strFXL09 = '';var strFXL10 = '';
	var rdt001 = {};var rdtFXL09 = {};var rdtFXL10 = {};
	//SHM
	var strSHM05 = '';
	var rdtSHM05 = {};
	//ACXAC	
	var str002 = '';
	var rdt002 = {};
	//PLC
	var str047 = '';
	var rdt047 = {};
	//GRPD	
	var str033 = '';var strGRPD08 = '';
	var rdt033 = {};var rdtGRPD08 = {};
	//other
	var str036 = '';var strINTP11 = '';var strINTP14 = '';var strINTP15 = '';
	var rdt036 = {};var rdtINTP11 = {};var rdtINTP14 = {};var rdtINTP15 = {};	

	var listCreditAccount = [];
	var listCreditAccountDetail = [];	
	var listCounterpartyEntity = [];
	var listCounterparty_WEB = [];
	var listShareLendingMember = [];
	var listAccountxAccount = [];
	var listPolicyAdoption = [];
	var listGracePeriod = [];
	var creditAccount = {};
	var creditAccountDetail = {};
	var creditCard = {};
	var mortgageLoan = {};
	var projectFinance = {};
	var fXLoan = {};
	var	listInterestPlan = [];
	
	var permRunGraph = [];
	var numPage = 1;
	var data_type = 'CreditAccount';
	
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
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateFXLoan').datetimepicker({format: 'DD/MM/YYYY',});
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
				url: "../creditaccount/fxl/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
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
					
					if(perm_CAC == 'F' || perm_CACD == 'F' || perm_CC == 'F' || perm_MGL == 'F' || perm_PJF == 'F' || 
					perm_FXL == 'F' ){
						document.getElementById("btn-save").disabled = false;

					}else{
						document.getElementById("btn-save").disabled = true;

					}
					
					if(perm_CAC != 'F'){
						var element = document.getElementById("perm_CAC");
						element.classList.add("click-disabled");
					}
					if(perm_CACD != 'F'){
						var element = document.getElementById("perm_CACD");
						element.classList.add("click-disabled");
					}
					if(perm_CC != 'F'){
						var element = document.getElementById("perm_CC");
						element.classList.add("click-disabled");
					}
					if(perm_MGL != 'F'){
						var element = document.getElementById("perm_MGL");
						element.classList.add("click-disabled");
					}
					if(perm_PJF != 'F'){
						var element = document.getElementById("perm_PJF");
						element.classList.add("click-disabled");
					}
					if(perm_FXL != 'F'){
						var element = document.getElementById("perm_FXL");
						element.classList.add("click-disabled");
					}
					if(perm_SHM != 'F'){
						var element = document.getElementById("perm_SHM");
						element.classList.add("click-disabled");
					}
					if(perm_ACXAC != 'F'){
						var element = document.getElementById("perm_ACXAC");
						element.classList.add("click-disabled");
					}
					if(perm_PLC != 'F'){
						var element = document.getElementById("perm_PLC");
						element.classList.add("click-disabled");
					}
					if(perm_GRPD != 'F'){
						var element = document.getElementById("perm_GRPD");
						element.classList.add("click-disabled");
					}
					if(res.permAdd == true){
						document.getElementById("btn_addFXLoan").disabled = false;
					}else{
						document.getElementById("btn_addFXLoan").disabled = true;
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
					
					
					//2022.02.23 
/*					rdt020 = classification.rdt020;
										
					str020 = '<option value="">--Select Option--</option>';
			        rdt020.forEach(obj020 => {str020 += '<option value="'+obj020.cls_code+'">'+obj020.cls_code+' - '+obj020.description+'</option>';});
			        document.getElementById("search_project_country").innerHTML= str020;
					
			        $("#search_project_country").val('').change();*/


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_account_id').text(); 
			$('#search_primary_counterparty_id').text(); 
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
	
/*				rdt020 = classification.rdt020;
				rdt022 = classification.rdt022;*/

				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.account_id = $("#search_account_id").val() || '';
					configData.primary_counterparty_id = $("#search_primary_counterparty_id").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../creditaccount/fxl/search',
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
								strHtml += '<td><span>' + data[i].primary_counterparty_id + '</span></td>';
								strHtml += '<td>' + data[i].display_name_rdt + '</td>';	
								strHtml += '<td>' + data[i].first_disbursement_date + '</td>';

/*								var project_country_obj = rdt020.find(obj => obj.cls_code == data[i].project_country);
								if (project_country_obj) {
									strHtml += '<td>' + project_country_obj.cls_code + " - " + project_country_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].project_country + '</td>';
								}	*/
																	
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
				"order": [[ 2, "asc" ],[ 3, "asc" ],[ 5, "asc" ]],
				"columnDefs" : [
					{ width: 10, targets: 0 },
		            { width: 60, targets: 1 },
		            { width: 100, targets: 2 },
		            { width: 250, targets: 3 },
		            { width: 250, targets: 4 },
		            { width: 200, targets: 5 },
		            { width: 20, targets: 5 },
		        ],"fixedColumns": true,"pageLength": paginationMax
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
			creditAccount = {};
			creditAccountDetail = {};
			creditCard = {};
			mortgageLoan = {};
			projectFinance = {};
			fXLoan = obj;			
			listShareLendingMember = [];
			listAccountxAccount = [];
			listPolicyAdoption = [];
			listGracePeriod = [];
			listInterestPlan = [];
			listCounterparty_WEB = [];
			
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			//CAC						
			rdt020 = classification.rdt020;
			rdt040 = classification.rdt040;
			rdt055 = classification.rdt055;
			rdt057 = classification.rdt057;
			rdt058 = classification.rdt058;
			rdtCAC17 = classification.rdtCAC17;		
			rdtCAC26 = classification.rdtCAC26;	
			rdtCAC27 = classification.rdtCAC27;
			//CACD
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt048 = classification.rdt048;
			rdt029 = classification.rdt029;
			rdt015 = classification.rdt015;
			rdtCACD11 = classification.rdtCACD11;
			rdtCACD12 = classification.rdtCACD12;
			rdtCACD13 = classification.rdtCACD13;
			rdtCACD14 = classification.rdtCACD14;
			rdtCACD15 = classification.rdtCACD15;
			rdtCACD16 = classification.rdtCACD16;
			rdtCACD17 = classification.rdtCACD17;
			//CC
			rdt016 = classification.rdt016;
			//MGL
			rdtMGL07 = classification.rdtMGL07;
			//PJF
			/*rdt015 = classification.rdt015;*/	
			rdt022 = classification.rdt022;
			//FXL																																					
			rdt001 = classification.rdt001;
			rdtFXL09 = classification.rdtFXL09;
			rdtFXL10 = classification.rdtFXL10;			
			//SHM
			rdtSHM05 = classification.rdtSHM05;
			//ACXAC			
			rdt002 = classification.rdt002;
			//PLC
			rdt047 = classification.rdt047;
			//GRPD
			rdt033 = classification.rdt033;
			rdtGRPD08 = classification.rdtGRPD08;
			//other
			rdt036 = classification.rdt036;	
			rdtINTP11 = classification.rdtINTP11;	
			rdtINTP14 = classification.rdtINTP14;
			rdtINTP15 = classification.rdtINTP15;
					
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_account_id").innerHTML = '<span>'+obj.account_id+'</span>';
			
			var accd_scheme_obj = rdt001.find(eml => eml.cls_code == obj.accd_scheme);
			if (accd_scheme_obj) {
				document.getElementById("txt_accd_scheme").innerHTML = accd_scheme_obj.cls_code + " - " + accd_scheme_obj.description;
			} else {
				document.getElementById("txt_accd_scheme").innerHTML = obj.accd_scheme;
			};	
					
			document.getElementById("txt_loan_put_option_exercise_date").innerHTML = '<span>'+obj.loan_put_option_exercise_date+'</span>';
			document.getElementById("txt_loan_put_option_amount_in_original_currency").innerHTML = '<span>'+obj.loan_put_option_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';				
			document.getElementById("txt_loan_call_option_exercise_date").innerHTML = '<span>'+obj.loan_call_option_exercise_date+'</span>';	
			document.getElementById("txt_loan_call_option_amount_in_original_currency").innerHTML = '<span>'+obj.loan_call_option_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';	

			var put_option_whole_or_partial_flag_obj = rdtFXL09.find(eml => eml.cls_code == obj.put_option_whole_or_partial_flag);
			if (put_option_whole_or_partial_flag_obj) {
				document.getElementById("txt_put_option_whole_or_partial_flag").innerHTML = put_option_whole_or_partial_flag_obj.cls_code + " - " + put_option_whole_or_partial_flag_obj.description;
			} else {
				document.getElementById("txt_put_option_whole_or_partial_flag").innerHTML = obj.put_option_whole_or_partial_flag;
			};	
			
			var call_option_whole_or_partial_flag_obj = rdtFXL10.find(eml => eml.cls_code == obj.call_option_whole_or_partial_flag);
			if (call_option_whole_or_partial_flag_obj) {
				document.getElementById("txt_call_option_whole_or_partial_flag").innerHTML = call_option_whole_or_partial_flag_obj.cls_code + " - " + call_option_whole_or_partial_flag_obj.description;
			} else {
				document.getElementById("txt_call_option_whole_or_partial_flag").innerHTML = obj.call_option_whole_or_partial_flag;
			};			
			
			document.getElementById("txt_number_of_disbursement").innerHTML = '<span>'+obj.number_of_disbursement+'</span>';	
			document.getElementById("txt_first_disbursement_date").innerHTML = '<span>'+obj.first_disbursement_date+'</span>';	
			document.getElementById("txt_first_payment_date").innerHTML = '<span>'+obj.first_payment_date+'</span>';			
			document.getElementById("txt_primary_counterparty_id").innerHTML = '<span>'+obj.primary_counterparty_id+'</span>';				
			
									
			//$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Account ID : '+ obj.account_id + ' '+ obj.display_name_rdt;
			

			
				var data = {};
				data.account_id = obj.account_id;
				data.data_date = obj.data_date;					
				data.pcs_dte = obj.pcs_dte;
				data.freq = obj.freq;
				data.dept_code = obj.dept_code;
				$.ajax({
					url: '../creditaccount/fxl/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						
						creditAccount = res.creditAccount;
						creditAccountDetail = res.creditAccountDetail;
						creditCard = res.creditCard;
						mortgageLoan = res.mortgageLoan;
						projectFinance = res.projectFinance;
						fXLoan = res.fXLoan;
						listShareLendingMember = res.listShareLendingMember;
						listAccountxAccount = res.listAccountxAccount;
						listPolicyAdoption = res.listPolicyAdoption;
						listGracePeriod = res.listGracePeriod;
						listInterestPlan = res.listInterestPlan;
						
						strINTP11 = '<option value="">--Select Option--</option>';
						rdtINTP11.forEach(obj => {strINTP11 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
						strINTP14 = '<option value="">--Select Option--</option>';
						rdtINTP14.forEach(obj => {strINTP14 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});																					
						
						strINTP15 = '<option value="">--Select Option--</option>';
						rdtINTP15.forEach(obj => {strINTP15 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});																					
													
						if(res.permUpdate == true){
							document.getElementById("btn_editFXLoan").disabled = false;		
							if(res.lockState == true){
								document.getElementById("btn_editFXLoan").disabled = true;
							}else{
								document.getElementById("btn_editFXLoan").disabled = false;
							}	
						}else{							
							document.getElementById("btn_editFXLoan").disabled = true;							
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
			data.id = obj.account_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "FX_Loan";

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
				url: "../creditaccount/fxl/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"FXL");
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