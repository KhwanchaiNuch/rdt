var selectRemove = [];
var management = function() {
	return {
		getList: function() {
			$.ajax({
				url: "/rdt/maintenance/crd/interestreferencevalue/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ',res);

					classification = res;

					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add: function() {
			InterestReferenceValue = {};
			finalInterestReferenceValue = {};			
			document.getElementById("modaltitle").innerHTML = 'Add New Interest Reference Value';

			configData.mode = "add"
			mode = 'add';	
			console.log("mode : ",mode);	
						
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#effectivedate').datetimepicker({format: 'DD/MM/YYYY',});
			//$('#reservationinterestreferencevaluedate').datetimepicker({format: 'DD/MM/YYYY',});
				
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#effective_date").val(''); $( "#effective_date" ).removeClass("is-invalid");
			$("#reference_rate_id").val(''); $( "#reference_rate_id" ).removeClass("is-invalid");
			$("#rate" ).val(''); $( "#rate" ).removeClass("is-invalid");	

			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			
			document.getElementById("modaltitle").innerHTML = 'Edit Interest Reference Value';

			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';				
				document.getElementById("modaltitle").innerHTML = 'Copy Interest Reference Value';
			}
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#effectivedate').datetimepicker({format: 'DD/MM/YYYY',});
						
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#effective_date").val(''); $( "#effective_date" ).removeClass("is-invalid");
			$("#reference_rate_id").val(''); $( "#reference_rate_id" ).removeClass("is-invalid");
			$("#rate").val(''); $( "#rate" ).removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(InterestReferenceValue);
			console.log("data : ",data);

			$.ajax({
				url: '/rdt/maintenance/crd/interestreferencevalue/detail',
				type: "POST",
				data: data, // look data
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res){
					console.log("res : ",res);					
					InterestReferenceValue = res.InterestReferenceValue;
					finalInterestReferenceValue = res.finalInterestReferenceValue;
								
					$("#data_date").val(InterestReferenceValue.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#effective_date").val(InterestReferenceValue.effective_date); $( "#effective_date" ).removeClass("is-invalid");
					$("#reference_rate_id").val(InterestReferenceValue.reference_rate_id); $( "#reference_rate_id" ).removeClass("is-invalid");
					$("#rate").val(InterestReferenceValue.rate); $( "#rate" ).removeClass("is-invalid");
					$("#dept_code").val(InterestReferenceValue.dept_code); 

					if(mode == 'copy'){ 
						delete InterestReferenceValue['OBJID'];
						delete InterestReferenceValue['GRPHID'];
					}
					
					/*if(mode != 'copy'){
						data.InterestReferenceValue = res.InterestReferenceValue;
						
					}else {
						delete InterestReferenceValue['OBJID'];
					}*/
					
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
			
			
			
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			InterestReferenceValue = obj;
			delete InterestReferenceValue["GRPHID"];	
			management.edit('copy');
			
		},
		submit: function () {
			configData.mode = mode; 
			configData.data = {}
			configData.data = InterestReferenceValue;
			
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.effective_date = $("#effective_date").val() || '';
			configData.data.reference_rate_id = $("#reference_rate_id").val() || '';
			configData.data.rate = $("#rate").val() || '';			
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.data.freq =  $("#freq").val() || '';

			configData.finalInterestReferenceValue = finalInterestReferenceValue;
	 		console.log('Enjoy : InterestReferenceValue',InterestReferenceValue);
			console.log(configData);	
			console.log('mode :',configData.mode);
						
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.effective_date == ''){$( "#effective_date" ).addClass("is-invalid"); }else{$( "#effective_date" ).removeClass("is-invalid");}
			if(configData.data.reference_rate_id == ''){$( "#reference_rate_id" ).addClass("is-invalid"); }else{$( "#reference_rate_id" ).removeClass("is-invalid");}
			if(configData.data.rate == ''){$( "#rate" ).addClass("is-invalid"); }else{$( "#rate" ).removeClass("is-invalid");}

			/*if(configData.data.interest_rate_type == ''){
				$( "#form-group_interest_rate_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_interest_rate_type .select2-selection--single" ).removeClass("is-invalid");
			}*/
			
			if(configData.data.dept_code == ''){$( "#dept_code" ).addClass("is-invalid"); }else{$( "#dept_code" ).removeClass("is-invalid");}

			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != ''
				&& configData.data.effective_date != '' 
				&& configData.data.reference_rate_id != ''
				&& configData.data.rate != ''		
				&& configData.data.dept_code != '' 
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/interestreferencevalue/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'interestReferenceValue/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);
				
						if (res.status == "SUCCESS") {
                            toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							if (PrgMode == 'MANAGEMENT') {
						   	   page.search(numPage);
							}
							//page.search(numPage);
                        } else {
                            toastr.error('Failed added data ! ' + res.msg);
                        }
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
				
			}else{
				toastr.error('Required Data');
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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/interestreferencevalue/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'interestReferenceValue/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success(res.msg);
							$("#loadingModal").modal("hide");
						}, 500);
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
	
		},

		
		/*######################################################*/
		
	};

}();
jQuery(document).ready(function() {


});