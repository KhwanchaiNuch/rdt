var selectRemove = [];
valuation = {};
finalValuation = {};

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
			url: "/rdt/maintenance/crd/valuation/getList?ds=" + (ds || ''),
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
		getListValuation: function(ds, done) {
			var currentAppraiserType = $("#appraiser_type").val() || "";

			loadClassification(ds, function(res) {
				rdt004 = res.rdt004;
				reloadSelect2($("#appraiser_type"), res.rdt004, currentAppraiserType);

				if ($("#appraiser_type option[value='" + currentAppraiserType + "']").length) {
					$("#appraiser_type").val(currentAppraiserType).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListValuation($("#data_date").val());
		},
		add : function(mode){

			configData.mode = "add"
			mode = 'add';	
			console.log("mode : ",mode);	
						
			console.log('classification : ',classification);			
			rdt004 = classification.rdt004;
			
			document.getElementById("modaltitle").innerHTML = 'Add New Valuation';	
						
			str004 = '<option value="">--Select Option--</option>';
			rdt004.forEach(obj004 => {str004 += '<option value="'+obj004.cls_code+'">'+obj004.cls_code+' - '+obj004.description+'</option>';});
			document.getElementById("appraiser_type").innerHTML= str004; $('#appraiser_type').select2();		
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationvaluationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
		//	$("#valuation_date").val(''); $( "#valuation_date" ).removeClass("is-invalid");
			$("#valuation_group_id").val(''); $( "#valuation_group_id" ).removeClass("is-invalid");
			$("#appraiser_type").val('').change(); $( "#appraiser_type" ).removeClass("is-invalid");
			$("#market_price_in_baht").val(''); $( "#market_price_in_baht" ).removeClass("is-invalid");
			$("#valuation_price_in_baht").val(''); $( "#valuation_price_in_baht" ).removeClass("is-invalid");

/*			if(mode){
				document.getElementById("modaltitle").innerHTML = 'Add New Valuation';	
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}*/
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
			edit : function(m){
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Valuation';
			
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Valuation';
			}							
/*			if(mode != 'copy'){
			document.getElementById("modaltitle").innerHTML = 'Edit Valuation';
			}
			else{
			document.getElementById("modaltitle").innerHTML = 'Copy Valuation';	
			}*/

			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationvaluationdate').datetimepicker({format: 'DD/MM/YYYY',});

			$("#data_date").val('');
			$("#valuation_date").val('');
			$("#valuation_group_id").val('');
			$("#appraiser_type").val('').change();
			$("#market_price_in_baht").val('');
			$("#valuation_price_in_baht").val('');
		

			rdt004 = classification.rdt004;
			console.log("rdt004 : ",rdt004);
			
		
			str004 = '<option value="">--Select Option--</option>';
			rdt004.forEach(obj004 => {str004 += '<option value="'+obj004.cls_code+'">'+obj004.cls_code+' - 			'+obj004.description+'</option>';});
			document.getElementById("appraiser_type").innerHTML = str004;  $('#appraiser_type').select2();
			
		
			
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(valuation);
			console.log("data1 : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/valuation/detail',
				type: "POST",
				data: data, // look data
				contentType : 'valuation/json; charset=utf-8',
				dataType: "json",	
				crossDomain: true,
				success: function(res){
					
					console.log("res : ",res);
					valuation = res.valuation;
					finalValuation = res.finalValuation;

					$("#data_date").val(valuation.data_date);
					$("#valuation_date").val(valuation.valuation_date);
					$("#valuation_group_id").val(valuation.valuation_group_id);
					$("#appraiser_type").val(valuation.appraiser_type).change();
					$("#market_price_in_baht").val(valuation.market_price_in_baht);
					$("#valuation_price_in_baht").val(valuation.valuation_price_in_baht);
					$("#dept_code").val(valuation.dept_code);
					
					$( "#data_date" ).removeClass("is-invalid");
					//$( "#valuation_date" ).removeClass("is-invalid");
					$( "#valuation_group_id" ).removeClass("is-invalid");
					$( "#appraiser_type" ).removeClass("is-invalid");
					
					if(mode == 'copy'){ 
						delete valuation['OBJID'];
						delete valuation['GRPHID'];
					}
					
					/*if(mode != 'copy'){
						valuation = res.valuation;
						
					}else {
						delete valuation['OBJID'];
					}*/
					management.getListValuation($("#data_date").val());
				}, 
				error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			valuation = obj;
			delete valuation["GRPHID"];
			management.edit('copy');
		},
		submit : function(){		
			//configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = valuation;
			
			configData.data.data_date =$("#data_date").val() || '';
			configData.data.valuation_date = $("#valuation_date").val() || '';
			configData.data.valuation_group_id = $("#valuation_group_id").val() || '';
			configData.data.appraiser_type = $("#appraiser_type").val() || '';
			configData.data.market_price_in_baht = $("#market_price_in_baht").val() || '';
			configData.data.valuation_price_in_baht = $("#valuation_price_in_baht").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalValuation = finalValuation;

			console.log("Config Data : ",configData);
			objDetail = configData.data;

			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
		//	if(configData.data.valuation_date == ''){$( "#valuation_date" ).addClass("is-invalid"); }else{$( "#valuation_date" ).removeClass("is-invalid");}
			if(configData.data.valuation_group_id == ''){$( "#valuation_group_id" ).addClass("is-invalid"); }else{$( "#valuation_group_id" ).removeClass("is-invalid");}
			
			
			if(configData.data.appraiser_type == ''){
				$( "#form-group_appraiser_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_appraiser_type .select2-selection--single" ).removeClass("is-invalid");
			}
		
			
			if(configData.data.data_date != '' 
				&& configData.data.appraiser_type != '' 
				&&configData.data.valuation_group_id != '' 
			 ){
				console.log("Config Data : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/valuation/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'valuation/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
						console.log("Detail : ",res);
						if(res.status == "SUCCESS"){
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							page.search(numPage);						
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
				url: '/rdt/maintenance/crd/valuation/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'valuation/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success(res.msg);
							_hideLoading();
						}, 500);
						document.getElementById("txtSelectRowDelete").innerHTML = ""; 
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
		
		
	}
	
}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListValuation($('#data_date').val());
	});

});
