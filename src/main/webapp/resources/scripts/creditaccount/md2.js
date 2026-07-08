var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str001 = '';var str002 = '';var str005 = '';var str010 = '';var str015 = '';var str016 = '';var str020 = '';var str022 = '';
var str029 = '';var str033 = '';var str036 = '';var str040 = '';var str047 = '';var str048 = '';var str055 = '';var str057 = '';
var str058 = '';var strCACD11 = '';var strCACD12 = '';var strCACD13 = '';var strCACD14 = '';var strCACD15 = '';var strCACD16 = '';var strCACD17 = '';
var strCAC17 = ''; var strCAC26 = '';var strCAC27 = ''; var strMGL07 = '';var strFXL09 = '';var strFXL10 = '';var strSHM05 = ''; var strGRPD08 = '';
var strINTP11 = ''; var strINTP14 = ''; var strINTP15 = '';

var rdt001 = {};var rdt002 = {};var rdt005 = {};var rdt010 = {};var rdt015 = {};var rdt016 = {};var rdt020 = {};var rdt022 = {};
var rdt029 = {};var rdt033 = {};var rdt036 = {};var rdt040 = {};var rdt047 = {};var rdt048 = {};var rdt055 = {};var rdt057 = {};
var rdt058 = {};var rdtCACD11 = {};var rdtCACD12 = {};var rdtCACD13 = {};var rdtCACD14 = {};var rdtCACD15 = {};var rdtCACD16 = {};var rdtCACD17 = {};
var rdtCAC17 = {}; var rdtCAC26 = {};var rdtCAC27 = {}; var rdtMGL07 = {};var rdtFXL09 = {};var rdtFXL10 = {};var rdtSHM05 = {};var rdtGRPD08 = {};
var rdtINTP11 = {};var rdtINTP14 = {}; var rdtINTP15 = {};
var permRunGraph = [];
var numPage = 1;

var listShareLendingMember = [];
var listAccountxAccount = [];
var listPolicyAdoption = [];
var listGracePeriod = [];
var listInterestPlan = [];
var creditAccount = {};
var creditAccountDetail = {};
var creditCard = {};
var mortgageLoan = {};
var projectFinance = {};
var fXLoan = {};


var PrgMode = 'MANAGEMENT'; 
var objDetail = null;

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

//MD_RDT_Credit_Account
		//MD_RDT_Credit_Account_Detail
		//MD_RDT_Credit_Card
		//MD_RDT_Mortgage_Loan
		//MD_RDT_FX_Loan
		
		//MD_RDT_Share_Lending_Member
		//MD_RDT_Account_x_Account
		//MD_RDT_Policy_Adoption
		//MD_RDT_Grace_Period
var LKFieldsConfig = [];
var LKFieldsConfigCACD = [];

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
			_showLoading();
	
			$.ajax({
				url: "../crd/creditaccount/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					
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
					
					LKFieldsConfig = res.lkFieldsConfig;
					LKFieldsConfigCACD = res.lkFieldsConfigCACD;

					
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
					
					
					
					if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';
							strHtml += '<span id="">' + creditAccount[LKFieldsConfig[i].fields_name] + '</span>';
							strHtml += '</div>';
							strHtml += '</div>';
							strHtml += '</div>';
						}
						document.getElementById("viewLKFieldsConfig").innerHTML = strHtml;

						strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += ' <div class="col-sm-7 col-form-label">';
								strHtml += ' <div class="input-group date" id="reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-target-input="nearest">';
								strHtml += ' <input type="text"';
								strHtml += ' class="form-control datetimepicker-input form-control-sm"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '" id="' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' name="data_date" />';
								strHtml += ' <div class="input-group-append"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-toggle="datetimepicker">';
								strHtml += ' <div class="input-group-text">';
								strHtml += ' <i class="fa fa-calendar"></i>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
								//$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

								
							}else{
							
							
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += '<div class="col-sm-7 col-form-label">';
								strHtml += '<input type="text" class="form-control  form-control-sm" id="' + LKFieldsConfig[i].fields_name + '">';
								strHtml += '</div>';
								strHtml += '</div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;

							}
							
						}
						document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
							for (var i = 0; i < LKFieldsConfig.length; i++) {
								if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
									$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
								}
							}

							// FIX #2: set ค่ากลับให้ edit fields จาก window.creditAccount
							for (var __si = 0; __si < LKFieldsConfig.length; __si++) {
								var __sfn = LKFieldsConfig[__si].fields_name;
								if (window.creditAccount && window.creditAccount[__sfn] !== undefined && window.creditAccount[__sfn] !== null && window.creditAccount[__sfn] !== '') {
									$("#" + __sfn).val(window.creditAccount[__sfn]);
								}
							}

					}else{
						document.getElementById("viewLKFieldsConfig").innerHTML = "";
						document.getElementById("editLKFieldsConfig").innerHTML = "";
					}

					if (LKFieldsConfigCACD.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';
							if(creditAccountDetail[LKFieldsConfigCACD[i].fields_name] != null && creditAccountDetail[LKFieldsConfigCACD[i].fields_name] != ''){
								strHtml += '<span id="">' + creditAccountDetail[LKFieldsConfigCACD[i].fields_name] + '</span>';

							}
							strHtml += '</div>';
							strHtml += '</div>';
							strHtml += '</div>';
						}
						document.getElementById("viewLKFieldsConfigCACD").innerHTML = strHtml;

						strHtml = "";
						for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
							
							if(LKFieldsConfigCACD[i].display_name_type.toUpperCase() == 'DATE'){
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
								strHtml += ' <div class="col-sm-7 col-form-label">';
								strHtml += ' <div class="input-group date" id="reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
								strHtml += ' data-target-input="nearest">';
								strHtml += ' <input type="text"';
								strHtml += ' class="form-control datetimepicker-input form-control-sm"';
								strHtml += ' data-target="#reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '" id="credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
								strHtml += ' name="data_date" />';
								strHtml += ' <div class="input-group-append"';
								strHtml += ' data-target="#reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
								strHtml += ' data-toggle="datetimepicker">';
								strHtml += ' <div class="input-group-text">';
								strHtml += ' <i class="fa fa-calendar"></i>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;
								//$('#reservationdate_credit_account_detail_'+ LKFieldsConfigCACD[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

								
							}else{
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
								strHtml += '<div class="col-sm-7 col-form-label">';
								strHtml += '<input type="text" class="form-control  form-control-sm" id="credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '">';
								strHtml += '</div>';
								strHtml += '</div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;

							}
							
							
							
						}
						document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;
							for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
								if(LKFieldsConfigCACD[i].display_name_type.toUpperCase() == 'DATE'){
										$('#reservationdate_credit_account_detail_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
								}
							}

							// FIX #2: set ค่ากลับให้ edit fields จาก window.creditAccountDetail
							for (var __sdi = 0; __sdi < LKFieldsConfigCACD.length; __sdi++) {
								var __sdfn = LKFieldsConfigCACD[__sdi].fields_name;
								if (window.creditAccountDetail && window.creditAccountDetail[__sdfn] !== undefined && window.creditAccountDetail[__sdfn] !== null && window.creditAccountDetail[__sdfn] !== '') {
									$("#credit_account_detail_" + __sdfn).val(window.creditAccountDetail[__sdfn]);
								}
							}

					}else{
						document.getElementById("viewLKFieldsConfigCACD").innerHTML = "";
						document.getElementById("editLKFieldsConfigCACD").innerHTML = "";
					}

					_hideLoading();

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
					_hideLoading();
				}
			});
			
			
			
		
		},
		search: function(p) {
			
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = "";
			
			var counterparty_id = $("#search_counterparty_id").val() || '';

			
			_showLoading();
			$( "#search_data_date" ).removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			rdt020 = classification.rdt020;
			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			configData.entity_id = $("#search_entity_id").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			
			

			$.ajax({
				url: '/rdt/maintenance/crd/creditaccount/search',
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
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
					
								if (data[i].permRemove == "true" || data[i].permRemove == "Y") {
									strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								} else {
									strHtml += '<input type="checkbox" disabled>';
								}
								//if(data[i].permAdd == "true"){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								/*}else{
									strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

								}*/
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
								strHtml += '<td>' + data[i].account_id + '</td>';
								strHtml += '<td>' + data[i].entity_id + '</td>';
								strHtml += '<td>' + data[i].effective_date + '</td>';
								var currency = data[i].currency;
								var currency_obj = rdt020.find(eml => eml.cls_code == data[i].currency);
								if(currency_obj){currency = currency_obj.cls_code + " - " + currency_obj.description;}
								strHtml += '<td>' + currency + '</td>';
								strHtml += '<td style="text-align: right;">' + toCurrency(data[i].contract_amount_in_original_currency) + '</td>';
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
					{ width: 100, targets: 0, orderable: false, searchable: false },
		            { width: 70, targets: 1 }
		        ],"pageLength": paginationMax
			});
			
			$(document).ready(function () {
			    $("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});

			});
	
		
			setTimeout(function() { 
				_hideLoading(); 
				if(mode == "edit"){
					page.view(objDetail);
				}
			}, 1000);


		},
		nextPage: function(action) {
			if(action == 'Next'){
				numPage = numPage + 1;
			}else if(action == 'Previous'){
				numPage = numPage - 1;
			}else{
				mode = "add"
				numPage = 1;
			}
			page.search(numPage);
			
		},
		view: function(obj) {
			management.getListCAC(obj.data_date, function() {

			objDetail = obj;
			_showLoading();
			
			
			rdt001 = classification.rdt001;
			rdt002 = classification.rdt002;
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt015 = classification.rdt015;
			rdt016 = classification.rdt016;
			rdt020 = classification.rdt020;
			rdt022 = classification.rdt022;
			rdt029 = classification.rdt029;
			rdt033 = classification.rdt033;
			rdt036 = classification.rdt036;
			rdt040 = classification.rdt040;
			rdt047 = classification.rdt047;
			rdt048 = classification.rdt048;
			rdt055 = classification.rdt055;
			rdt057 = classification.rdt057;
			rdt058 = classification.rdt058;	
			rdtCACD11 = classification.rdtCACD11;
			rdtCACD12 = classification.rdtCACD12;
			rdtCACD13 = classification.rdtCACD13;
			rdtCACD14 = classification.rdtCACD14;
			rdtCACD15 = classification.rdtCACD15;
			rdtCACD16 = classification.rdtCACD16;
			rdtCACD17 = classification.rdtCACD17;	
			rdtCAC17 = classification.rdtCAC17;		
			rdtCAC26 = classification.rdtCAC26;	
			rdtCAC27 = classification.rdtCAC27;	
			rdtMGL07 = classification.rdtMGL07;
			rdtFXL09 = classification.rdtFXL09;
			rdtFXL10 = classification.rdtFXL10;
			rdtSHM05 = classification.rdtSHM05;
			rdtGRPD08 = classification.rdtGRPD08;
			rdtINTP11 = classification.rdtINTP11;
			rdtINTP14 = classification.rdtINTP14;
			rdtINTP15 = classification.rdtINTP15;
			
			creditAccount = {};
			creditAccountDetail = {};
			creditCard = {};
			mortgageLoan = {};
			projectFinance = {};
			fXLoan = {};
			listShareLendingMember = [];
			listAccountxAccount = [];
			listPolicyAdoption = [];
			listGracePeriod = [];
		//	listInterestPlan = [];
			
			
			var data = {};
			data.account_id = obj.account_id;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID; 
			
			$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail : ",res);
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
					//	listInterestPlan = res.listInterestPlan;
					    /*################history#####################*/
					    
					    LKFieldsConfig = res.lkFieldsConfig;

						LKFieldsConfigCACD = res.lkFieldsConfigCACD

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
						
						
						document.getElementById("txt_cre_dte_tme").innerHTML = creditAccount.cre_dte_tme;
						document.getElementById("txt_upd_dte_tme").innerHTML = creditAccount.upd_dte_tme;
						document.getElementById("txt_user_id").innerHTML = creditAccount.user_id;
						document.getElementById("txt_dept_code").innerHTML = creditAccount.dept_code;
						document.getElementById("txt_sys_id").innerHTML = creditAccount.sys_id;
						
						document.getElementById("data-title").innerHTML = 'Account ID : '+ creditAccount.account_id + ' ' + objDetail.counterparty_name;

						document.getElementById("txt_data_date").innerHTML = creditAccount.data_date;
						document.getElementById("txt_account_id").innerHTML = creditAccount.account_id;
						document.getElementById("txt_entity_id").innerHTML = creditAccount.entity_id;
						document.getElementById("txt_original_contract_number").innerHTML = creditAccount.original_contract_number;
						document.getElementById("txt_original_account_number").innerHTML = creditAccount.original_account_number;
						document.getElementById("txt_branch_number").innerHTML = creditAccount.branch_number;
						document.getElementById("txt_contract_date").innerHTML = creditAccount.contract_date;
						document.getElementById("txt_effective_date").innerHTML = creditAccount.effective_date;
						document.getElementById("txt_maturity_date").innerHTML = creditAccount.maturity_date;
						/*document.getElementById("txt_loan_and_contingent_type").innerHTML = creditAccount.loan_and_contingent_type;*/
						var obj = rdt040.find(eml => eml.cls_code == creditAccount.loan_and_contingent_type);
						if (obj) {
							document.getElementById("txt_loan_and_contingent_type").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_loan_and_contingent_type").innerHTML = creditAccount.loan_and_contingent_type;
						}
						document.getElementById("txt_original_loan_and_contingent_type").innerHTML = creditAccount.original_loan_and_contingent_type;
						/*document.getElementById("txt_share_lending_type").innerHTML = creditAccount.share_lending_type;*/
						var obj = rdt055.find(eml => eml.cls_code == creditAccount.share_lending_type);
						if (obj) {
							document.getElementById("txt_share_lending_type").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_share_lending_type").innerHTML = creditAccount.share_lending_type;
						}
						document.getElementById("txt_share_lending_total_contract_amount_in_baht").innerHTML = toCurrency(creditAccount.share_lending_total_contract_amount_in_baht);
						/*document.getElementById("txt_account_term_type").innerHTML = creditAccount.account_term_type;*/
						var obj = rdt057.find(eml => eml.cls_code == creditAccount.account_term_type);
						if (obj) {
							document.getElementById("txt_account_term_type").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_account_term_type").innerHTML = creditAccount.account_term_type;
						}
						/*document.getElementById("txt_currency").innerHTML = creditAccount.currency;*/
						var obj = rdt020.find(eml => eml.cls_code == creditAccount.currency);
						if (obj) {
							document.getElementById("txt_currency").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_currency").innerHTML = creditAccount.currency;
						}
						/*document.getElementById("txt_credit_line_assignment_flag").innerHTML = creditAccount.credit_line_assignment_flag;*/
						var obj = rdtCAC17.find(eml => eml.cls_code == creditAccount.credit_line_assignment_flag);
						if (obj) {
							document.getElementById("txt_credit_line_assignment_flag").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_credit_line_assignment_flag").innerHTML = creditAccount.credit_line_assignment_flag;
						}
						document.getElementById("txt_contract_amount_in_original_currency").innerHTML = toCurrency(creditAccount.contract_amount_in_original_currency);
						document.getElementById("txt_number_of_principal_payment").innerHTML = creditAccount.number_of_principal_payment;
						document.getElementById("txt_principal_payment_frequency").innerHTML = creditAccount.principal_payment_frequency;
						/*document.getElementById("txt_principal_payment_frequency_unit").innerHTML = creditAccount.principal_payment_frequency_unit;*/
						var obj = rdt058.find(eml => eml.cls_code == creditAccount.principal_payment_frequency_unit);
						if (obj) {
							document.getElementById("txt_principal_payment_frequency_unit").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_principal_payment_frequency_unit").innerHTML = creditAccount.principal_payment_frequency_unit;
						}
						document.getElementById("txt_number_of_interest_payment").innerHTML = creditAccount.number_of_interest_payment;
						document.getElementById("txt_interest_payment_frequency").innerHTML = creditAccount.interest_payment_frequency;
						/*document.getElementById("txt_interest_payment_frequency_unit").innerHTML = creditAccount.interest_payment_frequency_unit;*/
						var obj = rdt058.find(eml => eml.cls_code == creditAccount.interest_payment_frequency_unit);
						if (obj) {
							document.getElementById("txt_interest_payment_frequency_unit").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_interest_payment_frequency_unit").innerHTML = creditAccount.interest_payment_frequency_unit;
						}
						document.getElementById("txt_payment_frequency_condition").innerHTML = creditAccount.payment_frequency_condition;
						/*document.getElementById("txt_been_extended_flag").innerHTML = creditAccount.been_extended_flag;*/
						var obj = rdtCAC26.find(eml => eml.cls_code == creditAccount.interbank_flag);
						if (obj) {
								document.getElementById("txt_interbank_flag").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_interbank_flag").innerHTML = creditAccount.interbank_flag;
						}	
						var obj = rdtCAC27.find(eml => eml.cls_code == creditAccount.been_extended_flag);
						if (obj) {
							document.getElementById("txt_been_extended_flag").innerHTML = obj.cls_code + " - " + obj.description;
						} else {
							document.getElementById("txt_been_extended_flag").innerHTML = creditAccount.been_extended_flag;
						}
						

											
						if(creditAccountDetail.account_id != null){
							document.getElementById("txt_credit_account_detail_data_date").innerHTML = creditAccountDetail.data_date;
							document.getElementById("txt_credit_account_detail_credit_line_id").innerHTML = creditAccountDetail.credit_line_id;
							document.getElementById("txt_credit_account_detail_account_open_date").innerHTML = creditAccountDetail.account_open_date;
							document.getElementById("txt_credit_account_detail_notional_contingent_amount_in_original_currency").innerHTML = toCurrency(creditAccountDetail.notional_contingent_amount_in_original_currency);
							document.getElementById("txt_credit_account_detail_notional_contingent_amount_in_baht").innerHTML = toCurrency(creditAccountDetail.notional_contingent_amount_in_baht);
							document.getElementById("txt_credit_account_detail_first_payment_amount_in_original_currency").innerHTML = toCurrency(creditAccountDetail.first_payment_amount_in_original_currency);
							/*document.getElementById("txt_credit_account_detail_account_purpose").innerHTML = creditAccountDetail.account_purpose;*/
							var obj = rdt005.find(eml => eml.cls_code == creditAccountDetail.account_purpose);
							if (obj) {
								document.getElementById("txt_credit_account_detail_account_purpose").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_account_purpose").innerHTML = creditAccountDetail.account_purpose;
							}
							/*document.getElementById("txt_credit_account_detail_lending_business_type").innerHTML = creditAccountDetail.lending_business_type;*/
							var obj = rdt010.find(eml => eml.cls_code == creditAccountDetail.lending_business_type);
							if (obj) {
								document.getElementById("txt_credit_account_detail_lending_business_type").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_lending_business_type").innerHTML = creditAccountDetail.lending_business_type;
							}
							/*document.getElementById("txt_credit_account_detail_revolving_flag").innerHTML = creditAccountDetail.revolving_flag;*/
							var obj = rdtCACD11.find(eml => eml.cls_code == creditAccountDetail.revolving_flag);
							if (obj) {
								document.getElementById("txt_credit_account_detail_revolving_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_revolving_flag").innerHTML = creditAccountDetail.revolving_flag;
							}
							/*document.getElementById("txt_credit_account_detail_digital_loan_flag").innerHTML = creditAccountDetail.digital_loan_flag;*/
							var obj = rdtCACD12.find(eml => eml.cls_code == creditAccountDetail.digital_loan_flag);
							if (obj) {
								document.getElementById("txt_credit_account_detail_digital_loan_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_digital_loan_flag").innerHTML = creditAccountDetail.digital_loan_flag;
							}
							/*document.getElementById("txt_credit_account_detail_bridge_loan_flag").innerHTML = creditAccountDetail.bridge_loan_flag;*/
							var obj = rdtCACD13.find(eml => eml.cls_code == creditAccountDetail.bridge_loan_flag);
							if (obj) {
								document.getElementById("txt_credit_account_detail_bridge_loan_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_bridge_loan_flag").innerHTML = creditAccountDetail.bridge_loan_flag;
							}
							/*document.getElementById("txt_credit_account_detail_refinance_flag").innerHTML = creditAccountDetail.refinance_flag;*/
							var obj = rdtCACD14.find(eml => eml.cls_code == creditAccountDetail.bridge_loan_flag);
							if (obj) {
								document.getElementById("txt_credit_account_detail_refinance_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_refinance_flag").innerHTML = creditAccountDetail.refinance_flag;
							}
							/*document.getElementById("txt_credit_account_detail_interbank_flag").innerHTML = creditAccountDetail.interbank_flag;*/
							/*var obj = rdtCACD15.find(eml => eml.cls_code == creditAccountDetail.interbank_flag);
							if (obj) {
								document.getElementById("txt_credit_account_detail_interbank_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_interbank_flag").innerHTML = creditAccountDetail.interbank_flag;
							}*/
							/*document.getElementById("txt_credit_account_detail_employee_loan_flag").innerHTML = creditAccountDetail.employee_loan_flag;*/
							var obj = rdtCACD15.find(eml => eml.cls_code == creditAccountDetail.employee_loan_flag);
							if (obj) {
								document.getElementById("txt_credit_account_detail_employee_loan_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_employee_loan_flag").innerHTML = creditAccountDetail.employee_loan_flag;
							}
							/*document.getElementById("txt_credit_account_detail_related_lending_flag").innerHTML = creditAccountDetail.related_lending_flag;*/
							var obj = rdtCACD16.find(eml => eml.cls_code == creditAccountDetail.related_lending_flag);
							if (obj) {
								document.getElementById("txt_credit_account_detail_related_lending_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_related_lending_flag").innerHTML = creditAccountDetail.related_lending_flag;
							}
							/*document.getElementById("txt_credit_account_detail_product_loan_type_under_regulate").innerHTML = creditAccountDetail.product_loan_type_under_regulate;*/
							var obj = rdt048.find(eml => eml.cls_code == creditAccountDetail.product_loan_type_under_regulate);
							if (obj) {
								document.getElementById("txt_credit_account_detail_product_loan_type_under_regulate").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_product_loan_type_under_regulate").innerHTML = creditAccountDetail.product_loan_type_under_regulate;
							}
							document.getElementById("txt_credit_account_detail_original_effective_interest_rate").innerHTML = creditAccountDetail.original_effective_interest_rate;
							document.getElementById("txt_credit_account_detail_total_interest_and_fee_rate").innerHTML = creditAccountDetail.total_interest_and_fee_rate;
							/*document.getElementById("txt_credit_account_detail_factor_for_consideration").innerHTML = creditAccountDetail.factor_for_consideration;*/
							var obj = rdt029.find(eml => eml.cls_code == creditAccountDetail.factor_for_consideration);
							if (obj) {
								document.getElementById("txt_credit_account_detail_factor_for_consideration").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_factor_for_consideration").innerHTML = creditAccountDetail.factor_for_consideration;
							}
							/*document.getElementById("txt_credit_account_detail_country_to_invest").innerHTML = creditAccountDetail.country_to_invest;*/
							var obj = rdt015.find(eml => eml.cls_code == creditAccountDetail.country_to_invest);
							if (obj) {
								document.getElementById("txt_credit_account_detail_country_to_invest").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_account_detail_country_to_invest").innerHTML = creditAccountDetail.country_to_invest;
							}
							document.getElementById("txt_credit_account_detail_portfolio_id").innerHTML = creditAccountDetail.portfolio_id;
							document.getElementById("txt_credit_account_detail_product_program_id").innerHTML = creditAccountDetail.product_program_id;
						
						}else{
							document.getElementById("txt_credit_account_detail_data_date").innerHTML = '';
							document.getElementById("txt_credit_account_detail_credit_line_id").innerHTML = '';
							document.getElementById("txt_credit_account_detail_account_open_date").innerHTML = '';
							document.getElementById("txt_credit_account_detail_notional_contingent_amount_in_original_currency").innerHTML = '';
							document.getElementById("txt_credit_account_detail_notional_contingent_amount_in_baht").innerHTML = '';
							document.getElementById("txt_credit_account_detail_first_payment_amount_in_original_currency").innerHTML = '';
							document.getElementById("txt_credit_account_detail_account_purpose").innerHTML = '';
							document.getElementById("txt_credit_account_detail_lending_business_type").innerHTML = '';
							document.getElementById("txt_credit_account_detail_revolving_flag").innerHTML = '';
							document.getElementById("txt_credit_account_detail_digital_loan_flag").innerHTML = '';
							document.getElementById("txt_credit_account_detail_bridge_loan_flag").innerHTML = '';
							document.getElementById("txt_credit_account_detail_refinance_flag").innerHTML = '';
							//document.getElementById("txt_credit_account_detail_interbank_flag").innerHTML = '';
							document.getElementById("txt_credit_account_detail_employee_loan_flag").innerHTML = '';
							document.getElementById("txt_credit_account_detail_related_lending_flag").innerHTML = '';
							document.getElementById("txt_credit_account_detail_product_loan_type_under_regulate").innerHTML = '';
							document.getElementById("txt_credit_account_detail_original_effective_interest_rate").innerHTML = '';
							document.getElementById("txt_credit_account_detail_total_interest_and_fee_rate").innerHTML = '';
							document.getElementById("txt_credit_account_detail_factor_for_consideration").innerHTML = '';
							document.getElementById("txt_credit_account_detail_country_to_invest").innerHTML = '';
							document.getElementById("txt_credit_account_detail_portfolio_id").innerHTML = '';
							document.getElementById("txt_credit_account_detail_product_program_id").innerHTML = '';
						}
						
						if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';

							if(creditAccount[LKFieldsConfig[i].fields_name] != null && creditAccount[LKFieldsConfig[i].fields_name] != ''){
								
							
								if (LKFieldsConfig[i].display_name_type.toUpperCase() == "DECIMAL") {
									strHtml += '<span id="">' + parseFloat(creditAccount[LKFieldsConfig[i].fields_name])
									    .toFixed(2) // เพิ่ม .00
									    .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") // ใส่คอมมา
									    + '</span>';
	
								} else if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
										var data = creditAccount[LKFieldsConfig[i].fields_name] || "";
										if(data != ""){
											var parts = data.split("-");
											var formattedDate = parts[2] + "/" + parts[1] + "/" + parts[0];
											creditAccount[LKFieldsConfig[i].fields_name] = formattedDate;
									strHtml += '<span id="">' + formattedDate + '</span>';
										}
								}else{
									strHtml += '<span id="">' + creditAccount[LKFieldsConfig[i].fields_name] + '</span>';
	
								}
							}

							strHtml += '</div>';
							strHtml += '</div>';
							strHtml += '</div>';
						}
						document.getElementById("viewLKFieldsConfig").innerHTML = strHtml;

						strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += ' <div class="col-sm-7 col-form-label">';
								strHtml += ' <div class="input-group date" id="reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-target-input="nearest">';
								strHtml += ' <input type="text"';
								strHtml += ' class="form-control datetimepicker-input form-control-sm"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '" id="' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' name="data_date" />';
								strHtml += ' <div class="input-group-append"';
								strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '"';
								strHtml += ' data-toggle="datetimepicker">';
								strHtml += ' <div class="input-group-text">';
								strHtml += ' <i class="fa fa-calendar"></i>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
								//$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

								
							}else{
							
							
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
								strHtml += '<div class="col-sm-7 col-form-label">';
								strHtml += '<input type="text" class="form-control  form-control-sm" id="' + LKFieldsConfig[i].fields_name + '">';
								strHtml += '</div>';
								strHtml += '</div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;

							}
							
						}
						document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
							for (var i = 0; i < LKFieldsConfig.length; i++) {
								if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
																	$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
								}
							}

							// FIX #2: set ค่ากลับให้ edit fields จาก window.creditAccount
							for (var __si2 = 0; __si2 < LKFieldsConfig.length; __si2++) {
								var __sfn2 = LKFieldsConfig[__si2].fields_name;
								if (window.creditAccount && window.creditAccount[__sfn2] !== undefined && window.creditAccount[__sfn2] !== null && window.creditAccount[__sfn2] !== '') {
									$("#" + __sfn2).val(window.creditAccount[__sfn2]);
								}
							}

					}else{
						document.getElementById("viewLKFieldsConfig").innerHTML = "";
						document.getElementById("editLKFieldsConfig").innerHTML = "";
					}
					
					if (LKFieldsConfigCACD.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';
							if(creditAccountDetail[LKFieldsConfigCACD[i].fields_name] != null && creditAccountDetail[LKFieldsConfigCACD[i].fields_name] != ''){

								if (LKFieldsConfigCACD[i].display_name_type.toUpperCase() == "DECIMAL") {
									strHtml += '<span id="">' + parseFloat(creditAccountDetail[LKFieldsConfigCACD[i].fields_name])
									    .toFixed(2) // เพิ่ม .00
									    .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") // ใส่คอมมา
									    + '</span>';
	
								} else if(LKFieldsConfigCACD[i].display_name_type.toUpperCase() == 'DATE'){
									var data = creditAccountDetail[LKFieldsConfigCACD[i].fields_name] || "";
									if(data != ""){
										var parts = data.split("-");
										var formattedDate = parts[2] + "/" + parts[1] + "/" + parts[0];
										creditAccountDetail[LKFieldsConfigCACD[i].fields_name] = formattedDate;
										strHtml += '<span id="">' + formattedDate + '</span>';
									}
								
								} else {
									strHtml += '<span id="">' + creditAccountDetail[LKFieldsConfigCACD[i].fields_name] + '</span>';
	
								}
							}
							

							strHtml += '</div>';
							strHtml += '</div>';
							strHtml += '</div>';
						}
						document.getElementById("viewLKFieldsConfigCACD").innerHTML = strHtml;

						strHtml = "";
						for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
							if(LKFieldsConfigCACD[i].display_name_type.toUpperCase() == 'DATE'){
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
								strHtml += ' <div class="col-sm-7 col-form-label">';
								strHtml += ' <div class="input-group date" id="reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
								strHtml += ' data-target-input="nearest">';
								strHtml += ' <input type="text"';
								strHtml += ' class="form-control datetimepicker-input form-control-sm"';
								strHtml += ' data-target="#reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '" id="credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
								strHtml += ' name="data_date" />';
								strHtml += ' <div class="input-group-append"';
								strHtml += ' data-target="#reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
								strHtml += ' data-toggle="datetimepicker">';
								strHtml += ' <div class="input-group-text">';
								strHtml += ' <i class="fa fa-calendar"></i>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += ' </div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;
								//$('#reservationdate_credit_account_detail_'+ LKFieldsConfigCACD[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

								
							}else{
								strHtml += '<div class="col-md-6">';
								strHtml += '<div class="position-relative row form-group">';
								strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
								strHtml += '<div class="col-sm-7 col-form-label">';
								strHtml += '<input type="text" class="form-control  form-control-sm" id="credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '">';
								strHtml += '</div>';
								strHtml += '</div>';
								strHtml += '</div>';
								//document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;

							}
							
						}
						document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;
							for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
								if(LKFieldsConfigCACD[i].display_name_type.toUpperCase() == 'DATE'){
										$('#reservationdate_credit_account_detail_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
								}
							}

							// FIX #2: set ค่ากลับให้ edit fields จาก window.creditAccountDetail
							for (var __sdi2 = 0; __sdi2 < LKFieldsConfigCACD.length; __sdi2++) {
								var __sdfn2 = LKFieldsConfigCACD[__sdi2].fields_name;
								if (window.creditAccountDetail && window.creditAccountDetail[__sdfn2] !== undefined && window.creditAccountDetail[__sdfn2] !== null && window.creditAccountDetail[__sdfn2] !== '') {
									$("#credit_account_detail_" + __sdfn2).val(window.creditAccountDetail[__sdfn2]);
								}
							}

					}else{
						document.getElementById("viewLKFieldsConfigCACD").innerHTML = "";
						document.getElementById("editLKFieldsConfigCACD").innerHTML = "";
					}



						if(creditCard.account_id != null){
							document.getElementById("txt_credit_card_data_date").innerHTML = creditCard.data_date;
							/*document.getElementById("txt_credit_card_credit_card_type").innerHTML = creditCard.credit_card_type;*/
							var obj = rdt016.find(eml => eml.cls_code == creditCard.credit_card_type);
							if (obj) {
								document.getElementById("txt_credit_card_credit_card_type").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_credit_card_credit_card_type").innerHTML = creditCard.credit_card_type;
							}
							document.getElementById("txt_credit_card_parent_account_id").innerHTML = creditCard.parent_account_id;
							document.getElementById("txt_credit_card_card_holder_counterparty_id").innerHTML = creditCard.card_holder_counterparty_id;
						}else{
							document.getElementById("txt_credit_card_data_date").innerHTML = '';
							document.getElementById("txt_credit_card_credit_card_type").innerHTML = '';
							document.getElementById("txt_credit_card_parent_account_id").innerHTML = '';
							document.getElementById("txt_credit_card_card_holder_counterparty_id").innerHTML = '';
						}
						
						if(mortgageLoan.account_id != null){
							document.getElementById("txt_mortgage_loan_data_date").innerHTML = mortgageLoan.data_date;
							document.getElementById("txt_mortgage_loan_order_of_housing_loan_contracts").innerHTML = mortgageLoan.order_of_housing_loan_contracts;
							document.getElementById("txt_mortgage_loan_ltv_ratio").innerHTML = mortgageLoan.ltv_ratio;
							document.getElementById("txt_mortgage_loan_date_of_sale_and_purchase_agreement").innerHTML = mortgageLoan.date_of_sale_and_purchase_agreement;
							/*document.getElementById("txt_mortgage_loan_burden_free_flag").innerHTML = mortgageLoan.burden_free_flag;*/
							var obj = rdtMGL07.find(eml => eml.cls_code == mortgageLoan.burden_free_flag);
							if (obj) {
								document.getElementById("txt_mortgage_loan_burden_free_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_mortgage_loan_burden_free_flag").innerHTML = mortgageLoan.burden_free_flag;
							}
						}else{
							document.getElementById("txt_mortgage_loan_data_date").innerHTML = '';
							document.getElementById("txt_mortgage_loan_order_of_housing_loan_contracts").innerHTML = '';
							document.getElementById("txt_mortgage_loan_ltv_ratio").innerHTML = '';
							document.getElementById("txt_mortgage_loan_date_of_sale_and_purchase_agreement").innerHTML = '';
							document.getElementById("txt_mortgage_loan_burden_free_flag").innerHTML = '';
						}
						
						if(projectFinance.account_id != null){
							document.getElementById("txt_project_finance_data_date").innerHTML = projectFinance.data_date;
							document.getElementById("txt_project_finance_project_name").innerHTML = projectFinance.project_name;
							/*document.getElementById("txt_project_finance_project_country").innerHTML = projectFinance.project_country;*/
							var obj = rdt015.find(eml => eml.cls_code == projectFinance.project_country);
							if (obj) {
								document.getElementById("txt_project_finance_project_country").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_project_finance_project_country").innerHTML = projectFinance.project_country;
							}
							/*document.getElementById("txt_project_finance_project_location").innerHTML = projectFinance.project_location;*/
							var obj = rdt022.find(eml => eml.cls_code == projectFinance.project_location);
							if (obj) {
								document.getElementById("txt_project_finance_project_location").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_project_finance_project_location").innerHTML = projectFinance.project_location;
							}
							document.getElementById("txt_project_finance_estimated_project_value_in_baht").innerHTML = projectFinance.estimated_project_value_in_baht;
						}else{
							document.getElementById("txt_project_finance_data_date").innerHTML = '';
							document.getElementById("txt_project_finance_project_name").innerHTML = '';
							document.getElementById("txt_project_finance_project_country").innerHTML = '';
							document.getElementById("txt_project_finance_project_location").innerHTML = '';
							document.getElementById("txt_project_finance_estimated_project_value_in_baht").innerHTML = '';
						}
						
						if(fXLoan.account_id != null){
							document.getElementById("txt_fx_loan_data_date").innerHTML = fXLoan.data_date;
							/*document.getElementById("txt_fx_loan_accd_scheme").innerHTML = fXLoan.accd_scheme;*/
							var obj = rdt001.find(eml => eml.cls_code == fXLoan.accd_scheme);
							if (obj) {
								document.getElementById("txt_fx_loan_accd_scheme").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_fx_loan_accd_scheme").innerHTML = fXLoan.accd_scheme;
							}
							document.getElementById("txt_fx_loan_loan_put_option_exercise_date").innerHTML = fXLoan.loan_put_option_exercise_date;
							document.getElementById("txt_fx_loan_loan_put_option_amount_in_original_currency").innerHTML = toCurrency(fXLoan.loan_put_option_amount_in_original_currency);
							document.getElementById("txt_fx_loan_loan_call_option_exercise_date").innerHTML = fXLoan.loan_call_option_exercise_date;
							document.getElementById("txt_fx_loan_loan_call_option_amount_in_original_currency").innerHTML = toCurrency(fXLoan.loan_call_option_amount_in_original_currency);
							/*document.getElementById("txt_fx_loan_put_option_whole_or_partial_flag").innerHTML = fXLoan.put_option_whole_or_partial_flag;*/
							var obj = rdtFXL09.find(eml => eml.cls_code == fXLoan.put_option_whole_or_partial_flag);
							if (obj) {
								document.getElementById("txt_fx_loan_put_option_whole_or_partial_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_fx_loan_put_option_whole_or_partial_flag").innerHTML = fXLoan.put_option_whole_or_partial_flag;
							}
							/*document.getElementById("txt_fx_loan_call_option_whole_or_partial_flag").innerHTML = fXLoan.call_option_whole_or_partial_flag;*/
							var obj = rdtFXL10.find(eml => eml.cls_code == fXLoan.call_option_whole_or_partial_flag);
							if (obj) {
								document.getElementById("txt_fx_loan_call_option_whole_or_partial_flag").innerHTML = obj.cls_code + " - " + obj.description;
							} else {
								document.getElementById("txt_fx_loan_call_option_whole_or_partial_flag").innerHTML = fXLoan.call_option_whole_or_partial_flag;
							}
							document.getElementById("txt_fx_loan_number_of_disbursement").innerHTML = fXLoan.number_of_disbursement;
							document.getElementById("txt_fx_loan_first_disbursement_date").innerHTML = fXLoan.first_disbursement_date;
							document.getElementById("txt_fx_loan_first_payment_date").innerHTML = fXLoan.first_payment_date;
							document.getElementById("txt_fx_loan_primary_counterparty_id").innerHTML =  fXLoan.primary_counterparty_id;
						}else{
							document.getElementById("txt_fx_loan_data_date").innerHTML = '';
							document.getElementById("txt_fx_loan_accd_scheme").innerHTML = '';
							document.getElementById("txt_fx_loan_loan_put_option_exercise_date").innerHTML = '';
							document.getElementById("txt_fx_loan_loan_put_option_amount_in_original_currency").innerHTML = '';
							document.getElementById("txt_fx_loan_loan_call_option_exercise_date").innerHTML = '';
							document.getElementById("txt_fx_loan_loan_call_option_amount_in_original_currency").innerHTML = '';
							document.getElementById("txt_fx_loan_put_option_whole_or_partial_flag").innerHTML = '';
							document.getElementById("txt_fx_loan_call_option_whole_or_partial_flag").innerHTML = '';
							document.getElementById("txt_fx_loan_number_of_disbursement").innerHTML = '';
							document.getElementById("txt_fx_loan_first_disbursement_date").innerHTML = '';
							document.getElementById("txt_fx_loan_first_payment_date").innerHTML = '';
							document.getElementById("txt_fx_loan_primary_counterparty_id").innerHTML = '';
						}
						
						if (listShareLendingMember.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listShareLendingMember.length; i++) {
							var lead_manager_flag = listShareLendingMember[i].lead_manager_flag;
							var lead_manager_flag_obj = rdtSHM05.find(eml => eml.cls_code == listShareLendingMember[i].lead_manager_flag);
							if (lead_manager_flag_obj) {
								lead_manager_flag = lead_manager_flag_obj.cls_code + " - " + lead_manager_flag_obj.description;
							} 

								strHtml += "<tr>";
								strHtml += '<td>' + listShareLendingMember[i].data_date + '</td>';
								strHtml += '<td>' + listShareLendingMember[i].share_lender_counterparty_id + '</td>';
								strHtml += '<td>' + lead_manager_flag + '</td>';
			
								strHtml += "</tr>";
							}
							document.getElementById("dataTableShareLendingMember").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableShareLendingMember").innerHTML = '';
						}
						
						if (listAccountxAccount.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listAccountxAccount.length; i++) {
								var account_relationship_type = listAccountxAccount[i].account_relationship_type;
							var aaccount_relationship_type_obj = rdt002.find(eml => eml.cls_code == listAccountxAccount[i].account_relationship_type);
							if (aaccount_relationship_type_obj) {
								account_relationship_type = aaccount_relationship_type_obj.cls_code + " - " + aaccount_relationship_type_obj.description;
							} 

								strHtml += "<tr>";
								strHtml += '<td>' + listAccountxAccount[i].data_date + '</td>';
								strHtml += '<td>' + listAccountxAccount[i].previous_account_id + '</td>';
								strHtml += '<td>' + account_relationship_type + '</td>';
			
								strHtml += "</tr>";
							}
							document.getElementById("dataTableAccountxAccount").innerHTML = strHtml;
							
						}else{
							document.getElementById("dataTableAccountxAccount").innerHTML = '';
						}
						if (listPolicyAdoption.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listPolicyAdoption.length; i++) {
								var policy = listPolicyAdoption[i].policy;
								var policy_obj = rdt047.find(eml => eml.cls_code == listPolicyAdoption[i].policy);
								if (policy_obj) {
									policy = policy_obj.cls_code + " - " + policy_obj.description;
								} 
								strHtml += "<tr>";
								strHtml += '<td>' + listPolicyAdoption[i].data_date + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].effective_date + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].end_date + '</td>';
								strHtml += '<td>' + policy + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].other_policy_description + '</td>';
			
								strHtml += "</tr>";
							}
							document.getElementById("dataTablePolicyAdoption").innerHTML = strHtml;
							
						}else{
							document.getElementById("dataTablePolicyAdoption").innerHTML = '';
						}
						if (listGracePeriod.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listGracePeriod.length; i++) {
								
								var grace_period_type = listGracePeriod[i].grace_period_type;
								var grace_period_type_obj = rdt033.find(eml => eml.cls_code == listGracePeriod[i].grace_period_type);
								if (grace_period_type_obj) {
									grace_period_type = grace_period_type_obj.cls_code + " - " + grace_period_type_obj.description;
								} 
								var interest_charge_flag = listGracePeriod[i].interest_charge_flag;
								var interest_charge_flag_obj = rdtGRPD08.find(eml => eml.cls_code == listGracePeriod[i].interest_charge_flag);
								if (interest_charge_flag_obj) {
									interest_charge_flag = interest_charge_flag_obj.cls_code + " - " + interest_charge_flag_obj.description;
								} 

								strHtml += "<tr>";
								strHtml += '<td>' + listGracePeriod[i].data_date + '</td>';
								strHtml += '<td>' + listGracePeriod[i].effective_date + '</td>';
								strHtml += '<td>' + listGracePeriod[i].end_date + '</td>';
								strHtml += '<td>' + grace_period_type + '</td>';
								strHtml += '<td>' + listGracePeriod[i].other_grace_period_type_description + '</td>';
								strHtml += '<td>' + interest_charge_flag + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableGracePeriod").innerHTML = strHtml;
							
						}else{
							document.getElementById("dataTableGracePeriod").innerHTML = '';
						}
						
						/*if (listInterestPlan.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listInterestPlan.length; i++) {
								
								var interest_calculation = listInterestPlan[i].interest_calculation;
								var interest_calculation_obj = rdt036.find(eml => eml.cls_code == listInterestPlan[i].interest_calculation);
								if (interest_calculation_obj) {
									interest_calculation = interest_calculation_obj.cls_code + " - " + interest_calculation_obj.description;
								} 
								
								var whole_amount_interest_calculation_flag = listInterestPlan[i].whole_amount_interest_calculation_flag;
								var whole_amount_interest_calculation_flag_obj = rdtINTP11.find(eml => eml.cls_code == listInterestPlan[i].whole_amount_interest_calculation_flag);
								if (whole_amount_interest_calculation_flag_obj) {
									whole_amount_interest_calculation_flag = whole_amount_interest_calculation_flag_obj.cls_code + " - " + whole_amount_interest_calculation_flag_obj.description;
								} 
								
								var flat_rate_flag = listInterestPlan[i].flat_rate_flag;
								var flat_rate_flag_obj = rdtINTP14.find(eml => eml.cls_code == listInterestPlan[i].flat_rate_flag);
								if (flat_rate_flag_obj) {
									flat_rate_flag = flat_rate_flag_obj.cls_code + " - " + flat_rate_flag_obj.description;
								} 
								
								var billing_interest_flag = listInterestPlan[i].billing_interest_flag;
							
								var billing_interest_flag_obj = rdtINTP15.find(eml => eml.cls_code == listInterestPlan[i].billing_interest_flag);
								if (billing_interest_flag_obj) {
									billing_interest_flag = billing_interest_flag_obj.cls_code + " - " + billing_interest_flag_obj.description;
								}
								
								strHtml += '<tr>';
					
								strHtml += '<td>' + listInterestPlan[i].data_date + '</td>';
								strHtml += '<td>' + listInterestPlan[i].interest_rate_effective_date + '</td>';
								strHtml += '<td>' + listInterestPlan[i].interest_rate_end_date + '</td>';
								strHtml += '<td>' + listInterestPlan[i].tier_by_balance_threshold + '</td>';
								strHtml += '<td>' + listInterestPlan[i].reference_rate_id + '</td>';
								strHtml += '<td>' + interest_calculation + '</td>';
								strHtml += '<td>' + listInterestPlan[i].other_interest_calculation_description + '</td>';
								strHtml += '<td>' + listInterestPlan[i].margin_or_interest_rate + '</td>';
								strHtml += '<td>' + whole_amount_interest_calculation_flag + '</td>';
								strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_id + '</td>';
								strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_margin + '</td>';
								strHtml += '<td>' + flat_rate_flag + '</td>';
								strHtml += '<td>' + billing_interest_flag + '</td>';
						
								strHtml += "</tr>";
							}
							document.getElementById("dataTableInterestPlan").innerHTML = strHtml;
							
						}else{
							document.getElementById("dataTableInterestPlan").innerHTML = '';
						}*/

						
						document.getElementById("detail").style.display = 'block';
						
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					},
					complete: function() { _hideLoading(); }
				});
			

			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
		
			});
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