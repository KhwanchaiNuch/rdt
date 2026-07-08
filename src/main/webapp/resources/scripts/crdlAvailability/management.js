var selectRemove = [];
var management = function() {
	var _loadingCount = 0;
	var _loadingTimer = null;

	function _showLoading() {
		_loadingCount++;
		if (_loadingCount === 1) {
			if (!$('#_mgmt_loading_overlay').length) {
				$('body').append('<div id="_mgmt_loading_overlay" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.4);z-index:99999;display:flex;align-items:center;justify-content:center;"><div style="background:#fff;padding:24px 48px;border-radius:8px;font-size:16px;box-shadow:0 4px 16px rgba(0,0,0,0.2);"><i class=\"fa fa-spinner fa-spin\" style=\"margin-right:10px;\"></i>Loading...</div></div>');
			} else {
				$('#_mgmt_loading_overlay').show();
			}
			clearTimeout(_loadingTimer);
			_loadingTimer = setTimeout(function() {
				_loadingCount = 0;
				$('#_mgmt_loading_overlay').hide();
			}, 30000);
		}
	}

	function _hideLoading() {
		_loadingCount--;
		if (_loadingCount <= 0) {
			_loadingCount = 0;
			clearTimeout(_loadingTimer);
			setTimeout(function() { $('#_mgmt_loading_overlay').hide(); }, 300);
		}
	}

	

	return {
		getListCrdlAvailability: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {
			
			crdlAvailability = {};
			finalcrdlAvailability = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';
			 
			document.getElementById("modaltitle").innerHTML = 'Add Credit Line Availability';

			rdt019 = classification.rdt019;
			rdt020 = classification.rdt020;
			  
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str019 = '<option value="">--Select Option--</option>';
			rdt019.forEach(obj => {str019 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			  
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			document.getElementById("credit_line_status").innerHTML= str019; $('#credit_line_status').select2();
			 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
            $("#credit_line_id").val(''); $( "#credit_line_id" ).removeClass("is-invalid");
            $("#currency").val('').change(); 
            $("#available_balance_in_original_currency").val('');  $("#available_balance_in_original_currency").removeClass("is-invalid");
            $("#available_balance_in_baht").val('');  $("#available_balance_in_baht").removeClass("is-invalid");
            $("#credit_line_status").val('').change();
            $("#undrawn_exposure_at_default_undrawn_ead_in_baht").val(''); 
            $("#undrawn_expected_credit_loss_undrawn_ecl_in_baht").val('');  $("#undrawn_expected_credit_loss_undrawn_ecl_in_baht").removeClass("is-invalid");
            $("#undrawn_provision_for_loan_loss_amount_in_baht").val('');  $("#undrawn_provision_for_loan_loss_amount_in_baht").removeClass("is-invalid");
 			
			$("#unamortized_modification_gain_loss_amount_in_baht").val(''); 
			$("#unamortized_loan_related_fee_amount_in_baht").val('');
			$("#unamortized_loan_related_cost_amount_in_baht").val('');
			$("#below_market_rate_loan_adjusted_amount_in_baht").val('');

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			configData = {};
            configData.mode = "edit"
            mode = m; 
			document.getElementById("modaltitle").innerHTML = 'Edit Credit Line Availability';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Credit Line Availability';
			}
			
			 
			rdt019 = classification.rdt019;
			rdt020 = classification.rdt020;
			 
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str019 = '<option value="">--Select Option--</option>';
			rdt019.forEach(obj => {str019 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			 
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			document.getElementById("credit_line_status").innerHTML= str019; $('#credit_line_status').select2();	

			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});

			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
            $("#credit_line_id").val(''); $( "#credit_line_id" ).removeClass("is-invalid");
            $("#currency").val('').change(); 
            $("#available_balance_in_original_currency").val('');  $("#available_balance_in_original_currency").removeClass("is-invalid");
            $("#available_balance_in_baht").val('');  $("#available_balance_in_baht").removeClass("is-invalid");
            $("#credit_line_status").val('').change();
            $("#undrawn_exposure_at_default_undrawn_ead_in_baht").val(''); 
            $("#undrawn_expected_credit_loss_undrawn_ecl_in_baht").val('');  $("#undrawn_expected_credit_loss_undrawn_ecl_in_baht").removeClass("is-invalid");
            $("#undrawn_provision_for_loan_loss_amount_in_baht").val('');  $("#undrawn_provision_for_loan_loss_amount_in_baht").removeClass("is-invalid");
 
 			$("#unamortized_modification_gain_loss_amount_in_baht").val(''); 
			$("#unamortized_loan_related_fee_amount_in_baht").val('');
			$("#unamortized_loan_related_cost_amount_in_baht").val('');
			$("#below_market_rate_loan_adjusted_amount_in_baht").val('');
			 
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(crdlAvailability);
			console.log("data : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/creditlineavailability/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
					crdlAvailability = res.crdlAvailability;

					$("#data_date").val(crdlAvailability.data_date); $( "#data_date" ).removeClass("is-invalid");
            		$("#credit_line_id").val(crdlAvailability.credit_line_id); $( "#credit_line_id" ).removeClass("is-invalid");
           			$("#currency").val(crdlAvailability.currency).change(); 
            		$("#available_balance_in_original_currency").val(crdlAvailability.available_balance_in_original_currency);  $("#available_balance_in_original_currency").removeClass("is-invalid");
            		$("#available_balance_in_baht").val(crdlAvailability.available_balance_in_baht);  $("#available_balance_in_baht").removeClass("is-invalid");
            		$("#credit_line_status").val(crdlAvailability.credit_line_status).change();
            		$("#undrawn_exposure_at_default_undrawn_ead_in_baht").val(crdlAvailability.undrawn_exposure_at_default_undrawn_ead_in_baht); 
            		$("#undrawn_expected_credit_loss_undrawn_ecl_in_baht").val(crdlAvailability.undrawn_expected_credit_loss_undrawn_ecl_in_baht);  $("#undrawn_expected_credit_loss_undrawn_ecl_in_baht").removeClass("is-invalid");
            		$("#undrawn_provision_for_loan_loss_amount_in_baht").val(crdlAvailability.undrawn_provision_for_loan_loss_amount_in_baht);  $("#undrawn_provision_for_loan_loss_amount_in_baht").removeClass("is-invalid");
 
					$("#unamortized_modification_gain_loss_amount_in_baht").val(crdlAvailability.unamortized_modification_gain_loss_amount_in_baht); 
					$("#unamortized_loan_related_fee_amount_in_baht").val(crdlAvailability.unamortized_loan_related_fee_amount_in_baht);
					$("#unamortized_loan_related_cost_amount_in_baht").val(crdlAvailability.unamortized_loan_related_cost_amount_in_baht);
					$("#below_market_rate_loan_adjusted_amount_in_baht").val(crdlAvailability.below_market_rate_loan_adjusted_amount_in_baht); 

					if(mode == 'copy'){ 
						delete crdlAvailability['OBJID'];
						delete crdlAvailability['GRPHID'];
					}
	
			
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
			
			
			
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			crdlAvailability = obj; 
			delete crdlAvailability["GRPHID"];	
			management.edit('copy');
			
		},
		submit: function () {
			configData = {};
			configData.mode = mode; 
			//configData = {};
			configData.data = {}
			configData.data = crdlAvailability;
			configData.data.data_date = $("#data_date").val() || ''; 
			configData.data.credit_line_id = $("#credit_line_id").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.available_balance_in_original_currency = $("#available_balance_in_original_currency").val() || '';
			configData.data.available_balance_in_baht = $("#available_balance_in_baht").val() || '';
			configData.data.credit_line_status = $("#credit_line_status").val() || '';
			configData.data.undrawn_exposure_at_default_undrawn_ead_in_baht = $("#undrawn_exposure_at_default_undrawn_ead_in_baht").val() || '';
			configData.data.undrawn_expected_credit_loss_undrawn_ecl_in_baht = $("#undrawn_expected_credit_loss_undrawn_ecl_in_baht").val() || '';
			configData.data.undrawn_provision_for_loan_loss_amount_in_baht = $("#undrawn_provision_for_loan_loss_amount_in_baht").val() || '';

			configData.data.unamortized_modification_gain_loss_amount_in_baht = $("#unamortized_modification_gain_loss_amount_in_baht").val() || '';
			configData.data.unamortized_loan_related_fee_amount_in_baht = $("#unamortized_loan_related_fee_amount_in_baht").val() || '';
			configData.data.unamortized_loan_related_cost_amount_in_baht = $("#unamortized_loan_related_cost_amount_in_baht").val() || '';
			configData.data.below_market_rate_loan_adjusted_amount_in_baht = $("#below_market_rate_loan_adjusted_amount_in_baht").val() || '';

			configData.data.dept_code = $("#dept_code").val() || '';
 			configData.finalcrdlAvailability = finalcrdlAvailability;
 			console.log('pong : crdlAvailability',crdlAvailability);
			console.log(configData);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			
			if(configData.data.credit_line_id == ''){$( "#credit_line_id" ).addClass("is-invalid"); }else{$( "#credit_line_id" ).removeClass("is-invalid");}
			 
			if(configData.data.currency == ''){
				$( "#form-group_currency .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_currency .select2-selection--single" ).removeClass("is-invalid");
			}
			 
			if(configData.data.available_balance_in_original_currency == ''){$( "#available_balance_in_original_currency" ).addClass("is-invalid"); }else{$( "#available_balance_in_original_currency" ).removeClass("is-invalid");}
 
  			if(configData.data.available_balance_in_baht == ''){$( "#available_balance_in_baht" ).addClass("is-invalid"); }else{$( "#available_balance_in_baht" ).removeClass("is-invalid");}

			if(configData.data.credit_line_status == ''){
				$( "#form-group_credit_line_status .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_credit_line_status .select2-selection--single" ).removeClass("is-invalid");
			}		

			if(configData.data.undrawn_expected_credit_loss_undrawn_ecl_in_baht == ''){$( "#undrawn_expected_credit_loss_undrawn_ecl_in_baht" ).addClass("is-invalid"); }else{$( "#undrawn_expected_credit_loss_undrawn_ecl_in_baht" ).removeClass("is-invalid");}
 
			if(configData.data.undrawn_provision_for_loan_loss_amount_in_baht == ''){$( "#undrawn_provision_for_loan_loss_amount_in_baht" ).addClass("is-invalid"); }else{$( "#undrawn_provision_for_loan_loss_amount_in_baht" ).removeClass("is-invalid");}


			console.log("configData : ",configData);
			
			if(configData.data.data_date != ''  
			 	&& configData.data.credit_line_id != ''  
				&& configData.data.currency != '' 
				&& configData.data.available_balance_in_original_currency != '' 
				&& configData.data.available_balance_in_baht != '' 
				&& configData.data.credit_line_status != '' 
				&& configData.data.undrawn_expected_credit_loss_undrawn_ecl_in_baht  != '' 
				&& configData.data.undrawn_provision_for_loan_loss_amount_in_baht != ''
				&& configData.data.dept_code != '' 
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/creditlineavailability/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);
				
						if (res.status == "SUCCESS") {
                            toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								objDetail = configData.data;
						   	   page.search(numPage);
							}
                        } else {
                            toastr.error('Failed added data ! ' + res.msg);
                        }
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
				
			}else{
				toastr.error('Required Data ');
			}
		},
		
		  
		remove: function(){
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });
			
			document.getElementById('modal_delete_data').innerHTML=''+selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
		},
		confirmRemove: function(){
			$("#modal-delete").modal("hide");
			_showLoading();
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/creditlineavailability/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success(res.msg);
							$('#_mgmt_loading_overlay').hide();
						}, 500);
						page.search(numPage);
					}else{
						setTimeout(function() {
							toastr.error(res.msg);
							$('#_mgmt_loading_overlay').hide();
						}, 500);
				
						
					}
			
				}, error: function(xhr, ajaxOptions, thrownError) {					
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						$('#_mgmt_loading_overlay').hide();
					}, 500)
				
				}
			});
	
		},
		selectCreditAccount: function (id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_entity").val('');
			document.getElementById("dataTableCreditAccount").innerHTML= '';
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		
			
			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
		
		},
		searchCreditAccount : function () {
			console.log('searchCreditAccount');
			
			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';
			if(search_select_CreditAccount != ''){
				document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditAccount").disabled = true;
				
				configData = {};
				configData.data = search_select_CreditAccount;
				var table = $('#tableCreditAccount').DataTable();
				document.getElementById("dataTableCreditAccount").innerHTML = '';
				table.clear().draw();
				table.destroy();
			
				$.ajax({
					url: '/rdt/counterpartyweb/getdatalist',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {	
						console.log(res);
						var option = res.data;
						var strHtml = '';
						option.forEach(option => {
							option.id = objSelected.id;
							var obj = JSON.stringify(option);
							strHtml += "<tr ondblclick='management.selectRoleCreditAccount(" + obj + ")'>";
							strHtml += '<td>'+option.account_id+'</td>';
							strHtml += '<td>'+option.entity_id+'</td>';
							strHtml += '<td>'+option.original_contract_number+'</td>';
							strHtml += '</tr>'
						});
						document.getElementById("dataTableCreditAccount").innerHTML= strHtml;
						
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditAccount").innerHTML= '';
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
						toastr.error("Search Data Error");
					}
				});
				
				
			}
			
		},
		selectRoleCreditAccount : function (obj) {
			document.getElementById(obj.id).value = obj.account_id;

			setTimeout(function() { $("#modalCreditAccount").modal("hide"); }, 100);	
		},
		
		
		updateTableCreditAccount: function() {		
			$("#tableCreditAccount").DataTable();	
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;	
		},	
		
		/*######################################################*/
		
	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListCrdlAvailability($('#data_date').val());
	});

});
