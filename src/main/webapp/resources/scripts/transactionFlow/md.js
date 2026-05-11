var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str042 = '';var str060 = '';var str020 = '';var str032 = '';var str015 = '';var str051 = '';var str038 = '';
var str030 = '';var str057 = '';var str037 = '';var str041 = '';var str053 = '';var str009 = '';var str031 = '';

var rdt042 = {};var rdt060 = {};var rdt020 = {};var rdt032 = {};var rdt015 = {};var rdt051 = {};var rdt038 = {};
var rdt030 = {};var rdt057 = {};var rdt037 = {};var rdt041 = {};var rdt053 = {};var rdt009 = {};var rdt031 = {};
var permRunGraph = [];
var numPage = 1;


var transactionFlow = {};
var finaltransactionFlow = {};

var listRelatedLoanorInvestment = [];
var listBOTReferenceDocument = [];
var listRelatedDepositAccount = [];

var mmode = '';
var PrgMode = 'MANAGEMENT'; 
var objDetail = null;
//MD_RDT_Credit_Account
		//MD_RDT_Credit_Account_Detail
		//MD_RDT_Credit_Card
		//MD_RDT_Mortgage_Loan
		//MD_RDT_FX_Loan
		
		//MD_RDT_Share_Lending_Member
		//MD_RDT_Account_x_Account
		//MD_RDT_Policy_Adoption
		//MD_RDT_Grace_Period

var page = function() {
	

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			
		
			page.loadContent();

		},loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../crd/transactionflow/getList?ds=",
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
					
					rdt042 = classification.rdt042;
					str042 = '<option value="">--Select Option--</option>';
					rdt042.forEach(obj => {str042 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
					document.getElementById("search_movement_type").innerHTML= str042; $('#search_movement_type').select2();

					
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
			
			var counterparty_id = $("#search_counterparty_id").val() || '';

			
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			$( "#search_data_date" ).removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			rdt020 = classification.rdt020;
			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.transaction_id = $("#search_transaction_id").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.movement_type = $("#search_movement_type").val() || '';
			

			$.ajax({
				url: '/rdt/maintenance/crd/transactionflow/search',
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
							var obj = JSON.stringify(data[i]);
							
							var newObj = {};
							newObj.transaction_id = data[i].transaction_id;
							newObj.data_date = data[i].data_date;
							newObj.dept_code = data[i].dept_code;
							newObj.OBJID = data[i].OBJID; 
							newObj.counterparty_name = data[i].counterparty_name.replace("'", "-"); ; 
			
							strHtml += "<tr ondblclick='page.view(" + JSON.stringify(newObj) + ")'>";
								strHtml += '<td>';
					
								strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								if(data[i].permAdd == "true"){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								}else{
									strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

								}
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
								strHtml += '<td>' + data[i].transaction_id + '</td>';
								strHtml += '<td>' + data[i].account_id + '</td>';
							
								
								var movement_type = data[i].movement_type;
								var movement_type_obj = rdt042.find(eml => eml.cls_code == data[i].movement_type);
								if(movement_type_obj){movement_type = movement_type_obj.cls_code + " - " + movement_type_obj.description;}
								strHtml += '<td>' + movement_type + '</td>';
								
								var currency = data[i].currency;
								var currency_obj = rdt020.find(eml => eml.cls_code == data[i].currency);
								if(currency_obj){currency = currency_obj.cls_code + " - " + currency_obj.description;}
								strHtml += '<td>' + currency + '</td>';
								
								strHtml += '<td style="text-align: right;">' + toCurrency(data[i].transaction_amount_in_original_currency) + '</td>';
								strHtml += '<td>' + data[i].counterparty_name + '</td>';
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
				"columnDefs" : [
					{ width: 40, targets: 0 },
		            { width: 70, targets: 1 },
					{ width: 140, targets: 2 },
					{ width: 140, targets: 3 },
					{ width: 140, targets: 4 },
					{ width: 140, targets: 5 }
		        ],"pageLength": paginationMax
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
			objDetail = obj;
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
			finaltransactionFlow = {};

			listRelatedLoanorInvestment = [];
			listBOTReferenceDocument = [];
			listRelatedDepositAccount = [];
			
			var counterparty_name = obj.counterparty_name.replace("-", "'"); ; 
			
			var data = {};
			data.transaction_id = obj.transaction_id;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID; 
			
			$.ajax({
					url: '/rdt/maintenance/crd/transactionflow/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail : ",res);
						transactionFlow = res.transactionFlow;
						finaltransactionFlow = res.finaltransactionFlow;
					
						listRelatedLoanorInvestment = res.listRelatedLoanorInvestment;
						listBOTReferenceDocument = res.listBOTReferenceDocument;
						listRelatedDepositAccount = res.listRelatedDepositAccount;

						/*################history#####################*/
						var history = res.history;
						var strHtml = '';
						
						if(history.length > 0){
							history.forEach(element => {
								var obj = JSON.stringify(element);
							    strHtml += "<li class='nav-item'><a  class='av-link' onclick='pageHistory.showHistory("+obj+");'> <i class='nav-link-icon lnr-inbox'></i><span>&nbsp;version "+element.value+"</span></a></li>";
							});
							document.getElementById("listHistory").innerHTML = strHtml;
							document.getElementById("btn_history").disabled = false;
						}else{
							document.getElementById("listHistory").innerHTML = "";
							document.getElementById("btn_history").disabled = true;
						}

						
						if(res.permUpdate == true){
							document.getElementById("btn_edit").disabled = false;
						}else{
						
							document.getElementById("btn_edit").disabled = true;
						}
						
						
						document.getElementById("txt_cre_dte_tme").innerHTML = transactionFlow.cre_dte_tme;
						document.getElementById("txt_upd_dte_tme").innerHTML = transactionFlow.upd_dte_tme;
						document.getElementById("txt_user_id").innerHTML = transactionFlow.user_id;
						document.getElementById("txt_dept_code").innerHTML = transactionFlow.dept_code;
						document.getElementById("txt_sys_id").innerHTML = transactionFlow.sys_id;
						
						document.getElementById("data-title").innerHTML = 'Transaction Id Refer : '+ transactionFlow.transaction_id +' ' + counterparty_name;

						document.getElementById("txt_data_date").innerHTML = transactionFlow.data_date;
						document.getElementById("txt_transaction_id").innerHTML = transactionFlow.transaction_id;
						document.getElementById("txt_account_id").innerHTML = transactionFlow.account_id;
					/*	document.getElementById("txt_movement_type").innerHTML = transactionFlow.movement_type;*/
						var obj = rdt042.find(eml => eml.cls_code == transactionFlow.movement_type);
						if (obj) {
							document.getElementById("txt_movement_type").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_movement_type").innerHTML = transactionFlow.movement_type;
						}
						/*document.getElementById("txt_transaction_purpose").innerHTML = transactionFlow.transaction_purpose;*/
						var obj = rdt060.find(eml => eml.cls_code == transactionFlow.transaction_purpose);
						if (obj) {
							document.getElementById("txt_transaction_purpose").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_transaction_purpose").innerHTML = transactionFlow.transaction_purpose;
						}
						document.getElementById("txt_other_transaction_purpose_description").innerHTML = transactionFlow.other_transaction_purpose_description;
						document.getElementById("txt_installment_number").innerHTML = transactionFlow.installment_number;
						/*document.getElementById("txt_currency").innerHTML = transactionFlow.currency*/;
						var obj = rdt020.find(eml => eml.cls_code == transactionFlow.currency);
						if (obj) {
							document.getElementById("txt_currency").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_currency").innerHTML = transactionFlow.currency;
						}
						document.getElementById("txt_transaction_amount_in_original_currency").innerHTML = transactionFlow.transaction_amount_in_original_currency;
						/*document.getElementById("txt_from_or_to_transaction_type").innerHTML = transactionFlow.from_or_to_transaction_type;*/
						var obj = rdt032.find(eml => eml.cls_code == transactionFlow.from_or_to_transaction_type);
						if (obj) {
							document.getElementById("txt_from_or_to_transaction_type").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_from_or_to_transaction_type").innerHTML = transactionFlow.from_or_to_transaction_type;
						}
						document.getElementById("txt_beneficiary_or_sender_name").innerHTML = transactionFlow.beneficiary_or_sender_name;
						/*document.getElementById("txt_country_of_beneficiary_or_sender").innerHTML = transactionFlow.country_of_beneficiary_or_sender;*/
						var obj = rdt015.find(eml => eml.cls_code == transactionFlow.country_of_beneficiary_or_sender);
						if (obj) {
							document.getElementById("txt_country_of_beneficiary_or_sender").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_country_of_beneficiary_or_sender").innerHTML = transactionFlow.country_of_beneficiary_or_sender;
						}
						/*document.getElementById("txt_relationship_with_beneficiary_or_sender").innerHTML = transactionFlow.relationship_with_beneficiary_or_sender;*/
						var obj = rdt051.find(eml => eml.cls_code == transactionFlow.relationship_with_beneficiary_or_sender);
						if (obj) {
							document.getElementById("txt_relationship_with_beneficiary_or_sender").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_relationship_with_beneficiary_or_sender").innerHTML = transactionFlow.relationship_with_beneficiary_or_sender;
						}
						document.getElementById("txt_underlying_owner_name").innerHTML = transactionFlow.underlying_owner_name;
						
						if (listRelatedLoanorInvestment.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listRelatedLoanorInvestment.length; i++) {
								var investment_type = listRelatedLoanorInvestment[i].investment_type;
								var investment_type_obj = rdt038.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].investment_type);
								if (investment_type_obj) {
									investment_type = investment_type_obj.cls_code + " - " + investment_type_obj.description;
								} 
								
								var financial_market_instrument_type = listRelatedLoanorInvestment[i].financial_market_instrument_type;
								var financial_market_instrument_type_obj = rdt030.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].financial_market_instrument_type);
								if (financial_market_instrument_type_obj) {
									financial_market_instrument_type = financial_market_instrument_type_obj.cls_code + " - " + financial_market_instrument_type_obj.description;
								} 
								
								var term_range = listRelatedLoanorInvestment[i].term_range;
								var term_range_obj = rdt057.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].term_range);
								if (term_range_obj) {
									term_range = term_range_obj.cls_code + " - " + term_range_obj.description;
								} 
								
								var interest_rate_type = listRelatedLoanorInvestment[i].interest_rate_type;
								var interest_rate_type_obj = rdt037.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].interest_rate_type);
								if (interest_rate_type_obj) {
									interest_rate_type = interest_rate_type_obj.cls_code + " - " + interest_rate_type_obj.description;
								} 
								
								var loan_declaration_type = listRelatedLoanorInvestment[i].loan_declaration_type;
								var lloan_declaration_type_obj = rdt041.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].loan_declaration_type);
								if (lloan_declaration_type_obj) {
									loan_declaration_type = lloan_declaration_type_obj.cls_code + " - " + lloan_declaration_type_obj.description;
								} 
								
								var repayment_due_indicator = listRelatedLoanorInvestment[i].repayment_due_indicator;
								var repayment_due_indicator_obj = rdt053.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].repayment_due_indicator);
								if (repayment_due_indicator_obj) {
									repayment_due_indicator = repayment_due_indicator_obj.cls_code + " - " + repayment_due_indicator_obj.description;
								} 

								strHtml += "<tr>";
								strHtml += '<td>' + listRelatedLoanorInvestment[i].data_date + '</td>';
								strHtml += '<td>' + investment_type + '</td>';
								strHtml += '<td>' + financial_market_instrument_type + '</td>';
								strHtml += '<td>' + term_range + '</td>';
								strHtml += '<td>' + interest_rate_type + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate_margin + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].first_installment_date + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].first_disbursement_date + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].maturity_date + '</td>';
								strHtml += '<td>' + loan_declaration_type + '</td>';
								strHtml += '<td>' + repayment_due_indicator + '</td>';
			
								strHtml += "</tr>";
							}
							document.getElementById("dataTableRelatedLoanorInvestment").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableRelatedLoanorInvestment").innerHTML = '';
						}
						
						if (listBOTReferenceDocument.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listBOTReferenceDocument.length; i++) {
								var bot_document_type = listBOTReferenceDocument[i].bot_document_type;
								var bot_document_type_obj = rdt009.find(eml => eml.cls_code == listBOTReferenceDocument[i].bot_document_type);
								if (bot_document_type_obj) {
									bot_document_type = bot_document_type_obj.cls_code + " - " + bot_document_type_obj.description;
								} 

								strHtml += "<tr>";
								strHtml += '<td>' + listBOTReferenceDocument[i].data_date + '</td>';
								strHtml += '<td>' + bot_document_type + '</td>';
								strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_number + '</td>';
								strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_date + '</td>';
			
								strHtml += "</tr>";
							}
							document.getElementById("dataTableBOTReferenceDocument").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableBOTReferenceDocument").innerHTML = '';
						}
						
						if (listRelatedDepositAccount.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listRelatedDepositAccount.length; i++) {
								var deposit_fi_code = listRelatedDepositAccount[i].deposit_fi_code;
								var deposit_fi_code_obj = rdt031.find(eml => eml.cls_code == listRelatedDepositAccount[i].deposit_fi_code);
								if (deposit_fi_code_obj) {
									deposit_fi_code = deposit_fi_code_obj.cls_code + " - " + deposit_fi_code_obj.description;
								} 

								strHtml += "<tr>";
								strHtml += '<td>' + listRelatedDepositAccount[i].data_date + '</td>';
								strHtml += '<td>' + deposit_fi_code + '</td>';
								strHtml += '<td>' + listRelatedDepositAccount[i].deposit_account_number + '</td>';
			
								strHtml += "</tr>";
							}
							document.getElementById("dataTableRelatedDepositAccount").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableRelatedDepositAccount").innerHTML = '';
						}

						
						document.getElementById("detail").style.display = 'block';
						
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					}
				});
			


			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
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