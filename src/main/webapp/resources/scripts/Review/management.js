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
			url: "/rdt/maintenance/crd/review/getList?ds=" + (ds || ''),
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
		getListReview: function(ds, done) {
			var currentReferenceType = $("#reference_type").val() || "";
			var currentReviewByFlag = $("#review_by_second_or_third_line_flag").val() || "";

			loadClassification(ds, function(res) {
				rdt050 = res.rdt050;
				rdtREV_06 = res.rdtREV_06;
				reloadSelect2($("#reference_type"), res.rdt050, currentReferenceType);
				reloadSelect2($("#review_by_second_or_third_line_flag"), res.rdtREV_06, currentReviewByFlag);

				if ($("#reference_type option[value='" + currentReferenceType + "']").length) {
					$("#reference_type").val(currentReferenceType).trigger('change');
				}
				if ($("#review_by_second_or_third_line_flag option[value='" + currentReviewByFlag + "']").length) {
					$("#review_by_second_or_third_line_flag").val(currentReviewByFlag).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListReview($("#data_date").val());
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
					
					management.getListReview($("#data_date").val());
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
			_showLoading();
			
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
		management.getListReview($('#data_date').val());
	});

});
