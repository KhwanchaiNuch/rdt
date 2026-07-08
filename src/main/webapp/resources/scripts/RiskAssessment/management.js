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
			url: "/rdt/maintenance/crd/riskassessment/getList?ds=" + (ds || ''),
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
		getListRiskAssessment: function(ds, done) {
			var currentReferenceType = $("#reference_type").val() || "";
			var currentRiskMeasurement = $("#risk_measurement").val() || "";

			loadClassification(ds, function(res) {
				rdt050 = res.rdt050;
				rdt054 = res.rdt054;
				reloadSelect2($("#reference_type"), res.rdt050, currentReferenceType);
				reloadSelect2($("#risk_measurement"), res.rdt054, currentRiskMeasurement);

				if ($("#reference_type option[value='" + currentReferenceType + "']").length) {
					$("#reference_type").val(currentReferenceType).trigger('change');
				}
				if ($("#risk_measurement option[value='" + currentRiskMeasurement + "']").length) {
					$("#risk_measurement").val(currentRiskMeasurement).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListRiskAssessment($("#data_date").val());
		},
		add : function(mode){			
			riskAssessment = {};
			finalRiskAssessment = {};			
			configData = {};
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ",mode);						
			document.getElementById("modaltitle").innerHTML = 'Add New Risk Assessment';
			
															
			console.log('classification : ',classification);
			rdt050 = classification.rdt050;
			rdt054 = classification.rdt054;
						
			str050 = '<option value="">--Select Option--</option>';
			rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
			document.getElementById("reference_type").innerHTML= str050; $('#reference_type').select2();
			
			str054 = '<option value="">--Select Option--</option>';
			rdt054.forEach(obj054 => {str054 += '<option value="'+obj054.cls_code+'">'+obj054.cls_code+' - '+obj054.description+'</option>';});
			document.getElementById("risk_measurement").innerHTML= str054; $('#risk_measurement').select2();
				
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationriskdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#risk_assessment_date").val(''); $( "#risk_assessment_date" ).removeClass("is-invalid");
			$("#reference_type").val('').change();
			$("#reference_id").val(''); $( "#reference_id" ).removeClass("is-invalid");
			$("#risk_measurement").val('').change();
			$("#risk_value").val(''); $( "#risk_value" ).removeClass("is-invalid");
			$("#model_reference").val(''); $( "#model_reference" ).removeClass("is-invalid");
			
			/*if(mode){
				document.getElementById("modaltitle").innerHTML = 'Add New Risk Assessment';		
			
			}*/
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
	
		},
			edit : function(m){
			configData = {};
            configData.mode = "edit"
            mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Risk Assessment';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Risk Assessment';
			}
			
			rdt050 = classification.rdt050;
			rdt054 = classification.rdt054;
			console.log("rdt050 : ",rdt054);
			
			str050 = '<option value="">--Select Option--</option>';
			rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
			str054 = '<option value="">--Select Option--</option>';
			rdt054.forEach(obj054 => {str054 += '<option value="'+obj054.cls_code+'">'+obj054.cls_code+' - '+obj054.description+'</option>';});
			document.getElementById("reference_type").innerHTML = str050; $('#reference_type').select2();
			document.getElementById("risk_measurement").innerHTML = str054;  $('#risk_measurement').select2();
									
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationriskAssessmentdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");	
			$("#risk_assessment_date").val(''); $( "#risk_assessment_date" ).removeClass("is-invalid");
			$("#reference_type").val('').change();
			$("#reference_id").val(''); $( "#reference_id" ).removeClass("is-invalid");
			$("#risk_measurement").val('').change();
			$("#risk_value").val(''); $( "#risk_value" ).removeClass("is-invalid");
			$("#model_reference").val(''); $( "#model_reference" ).removeClass("is-invalid");
		
		
			/*if(mode != 'edit'){
				document.getElementById("modaltitle").innerHTML = 'Copy Risk Assessment';
			}else {
				document.getElementById("modaltitle").innerHTML = 'Edit Risk Assessment';
			}*/
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(riskAssessment);
			console.log("data : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/riskassessment/detail',
				type: "POST",
				data: data, // look data
				contentType : 'riskassessment/json; charset=utf-8',
				dataType: "json",	
				crossDomain: true,
				success: function(res){					
					console.log("res : ",res);
					riskAssessment = res.riskAssessment;
					finalRiskAssessment = res.finalRiskAssessment;
			
					str050 = '<option value="">--Select Option--</option>';
					rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
					str054 = '<option value="">--Select Option--</option>';
					rdt054.forEach(obj054 => {str054 += '<option value="'+obj054.cls_code+'">'+obj054.cls_code+' - '+obj054.description+'</option>';});
					document.getElementById("reference_type").innerHTML = str050; $('#reference_type').select2();
					document.getElementById("risk_measurement").innerHTML = str054;  $('#risk_measurement').select2();
					
					$("#data_date").val(riskAssessment.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#risk_assessment_date").val(riskAssessment.risk_assessment_date); $( "#risk_assessment_date" ).removeClass("is-invalid");
					$("#reference_type").val(riskAssessment.reference_type).change(); 
					$("#reference_id").val(riskAssessment.reference_id); $( "#reference_id" ).removeClass("is-invalid");
					$("#risk_measurement").val(riskAssessment.risk_measurement).change(); $( "#risk_measurement" ).removeClass("is-invalid");
					$("#risk_value").val(riskAssessment.risk_value); $( "#risk_value" ).removeClass("is-invalid");
					$("#model_reference").val(riskAssessment.model_reference);
					$("#dept_code").val(riskAssessment.dept_code); 

					if(mode == 'copy'){ 
						delete riskAssessment['OBJID'];
						delete riskAssessment['GRPHID'];
					}					
					/*if(mode != 'copy'){
						riskAssessment = res.riskAssessment;						
					}else {
						delete riskAssessment['OBJID'];
					}*/
					
					
					management.getListRiskAssessment($("#data_date").val());
				}, error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},		
		copy : function (obj) {
			console.log("obj : ",obj);
			riskAssessment = obj;
			delete riskAssessment["GRPHID"];	
			management.edit('copy');
		},
		submit : function(){
			//configData = {};
			configData.mode = mode; 
			configData.data = {}
			configData.data = riskAssessment;
			
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.risk_assessment_date = $("#risk_assessment_date").val() || '';
			configData.data.reference_type = $("#reference_type").val() || '';
			configData.data.reference_id = $("#reference_id").val() || '';
			configData.data.risk_measurement = $("#risk_measurement").val() || '';
			configData.data.risk_value = $("#risk_value").val() || '';
			configData.data.model_reference = $("#model_reference").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';	
			configData.finalRiskAssessment = finalRiskAssessment;			

			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.risk_assessment_date == ''){$( "#risk_assessment_date" ).addClass("is-invalid"); }else{$( "#risk_assessment_date" ).removeClass("is-invalid");}
			if(configData.data.reference_id == ''){$( "#reference_id" ).addClass("is-invalid"); }else{$( "#reference_id" ).removeClass("is-invalid");}
			if(configData.data.risk_value == ''){$( "#risk_value" ).addClass("is-invalid"); }else{$( "#risk_value" ).removeClass("is-invalid");}
			
			if(configData.data.reference_type == ''){
				$( "#form-group_reference_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_reference_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.risk_measurement == ''){
				$( "#form-group_risk_measurement .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_risk_measurement .select2-selection--single" ).removeClass("is-invalid");
			}
			
			var search_data_date = $("#search_data_date").val();
			if(configData.data.data_date != '' && configData.data.risk_assessment_date != '' 
			&& configData.data.reference_type != '' &&configData.data.reference_id != '' 
			&& configData.data.risk_measurement != '' && configData.risk_value != ''){
				console.log("Config Data : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/riskassessment/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'riskassessment/json; charset=utf-8',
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
				url: '/rdt/maintenance/crd/riskassessment/remove',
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
	
		}
	}
}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListRiskAssessment($('#data_date').val());
	});

});
