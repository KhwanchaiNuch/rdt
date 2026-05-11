
	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var str010 = '';var str011 = ''; 
	var str003 = '';var str013 = '';var str036 = '';var str037 = '';var str058 = '';
	var strCL_10 = '';var strCL_11 = '';
	var strAPPS_09 = '';

	var str035 = '';var strCL10 = '';var strCL11 = '';var str018 = '';var str017 = '';var str020 = '';var str040 = '';var str034 = '';
	var strGE06 = '';var str045 = '';
 
	var rdt035 = {};var rdtCL10 = {};var rdtCL11 = {};var rdt018 = {};var rdt017 = {};var rdt020 = {};var rdt040 = {};var rdt034 = {};
	var rdtGE06 = {};var rdt045 = {};

	//var listCreditAccount = [];
	//var listCounterpartyEntity = [];
	//var listCounterparty_WEB = [];
	var permRunGraph = [];
	var numPage = 1;

	var creditLine = {};

	var listCreditLineLoanType = [];
	var listCreditLineProtection = [];
	var listOverrideOrDeviation = [];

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
			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../creditline/cl/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCreditLineCl").disabled = false;
					}else{
						document.getElementById("btn_addCreditLineCl").disabled = true;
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

					
	
					//rdt037 = classification.rdt037;
										
					//str037 = '<option value="">--Select Option--</option>';
			        //rdt037.forEach(obj037 => {str037 += '<option value="'+obj037.cls_code+'">'+obj037.cls_code+' - '+obj037.description+'</option>';});
			        //document.getElementById("search_interest_rate_type").innerHTML= str037;
					
			        //$("#search_interest_rate_type").val('').change();  


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_credit_line_id').text(); 
			$('#search_entity_id').text(); 
			
			
			setTimeout(function() { $('#search_validation_status').select2();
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
	
				//rdt019 = classification.rdt019; 
				rdt020 = classification.rdt020;
				//rdtAPP_17 = classification.rdtAPP_17;
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.credit_line_id = $("#search_credit_line_id").val() || '';
					configData.entity_id = $("#search_entity_id").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
					configData.root_credit_line_id = $("#search_root_credit_line_id").val() || '';
					
				
	
				$.ajax({
					url: '../creditline/cl/search',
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
								data[i].reference_rate_id_mask = textMask(data[i].reference_rate_id);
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
								strHtml += '<td><span>' + data[i].credit_line_id + '</span></td>';
								strHtml += '<td><span>' + data[i].root_credit_line_id + '</span></td>';
								strHtml += '<td><span>' + data[i].credit_line_effective_date + '</span></td>';

								var currency_obj = rdt020.find(obj => obj.cls_code == data[i].currency);
								if (currency_obj) {
                                  strHtml += '<td>' + currency_obj.cls_code + " - " + currency_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].currency + '</td>';
								} 
								
								strHtml += '<td align ="right">' +  data[i].credit_line_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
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
				"order": [[ 2, "asc" ],[ 3, "asc" ],[ 4, "asc" ],[ 5, "asc" ]  ],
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
			
			rdtCL_10 = classification.rdtCL_10;
			rdtCL_11 = classification.rdtCL_11;
			//rdtINTP_11 = classification.rdtINTP_11
			//rdtINTP_14 = classification.rdtINTP_14
			rdt017 = classification.rdt017;
			rdt018 = classification.rdt018;			
			rdt020 = classification.rdt020;
			//rdt057 = classification.rdt057;
			//rdt058 = classification.rdt058;
			//rdtAPPS_09 = classification.rdtAPPS_09;
			creditLine = {};
			listCreditLineLoanType = [];
			listcreditLineProtection = [];
			listOverrideOrDeviation = [];


			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date; 
            document.getElementById("txt_credit_line_id").innerHTML = '<span>'+obj.credit_line_id+'</span>'; 
            document.getElementById("txt_entity_id").innerHTML = '<span>'+obj.entity_id+'</span>'; 
            document.getElementById("txt_parent_credit_line_id").innerHTML = '<span>'+obj.parent_credit_line_id+'</span>'; 
            document.getElementById("txt_root_credit_line_id").innerHTML = '<span>'+obj.root_credit_line_id+'</span>'; 
            document.getElementById("txt_level_number").innerHTML = '<span>'+obj.level_number+'</span>';  
            document.getElementById("txt_credit_line_approval_branch_number").innerHTML = '<span>'+obj.credit_line_approval_branch_number+'</span>';  
            document.getElementById("txt_credit_line_branch_number").innerHTML = '<span>'+obj.credit_line_branch_number+'</span>';  
            var joint_flag_obj = rdtCL_10.find(eml => eml.cls_code == obj.joint_flag);
			if (joint_flag_obj) {
				document.getElementById("txt_joint_flag").innerHTML = joint_flag_obj.cls_code + " - " + joint_flag_obj.description;
			} else {
				document.getElementById("txt_joint_flag").innerHTML = obj.joint_flag;
			}   
            var share_flag_obj = rdtCL_11.find(eml => eml.cls_code == obj.share_flag);
			if (share_flag_obj) {
				document.getElementById("txt_share_flag").innerHTML = share_flag_obj.cls_code + " - " + share_flag_obj.description;
			} else {
				document.getElementById("txt_share_flag").innerHTML = obj.share_flag;
			}	
            var credit_line_revolving_type_obj = rdt018.find(eml => eml.cls_code == obj.credit_line_revolving_type);
			if (credit_line_revolving_type_obj) {
				document.getElementById("txt_credit_line_revolving_type").innerHTML = credit_line_revolving_type_obj.cls_code + " - " + credit_line_revolving_type_obj.description;
			} else {
				document.getElementById("txt_credit_line_revolving_type").innerHTML = obj.credit_line_revolving_type;
			}				                      
            var credit_line_committed_type_obj = rdt017.find(eml => eml.cls_code == obj.credit_line_committed_type);
			if (credit_line_committed_type_obj) {
				document.getElementById("txt_credit_line_committed_type").innerHTML = credit_line_committed_type_obj.cls_code + " - " + credit_line_committed_type_obj.description;
			} else {
				document.getElementById("txt_credit_line_committed_type").innerHTML = obj.credit_line_committed_type;
			}            
            document.getElementById("txt_application_id").innerHTML = '<span>'+obj.application_id+'</span>'; 
            document.getElementById("txt_credit_line_approve_date").innerHTML = '<span>'+obj.credit_line_approve_date+'</span>'; 
            document.getElementById("txt_credit_line_effective_date").innerHTML = '<span>'+obj.credit_line_effective_date+'</span>'; 
            document.getElementById("txt_delegation_level_authority").innerHTML = '<span>'+obj.delegation_level_authority+'</span>'; 
            var currency_obj = rdt020.find(eml => eml.cls_code == obj.currency);
			if (currency_obj) {
				document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
			} else {
				document.getElementById("txt_currency").innerHTML = obj.currency;
			}
            document.getElementById("txt_credit_line_amount_in_original_currency").innerHTML = '<span>'+obj.credit_line_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>'; 
            document.getElementById("txt_availability_period_end_date").innerHTML = '<span>'+obj.availability_period_end_date+'</span>';

  
			//document.getElementById("txt_interest_calculation").innerHTML = '<span>'+obj.payment_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';

                 
  		
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Credit Line ID : '+ obj.credit_line_id + ' '+ obj.display_name_rdt;
			

			
				var data = {};
				data.credit_line_id = obj.credit_line_id;
				data.pcs_dte = obj.pcs_dte;
				data.data_date = obj.data_date;
				data.dept_code = obj.dept_code;
				data.freq = obj.freq;
				$.ajax({
					url: '../creditline/cl/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						
						creditLine = res.creditLine;
						console.log("creditLine : ",res.creditLine);
						listCreditLineLoanType = res.listCreditLineLoanType;
						listCreditLineProtection = res.listCreditLineProtection;
						listOverrideOrDeviation = res.listOverrideOrDeviation;

						if(res.permUpdate == true){
							document.getElementById("btn_editCreditLineCl").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editCreditLineCl").disabled = true;
							}else{
								document.getElementById("btn_editCreditLineCl").disabled = false;
							}
			
						}else{
							
							document.getElementById("btn_editCreditLineCl").disabled = true;
							
						}
						
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					}
				});
			


			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 4500);
		},
		showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};
			data.id = obj.credit_line_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Credit_Line";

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
				url: "../creditline/cl/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"CL");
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