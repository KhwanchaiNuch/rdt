var selectRemove = [];
var management = function(){

	function buildOption(list) {
		var html = '<option value="">--Select Option--</option>';
		if (list && list.length > 0) {
			list.forEach(function(obj) {
				html += '<option value="' + obj.cls_code + '">'
					 + obj.cls_code + ' - ' + obj.description
					 + '</option>';
			});
		}
		return html;
	}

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

	function loadClassification(ds, callback) {
		_showLoading();
		$.ajax({
			url: "/rdt/maintenance/crd/billingorexpectedpayment/getList?ds=" + (ds || ''),
			type: "GET",
			contentType: 'application/json',
			dataType: "json",
			crossDomain: true,
			success: function(res) {
				classification = res;
				try { callback(res); } catch(e) { console.error(e); }
				
			},
			error: function(xhr, ajaxOptions, thrownError) {
				toastr.error('Load data failed');
				
			},
			complete: function() {
				_hideLoading();
			}
		});
	}

	function reloadSelect2($el, data, value) {
		if (!$el || !$el.length) return;
		if ($el.hasClass("select2-hidden-accessible")) {
			$el.select2('destroy');
		}
		$el.html(buildOption(data));
		$el.select2({ width: '100%' });
		if (value === null || value === undefined || value === '') return;
		var strValue = String(value).trim();
		var matched = false;
		$el.find('option').each(function() {
			if (String($(this).val()).trim() === strValue) {
				$el.val($(this).val()).trigger('change');
				matched = true;
				return false;
			}
		});
		// ถ้าไม่ match - insert option ชั่วคราว เพื่อให้ user เห็นค่าเดิม
		if (!matched) {
			$el.append('<option value="' + strValue + '">' + strValue + '</option>');
			$el.val(strValue).trigger('change');
		}
	}

	return {
		getListBillingorExpectedPayment: function(ds, done) {
			var currentPaymentType = $("#payment_type").val() || "";

			loadClassification(ds, function(res) {
				rdt046 = res.rdt046;
				reloadSelect2($("#payment_type"), res.rdt046, currentPaymentType);

				if ($("#payment_type option[value='" + currentPaymentType + "']").length) {
					$("#payment_type").val(currentPaymentType).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListBillingorExpectedPayment($("#data_date").val());
		},
		add : function(mode){
			BillingorExpectedPayment = {};
			finalBillingorExpectedPayment = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ",mode);				
			
			document.getElementById("modaltitle").innerHTML = 'Add New Billing or Expected Payment';
			
			rdt046 = classification.rdt046;			
			console.log("rdt046 : ",rdt046);
		
			str046 = '<option value="">--Select Option--</option>';
			rdt046.forEach(obj046 => {str046 += '<option value="'+obj046.cls_code+'">'+obj046.cls_code+' - '+obj046.description+'</option>';});
			document.getElementById("payment_type").innerHTML= str046; $('#payment_type').select2();		
			
			$('#datadate').datetimepicker({ format: 'DD/MM/YYYY', });		
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid");
			$("#payment_type").val('').change();
			$("#payment_amount_in_baht").val(''); $( "#payment_amount_in_baht" ).removeClass("is-invalid");

			/*if(mode){
				document.getElementById("modaltitle").innerHTML = 'Add New Billing or Expected Payment';
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}*/
		
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function(m){
			configData = {};
            configData.mode = "edit"
            mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Billing or Expected Payment';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Billing or Expected Payment';
			}
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid"); 
			$("#payment_type").val('').change();
			$("#payment_amount_in_baht").val(''); $( "#payment_amount_in_baht" ).removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			var data = JSON.stringify(BillingorExpectedPayment);
			console.log("data : ",data);
			
			$.ajax({
				url: '/rdt/maintenance/crd/billingorexpectedpayment/detail',
				type: "POST",
				data: data, // look data
				contentType: 'billingorexpectedpayment/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res){
					console.log("res : ",res);
					BillingorExpectedPayment = res.BillingorExpectedPayment;
					finalBillingorExpectedPayment = res.finalBillingorExpectedPayment;
					
					str046 = '<option value="">--Select Option--</option>';
					rdt046.forEach(obj046 => {str046 += '<option value="'+obj046.cls_code+'">'+obj046.cls_code+' - '+obj046.description+'</option>';});
					document.getElementById("payment_type").innerHTML= str046;
							
					$("#data_date").val(BillingorExpectedPayment.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#account_id").val(BillingorExpectedPayment.account_id); $( "#account_id" ).removeClass("is-invalid");
					$("#payment_type").val(BillingorExpectedPayment.payment_type).change(); 
					$("#payment_amount_in_baht").val(BillingorExpectedPayment.payment_amount_in_baht); $( "#payment_amount_in_baht" ).removeClass("is-invalid");
					$("#dept_code").val(BillingorExpectedPayment.dept_code).change(); 
					
					if(mode == 'copy'){ 
						delete BillingorExpectedPayment['OBJID'];
						delete BillingorExpectedPayment['GRPHID'];
					}
					/*if(mode != 'copy'){
						BillingorExpectedPayment = res.BillingorExpectedPayment;
						
					}else {
						delete BillingorExpectedPayment['OBJID'];
					}*/
					management.getListBillingorExpectedPayment($("#data_date").val());
				}, error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			BillingorExpectedPayment = obj;
			delete BillingorExpectedPayment["GRPHID"];	
			management.edit('copy');
		},
		submit : function(){
			configData.mode = mode; 
			configData.data = {}
			configData.data = BillingorExpectedPayment;
						
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.account_id = $("#account_id").val() || '';
			configData.data.payment_type = $("#payment_type").val() || '';
			configData.data.payment_amount_in_baht = $("#payment_amount_in_baht").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalBillingorExpectedPayment = finalBillingorExpectedPayment;		
			
 			console.log("submit BillingorExpectedPayment : ",BillingorExpectedPayment);
			console.log("submit configData :",configData);
			console.log("submitmode :",configData.mode);	
					
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.account_id == ''){$( "#account_id" ).addClass("is-invalid"); }else{$( "#account_id" ).removeClass("is-invalid");}
			if(configData.data.payment_type == ''){
				$( "#form-group_payment_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_payment_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.payment_amount_in_baht == ''){$( "#payment_amount_in_baht" ).addClass("is-invalid"); }else{$( "#payment_amount_in_baht" ).removeClass("is-invalid");}			
			//if(configData.data.dept_code == ''){$( "#dept_code" ).addClass("is-invalid"); }else{$( "#dept_code" ).removeClass("is-invalid");}
			//var search_data_date = $("#search_data_date").val();
			console.log("Config Data before checknull : ",configData);
			
			if(configData.data.data_date != '' 
				&& configData.data.account_id != '' 
				&& configData.data.payment_type != '' 
				&& configData.data.payment_amount_in_baht != '' 
				&& configData.data.dept_code != ''
			){
				console.log("Config Data before send : ",configData);
				
				$.ajax({
					url: '/rdt/maintenance/crd/billingorexpectedpayment/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'billingorexpectedpayment/json; charset=UTF-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
						console.log("DetailSend : ",res);
						if(res.status == "SUCCESS"){
							toastr.success('Save Data Successfully');
							//page.search(numPage);
						    if (PrgMode == 'MANAGEMENT') {
						   	   page.search(numPage);
							}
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
				url: '/rdt/maintenance/crd/billingorexpectedpayment/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'billingorexpectedpayment/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success(res.msg);
							_hideLoading();
						}, 500);
						page.search(numPage);
					}else{
						setTimeout(function() {
							toastr.error(res.msg);
							_hideLoading();
						}, 500);
				
						
					}
			
				}, error: function(xhr, ajaxOptions, thrownError) {					
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						_hideLoading();
					}, 500)
				
				}
			});
	
		},
		selectCreditAccount: function (id) {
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
			console.log(obj);
	
			
			$("#account_id").val(obj.account_id) 
			console.log($("#account_id").val());
			/*document.getElementById("account_id").value = obj.account_id;*/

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
		management.getListBillingorExpectedPayment($('#data_date').val());
	});

});
