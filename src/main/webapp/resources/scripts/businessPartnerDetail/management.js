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
		getListBusinessPartnerDetail: function(ds, done) {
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
		
			document.getElementById("modaltitle").innerHTML = 'Add New Business Partner Detail';
	
			var rdt069 = classification.rdt069;
			var rdt070 = classification.rdt070;

			str069 = '<option value="">--Select Option--</option>';
			rdt069.forEach(obj => {str069 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str070 = '<option value="">--Select Option--</option>';
			rdt070.forEach(obj => {str070 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			 			 
			document.getElementById("business_partner_type").innerHTML= str070; $('#business_partner_type').select2();
			document.getElementById("function_type").innerHTML= str069; $('#function_type').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#contract_number").val(''); $( "#contract_number" ).removeClass("is-invalid");
            $("#business_partner_type").val(''); $( "#business_partner_type" ).removeClass("is-invalid");
			$("#function_type").val('').change(); $( "#function_type" ).removeClass("is-invalid");
			$("#other_function_type").val('');
			$("#scope_of_work_description").val('').change(); $( "#scope_of_work_description" ).removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			console.log("model : ",model);
			mode = m;
			configData = {};
            configData.mode = mode
      
			document.getElementById("modaltitle").innerHTML = 'Edit Business Partner Detail';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Business Partner Detail';
			}
			
			rdt035 = classification.rdt035;
			var rdt069 = classification.rdt069;
			var rdt070 = classification.rdt070;

			str069 = '<option value="">--Select Option--</option>';
			rdt069.forEach(obj => {str069 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str070 = '<option value="">--Select Option--</option>';
			rdt070.forEach(obj => {str070 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			 			 
			document.getElementById("business_partner_type").innerHTML= str070; $('#business_partner_type').select2();
			document.getElementById("function_type").innerHTML= str069; $('#function_type').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#contract_number").val(''); $( "#contract_number" ).removeClass("is-invalid");
            $("#business_partner_type").val(''); $( "#business_partner_type" ).removeClass("is-invalid");
			$("#function_type").val('').change(); $( "#function_type" ).removeClass("is-invalid");
			$("#other_function_type").val('');
			$("#scope_of_work_description").val('').change(); $( "#scope_of_work_description" ).removeClass("is-invalid");

			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

					
			$("#data_date").val(model.data_date); $( "#data_date" ).removeClass("is-invalid");
			$("#contract_number").val(model.contract_number); $( "#contract_number" ).removeClass("is-invalid");
			$("#business_partner_type").val(model.business_partner_type).change(); $( "#business_partner_type" ).removeClass("is-invalid");
			$("#function_type").val(model.function_type).change(); $( "#function_type" ).removeClass("is-invalid");
			$("#other_function_type").val(model.other_function_type);
			$("#scope_of_work_description").val(model.scope_of_work_description);
         
			if(mode == 'copy'){ 
				delete model['OBJID'];
				delete model['GRPHID'];
			}
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			model = obj;
			
			$.ajax({
					url: '../../maintenance/bpn/bpd/detail',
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
			configData.data.contract_number = $("#contract_number").val() || ''; 
			configData.data.business_partner_type = $("#business_partner_type").val() || ''; 
			configData.data.function_type = $("#function_type").val() || ''; 
			configData.data.other_function_type = $("#other_function_type").val() || ''; 
			configData.data.scope_of_work_description = $("#scope_of_work_description").val() || ''; 
			configData.data.dept_code = $("#dept_code").val() || 'TL';
			configData.pageType = pageType;
			console.log(configData);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.contract_number == ''){$( "#contract_number" ).addClass("is-invalid"); }else{$( "#contract_number" ).removeClass("is-invalid");}
			if(configData.data.scope_of_work_description == ''){$( "#scope_of_work_description" ).addClass("is-invalid"); }else{$( "#scope_of_work_description" ).removeClass("is-invalid");}
			 	    

			if(configData.data.business_partner_type == ''){
				$( "#form-group_business_partner_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_business_partner_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.function_type == ''){
				$( "#form-group_function_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_function_type .select2-selection--single" ).removeClass("is-invalid");
			}
			 
			 		
			
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != ''  
			 	&& configData.data.contract_number != ''  
				&& configData.data.business_partner_type != '' 
				&& configData.data.function_type != '' 
				&& configData.data.scope_of_work_description != ''  
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '../../maintenance/bpn/bpd/processing',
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
				url: '../../maintenance/bpn/bpd/remove',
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
				url: "../../maintenance/bpn/bpd/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"BPD");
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
		management.getListBusinessPartnerDetail($('#data_date').val());
	});

});
