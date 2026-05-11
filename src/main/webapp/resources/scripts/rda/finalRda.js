
	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	//var str020 = '';var str040 = '';var str051 = '';var str057 = '';var str058 = '';var strAPPS_09 = '';
	//var str060 = '';var str032 = '';var str015 = '';var str042 = '';

	var str042 = '';var str060 = '';var str020 = '';var str032 = '';var str015 = '';var str051 = '';var str038 = '';
    var str030 = '';var str057 = '';var str037 = '';var str041 = '';var str053 = '';var str009 = '';var str031 = '';

    var rdt042 = {};var rdt060 = {};var rdt020 = {};var rdt032 = {};var rdt015 = {};var rdt051 = {};var rdt038 = {};
    var rdt030 = {};var rdt057 = {};var rdt037 = {};var rdt041 = {};var rdt053 = {};var rdt009 = {};var rdt031 = {};

	//var listCreditAccount = [];
	//var listCounterpartyEntity = [];
	//var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/
	var permRunGraph = [];
	var numPage = 1;
	
	var transactionFlow = {};
	var finaltransactionFlow = {};

	var listRelatedLoanorInvestment = [];
	var listBOTReferenceDocument = [];
	var listRelatedDepositAccount = [];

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
			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../creditmovement/rda/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCreditMovementRda").disabled = false;
					}else{
						document.getElementById("btn_addCreditMovementRda").disabled = true;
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

					
	
					rdt031 = classification.rdt031;
										
					str031 = '<option value="">--Select Option--</option>';
			        rdt031.forEach(obj031 => {str031 += '<option value="'+obj031.cls_code+'">'+obj031.cls_code+' - '+obj031.description+'</option>';});
			        document.getElementById("search_deposit_fi_code").innerHTML= str031;
					
			        $("#search_deposit_fi_code").val('').change();


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_transaction_id').text(); 
			$('#search_deposit_fi_code').select2(); 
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
				rdt031 = classification.rdt031; 
				//rdtAPP_17 = classification.rdtAPP_17;
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.transaction_id = $("#search_transaction_id").val() || '';
					configData.deposit_fi_code = $("#search_deposit_fi_code").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../creditmovement/rda/search',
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
								data[i].deposit_account_number_mask = textMask(data[i].deposit_account_number);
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
								strHtml += '<td><span>' + data[i].transaction_id + '</span></td>'; 

								var deposit_fi_code_obj = rdt031.find(obj => obj.cls_code == data[i].deposit_fi_code);
								if (deposit_fi_code_obj) {
                                  strHtml += '<td>' + deposit_fi_code_obj.cls_code + " - " + deposit_fi_code_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].deposit_fi_code + '</td>';
								} 

								//strHtml += '<td>  <div data-toggle="tooltip" data-placement="right" title= "'+data[i].deposit_account_number+'">'+textMask(data[i].deposit_account_number)+'</div> </td>';
								var deposit_account_number_masking = replaceAtMask(data[i].deposit_account_number);
								strHtml += '<td>';
								strHtml += '<span type="text" class="dataMask" id="deposit_account_number_'+i+'_masking" >' + deposit_account_number_masking + '</span>';
								strHtml += '<span type="text" class="dataDetail" id="deposit_account_number_'+i+'" style="display: none;" > ' +data[i].deposit_account_number + '</span>';
								strHtml += '</td>';   
								//strHtml += '<td align ="right">' +  data[i].outstanding_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
								 								 
								strHtml += '<td>' + data[i].display_name_rdt + '</td>';
 
								strHtml += '<td>' + data[i].dept_code + '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTable").innerHTML = strHtml;
 
                            $(".dataMask").hover(function(){		
								var id_Mask = this.id
								var id = id_Mask.replace("_masking", "");
								$('#'+id).css("display", "inline-block");
								$('#'+id_Mask).css("display", "none");
							        
							});
							$(".dataDetail").hover(
							  function() {
								var id = this.id;
								var id_Mask = this.id + "_masking";
									
								  	$("#"+id).css("display", "inline-block");
									$("#"+id_Mask).css("display", "none");
							  }, function() {
								var id = this.id;
								var id_Mask = this.id + "_masking";
									$("#"+id).css("display", "none");
									$("#"+id_Mask).css("display", "inline-block");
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
				"order": [[ 2, "asc" ],[ 3, "asc" ]],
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
			var objRow = obj;
			CreditAccount = obj;
			//listCounterpartyXId = [];
			//listCounterpartyEntity = [];
			//listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt042 = classification.rdt042;
			rdt060 = classification.rdt060;
			rdt020 = classification.rdt020;
			rdt032 = classification.rdt032;
			rdt015 = classification.rdt015;
			rdt051 = classification.rdt051;
			rdt038 = classification.rdt038;
			rdt030 = classification.rdt030;
			rdt057 = classification.rdt057;
			rdt037 = classification.rdt037;
			rdt041 = classification.rdt041;
			rdt053 = classification.rdt053;
			rdt009 = classification.rdt009;
			rdt031 = classification.rdt031;

			transactionFlow = {};

			listRelatedLoanorInvestment = [];
			listBOTReferenceDocument = [];
			listRelatedDepositAccount = [];
			
			
			var data = {};
			data.transaction_id = obj.transaction_id;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;


			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_transaction_id").innerHTML = '<span>'+obj.transaction_id+'</span>';

			var deposit_fi_code_obj = rdt031.find(eml => eml.cls_code == obj.deposit_fi_code);
			if (deposit_fi_code_obj) {
				document.getElementById("txt_deposit_fi_code").innerHTML = deposit_fi_code_obj.cls_code + " - " + deposit_fi_code_obj.description;
			} else {
				document.getElementById("txt_deposit_fi_code").innerHTML = obj.deposit_fi_code;
			}	
 			//document.getElementById("txt_deposit_account_number").innerHTML = '<span> <div data-toggle="tooltip" data-placement="right" title= "'+obj.deposit_account_number+'">'+textMask(obj.deposit_account_number)+'</div> </span>';  
		 
		    var deposit_account_number_masking = replaceAtMask(obj.deposit_account_number);
			document.getElementById("txt_deposit_account_number_masking").innerHTML = deposit_account_number_masking;
			document.getElementById("txt_deposit_account_number").innerHTML = obj.deposit_account_number;

  		
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Transaction ID : '+ obj.transaction_id + ' '+ obj.display_name_rdt;
			

			
				var data = {};
				data.transaction_id = obj.transaction_id;
				data.pcs_dte = obj.pcs_dte;
				data.dept_code = obj.dept_code;
				data.data_date = obj.data_date;
				data.freq = obj.freq;
				$.ajax({
					url: '../creditmovement/rda/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						transactionFlow = res.transactionFlow;
					
						listRelatedLoanorInvestment = res.listRelatedLoanorInvestment;
						listBOTReferenceDocument = res.listBOTReferenceDocument;
						listRelatedDepositAccount = res.listRelatedDepositAccount;

						if(res.permUpdate == true){
							document.getElementById("btn_editCreditMovementRda").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editCreditMovementRda").disabled = true;
							}else{
								document.getElementById("btn_editCreditMovementRda").disabled = false;
							}
			
						}else{
							
							document.getElementById("btn_editCreditMovementRda").disabled = true;
							
						}
						
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					}
				});
			


			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 2500);
		},
		showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};
			data.id = obj.transaction_id+'|'+obj.deposit_fi_code+'|'+obj.deposit_account_number;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Related_Deposit_Account";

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
				url: "../creditmovement/rda/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"RDA");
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