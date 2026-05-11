var selectRemove = [];
var management = function(){
	return {
		getList: function() {
			$.ajax({
				url: "/rdt/maintenance/crd/onetimedata/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ',res);

					classification = res;
					rdt050 = classification.rdt050;
					rdt044 = classification.rdt044;
					
		
					
					str050 = '<option value="">--Select Option--</option>';
					rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
					document.getElementById("reference_type").innerHTML= str050; $('#reference_type').select2();
					
					str044 = '<option value="">--Select Option--</option>';
					rdt044.forEach(obj044 => {str044 += '<option value="'+obj044.cls_code+'">'+obj044.cls_code+' - '+obj044.description+'</option>';});
					document.getElementById("one_time_data_element").innerHTML= str044; $('#one_time_data_element').select2();
					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add : function(mode){			
			oneTimeData = {}; 
			finalOneTimeData = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';		
				
			document.getElementById("modaltitle").innerHTML = 'Add New One Time Data';

			console.log('classification : ',classification);
			rdt050 = classification.rdt050;
			rdt044 = classification.rdt044;
			

			
			str050 = '<option value="">--Select Option--</option>';
			rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
			document.getElementById("reference_type").innerHTML= str050; $('#reference_type').select2();
			
			str044 = '<option value="">--Select Option--</option>';
			rdt044.forEach(obj044 => {str044 += '<option value="'+obj044.cls_code+'">'+obj044.cls_code+' - '+obj044.description+'</option>';});
			document.getElementById("one_time_data_element").innerHTML= str044; $('#one_time_data_element').select2();
		
	
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});

			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#reference_type").val('').change();
			$("#reference_id").val(''); $( "#reference_id" ).removeClass("is-invalid");
			$("#one_time_data_element").val('').change();
			$("#data_element_value").val(''); $( "#data_element_value" ).removeClass("is-invalid");

			/*if(mode){
				document.getElementById("modaltitle").innerHTML= "Add New One Time Data";
			}*/
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });	
			
		},
			edit : function(m){
			configData = {};
            configData.mode = "edit"
            mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit One Time Data';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy One Time Data';
			}				
		
			rdt050 = classification.rdt050;
			rdt044 = classification.rdt044;
			console.log("rdt044 : ",rdt044);
			
			str050 = '<option value="">--Select Option--</option>';
			rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
			str044 = '<option value="">--Select Option--</option>';
			rdt044.forEach(obj044 => {str044 += '<option value="'+obj044.cls_code+'">'+obj044.cls_code+' - '+obj044.description+'</option>';});
			document.getElementById("reference_type").innerHTML = str050; $('#reference_type').select2();
			document.getElementById("one_time_data_element").innerHTML = str044;  $('#one_time_data_element').select2();

			/*if(mode != 'edit'){
				document.getElementById("modaltitle").innerHTML= "Copy One Time Data";
			}else {
				document.getElementById("modaltitle").innerHTML= "Edit One Time Data";
			}*/
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
						
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#reference_type").val('').change();
			$("#reference_id").val(''); $( "#reference_id" ).removeClass("is-invalid");
			$("#one_time_data_element").val('').change();
			$("#data_element_value").val(''); $( "#data_element_value" ).removeClass("is-invalid");
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(oneTimeData);
			console.log("data : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/onetimedata/detail',
				type: "POST",
				data: data, // look data
				contentType : 'onetimedata/json; charset=utf-8',
				dataType: "json",	
				crossDomain: true,
				success: function(res){					
					console.log("res : ",res);
					oneTimeData = res.oneTimeData;
					finalOneTimeData = res.finalOneTimeData;

					$("#data_date").val(oneTimeData.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#reference_type").val(oneTimeData.reference_type).change(); 
					$("#reference_id").val(oneTimeData.reference_id); $( "#reference_id" ).removeClass("is-invalid");
					$("#one_time_data_element").val(oneTimeData.one_time_data_element).change(); 
					$("#data_element_value").val(oneTimeData.data_element_value); $( "#data_element_value" ).removeClass("is-invalid");
					$("#dept_code").val(oneTimeData.dept_code); 
					
					if(mode == 'copy'){ 
						delete oneTimeData['OBJID'];
						delete oneTimeData['GRPHID'];
					}
										
					/*if(mode != 'copy'){
						oneTimeData = res.oneTimeData;						
					}else {
						delete oneTimeData['OBJID'];
					}*/
									
				}, 
				error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			oneTimeData = obj;
			delete oneTimeData["GRPHID"];
			management.edit('copy');
		},
		submit : function(){
			configData.mode = mode;
			//configData = {};
			configData.data = {}
			configData.data = oneTimeData;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.reference_type = $("#reference_type").val() || '';
			configData.data.reference_id = $("#reference_id").val() || '';
			configData.data.one_time_data_element = $("#one_time_data_element").val() || '';
			configData.data.data_element_value = $("#data_element_value").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalOneTimeData = finalOneTimeData;
			
			console.log("Config Data : ",configData);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.reference_id == ''){$( "#reference_id" ).addClass("is-invalid"); }else{$( "#reference_id" ).removeClass("is-invalid");}
			if(configData.data.data_element_value == ''){$( "#data_element_value" ).addClass("is-invalid"); }else{$( "#data_element_value" ).removeClass("is-invalid");}
			
			if(configData.data.reference_type == ''){
				$( "#form-group_reference_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_reference_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.one_time_data_element == ''){
				$( "#form-group_one_time_data_element .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_one_time_data_element .select2-selection--single" ).removeClass("is-invalid");
			}
			
			var search_data_date = $("#search_data_date").val();
			if(configData.data.data_date != ''  
			&& configData.data.risk_assessment_date != '' 
			&& configData.data.reference_type != ''  
			&& configData.data.reference_id != '' 
			&& configData.data.one_time_data_element != '' 
			&& configData.data_element_value != '')
			{
				console.log("Config Data : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/onetimedata/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'onetimedata/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
						console.log("Detail : ",res);
						if(res.status == "SUCCESS"){
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							
							
							if (PrgMode == 'MANAGEMENT') {
								objDetail = configData.data;
						   	   	page.search(numPage);
							}
								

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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/onetimedata/remove',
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
							$("#loadingModal").modal("hide");
						}, 500);
						document.getElementById("txtSelectRowDelete").innerHTML = ""; 
						page.search(numPage);
					}else{
						setTimeout(function() {
							toastr.error(res.msg);
							$("#loadingModal").modal("hide");
						}, 500);
				
						
					}
			
				}, error: function(xhr, ajaxOptions, thrownError) {					
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						$("#loadingModal").modal("hide");
					}, 500)
				
				}
			});
		}
	}
}();
jQuery(document).ready(function() {


});