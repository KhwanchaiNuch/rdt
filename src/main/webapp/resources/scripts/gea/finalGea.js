
	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var str020 = '';var str010 = '';var str011 = '';var str017 = '';var str018 = '';var strAPPS_09 = '';
	var str003 = '';var str013 = '';var str036 = '';var str034 = '';var str040 = ''; 
	var strGE_06 = '';var rdtGE_06 = '';var strGEA_07 = '';var rdtGEA_07 = {};
	var strCL_10 = '';var strCL_11 = '';
	var listCreditAccount = [];
	var listCounterpartyEntity = [];
	var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/
	var permRunGraph = [];
	var numPage = 1;

	var guaranteeorEndorsementamount = {};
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
			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../creditline/gea/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCreditLineGea").disabled = false;
					}else{
						document.getElementById("btn_addCreditLineGea").disabled = true;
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
					
					/*strHtml = '';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
				    document.getElementById("dept_code").innerHTML = strHtml;*/
					
	
					//rdt040 = classification.rdt040;
										
					//str040 = '<option value="">--Select Option--</option>';
			        //rdt040.forEach(obj040 => {str040 += '<option value="'+obj040.cls_code+'">'+obj040.cls_code+' - '+obj040.description+'</option>';});
			        //document.getElementById("search_loan_and_contingent_type").innerHTML= str040;
					
			        //$("#search_loan_and_contingent_type").val('').change();  


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			//$('#search_credit_line_id').text(); 
			$('#search_pledge_or_endorsement_id').text(); 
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
				rdt034 = classification.rdt034;
				//rdtAPP_17 = classification.rdtAPP_17;
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					//configData.credit_line_id = $("#search_credit_line_id").val() || '';
					configData.pledge_or_endorsement_id = $("#search_pledge_or_endorsement_id").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
					
					configData.guarantor_or_endorser_group_id = $("#search_guarantor_or_endorser_group_id").val() || '';
					
				
	
				$.ajax({
					url: '../creditline/gea/search',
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
								strHtml += '<td><span>' + data[i].pledge_or_endorsement_id + '</span></td>';
								strHtml += '<td><span>' + data[i].guarantor_or_endorser_group_id + '</span></td>';
								var guarantee_and_endorsement_type_obj = rdt034.find(obj => obj.cls_code == data[i].guarantee_and_endorsement_type);
								if (guarantee_and_endorsement_type_obj) {
                                  strHtml += '<td>' + guarantee_and_endorsement_type_obj.cls_code + " - " + guarantee_and_endorsement_type_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].guarantee_and_endorsement_type + '</td>';
                                }

                                strHtml += '<td align ="right">' +  data[i].guarantee_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
								
								//strHtml += '<td><span>' + data[i].pledge_valuation_id + '</span></td>';
								//strHtml += '<td align ="right">' +  data[i].mortgage_or_pledge_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
								  
								//var loan_and_contingent_type_obj = rdt040.find(obj => obj.cls_code == data[i].loan_and_contingent_type);
								//if (loan_and_contingent_type_obj) {
                                //  strHtml += '<td>' + loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description + '</td>';
								//} else{
                                //  strHtml += '<td>' + data[i].loan_and_contingent_type + '</td>';
								//} 
								
								//strHtml += '<td align ="right">' +  data[i].credit_line_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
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
				"order": [[ 2, "asc" ],[ 3, "asc" ],[ 4, "asc" ] ],
				"columnDefs" : [
					{ width: 40, targets: 0 },
		            { width: 70, targets: 1 }
		        ],"pageLength": paginationMax
			});
			
			$(document).ready(function () {
			    $("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});

			});
	
		
			setTimeout(function() { 
				$("#loadingModal").modal("hide");
				$("#loadingModal").removeClass("in");
				$(".modal-backdrop").remove();
				$("#loadingModal").hide();
			 }, 1000);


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
			finalguaranteeorEndorsementamount = obj;
			//CreditAccount = obj;
			//listCounterpartyXId = [];
			//listCounterpartyEntity = [];
			//listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			//rdtCL_10 = classification.rdtCL_10;
			//rdtCL_11 = classification.rdtCL_11;
			rdtGEA_07 = classification.rdtGEA_07
			//rdtINTP_14 = classification.rdtINTP_14
			rdt034 = classification.rdt034;
			//rdt018 = classification.rdt018;			
			//rdt040 = classification.rdt040;
			//rdt057 = classification.rdt057;
			//rdt058 = classification.rdt058;
			//rdtAPPS_09 = classification.rdtAPPS_09;

			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date; 
            //document.getElementById("txt_credit_line_id").innerHTML = '<span>'+obj.credit_line_id+'</span>'; 
            document.getElementById("txt_pledge_or_endorsement_id").innerHTML = '<span>'+obj.pledge_or_endorsement_id+'</span>'; 
            document.getElementById("txt_guarantor_or_endorser_group_id").innerHTML = '<span>'+obj.guarantor_or_endorser_group_id+'</span>'; 
            var guarantee_and_endorsement_type_obj = rdt034.find(eml => eml.cls_code == obj.guarantee_and_endorsement_type);
			if (guarantee_and_endorsement_type_obj) {
				document.getElementById("txt_guarantee_and_endorsement_type").innerHTML = guarantee_and_endorsement_type_obj.cls_code + " - " + guarantee_and_endorsement_type_obj.description;
			} else {
				document.getElementById("txt_guarantee_and_endorsement_type").innerHTML = obj.guarantee_and_endorsement_type;
			} 

            document.getElementById("txt_guarantee_amount_in_baht").innerHTML = '<span>'+obj.guarantee_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            
            //document.getElementById("txt_claim_flag").innerHTML = '<span>'+obj.claim_flag+'</span>'; 
            var claim_flag_obj = rdtGEA_07.find(eml => eml.cls_code == obj.claim_flag);
			if (claim_flag_obj) {
				document.getElementById("txt_claim_flag").innerHTML = claim_flag_obj.cls_code + " - " + claim_flag_obj.description;
			} else {
				document.getElementById("txt_claim_flag").innerHTML = obj.claim_flag;
			}             
 

            //var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == obj.loan_and_contingent_type);
			//if (loan_and_contingent_type_obj) {
			//	document.getElementById("txt_loan_and_contingent_type").innerHTML = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
			//} else {
			//	document.getElementById("txt_loan_and_contingent_type").innerHTML = obj.loan_and_contingent_type;
			//}   
		    //document.getElementById("txt_original_loan_and_contingent_type").innerHTML = '<span>'+obj.original_loan_and_contingent_type+'</span>'; 

			//document.getElementById("txt_interest_calculation").innerHTML = '<span>'+obj.payment_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
	
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';
			document.getElementById("data-title").innerHTML = 'Pledge or Endorsement ID : '+ obj.pledge_or_endorsement_id + ' '+ obj.display_name_rdt;
						
			guaranteeorEndorsementamount = {};	
								
				var data = {};
				data.pledge_or_endorsement_id = obj.pledge_or_endorsement_id;
				data.guarantor_or_endorser_group_id = obj.guarantor_or_endorser_group_id;
				//data.pcs_dte = obj.pcs_dte;
				data.OBJID = obj.OBJID;
				data.data_date = obj.data_date;
				data.dept_code = obj.dept_code;
				data.freq = obj.freq;
				$.ajax({
					url: '../creditline/gea/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						guaranteeorEndorsementamount = res.guaranteeorEndorsementamount;
						if(res.permUpdate == true){
							document.getElementById("btn_editCreditLineGea").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editCreditLineGea").disabled = true;
							}else{
								document.getElementById("btn_editCreditLineGea").disabled = false;
							}
			
						}else{
							
							document.getElementById("btn_editCreditLineGea").disabled = true;
							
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
			data.id = obj.pledge_or_endorsement_id+'|'+obj.guarantor_or_endorser_group_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Guarantee_or_Endorsement_Amount";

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
				url: "../creditline/gea/getList?ds=",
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