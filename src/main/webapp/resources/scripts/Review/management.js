var selectRemove = [];


var management = function(){
	return {
		getList: function() {
			$.ajax({
				url: "/rdt/maintenance/crd/review/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ',res);

					classification = res;
					
					rdt050 = classification.rdt050;
					rdtREV_06 = classification.rdtREV_06;
					//console.log("rdt050 : ",rdt050);
								
					str050 = '<option value="">--Select Option--</option>';
					rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
					document.getElementById("reference_type").innerHTML= str050; $('#reference_type').select2();
					
					strREV_06 = '<option value="">--Select Option--</option>';
					rdtREV_06.forEach(objRev06 => {strREV_06 += '<option value="'+objRev06.cls_code+'">'+objRev06.cls_code+' - '+objRev06.description+'</option>';});
					document.getElementById("review_by_second_or_third_line_flag").innerHTML= strREV_06; $('#review_by_second_or_third_line_flag').select2();
	

					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add : function(){			
			Review = {};
			finalReview = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ",mode);						
			document.getElementById("modaltitle").innerHTML = 'Add New Review';
									
			rdt050 = classification.rdt050;
			rdtREV_06 = classification.rdtREV_06;
			//console.log("rdt050 : ",rdt050);
						
			str050 = '<option value="">--Select Option--</option>';
			rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
			document.getElementById("reference_type").innerHTML= str050; $('#reference_type').select2();
			
			strREV_06 = '<option value="">--Select Option--</option>';
			rdtREV_06.forEach(objRev06 => {strREV_06 += '<option value="'+objRev06.cls_code+'">'+objRev06.cls_code+' - '+objRev06.description+'</option>';});
			document.getElementById("review_by_second_or_third_line_flag").innerHTML= strREV_06; $('#review_by_second_or_third_line_flag').select2();
	
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationreviewdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#review_date").val(''); $( "#review_date" ).removeClass("is-invalid");
			$("#reference_type").val('').change();
			$("#reference_id").val(''); $( "#reference_id" ).removeClass("is-invalid");
			$("#review_by_second_or_third_line_flag").val('').change(); 
			
			/*if(mode){
				document.getElementById("modaltitle").innerHTML = 'Add New Review';	
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}*/
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			
		},
		edit : function(m){
			configData = {};
            configData.mode = "edit"
            mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Review';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Review';
			}			

			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationreviewdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#review_date").val(''); $( "#review_date" ).removeClass("is-invalid");
			$("#reference_type").val('').change(); 
			$("#reference_id").val(''); $( "#reference_id" ).removeClass("is-invalid");
			$("#review_by_second_or_third_line_flag").val('').change(); 
			
/*			if(mode !='edit'){
				document.getElementById("modaltitle").innerHTML = 'Copy Review';
			}else {
				document.getElementById("modaltitle").innerHTML = 'Edit Review';
				}*/
				
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(Review);
			console.log("data : ",data);
			
			$.ajax({
				url: '/rdt/maintenance/crd/review/detail',
				type: "POST",
				data: data, // look data
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res){
					console.log("res : ",res);					
					Review = res.Review;
					finalReview = res.finalReview;
					console.log("res finalReview : ",res.finalReview);	
					
					str050 = '<option value="">--Select Option--</option>';
					rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
					strREV_06 = '<option value="">--Select Option--</option>';
					rdtREV_06.forEach(objRev06 => {strREV_06 += '<option value="'+objRev06.cls_code+'">'+objRev06.cls_code+' - '+objRev06.description+'</option>';});
					
					document.getElementById("reference_type").innerHTML= str050;
					document.getElementById("review_by_second_or_third_line_flag").innerHTML= strREV_06;
					
					$("#data_date").val(Review.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#review_date").val(Review.review_date); $( "#review_date" ).removeClass("is-invalid");
					$("#reference_type").val(Review.reference_type).change(); 
					$("#reference_id").val(Review.reference_id); $( "#reference_id" ).removeClass("is-invalid");
					$("#review_by_second_or_third_line_flag").val(Review.review_by_second_or_third_line_flag).change(); 
					$("#dept_code").val(Review.dept_code); 

					if(mode == 'copy'){ 
						delete Review['OBJID'];
						delete Review['GRPHID'];
					}
										
					/*if(mode != 'copy'){
						Review = res.Review;						
					}else {
						delete Review['OBJID'];
					}*/				
					
				}, error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			Review = obj;
			delete Review["GRPHID"];	
			management.edit('copy');
		},
		submit : function(){
			//configData = {};
			configData.mode = mode; 
			configData.data = {}
			configData.data = Review;

			configData.data.data_date = $("#data_date").val() || '';
			configData.data.review_date = $("#review_date").val() || '';
			configData.data.reference_type = $("#reference_type").val() || '';
			configData.data.reference_id = $("#reference_id").val() || '';
			configData.data.review_by_second_or_third_line_flag = $("#review_by_second_or_third_line_flag").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalReview = finalReview;		

			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.review_date == ''){$( "#review_date" ).addClass("is-invalid"); }else{$( "#review_date" ).removeClass("is-invalid");}
			if(configData.data.reference_id == ''){$( "#reference_id" ).addClass("is-invalid"); }else{$( "#reference_id" ).removeClass("is-invalid");}
			
			if(configData.data.reference_type == ''){
				$( "#form-group_reference_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_reference_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.review_by_second_or_third_line_flag == ''){
				$( "#form-group_review_by_second_or_third_line_flag .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_review_by_second_or_third_line_flag .select2-selection--single" ).removeClass("is-invalid");
			}
			
			var search_data_date = $("#search_data_date").val();
			if(configData.data.data_date != '' && configData.data.review_date != '' 
			&& configData.data.reference_type != '' &&configData.data.reference_id != '' 
			&& configData.data.review_by_second_or_third_line_flag != '' ){
				console.log("Config Data : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/review/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
						console.log("Detail : ",res);
						if(res.status == "SUCCESS"){
							toastr.success('Save Data Successfully');
							//page.search(numPage);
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
				url: '/rdt/maintenance/crd/review/remove',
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