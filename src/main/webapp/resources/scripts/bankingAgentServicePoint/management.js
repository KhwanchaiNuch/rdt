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
		getListBankingAgentServicePoint: function(ds, done) {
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
		
			document.getElementById("modaltitle").innerHTML = 'Add New Banking Agent Service Point ';
	
			var rdt035 = classification.rdt035;
			var rdt015 = classification.rdt015;
			var rdt022 = classification.rdt022;
			var rdtBNP061 = classification.rdtBNP061;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => {str015 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => {str022 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strBNP061 = '<option value="">--Select Option--</option>';
			rdtBNP061.forEach(obj => {strBNP061 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			document.getElementById("counterparty_identification_type").innerHTML= str035; $('#counterparty_identification_type').select2();
			document.getElementById("country").innerHTML= str015; $('#country').select2();		 
			document.getElementById("location_code").innerHTML= str022; $('#location_code').select2();
			document.getElementById("service_channel_type").innerHTML= strBNP061; $('#service_channel_type').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#counterparty_identification").val(''); $( "#counterparty_identification" ).removeClass("is-invalid");
			$("#counterparty_identification_type").val('').change(); $( "#counterparty_identification_type" ).removeClass("is-invalid");
			$("#country").val('').change(); $( "#country" ).removeClass("is-invalid");
			$("#location_code").val('').change(); 
			$("#service_channel_type").val('').change(); $( "#service_channel_type" ).removeClass("is-invalid");
			$("#other_service_channel_type").val('');
			$("#number_of_service_point").val(''); $( "#number_of_service_point" ).removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			console.log("model : ",model);
			mode = m
			configData = {};
            configData.mode = mode
      		
			document.getElementById("modaltitle").innerHTML = 'Edit Banking Agent Service Point ';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Banking Agent Service Point ';
			}
			
			var rdt035 = classification.rdt035;
			var rdt015 = classification.rdt015;
			var rdt022 = classification.rdt022;
			var rdtBNP061 = classification.rdtBNP061;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => {str015 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => {str022 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strBNP061 = '<option value="">--Select Option--</option>';
			rdtBNP061.forEach(obj => {strBNP061 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			document.getElementById("counterparty_identification_type").innerHTML= str035; $('#counterparty_identification_type').select2();
			document.getElementById("country").innerHTML= str015; $('#country').select2();		 
			document.getElementById("location_code").innerHTML= str022; $('#location_code').select2();
			document.getElementById("service_channel_type").innerHTML= strBNP061; $('#service_channel_type').select2();
		 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
					
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#counterparty_identification").val(''); $( "#counterparty_identification" ).removeClass("is-invalid");
			$("#counterparty_identification_type").val('').change(); $( "#counterparty_identification_type" ).removeClass("is-invalid");
			$("#country").val('').change(); $( "#country" ).removeClass("is-invalid");
			$("#location_code").val('').change(); 
			$("#service_channel_type").val('').change(); $( "#service_channel_type" ).removeClass("is-invalid");
			$("#other_service_channel_type").val('');
			$("#number_of_service_point").val(''); $( "#number_of_service_point" ).removeClass("is-invalid");

			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

					
			$("#data_date").val(model.data_date); $( "#data_date" ).removeClass("is-invalid");
			$("#counterparty_identification").val(model.counterparty_identification); $( "#counterparty_identification" ).removeClass("is-invalid");
			$("#counterparty_identification_type").val(model.counterparty_identification_type).change(); $( "#counterparty_identification_type" ).removeClass("is-invalid");
			$("#country").val(model.country).change(); $( "#country" ).removeClass("is-invalid");
			$("#location_code").val(model.location_code).change(); 
			$("#service_channel_type").val(model.service_channel_type).change(); $( "#service_channel_type" ).removeClass("is-invalid");
			$("#other_service_channel_type").val(model.other_service_channel_type);
			$("#number_of_service_point").val(model.number_of_service_point); $( "#number_of_service_point" ).removeClass("is-invalid");

         
			if(mode == 'copy'){ 
				delete model['OBJID'];
				delete model['GRPHID'];
			}
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			model = obj;
			
			$.ajax({
					url: '../../maintenance/bpn/basp/detail',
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
			console.log("xx : ",$("#counterparty_identification").val() );
			configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = model;
			configData.data.data_date = $("#data_date").val() || ''; 
			configData.data.counterparty_identification = $("#counterparty_identification").val() || ''; 
			configData.data.counterparty_identification_type = $("#counterparty_identification_type").val() || ''; 
			configData.data.country = $("#country").val() || ''; 
			configData.data.location_code = $("#location_code").val() || ''; 
			configData.data.service_channel_type = $("#service_channel_type").val() || ''; 
			configData.data.other_service_channel_type = $("#other_service_channel_type").val() || ''; 
			configData.data.number_of_service_point = $("#number_of_service_point").val() || ''; 
			configData.data.dept_code = $("#dept_code").val() || 'TL';
			configData.pageType = pageType;
			console.log(configData);
			
			
			
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.counterparty_identification == ''){
				$("#counterparty_identification").addClass("is-invalid"); }else{$( "#counterparty_identification").removeClass("is-invalid");}	 	    

			if(configData.data.counterparty_identification_type == ''){
				$( "#form-group_counterparty_identification_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_counterparty_identification_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.country == ''){
				$( "#form-group_country .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_country .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.service_channel_type == ''){
				$( "#form-group_service_channel_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_service_channel_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.number_of_service_point == ''){$( "#number_of_service_point" ).addClass("is-invalid"); }else{$( "#number_of_service_point" ).removeClass("is-invalid");}

			 		
			
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != ''  
			 	&& configData.data.counterparty_identification != ''  
				&& configData.data.counterparty_identification_type != '' 
				&& configData.data.country != '' 
				&& configData.data.service_channel_type != '' 
				&& configData.data.number_of_service_point != '' 
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '../../maintenance/bpn/basp/processing',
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
				url: '../../maintenance/bpn/basp/remove',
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
				url: "../../maintenance/bpn/basp/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"BASP");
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
		management.getListBankingAgentServicePoint($('#data_date').val());
	});

});
