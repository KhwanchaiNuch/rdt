selectRemove = [];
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
		add: function(mode) {
			var inputs = document.querySelectorAll('.af1RoleName');
			  for (var i = 0; i < inputs.length; i++) {
			    inputs[i].checked = false;
			  }
			var checkList = document.getElementById('list1');
			checkList.classList.remove('visible');
	
	
			roleMapping = {};
			/*console.log('classification : ', classification);*/
			configData.mode = "add"
			mmode = 'add';	
			console.log("mmode : ",mmode);	
			
			document.getElementById("modaltitle").innerHTML = 'Add New Role Mapping';

				/*rdt039 = classification.rdt039;
				str039 = '<option value="">--Select Option--</option>';
				rdt039.forEach(obj039 => { str039 += '<option value="' + obj039.cls_code + '">' + obj039.cls_code + ' - ' + obj039.description + '</option>'; });
				document.getElementById("legal_operation_status").innerHTML = str039; $('#legal_operation_status').select2();
				*/

			$('#datadate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#enddate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#role_user").val(''); $("#role_user").removeClass("is-invalid");
			$("#eff_date").val(''); $("#eff_date").removeClass("is-invalid");
			$("#end_date").val(''); $("#end_date").removeClass("is-invalid");
			$("#af1_role_name").val(''); $("#af1_role_name").removeClass("is-invalid");
			$("#remark").val(''); $("#remark").removeClass("is-invalid");
			console.log("configData af : ",configData);
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			/*if (mode) {
				document.getElementById("modaltitle").innerHTML = 'Add New Role Mapping';
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}*/
	
		},
		edit: function(mode) {
			configData = {};
			configData.mode = "edit"
			mmode = 'edit';
			document.getElementById("modaltitle").innerHTML = 'Edit Role Mapping';
			
			if(mode == 'copy'){
				configData.mode = "copy"
				mmode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Role Mapping';
			}
			var inputs = document.querySelectorAll('.af1RoleName');
			  for (var i = 0; i < inputs.length; i++) {
			    inputs[i].checked = false;
			  }
			var checkList = document.getElementById('list1');
			checkList.classList.remove('visible');

			$('#datadate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#enddate').datetimepicker({ format: 'DD/MM/YYYY', });
			//$('#legaloperationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			/*if (mode != 'copy') {
				document.getElementById("modaltitle").innerHTML = 'Edit Role Mapping';
			}
			else {
				document.getElementById("modaltitle").innerHTML = 'Copy Role Mapping';
			}*/
			$("#role_user").val(''); $("#role_user").removeClass("is-invalid");
			$("#eff_date").val(''); $("#eff_date").removeClass("is-invalid");
			$("#end_date").val(''); $("#end_date").removeClass("is-invalid");
			$("#af1_role_name").val(''); $("#af1_role_name").removeClass("is-invalid");
			$("#remark").val(''); $("#remark").removeClass("is-invalid");

			/*rdt039 = classification.rdt039;
			console.log("rdt039 : ", rdt039);
			str039 = '<option value="">--Select Option--</option>';
			rdt039.forEach(obj039 => { str039 += '<option value="' + obj039.cls_code + '">' + obj039.cls_code + ' - ' + obj039.description + '</option>'; });
			document.getElementById("legal_operation_status").innerHTML = str039; $('#legal_operation_status').select2();
			*/

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(roleMapping);
			console.log("data : ", data);
			
		
			$.ajax({
				url: '/rdt/utilities/rolemapping/detail',
				type: "POST",
				data: data, // look data
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					roleMapping = res.roleMapping;

					$("#role_user").val(roleMapping.role_user); $("#role_user").removeClass("is-invalid");
					$("#eff_date").val(roleMapping.eff_date); $("#eff_date").removeClass("is-invalid");
					$("#end_date").val(roleMapping.end_date); $("#end_date").removeClass("is-invalid");
					//$("#af1_role_name").val(roleMapping.af1_role_name); $("#af1_role_name").removeClass("is-invalid");
					$("#remark").val(roleMapping.remark); $("#remark").removeClass("is-invalid");
					
					
					var af1_role_name = roleMapping.af1_role_name.split(",");
					for (let i = 0; i < af1_role_name.length; i++) {						
						var data = af1_role_name[i];
						console.log('data : ',data);
							$("input[type=checkbox][value="+data+"]").prop("checked",true)
						}
					if(mode == 'copy'){ 
						delete roleMapping['OBJID'];
						delete roleMapping['GRPHID'];
					}	
					console.log("mode : ",mode);
					console.log("roleMapping : ",roleMapping);	
	

					/*if (mode != 'copy') {
						roleMapping = res.roleMapping;

					} else {
						delete roleMapping['OBJID'];
					}*/
				

				},
				error: function(xhr, ajaxOption, throwError) {
					toastr.error("Get Data Error");
				}
			});
		},
		copy: function(obj) {
			console.log("obj : ", obj);
			roleMapping = obj;

			management.edit('copy');
		},
		submit: function() {
			configData.mode = mmode; 
			//configData = {};
			configData.data = {}
			configData.data = roleMapping;
			console.log("SubmitConfigData.mode : ", configData.mode);
			configData.data.role_user = $("#role_user").val() || '';
			configData.data.eff_date = $("#eff_date").val() || '';
			configData.data.end_date = $("#end_date").val() || '';
			configData.data.af1_role_name = '';
			configData.data.remark = $("#remark").val() || '';
			
			var checkedValue = $(".af1RoleName:checked").map(function(){
		      return $(this).val();
		    }).get(); 
			if(checkedValue.length > 0){
				configData.data.af1_role_name = checkedValue.toString();
			}
			console.log("checkedValue : ",checkedValue.toString());
			console.log("Config Data2 : ", configData);


			if (configData.data.role_user == '') { $("#role_user").addClass("is-invalid"); } else { $("#role_user").removeClass("is-invalid"); }
			if (configData.data.eff_date == '') { $("#eff_date").addClass("is-invalid"); } else { $("#eff_date").removeClass("is-invalid"); }
			if (configData.data.end_date == '') { $("#end_date").addClass("is-invalid"); } else { $("#end_date").removeClass("is-invalid"); }
			if (configData.data.af1_role_name == '') { $("#af1_role_name").addClass("is-invalid"); } else { $("#af1_role_name").removeClass("is-invalid"); }


			/*if (configData.data.legal_operation_status == '') {
				$("#form-group_legal_operation_status .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_legal_operation_status .select2-selection--single").removeClass("is-invalid");
			}*/


			if (configData.data.role_user != '' 
				&& configData.data.eff_date != '' 
				&& configData.data.end_date != ''  
				&& configData.data.af1_role_name != '' 
			) {
				console.log("Config Data3 : ", configData);
				/*var data = JSON.stringify(configData);*/
				$.ajax({
					url: '/rdt/utilities/rolemapping/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Detail4 : ", res);
						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							page.search(numPage);
						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
			}
		},
		selectRowDelete: function() {
			var type = [];
			$("input[name='selectRow']:checked").each(function(i) {
				type[i] = $(this).val();
			});

			if (type.length > 0) {
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;" + type.length + "&nbsp; Rows";
			} else {
				document.getElementById("txtSelectRowDelete").innerHTML = "";
			}
		},
		remove: function() {
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function(i) {
				selectRemove[i] = $(this).val();
			});
			console.log(selectRemove);
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById('modal_delete_data').innerHTML = '' + selectRemove.length;

		},
		confirmRemove: function() {
			$("#modal-delete").modal("hide");
			_showLoading();

			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ', data);
			var res = $.ajax({
				url: '/rdt/utilities/rolemapping/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == 'SUCCESS') {
						page.search(numPage);
						setTimeout(function() {
							toastr.success(res.msg);
							$('#_mgmt_loading_overlay').hide();
						}, 1000);
						document.getElementById("txtSelectRowDelete").innerHTML = "";
					
					} else {
						setTimeout(function() {
							toastr.error(res.msg);
							$('#_mgmt_loading_overlay').hide();
						}, 1000);


					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						$('#_mgmt_loading_overlay').hide();
					}, 500)

				}
			});
		},


	}

}();
jQuery(document).ready(function() {


});