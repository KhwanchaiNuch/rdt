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
		getListBusinessPartnerContract: function(ds, done) {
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
		
			document.getElementById("modaltitle").innerHTML = 'Add New Business Partner Contract';
	
			rdt035 = classification.rdt035;
			rdtBPC10 = classification.rdtBPC10;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strBPC10 = '<option value="">--Select Option--</option>';
			rdtBPC10.forEach(obj => {strBPC10 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			 
			console.log("strBPC10 : "+strBPC10);
			document.getElementById("contractor_identification_type").innerHTML= str035; $('#contractor_identification_type').select2();
			document.getElementById("counterparty_identification_type").innerHTML= str035; $('#counterparty_identification_type').select2();
			document.getElementById("open_ended_contract_flag").innerHTML= strBPC10; $('#open_ended_contract_flag').select2();

			 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationcontract_start_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationcontract_end_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationbot_approval_date').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#contract_number").val(''); $( "#contract_number" ).removeClass("is-invalid");
            $("#contractor_identification").val(''); $( "#contractor_identification" ).removeClass("is-invalid");
			$("#contractor_identification_type").val('').change(); $( "#contractor_identification_type" ).removeClass("is-invalid");
			$("#counterparty_identification").val(''); $( "#counterparty_identification" ).removeClass("is-invalid");
			$("#counterparty_identification_type").val('').change(); $( "#counterparty_identification_type" ).removeClass("is-invalid");
			$("#commercial_name").val('');
			$("#co_agent_appointer_name").val('');
            $("#open_ended_contract_flag").val('').change(); $( "#open_ended_contract_flag" ).removeClass("is-invalid");
			$("#contract_start_date").val(''); $( "#contract_start_date" ).removeClass("is-invalid");
			$("#contract_end_date").val('');
			$("#bot_approval_date").val('');
			$("#bot_reference_letter_no").val('');
  
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			console.log("model : ",model);
			mode=m;
			configData = {};
            configData.mode = mode
      
			document.getElementById("modaltitle").innerHTML = 'Edit Business Partner Contract';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Business Partner Contract';
			}
			
			rdt035 = classification.rdt035;
			rdtBPC10 = classification.rdtBPC10;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strBPC10 = '<option value="">--Select Option--</option>';
			rdtBPC10.forEach(obj => {strBPC10 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			 
			 
			document.getElementById("contractor_identification_type").innerHTML= str035; $('#contractor_identification_type').select2();
			document.getElementById("counterparty_identification_type").innerHTML= str035; $('#counterparty_identification_type').select2();
			document.getElementById("open_ended_contract_flag").innerHTML= strBPC10; $('#open_ended_contract_flag').select2();

			 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationcontract_start_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationcontract_end_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationbot_approval_date').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#contract_number").val(''); $( "#contract_number" ).removeClass("is-invalid");
            $("#contractor_identification").val(''); $( "#contractor_identification" ).removeClass("is-invalid");
			$("#contractor_identification_type").val('').change(); $( "#contractor_identification_type" ).removeClass("is-invalid");
			$("#counterparty_identification").val(''); $( "#counterparty_identification" ).removeClass("is-invalid");
			$("#counterparty_identification_type").val('').change(); $( "#counterparty_identification_type" ).removeClass("is-invalid");
			$("#commercial_name").val('');
			$("#co_agent_appointer_name").val('');
            $("#open_ended_contract_flag").val('').change(); $( "#open_ended_contract_flag" ).removeClass("is-invalid");
			$("#contract_start_date").val(''); $( "#contract_start_date" ).removeClass("is-invalid");
			$("#contract_end_date").val('');
			$("#bot_approval_date").val('');
			$("#bot_reference_letter_no").val('');
 
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

					
			$("#data_date").val(model.data_date); $( "#data_date" ).removeClass("is-invalid");
			$("#contract_number").val(model.contract_number); $( "#contract_number" ).removeClass("is-invalid");
            $("#contractor_identification").val(model.contractor_identification); $( "#contractor_identification" ).removeClass("is-invalid");
			$("#contractor_identification_type").val(model.contractor_identification_type).change(); $( "#contractor_identification_type" ).removeClass("is-invalid");
			$("#counterparty_identification").val(model.counterparty_identification); $( "#counterparty_identification" ).removeClass("is-invalid");
			$("#counterparty_identification_type").val(model.counterparty_identification_type).change(); $( "#counterparty_identification_type" ).removeClass("is-invalid");
			$("#commercial_name").val(model.commercial_name);
			$("#co_agent_appointer_name").val(model.co_agent_appointer_name);
            $("#open_ended_contract_flag").val(model.open_ended_contract_flag).change(); $( "#open_ended_contract_flag" ).removeClass("is-invalid");
			$("#contract_start_date").val(model.contract_start_date); $( "#contract_start_date" ).removeClass("is-invalid");
			$("#contract_end_date").val(model.contract_end_date);
			$("#bot_approval_date").val(model.bot_approval_date);
			$("#bot_reference_letter_no").val(model.bot_reference_letter_no);
			if(mode == 'copy'){ 
				delete model['OBJID'];
				delete model['GRPHID'];
			}
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			model = obj;
			
			$.ajax({
					url: '../../maintenance/bpn/bpc/detail',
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
			configData.data.contractor_identification = $("#contractor_identification").val() || ''; 
			configData.data.contractor_identification_type = $("#contractor_identification_type").val() || ''; 
			configData.data.counterparty_identification = $("#counterparty_identification").val() || ''; 
			configData.data.counterparty_identification_type = $("#counterparty_identification_type").val() || ''; 
			configData.data.commercial_name = $("#commercial_name").val() || ''; 
			configData.data.co_agent_appointer_name = $("#co_agent_appointer_name").val() || ''; 
			configData.data.open_ended_contract_flag = $("#open_ended_contract_flag").val() || ''; 
			configData.data.contract_start_date = $("#contract_start_date").val() || ''; 
			configData.data.contract_end_date = $("#contract_end_date").val() || ''; 
			configData.data.bot_approval_date = $("#bot_approval_date").val() || ''; 
			configData.data.bot_reference_letter_no = $("#bot_reference_letter_no").val() || ''; 
			configData.data.dept_code = $("#dept_code").val() || 'TL';
			configData.pageType = pageType;
			console.log(configData);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.contract_number == ''){$( "#contract_number" ).addClass("is-invalid"); }else{$( "#contract_number" ).removeClass("is-invalid");}
			if(configData.data.contractor_identification == ''){$( "#contractor_identification" ).addClass("is-invalid"); }else{$( "#contractor_identification" ).removeClass("is-invalid");}
			if(configData.data.counterparty_identification == ''){$( "#counterparty_identification" ).addClass("is-invalid"); }else{$( "#counterparty_identification" ).removeClass("is-invalid");}
			if(configData.data.contract_start_date == ''){$( "#contract_start_date" ).addClass("is-invalid"); }else{$( "#contract_start_date" ).removeClass("is-invalid");}
			 	    

			if(configData.data.contractor_identification_type == ''){
				$( "#form-group_contractor_identification_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_contractor_identification_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.counterparty_identification_type == ''){
				$( "#form-group_counterparty_identification_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_counterparty_identification_type .select2-selection--single" ).removeClass("is-invalid");
			}
			
			if(configData.data.open_ended_contract_flag == ''){
				$( "#form-group_open_ended_contract_flag .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_open_ended_contract_flag .select2-selection--single" ).removeClass("is-invalid");
			}
			 
			console.log("configData : ",configData);
			
			if(configData.data.data_date != ''  
			 	&& configData.data.contract_number != ''  
				&& configData.data.contractor_identification != '' 
				&& configData.data.counterparty_identification != '' 
				&& configData.data.open_ended_contract_flag != '' 
				&& configData.data.contract_start_date != '' 
				&& configData.data.contractor_identification_type != '' 
				&& configData.data.counterparty_identification_type != ''  
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '../../maintenance/bpn/bpc/processing',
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
				url: '../../maintenance/bpn/bpc/remove',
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
				url: "../../maintenance/bpn/bpc/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"BPC");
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
		management.getListBusinessPartnerContract($('#data_date').val());
	});

});
