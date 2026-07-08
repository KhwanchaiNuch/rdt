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
		getListProductProgram: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {
			
			 
			productProgram = {};
			finalProductProgram = {};
			console.log("configData pre : ",configData);	
			configData.mode = "add"
			mmode = 'add';	
			console.log("mmode : ",mmode);			
			document.getElementById("modaltitle").innerHTML = 'Add New Product Program';
			
		    $("#data_date").val(''); 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationproductprogramdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#product_program_id").val(''); $( "#product_program_id" ).removeClass("is-invalid");
			$("#product_program_name").val(''); $( "#product_program_name" ).removeClass("is-invalid");
			console.log("configData af : ",configData);
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

		},
		edit : function (mode) {
			configData = {};
			configData.mode = "edit"
			mmode = 'edit';			
			document.getElementById("modaltitle").innerHTML = 'Edit Product Program';
			if(mode == 'copy'){
				configData.mode = "copy"
				mmode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Product Program';
			}			
			$("#data_date").val(''); 
			$("#product_program_id").val(''); 
			$("#product_program_name").val(''); 
				
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(productProgram);
			console.log("data : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/productprogram/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'productProgram/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);					
					productProgram = res.productProgram;
					finalProductProgram = res.finalProductProgram;
					
					$("#data_date").val(productProgram.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#product_program_id").val(productProgram.product_program_id); $( "#product_program_id" ).removeClass("is-invalid");
					$("#product_program_name").val(productProgram.product_program_name); $( "#product_program_name" ).removeClass("is-invalid");					//$("#dept_code").val(portfolio.dept_code); 
					$("#dept_code").val(productProgram.dept_code); 

					if(mode == 'copy'){ 
						delete productProgram['OBJID'];
						delete productProgram['GRPHID'];
					}
					
/*					if(mode != 'copy'){
						data.productProgram = res.ProductProgram;
						
					}else {
						delete ProductProgram['OBJID'];
					}*/
					
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
			
			
			
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			productProgram = obj;
			delete productProgram["GRPHID"];
			management.edit('copy');
			
		},
		submit: function () {
			configData.mode = mmode; 
			configData.data = {}
			configData.data = productProgram;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.product_program_id = $("#product_program_id").val() || '';
			configData.data.product_program_name = $("#product_program_name").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalProductProgram = finalProductProgram;
	 		console.log('Enjoy : productProgram',productProgram);
			console.log(configData);	
			console.log('mode :',configData.mode);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.product_program_id == ''){$( "#product_program_id" ).addClass("is-invalid"); }else{$( "#product_program_id" ).removeClass("is-invalid");}
			if(configData.data.product_program_name == ''){$( "#product_program_name" ).addClass("is-invalid"); }else{$( "#product_program_name" ).removeClass("is-invalid");}
			//if(configData.data.dept_code == ''){$( "#dept_code" ).addClass("is-invalid"); }else{$( "#dept_code" ).removeClass("is-invalid");}
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != '' 
				&& configData.data.product_program_id != ''
			 	&& configData.data.product_program_name != '' 
				&& configData.data.dept_code != '' 
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/productprogram/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'productProgram/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);
				
						if (res.status == "SUCCESS") {
                            toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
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
			_showLoading();
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/productprogram/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'productProgram/json; charset=utf-8',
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

		
		/*######################################################*/
		
	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListProductProgram($('#data_date').val());
	});

});
