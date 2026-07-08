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
		getListOstdDaily: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {
			
			ostdDaily = {}; 
			finalOutstaningDaily = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';
			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];
			
			//document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			//document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			//document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';
			
			document.getElementById("modaltitle").innerHTML = 'Add New Outstanding Daily';
			
			
			//$("#dataTableAddRelatedLoanorInvestment").css("display", "none");
			//$("#dataTableAddBOTReferenceDocument").css("display", "none");
			//$("#dataTableAddRelatedDepositAccount").css("display", "none");
 
			 
			rdt020 = classification.rdt020;
			 
			 
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			 
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			 
			 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
            $("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid");
            $("#currency").val('').change(); 
            $("#outstanding_amount_in_original_currency").val(''); $("#outstanding_amount_in_original_currency").removeClass("is-invalid");


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			configData = {};
            configData.mode = "edit"
            mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Outstanding Daily';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Outstanding Daily';
			}
			 
			rdt020 = classification.rdt020;
			 
 
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			 
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
	
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
            $("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid"); 
            $("#currency").val('').change(); 
            $("#outstanding_amount_in_original_currency").val(''); $("#outstanding_amount_in_original_currency").removeClass("is-invalid");

			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(ostdDaily); 
			console.log("data : ",data); 
			$.ajax({
				url: '/rdt/maintenance/crd/outstandingdaily/detail',
				type: "POST",
				data: data, // look here! 
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
					ostdDaily = res.ostdDaily;
					finalOutstaningDaily = res.finalOutstaningDaily;
					
					$("#data_date").val(ostdDaily.data_date); $( "#data_date" ).removeClass("is-invalid");
            		$("#account_id").val(ostdDaily.account_id); $( "#account_id" ).removeClass("is-invalid"); 
            		$("#currency").val(ostdDaily.currency).change(); 
            		$("#outstanding_amount_in_original_currency").val(ostdDaily.outstanding_amount_in_original_currency); 
					$("#dept_code").val(ostdDaily.dept_code).change(); 
					if(mode == 'copy'){ 
						delete ostdDaily['OBJID'];
						delete ostdDaily['GRPHID'];
					}
	
			
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
			
			
			
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			ostdDaily = obj; 
			delete ostdDaily["GRPHID"];
			management.edit('copy');
			
		},
		submit: function () {
			configData.mode = mode; 
			configData.data = {}
			configData.data = ostdDaily;
			configData.data.data_date = $("#data_date").val() || ''; 
			configData.data.account_id = $("#account_id").val() || ''; 
			configData.data.currency = $("#currency").val() || '';
			configData.data.outstanding_amount_in_original_currency = $("#outstanding_amount_in_original_currency").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
            configData.finalOutstaningDaily = finalOutstaningDaily;
 			console.log('pong : ostdDaily',ostdDaily);
			console.log(configData);
			console.log('mode :',configData.mode);
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.account_id == ''){$( "#account_id" ).addClass("is-invalid"); }else{$( "#account_id" ).removeClass("is-invalid");}
	 
			if(configData.data.currency == ''){
				$( "#form-group_currency .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_currency .select2-selection--single" ).removeClass("is-invalid");
			}
			 
			if(configData.data.outstanding_amount_in_original_currency == ''){$( "#outstanding_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#outstanding_amount_in_original_currency" ).removeClass("is-invalid");}
			  
			//console.log("configData : ",configData);
			
			if(configData.data.data_date != ''  
			 	&& configData.data.account_id != ''  
				&& configData.data.currency != '' 
				&& configData.data.outstanding_amount_in_original_currency != ''  
				&& configData.data.dept_code != '' 
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/outstandingdaily/processing',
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
				url: '/rdt/maintenance/crd/outstandingdaily/remove',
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
			var data_date = $("#data_date").val() || '';
			if(search_select_CreditAccount != ''){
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
            $("#currency").val(obj.currency).change();  /*currency*/
            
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
		management.getListOstdDaily($('#data_date').val());
	});

});
