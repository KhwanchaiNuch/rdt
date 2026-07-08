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
		getListSuggestion: function(ds, done) {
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
		
			document.getElementById("modaltitle").innerHTML = 'Add New Suggestion';
	
			rdt065 = classification.rdt065;
			rdt061 = classification.rdt061;
			rdt067 = classification.rdt067;
			rdtSUGG11 = classification.rdtSUGG11;

			str065 = '<option value="">--Select Option--</option>';
			rdt065.forEach(obj => {str065 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str061 = '<option value="">--Select Option--</option>';
			rdt061.forEach(obj => {str061 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str067 = '<option value="">--Select Option--</option>';
			rdt067.forEach(obj => {str067 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
				
			strSUGG11 = '<option value="">--Select Option--</option>';
			rdtSUGG11.forEach(obj => {strSUGG11 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
				
			document.getElementById("product_or_service_type").innerHTML= str065; $('#product_or_service_type').select2();
			document.getElementById("service_channel_type").innerHTML= str061; $('#service_channel_type').select2();
			document.getElementById("suggestion_type").innerHTML= str067; $('#suggestion_type').select2();
			document.getElementById("aggregation_flag").innerHTML= strSUGG11; $('#aggregation_flag').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_suggestion_date').datetimepicker({format: 'DD/MM/YYYY',});

					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#suggestion_id").val(''); $( "#suggestion_id" ).removeClass("is-invalid");
            $("#suggestion_date").val(''); $( "#suggestion_date" ).removeClass("is-invalid");
			$("#customer_counterparty_id").val(''); 
			$("#suggester_counterparty_id").val('');
			$("#product_or_service_type").val('').change();$( "#product_or_service_type" ).removeClass("is-invalid");
			$("#service_channel_type").val('').change();
			$("#suggestion_type").val('').change();$( "#suggestion_type" ).removeClass("is-invalid");
			$("#original_suggestion_type").val('');$( "#original_suggestion_type" ).removeClass("is-invalid");
			$("#aggregation_flag").val('').change();$( "#aggregation_flag" ).removeClass("is-invalid");
			$("#aggregate_suggestion_amount").val('');

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			console.log("model : ",model);
			mode = m;
			configData = {};
            configData.mode = mode
      
			document.getElementById("modaltitle").innerHTML = 'Edit Suggestion';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Suggestion';
			}
			
			
			rdt065 = classification.rdt065;
			rdt061 = classification.rdt061;
			rdt067 = classification.rdt067;
			rdtSUGG11 = classification.rdtSUGG11;

			str065 = '<option value="">--Select Option--</option>';
			rdt065.forEach(obj => {str065 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str061 = '<option value="">--Select Option--</option>';
			rdt061.forEach(obj => {str061 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str067 = '<option value="">--Select Option--</option>';
			rdt067.forEach(obj => {str067 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
				
			strSUGG11 = '<option value="">--Select Option--</option>';
			rdtSUGG11.forEach(obj => {strSUGG11 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
				
			document.getElementById("product_or_service_type").innerHTML= str065; $('#product_or_service_type').select2();
			document.getElementById("service_channel_type").innerHTML= str061; $('#service_channel_type').select2();
			document.getElementById("suggestion_type").innerHTML= str067; $('#suggestion_type').select2();
			document.getElementById("aggregation_flag").innerHTML= strSUGG11; $('#aggregation_flag').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_suggestion_date').datetimepicker({format: 'DD/MM/YYYY',});

			
					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#suggestion_id").val(''); $( "#suggestion_id" ).removeClass("is-invalid");
            $("#suggestion_date").val(''); $( "#suggestion_date" ).removeClass("is-invalid");
			$("#customer_counterparty_id").val(''); 
			$("#suggester_counterparty_id").val('');
			$("#product_or_service_type").val('').change();$( "#product_or_service_type" ).removeClass("is-invalid");
			$("#service_channel_type").val('').change();
			$("#suggestion_type").val('').change();$( "#suggestion_type" ).removeClass("is-invalid");
			$("#original_suggestion_type").val('');$( "#original_suggestion_type" ).removeClass("is-invalid");
			$("#aggregation_flag").val('').change();$( "#aggregation_flag" ).removeClass("is-invalid");
			$("#aggregate_suggestion_amount").val('');
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

					
			$("#data_date").val(model.data_date); $( "#data_date" ).removeClass("is-invalid");
			$("#suggestion_id").val(model.suggestion_id); $( "#suggestion_id" ).removeClass("is-invalid");
            $("#suggestion_date").val(model.suggestion_date); $( "#suggestion_date" ).removeClass("is-invalid");
			$("#customer_counterparty_id").val(model.customer_counterparty_id); 
			$("#suggester_counterparty_id").val(model.suggester_counterparty_id);
			$("#product_or_service_type").val(model.product_or_service_type).change();$( "#product_or_service_type" ).removeClass("is-invalid");
			$("#service_channel_type").val(model.service_channel_type).change();
			$("#suggestion_type").val(model.suggestion_type).change();$( "#suggestion_type" ).removeClass("is-invalid");
			$("#original_suggestion_type").val(model.original_suggestion_type);$( "#original_suggestion_type" ).removeClass("is-invalid");
			$("#aggregation_flag").val(model.aggregation_flag).change();$( "#aggregation_flag" ).removeClass("is-invalid");
			$("#aggregate_suggestion_amount").val(model.aggregate_suggestion_amount);
         
			if(mode == 'copy'){ 
				delete model['OBJID'];
				delete model['GRPHID'];
			}
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			model = obj;
			
			$.ajax({
					url: '../../maintenance/mkc/sugg/detail',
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
			configData.data.suggestion_id = $("#suggestion_id").val() || ''; 
			configData.data.suggestion_date = $("#suggestion_date").val() || ''; 
			configData.data.customer_counterparty_id = $("#customer_counterparty_id").val() || ''; 
			configData.data.suggester_counterparty_id = $("#suggester_counterparty_id").val() || ''; 
			configData.data.product_or_service_type = $("#product_or_service_type").val() || ''
			configData.data.service_channel_type = $("#service_channel_type").val() || ''
			configData.data.suggestion_type = $("#suggestion_type").val() || ''
			configData.data.aggregation_flag = $("#aggregation_flag").val() || ''
			configData.data.original_suggestion_type = $("#original_suggestion_type").val() || ''
			configData.data.aggregate_suggestion_amount = $("#aggregate_suggestion_amount").val() || ''
			configData.data.business_change_flag = $("#business_change_flag").val() || ''
			configData.data.dept_code = $("#dept_code").val() || 'TL';
			configData.pageType = pageType;
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			 	    

			if(configData.data.product_or_service_type == ''){
				$( "#form-group_product_or_service_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_product_or_service_type .select2-selection--single" ).removeClass("is-invalid");
			}

			if(configData.data.suggestion_type == ''){
				$( "#form-group_suggestion_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_suggestion_type .select2-selection--single" ).removeClass("is-invalid");
			}
			
			if(configData.data.aggregation_flag == ''){
				$( "#form-group_aggregation_flag .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_aggregation_flag .select2-selection--single" ).removeClass("is-invalid");
			}
			

			 
			if(configData.data.suggestion_id == ''){$( "#suggestion_id" ).addClass("is-invalid"); }else{$( "#suggestion_id" ).removeClass("is-invalid");}
			if(configData.data.suggestion_date == ''){$( "#suggestion_date" ).addClass("is-invalid"); }else{$( "#suggestion_date" ).removeClass("is-invalid");}
			if(configData.data.original_suggestion_type == ''){$( "#original_suggestion_type" ).addClass("is-invalid"); }else{$( "#original_suggestion_type" ).removeClass("is-invalid");}

			 		
			
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != ''  && configData.data.product_or_service_type != ''
			 	&& configData.data.suggestion_type  != ''
				&& configData.data.aggregation_flag  != ''
				&& configData.data.suggestion_id  != ''
				&& configData.data.suggestion_date  != ''
				&& configData.data.original_suggestion_type  != ''
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '../../maintenance/mkc/sugg/processing',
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
				url: '../../maintenance/mkc/sugg/remove',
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
				url: "../../maintenance/mkc/sugg/getList?ds=",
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
		management.getListSuggestion($('#data_date').val());
	});

});
