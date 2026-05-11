
	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var str020 = '';var str040 = '';var str055 = '';var str057 = '';var str058 = '';var strAPPS_09 = '';
	var str003 = '';var str013 = '';var str019 = '';var str006 = '';var str007 = '';
	//var listCreditAccount = [];
	//var listCounterpartyEntity = [];
	//var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/
	var permRunGraph = [];
	var numPage = 1;
	var ostdMonthly = {};
	var finalOutstaningMonthly = {};
    var mmode = '';
    var PrgMode = 'FINAL';
    
    var LKFieldsConfig = [];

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
				url: "../creditmovement/otdm/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					LKFieldsConfig = res.lkFieldsConfig;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCreditMovementOstm").disabled = false;
					}else{
						document.getElementById("btn_addCreditMovementOstm").disabled = true;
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
				    
					
	              
					rdt019 = classification.rdt019;
										
					str019 = '<option value="">--Select Option--</option>';
			        rdt019.forEach(obj019 => {str019 += '<option value="'+obj019.cls_code+'">'+obj019.cls_code+' - '+obj019.description+'</option>';});
			        document.getElementById("search_account_status").innerHTML= str019;
					
			        $("#search_account_status").val('').change();
			        
			        
			        
					if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';
							strHtml += '<span id="">' + ostdMonthly[LKFieldsConfig[i].fields_name] + '</span>';
							strHtml += '</div>';
							strHtml += '</div>';
							strHtml += '</div>';
						}
						document.getElementById("viewLKFieldsConfig").innerHTML = strHtml;

						strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							console.log('fields_name : ',LKFieldsConfig[i].fields_name );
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
					}else{
						document.getElementById("viewLKFieldsConfig").innerHTML = "";
						document.getElementById("editLKFieldsConfig").innerHTML = "";
					}



				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_application_id').text(); 
			$('#search_application_status').select2(); 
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
	
				rdt019 = classification.rdt019; 
				rdt020 = classification.rdt020; 
				rdt006 = classification.rdt006;
				rdt007 = classification.rdt007;
				rdt042 = classification.rdt042;

				//rdtAPP_17 = classification.rdtAPP_17;
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.account_id = $("#search_account_id").val() || '';
					configData.account_status = $("#search_account_status").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../creditmovement/otdm/search',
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
								var currency_obj = rdt020.find(obj => obj.cls_code == data[i].currency);
								if (currency_obj) {
                                  strHtml += '<td>' + currency_obj.cls_code + " - " + currency_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].currency + '</td>';
								} 
								strHtml += '<td align ="right">' +  data[i].outstanding_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")  + '</td>';
								var account_status_obj = rdt019.find(obj => obj.cls_code == data[i].account_status);
								if (account_status_obj) {
                                  strHtml += '<td>' + account_status_obj.cls_code + " - " + account_status_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].account_status + '</td>';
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
				"order": [[ 2, "asc" ],[ 3, "asc" ],[ 5, "asc" ]],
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
			//listCounterpartyEntity = [];
			//listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt020 = classification.rdt020;
			rdt019 = classification.rdt019;
			rdt007 = classification.rdt007;
			rdt006 = classification.rdt006;
			rdt042 = classification.rdt042;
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

			var aacc_obj = rdt006.find(eml => eml.cls_code == obj.asset_and_contingent_class);
			if (aacc_obj) {
				document.getElementById("txt_asset_and_contingent_class").innerHTML = aacc_obj.cls_code + " - " + aacc_obj.description;
			} else {
				document.getElementById("txt_asset_and_contingent_class").innerHTML = obj.asset_and_contingent_class;
			}	
			var aaccr_obj = rdt007.find(eml => eml.cls_code == obj.asset_and_contingent_class_reason);
			if (aaccr_obj) {
				document.getElementById("txt_asset_and_contingent_class_reason").innerHTML = aaccr_obj.cls_code + " - " + aaccr_obj.description;
			} else {
				document.getElementById("txt_asset_and_contingent_class_reason").innerHTML = obj.asset_and_contingent_class_reason;
			}	
			var currency_obj = rdt020.find(eml => eml.cls_code == obj.currency);
			if (currency_obj) {
				document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
			} else {
				document.getElementById("txt_currency").innerHTML = obj.currency;
			}	
             
            document.getElementById("txt_outstanding_amount_in_original_currency").innerHTML = '<span>'+obj.outstanding_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_outstanding_amount_in_baht").innerHTML = '<span>'+obj.outstanding_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_credit_equivalent_amount_in_baht").innerHTML = '<span>'+obj.credit_equivalent_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_accrued_fee_amount_in_baht").innerHTML = '<span>'+obj.accrued_fee_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_accrued_interest_receivables_in_baht").innerHTML = '<span>'+obj.accrued_interest_receivables_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_undue_interest_receivables_in_baht").innerHTML = '<span>'+obj.undue_interest_receivables_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_contractual_interest_receivables_in_baht").innerHTML = '<span>'+obj.contractual_interest_receivables_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_current_effective_interest_rate").innerHTML = '<span>'+obj.current_effective_interest_rate.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_unearned_revenue_in_original_currency").innerHTML = '<span>'+obj.unearned_revenue_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_unearned_revenue_in_baht").innerHTML = '<span>'+obj.unearned_revenue_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_total_interest_and_fee_rate").innerHTML = '<span>'+obj.total_interest_and_fee_rate.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_suspended_interest_amount_in_baht").innerHTML = '<span>'+obj.suspended_interest_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_days_past_due").innerHTML = '<span>'+obj.days_past_due.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            //document.getElementById("txt_account_status").innerHTML = obj.account_status;
			var account_status_obj = rdt019.find(eml => eml.cls_code == obj.account_status);
			if (account_status_obj) {
				document.getElementById("txt_account_status").innerHTML = account_status_obj.cls_code + " - " + account_status_obj.description;
			} else {
				document.getElementById("txt_account_status").innerHTML = obj.account_status;
			}		
            document.getElementById("txt_unamortized_modification_gain_loss_amount_in_baht").innerHTML = '<span>'+obj.unamortized_modification_gain_loss_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_unamortized_loan_related_fee_amount_in_baht").innerHTML = '<span>'+obj.unamortized_loan_related_fee_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_unamortized_loan_related_cost_amount_in_baht").innerHTML = '<span>'+obj.unamortized_loan_related_cost_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            document.getElementById("txt_below_market_rate_loan_adjusted_amount_in_baht").innerHTML = '<span>'+obj.below_market_rate_loan_adjusted_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';

  		
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Account ID : '+ obj.account_id + ' '+ obj.display_name_rdt;
			

			
				var data = {};
				//data.counterparty_id = obj.counterparty_id;
				data.account_id = obj.account_id;
				data.pcs_dte = obj.pcs_dte;
				data.data_date = obj.data_date;
				data.dept_code = obj.dept_code;
				data.freq = obj.freq;
				$.ajax({
					url: '../creditmovement/otdm/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						ostdMonthly = res.ostdMonthly;
						finalOutstaningMonthly = res.finalOutstaningMonthly;
						LKFieldsConfig = res.lkFieldsConfig;

						if(res.permUpdate == true){
							document.getElementById("btn_editCreditMovementOstm").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editCreditMovementOstm").disabled = true;
							}else{
								document.getElementById("btn_editCreditMovementOstm").disabled = false;
							}
						}else{
							
							document.getElementById("btn_editCreditMovementOstm").disabled = true;
							
						}
						
						if (LKFieldsConfig.length > 0) {
						var strHtml = "";
						for (var i = 0; i < LKFieldsConfig.length; i++) {
							strHtml += '<div class="col-md-6">';
							strHtml += '<div class="position-relative row form-group">';
							strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
							strHtml += '<div class="col-sm-7 col-form-label">';

							if(ostdMonthly[LKFieldsConfig[i].fields_name] != null && ostdMonthly[LKFieldsConfig[i].fields_name] != ''){
								
							
								if (LKFieldsConfig[i].display_name_type.toUpperCase() == "DECIMAL") {
									strHtml += '<span id="">' + parseFloat(ostdMonthly[LKFieldsConfig[i].fields_name])
									    .toFixed(2) // เพิ่ม .00
									    .replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") // ใส่คอมมา
									    + '</span>';
	
								} else if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
										var data = ostdMonthly[LKFieldsConfig[i].fields_name] || "";
										if(data != ""){
											var parts = data.split("-");
											var formattedDate = parts[2] + "/" + parts[1] + "/" + parts[0];
											ostdMonthly[LKFieldsConfig[i].fields_name] = formattedDate;
									strHtml += '<span id="">' + formattedDate + '</span>';
										}
								}else{
									strHtml += '<span id="">' + ostdMonthly[LKFieldsConfig[i].fields_name] + '</span>';
	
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

					}else{
						document.getElementById("viewLKFieldsConfig").innerHTML = "";
						document.getElementById("editLKFieldsConfig").innerHTML = "";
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
			data.id = obj.account_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Outstanding_Monthly";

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
				url: "../creditmovement/otdm/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"OTDM");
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