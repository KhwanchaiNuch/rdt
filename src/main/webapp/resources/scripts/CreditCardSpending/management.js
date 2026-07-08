var selectRemove = [];
creditCardSpending = {};
finalCreditCardSpending = {};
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
		getListCreditCardSpending: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add : function(mode){
			
			creditCardSpending = {};
			finalCreditCardSpending = {};
			configData.mode = "add"
			mmode = 'add';	
			console.log("mmode : ",mmode);	
						
			console.log('classification : ',classification);		
			rdt020 = classification.rdt020;			
			console.log("rdt020 : ",rdt020);
						
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj020 => {str020 += '<option value="'+obj020.cls_code+'">'+obj020.cls_code+' - '+obj020.description+'</option>';});
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
	
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});

			$("#data_date").val(''); 
			$("#account_id").val('');
			$("#currency").val('').change();
			$("#domestic_spending_amount_in_original_currency").val('')	;
			$("#domestic_spending_amount_in_baht").val('');
			$("#oversea_spending_amount_in_original_currency").val('');
			$("#oversea_spending_amount_in_baht").val('');
			$("#cash_advance_amount_in_original_currency").val('');
			$("#cash_advance_amount_in_baht").val('');
			if(mode){
				document.getElementById("modaltitle").innerHTML = 'Add New Credit Card Spending';	
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}
			
			creditCardSpending = {};
			$( "#data_date" ).removeClass("is-invalid");
			$("#account_id").removeClass("is-invalid");
			$("#currency").removeClass("is-invalid");
			$("#domestic_spending_amount_in_original_currency").removeClass("is-invalid");
			$("#domestic_spending_amount_in_baht").removeClass("is-invalid");
			$("#oversea_spending_amount_in_original_currency").removeClass("is-invalid");
			$("#oversea_spending_amount_in_baht").removeClass("is-invalid");
			$("#cash_advance_amount_in_original_currency").removeClass("is-invalid");
			$("#cash_advance_amount_in_baht").removeClass("is-invalid");
			

		},
		edit : function(mode){
			configData = {};
			configData.mode = "edit"
			mmode = 'edit';
			document.getElementById("modaltitle").innerHTML = 'Edit Credit Card Spending';
			if(mode == 'copy'){
				configData.mode = "copy"
				mmode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Credit Card Spending';
			}			
/*			if(mode != 'copy'){
				document.getElementById("modaltitle").innerHTML = 'Edit Credit Card Spending';	
			}else{
				document.getElementById("modaltitle").innerHTML = 'Copy Credit Card Spending';
			}*/
			
				$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$("#account_id").val('');
			$("#currency").val('').change();
			$("#domestic_spending_amount_in_original_currency").val('');
			$("#domestic_spending_amount_in_baht").val('');
			$("#oversea_spending_amount_in_original_currency").val('');
			$("#oversea_spending_amount_in_baht").val('');
			$("#cash_advance_amount_in_original_currency").val('');
			$("#cash_advance_amount_in_baht").val('');
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(creditCardSpending);
			console.log("data : ",data);
			
			$.ajax({
				url: '/rdt/maintenance/crd/creditcardspending/detail',
				type: "POST",
				data: data, // look data
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res){
					
					creditCardSpending = res.creditCardSpending;
					finlCreditCardSpending = res.finalCreditCardSpending
					console.log("creditCardSpending : ",creditCardSpending);
					
					
					str020 = '<option value="">--Select Option--</option>';
					rdt020.forEach(obj020 => {str020 += '<option value="'+obj020.cls_code+'">'+obj020.cls_code+' - '+obj020.description+'</option>';});
					document.getElementById("currency").innerHTML= str020; $('#currency').select2();
					
					$("#data_date").val(creditCardSpending.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#account_id").val(creditCardSpending.account_id);
					$("#currency").val(creditCardSpending.currency).change();
					$("#domestic_spending_amount_in_original_currency").val(creditCardSpending.domestic_spending_amount_in_original_currency);
					$("#domestic_spending_amount_in_baht").val(creditCardSpending.domestic_spending_amount_in_baht);
					$("#oversea_spending_amount_in_original_currency").val(creditCardSpending.oversea_spending_amount_in_original_currency);
					$("#oversea_spending_amount_in_baht").val(creditCardSpending.oversea_spending_amount_in_baht);
					$("#cash_advance_amount_in_original_currency").val(creditCardSpending.cash_advance_amount_in_original_currency);
					$("#cash_advance_amount_in_baht").val(creditCardSpending.cash_advance_amount_in_baht);
					$("#dept_code").val(creditCardSpending.dept_code); 
					
					if(mode != 'copy'){
						creditCardSpending = res.creditCardSpending;
						
					}else {
						delete creditCardSpending['OBJID'];
						delete creditCardSpending['GRPHID'];
					}
				}, error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			creditCardSpending = obj;
			delete creditCardSpending["GRPHID"];	
			management.edit('copy');
		},
		submit : function(){			
			//configData = {};
			configData.mode = mmode; 			
			configData.data = {}
			configData.data = creditCardSpending;
			console.log("Config Data : ",configData.data);
			
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.account_id = $("#account_id").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.domestic_spending_amount_in_original_currency = $("#domestic_spending_amount_in_original_currency").val() || '';
			configData.data.domestic_spending_amount_in_baht = $("#domestic_spending_amount_in_baht").val() || '';
			configData.data.oversea_spending_amount_in_original_currency = $("#oversea_spending_amount_in_original_currency").val() || '';
			configData.data.oversea_spending_amount_in_baht = $("#oversea_spending_amount_in_baht").val() || '';
			configData.data.cash_advance_amount_in_original_currency = $("#cash_advance_amount_in_original_currency").val() || '';
			configData.data.cash_advance_amount_in_baht = $("#cash_advance_amount_in_baht").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			
			configData.finalCreditCardSpending = finalCreditCardSpending;			
	 		console.log('finalCreditCardSpending',finalCreditCardSpending);
			console.log(configData);	
			console.log('mode :',configData.mode);		
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.account_id == ''){$( "#account_id" ).addClass("is-invalid"); }else{$( "#account_id" ).removeClass("is-invalid");}
			if(configData.data.domestic_spending_amount_in_original_currency == ''){$( "#domestic_spending_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#domestic_spending_amount_in_original_currency" ).removeClass("is-invalid");}
			if(configData.data.domestic_spending_amount_in_baht == ''){$( "#domestic_spending_amount_in_baht" ).addClass("is-invalid"); }else{$( "#domestic_spending_amount_in_baht" ).removeClass("is-invalid");}
			if(configData.data.oversea_spending_amount_in_original_currency == ''){$( "#oversea_spending_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#oversea_spending_amount_in_original_currency" ).removeClass("is-invalid");}
			if(configData.data.oversea_spending_amount_in_baht == ''){$( "#oversea_spending_amount_in_baht" ).addClass("is-invalid"); }else{$( "#oversea_spending_amount_in_baht" ).removeClass("is-invalid");}
			
			if(configData.data.cash_advance_amount_in_original_currency == ''){$( "#cash_advance_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#cash_advance_amount_in_original_currency" ).removeClass("is-invalid");}
			if(configData.data.cash_advance_amount_in_baht == ''){$( "#cash_advance_amount_in_baht" ).addClass("is-invalid"); }else{$( "#cash_advance_amount_in_baht" ).removeClass("is-invalid");}
			
			if(configData.data.currency == ''){
				$( "#form-group_currency .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_currency .select2-selection--single" ).removeClass("is-invalid");
			}
				
		
			if(configData.data.data_date != '' && configData.data.account_id != '' 
			&& configData.data.domestic_spending_amount_in_original_currency != '' && configData.data.domestic_spending_amount_in_baht != '' 
			&& configData.data.oversea_spending_amount_in_original_currency != '' && configData.data.oversea_spending_amount_in_baht !=''
			&& configData.data.cash_advance_amount_in_original_currency !='' && configData.data.cash_advance_amount_in_baht !='' ){
				console.log("Config Data : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/creditcardspending/processing',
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
				url: '/rdt/maintenance/crd/creditcardspending/remove',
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
	
			
			strHtml =  '<th>Account Id</th> <th>Entity Id</th> <th>Original Contract Number</th> <th>Currency</th>';
			
			document.getElementById("dataTableCA").innerHTML= strHtml;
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
							strHtml += '<td>'+option.currency+'</td>';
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
			$("#currency").val(obj.currency).change(); 
		 
		
			var input, filter, ul, li, a, i;
			 var list   = document.getElementById('currency'); 
  			input = obj.currency;
  			console.log(input);
  			
  			div = document.getElementById("form-group_currency");
  			a = div.getElementsByTagName("option");
  			for (i = 0; i < a.length; i++) {
   			txtValue = a[i].textContent || a[i].innerText;
    			if (txtValue.toUpperCase().indexOf(input) > -1) {
      				list.selectedIndex = i;
    			} 
    			
  			}
  			console.log(list.selectedIndex);
      		console.log(a[list.selectedIndex].text);
  			str020 = '<option value="'+ obj.currency +'">'+ a[list.selectedIndex].text +'</option>';
  			rdt020.forEach(obj020 => {str020 += '<option value="'+obj020.cls_code+'">'+obj020.cls_code+' - '+obj020.description+'</option>';});
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			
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
		management.getListCreditCardSpending($('#data_date').val());
	});

});
