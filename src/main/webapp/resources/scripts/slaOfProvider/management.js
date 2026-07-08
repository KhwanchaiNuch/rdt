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
		getListSlaOfProvider: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {
			
			model = {};
			finalmodel = {}; 
			configData.mode = "add"
			mode = 'add';
		
			document.getElementById("modaltitle").innerHTML = 'Add New Service Type by SLA';
	
			rdt066 = classification.rdt066;
			rdt062 = classification.rdt062;
			rdt059 = classification.rdt059;
			rdtSLAP07 = classification.rdtSLAP07;

			str066 = '<option value="">--Select Option--</option>';
			rdt066.forEach(obj => {str066 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str062 = '<option value="">--Select Option--</option>';
			rdt062.forEach(obj => {str062 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str059 = '<option value="">--Select Option--</option>';
			rdt059.forEach(obj => {str059 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strSLAP07 = '<option value="">--Select Option--</option>';
			rdtSLAP07.forEach(obj => {strSLAP07 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
						 
			document.getElementById("service_type_by_sla").innerHTML= str066; $('#service_type_by_sla').select2();
			document.getElementById("complaint_channel").innerHTML= str062; $('#complaint_channel').select2();
			document.getElementById("sla_limit_time_unit").innerHTML= str059; $('#sla_limit_time_unit').select2();
			document.getElementById("business_day_flag").innerHTML= strSLAP07; $('#business_day_flag').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_effective_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_end_date').datetimepicker({format: 'DD/MM/YYYY',});
					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#service_type_by_sla").val('').change(); $( "#service_type_by_sla" ).removeClass("is-invalid");
            $("#complaint_channel").val('').change(); $( "#complaint_channel" ).removeClass("is-invalid");
			$("#sla_limit").val(''); $( "#sla_limit" ).removeClass("is-invalid");
			$("#sla_limit_time_unit").val('').change();$( "#sla_limit_time_unit" ).removeClass("is-invalid");
			$("#business_day_flag").val('').change();
			$("#sla_time_limit").val('');
			$("#effective_date").val('');$( "#effective_date" ).removeClass("is-invalid");
			$("#end_date").val('');

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			console.log("model : ",model);
			mode = m;
			configData = {};
            configData.mode = mode
      
			document.getElementById("modaltitle").innerHTML = 'Edit Service Type by SLA';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Service Type by SLA';
			}
			
			rdt066 = classification.rdt066;
			rdt062 = classification.rdt062;
			rdt059 = classification.rdt059;
			rdtSLAP07 = classification.rdtSLAP07;

			str066 = '<option value="">--Select Option--</option>';
			rdt066.forEach(obj => {str066 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str062 = '<option value="">--Select Option--</option>';
			rdt062.forEach(obj => {str062 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str059 = '<option value="">--Select Option--</option>';
			rdt059.forEach(obj => {str059 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strSLAP07 = '<option value="">--Select Option--</option>';
			rdtSLAP07.forEach(obj => {strSLAP07 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
						 
			document.getElementById("service_type_by_sla").innerHTML= str066; $('#service_type_by_sla').select2();
			document.getElementById("complaint_channel").innerHTML= str062; $('#complaint_channel').select2();
			document.getElementById("sla_limit_time_unit").innerHTML= str059; $('#sla_limit_time_unit').select2();
			document.getElementById("business_day_flag").innerHTML= strSLAP07; $('#business_day_flag').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_effective_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_end_date').datetimepicker({format: 'DD/MM/YYYY',});
			
					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#service_type_by_sla").val('').change(); $( "#service_type_by_sla" ).removeClass("is-invalid");
            $("#complaint_channel").val('').change(); $( "#complaint_channel" ).removeClass("is-invalid");
			$("#sla_limit").val(''); $( "#sla_limit" ).removeClass("is-invalid");
			$("#sla_limit_time_unit").val('').change();$( "#sla_limit_time_unit" ).removeClass("is-invalid");
			$("#business_day_flag").val('').change();
			$("#sla_time_limit").val('');
			$("#effective_date").val('');$( "#effective_date" ).removeClass("is-invalid");
			$("#end_date").val('');
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

					
			$("#data_date").val(model.data_date); $( "#data_date" ).removeClass("is-invalid");
			$("#service_type_by_sla").val(model.service_type_by_sla).change(); $( "#service_type_by_sla" ).removeClass("is-invalid");
            $("#complaint_channel").val(model.complaint_channel).change(); $( "#complaint_channel" ).removeClass("is-invalid");
			$("#sla_limit").val(model.sla_limit); $( "#sla_limit" ).removeClass("is-invalid");
			$("#sla_limit_time_unit").val(model.sla_limit_time_unit).change();$( "#sla_limit_time_unit" ).removeClass("is-invalid");
			$("#business_day_flag").val(model.business_day_flag).change();
			$("#sla_time_limit").val(model.sla_time_limit);
			$("#effective_date").val(model.effective_date);$( "#effective_date" ).removeClass("is-invalid");
			$("#end_date").val(model.end_date);
         
			if(mode == 'copy'){ 
				delete model['OBJID'];
				delete model['GRPHID'];
			}
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			model = obj;
			
			$.ajax({
					url: '../../maintenance/mkc/slap/detail',
					type: "POST",
					data: JSON.stringify(obj), // look here!
					contentType: 'guarantororEndorser/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if(res.dataMaintenance){
							model = res.dataMaintenance;
							delete model["GRPHID"];
						}

						management.edit('copy');
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					}
				});
			
			
			
			
		},
		submit: function () {
			configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = model;

			configData.data.data_date = $("#data_date").val() || ''; 
			configData.data.service_type_by_sla = $("#service_type_by_sla").val() || ''; 
			configData.data.complaint_channel = $("#complaint_channel").val() || ''; 
			configData.data.sla_limit = $("#sla_limit").val() || ''; 
			configData.data.sla_limit_time_unit = $("#sla_limit_time_unit").val() || ''; 
			configData.data.business_day_flag = $("#business_day_flag").val() || ''
			configData.data.sla_time_limit = $("#sla_time_limit").val() || ''
			configData.data.effective_date = $("#effective_date").val() || ''
			configData.data.end_date = $("#end_date").val() || ''
			configData.data.dept_code = $("#dept_code").val() || 'TL';
			configData.pageType = pageType;
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			 	    

		/*	if(configData.data.complaint_channel == ''){
				$( "#form-group_complaint_channel .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_complaint_channel .select2-selection--single" ).removeClass("is-invalid");
			}*/
			if(configData.data.sla_limit == ''){$( "#sla_limit" ).addClass("is-invalid"); }else{$( "#sla_limit" ).removeClass("is-invalid");}

			if(configData.data.sla_limit_time_unit == ''){
				$( "#form-group_sla_limit_time_unit .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_sla_limit_time_unit .select2-selection--single" ).removeClass("is-invalid");
			}
			
			if(configData.data.service_type_by_sla == ''){
				$( "#form-group_service_type_by_sla .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_service_type_by_sla .select2-selection--single" ).removeClass("is-invalid");
			}
			
			if(configData.data.effective_date == ''){$( "#effective_date" ).addClass("is-invalid"); }else{$( "#effective_date" ).removeClass("is-invalid");}

			 
			 		
			
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != '' 
			 	&& configData.data.service_type_by_sla  != ''
				&& configData.data.sla_limit  != ''
				&& configData.data.sla_limit_time_unit  != ''
				&& configData.data.effective_date  != ''
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '../../maintenance/mkc/slap/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);
				
						if (res.status == "SUCCESS") {
                            toastr.success('Successfully added data');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (pageType == 'maintenance') {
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
			data.pageType = pageType;
			console.log('data : ',data);
			var res = $.ajax({
				url: '../../maintenance/mkc/slap/remove',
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
		refresh : function(){
			var data_date = $("#search_data_date").val() || '';
			
			if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../../maintenance/mkc/slap/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"BAD");
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			
			
			
		}
		
		
		
	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListSlaOfProvider($('#data_date').val());
	});

});
