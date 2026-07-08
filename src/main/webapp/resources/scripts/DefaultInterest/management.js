var selectRemove = [];
defaultInterest = {};
finalDefaultInterest = {};
var management = function(){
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
		getListDefaultInterest: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add : function(){
			console.log('classification : ',classification);
			
			configData.mode = "add"
			mode = 'add';	
			console.log("mode : ",mode);		
						
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});


			$("#data_date").val(''); 
			$("#account_id").val('');
			$("#default_interest_rate").val('');
			$("#additional_interest_rate").val('');
			$("#base_interest_rate_for_default_interest_calculation").val('');
	
			
			if(mode){
				document.getElementById("modaltitle").innerHTML = 'Add New Default Interest';	
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}
			defaultInterest = {};
			$("#data_date").removeClass("is-invalid");
			$("#account_id").removeClass("is-invalid");
			$("#default_interest_rate").removeClass("is-invalid");
			$("#additional_interest_rate").removeClass("is-invalid");
			$("#base_interest_rate_for_default_interest_calculation").removeClass("is-invalid");

		},
		edit : function(m){
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Default Interest';
			
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Default Interest';
			}
									
			/*if(mode != 'copy'){
				document.getElementById("modaltitle").innerHTML = 'Edit Default Interest';	
			}else{
				document.getElementById("modaltitle").innerHTML = 'Copy Default Interest';
			}	*/		
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); 
			$("#account_id").val('');
			$("#default_interest_rate").val('');
			$("#additional_interest_rate").val('');
			$("#base_interest_rate_for_default_interest_calculation").val('');
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(defaultInterest);
			console.log("data : ",data);
			
			$.ajax({
				url: '/rdt/maintenance/crd/defaultinterest/detail',
				type: "POST",
				data: data, // look data
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res){
					
					defaultInterest = res.defaultInterest;
					finalDefaultInterest = res.finalDefaultInterest;
					console.log("Default Interest : ",defaultInterest);
					
					
					
					$("#data_date").val(defaultInterest.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#account_id").val(defaultInterest.account_id); 
					$("#default_interest_rate").val(defaultInterest.default_interest_rate);
					$("#additional_interest_rate").val(defaultInterest.additional_interest_rate);
					$("#base_interest_rate_for_default_interest_calculation").val(defaultInterest.base_interest_rate_for_default_interest_calculation);
		
					$("#dept_code").val(defaultInterest.dept_code); 

					if(mode == 'copy'){ 
						delete defaultInterest['OBJID'];
						delete defaultInterest['GRPHID'];
					}
					
			
				}, error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			defaultInterest = obj;
			delete defaultInterest["GRPHID"];
				
			management.edit('copy');
		},
		submit : function(){
			configData = {};
			configData.mode = mode; 
			configData.data = {};
			configData.data = defaultInterest;
			console.log("Config Data : ",configData.data);
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.account_id = $("#account_id").val()|| '';
			configData.data.default_interest_rate = $("#default_interest_rate").val()|| '';
			configData.data.additional_interest_rate = $("#additional_interest_rate").val()|| '';
			configData.data.base_interest_rate_for_default_interest_calculation = $("#base_interest_rate_for_default_interest_calculation").val()|| '';
			configData.data.dept_code = $("#dept_code").val()|| '';
			configData.finalDefaultInterest = finalDefaultInterest;
	 		console.log('configDatafinal : finalDefaultInterest',finalDefaultInterest);
			console.log(configData);	
			console.log('mode :',configData.mode);				
					
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.account_id == ''){$( "#account_id" ).addClass("is-invalid"); }else{$( "#account_id" ).removeClass("is-invalid");}
			if(configData.data.default_interest_rate == ''){$( "#default_interest_rate" ).addClass("is-invalid"); }else{$( "#default_interest_rate" ).removeClass("is-invalid");}
			if(configData.data.additional_interest_rate == ''){$( "#additional_interest_rate" ).addClass("is-invalid"); }else{$( "#additional_interest_rate" ).removeClass("is-invalid");}
			if(configData.data.base_interest_rate_for_default_interest_calculation == ''){$( "#base_interest_rate_for_default_interest_calculation" ).addClass("is-invalid"); }else{$( "#scheduled_repayment_date" ).removeClass("is-invalid");}
						
		
			if(configData.data.data_date != '' && configData.data.account_id != '' 
			&& configData.data.default_interest_rate != '' && configData.data.additional_interest_rate != '' 
			&& configData.data.base_interest_rate_for_default_interest_calculation != '' ){
				console.log("Config Data : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/defaultinterest/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
						console.log("Detail : ",res);
						if(res.status == "SUCCESS"){
							toastr.success('Save Data Successfully');
							page.search(numPage);
							$("#editModal").modal("hide");
							
							
						
						}else{
							toastr.error('Failed added data ! ' + res.msg);
						}
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
			}
		},
		selectRowDelete : function(){
			var type = [];
			$("input[name='selectRow']:checked").each(function (i) {
                type[i] = $(this).val();
            });

			if(type.length > 0){
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;"+type.length+"&nbsp; Rows"; 
			}else{
				document.getElementById("txtSelectRowDelete").innerHTML = ""; 
			}
		},
		remove : function(){
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });
			console.log(selectRemove);
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById('modal_delete_data').innerHTML=''+selectRemove.length;
		
		},
		confirmRemove : function(){
			$("#modal-delete").modal("hide");
			_showLoading();
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/defaultinterest/remove',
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
						document.getElementById("txtSelectRowDelete").innerHTML = ""; 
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
			var strHtml ='';
			objSelected = {};
			objSelected.id = id;
			$("#search_select_entity").val('');
			$("#search_select_CreditAccount").val('');
			

			document.getElementById("dataTableCreditAccount").innerHTML= '';
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		
			
			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
		
		},
		searchCreditAccount : function () {
			console.log('searchCreditAccount');

			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';
			var data_date = $("#data_date").val() || '';
			if(search_select_CreditAccount != '' ){
				document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditAccount").disabled = true;
				
				configData = {};
				configData.data = search_select_CreditAccount;
			    configData.data_date = data_date;
				var table = $('#tableCreditAccount').DataTable();
				document.getElementById("dataTableCreditAccount").innerHTML = '';
				table.clear().draw();
				table.destroy();

				$.ajax({
					url: '/rdt/credit/creditaccount/getdatalist',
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
			
	}
}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListDefaultInterest($('#data_date').val());
	});

});
