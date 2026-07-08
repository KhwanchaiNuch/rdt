var selectRemove = [];
legalOperation = {};
finalLegalOperation = {};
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
			
			legalOperation = {};
			finalLegalOperation = {};			
			configData = {};
			configData.mode = "add"
			mmode = 'add';
			console.log("mmode : ",mmode);				
			
			
			document.getElementById("modaltitle").innerHTML = 'Add New Legal Operation';
						
			rdt039 = classification.rdt039;


			str039 = '<option value="">--Select Option--</option>';
			rdt039.forEach(obj039 => { str039 += '<option value="' + obj039.cls_code + '">' + obj039.cls_code + ' - ' + obj039.description + '</option>'; });
			document.getElementById("legal_operation_status").innerHTML = str039; $('#legal_operation_status').select2();


			$('#datadate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#legaloperationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#account_id").val(''); $("#account_id").removeClass("is-invalid");
			$("#legal_operation_date").val(''); $("#legal_operation_date").removeClass("is-invalid");
			$("#legal_operation_status").val('').change();


			/*if (mode) {
				document.getElementById("modaltitle").innerHTML = 'Add New Legal Operation';
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}*/
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			
		},
		edit: function(mode) {
			configData = {};
			mmode = 'edit';
			//configData.mode = "edit"
			configData.mode = mmode
			document.getElementById("modaltitle").innerHTML = 'Edit Legal Operation';
			
			if(mode == 'copy'){
				configData.mode = "copy"
				mmode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Legal Operation';
			}
			
			$('#datadate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#legaloperationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val('');
			$("#account_id").val('');
			$("#legal_operation_date").val('');
			$("#legal_operation_status").val('').change();


			rdt039 = classification.rdt039;
			console.log("rdt039 : ", rdt039);

			finalLegalOperation = {};
			str039 = '<option value="">--Select Option--</option>';
			rdt039.forEach(obj039 => { str039 += '<option value="' + obj039.cls_code + '">' + obj039.cls_code + ' - ' + obj039.description + '</option>'; });
			document.getElementById("legal_operation_status").innerHTML = str039; $('#legal_operation_status').select2();


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(legalOperation);
			console.log("datalegalOperationBeforeEdit : ", data);

			$.ajax({
				url: '/rdt/maintenance/crd/legaloperation/detail',
				type: "POST",
				data: data,//JSON.stringify(data),// look data
				contentType: 'legaloperation/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					legalOperation = res.legalOperation;
					finalLegalOperation = res.finalLegalOperation;
										
					$("#data_date").val(legalOperation.data_date);
					$("#account_id").val(legalOperation.account_id);
					$("#legal_operation_date").val(legalOperation.legal_operation_date);
					$("#legal_operation_status").val(legalOperation.legal_operation_status).change();
					$("#dept_code").val(legalOperation.dept_code);

					$("#data_date").removeClass("is-invalid");
					$("#account_id").removeClass("is-invalid");
					$("#legal_operation_date").removeClass("is-invalid");
					$("#legal_operation_status").removeClass("is-invalid");

					if(mode == 'copy'){ 
						delete legalOperation['OBJID'];
						delete legalOperation['GRPHID'];
					}
					/*if (mode != 'copy') {
						legalOperation = res.legalOperation;

					} else {
						delete legalOperation['OBJID'];
					}*/
				},
				error: function(xhr, ajaxOption, throwError) {
					toastr.error("Get Data Error");
				}
			});
		},
		copy: function(obj) {
			console.log("obj : ", obj);
			legalOperation = obj;

			management.edit('copy');
		},
		submit: function() {
			configData.mode = mmode; 
			//configData = {};
			configData.data = {}
			configData.data = legalOperation;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.account_id = $("#account_id").val() || '';
			configData.data.legal_operation_date = $("#legal_operation_date").val() || '';
			configData.data.legal_operation_status = $("#legal_operation_status").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			
			configData.finalLegalOperation = finalLegalOperation;
			console.log("Config Data : ", configData);
			console.log('mode :',configData.mode);
			
			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.account_id == '') { $("#account_id").addClass("is-invalid"); } else { $("#account_id").removeClass("is-invalid"); }
			if (configData.data.legal_operation_date == '') { $("#legal_operation_date").addClass("is-invalid"); } else { $("#legal_operation_date").removeClass("is-invalid"); }


			if (configData.data.legal_operation_status == '') {
				$("#form-group_legal_operation_status .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_legal_operation_status .select2-selection--single").removeClass("is-invalid");
			}
			if(configData.data.dept_code == ''){$( "#dept_code" ).addClass("is-invalid"); }else{$( "#dept_code" ).removeClass("is-invalid");}


			if (configData.data.data_date != '' 
			    && configData.data.account_id != ''
				&& configData.data.legal_operation_date != '' 
				&& configData.data.legal_operation_status != ''
			) {
				console.log("ConfigDataProcessingLegalOperation : ", configData);

				$.ajax({
					url: '/rdt/maintenance/crd/legaloperation/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'legaloperation/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Detail : ", res);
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
			//console.log(selectRemove);
			document.getElementById('modal_delete_data').innerHTML = '' + selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
			
		},
		confirmRemove: function() {
			$("#modal-delete").modal("hide");
			_showLoading();

			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ', data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/legaloperation/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'legaloperation/json; charset=utf-8',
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
		selectCreditAccount: function(id) {
			//			objSelected = {};
			//			objSelected.id = id;
			//			$("#search_select_entity").val('');
					document.getElementById("dataTableCreditAccount").innerHTML= '';
					document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
					document.getElementById("btnSearchCreditAccount").disabled = false;

			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
		},

		searchCreditAccount: function() {
			console.log('searchCreditAccount');

			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';

			if (search_select_CreditAccount != '') {
				document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditAccount").disabled = true;

				configData = {};
				configData.data = search_select_CreditAccount;
				var table = $('#tableCreditAccount').DataTable();
				document.getElementById("dataTableCreditAccount").innerHTML = '';
				table.clear().draw();
				table.destroy();

				$.ajax({
					url: '/rdt/credit/creditaccount/getdatalist',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log('get account id');
						console.log(res);
						var option = res.data;
						var strHtml = '';
						option.forEach(option => {
							//option.id = objSelected.id;
							var obj = JSON.stringify(option);
							strHtml += "<tr ondblclick='management.selectRoleCreditAccount(" + obj + ")'>";
							strHtml += '<td>' + option.account_id + '</td>';
							strHtml += '<td>' + option.entity_id + '</td>';
							strHtml += '<td>' + option.original_contract_number + '</td>';
							strHtml += '</tr>'
						});

						document.getElementById("dataTableCreditAccount").innerHTML = strHtml;
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditAccount").innerHTML = '';
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
						toastr.error("Search Data Error");
					}
				});
			}
		},

		selectRoleCreditAccount: function(obj) {
			//document.getElementById(obj.id).value = obj.account_id;
			$("#account_id").val(obj.account_id);
			$("#search_select_CreditAccount").val('');
			setTimeout(function() { $("#modalCreditAccount").modal("hide"); }, 100);
		},

		updateTableCreditAccount: function() {
			$("#tableCreditAccount").DataTable();
			document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		},

	}

}();
jQuery(document).ready(function() {


});