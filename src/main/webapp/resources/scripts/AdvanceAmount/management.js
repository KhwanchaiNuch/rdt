var selectRemove = [];
/*var	advanceAmount = {};
var	finalAdvanceAmount = {};*/
var management = function() {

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
			url: "/rdt/maintenance/crd/advanceamount/getList?ds=" + (ds || ''),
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
		getListAdvanceAmount: function(ds, done) {
			var currentReferenceType = $("#reference_type").val() || "";

			loadClassification(ds, function(res) {
				rdt050 = res.rdt050;
				reloadSelect2($("#reference_type"), res.rdt050, currentReferenceType);

				if ($("#reference_type option[value='" + currentReferenceType + "']").length) {
					$("#reference_type").val(currentReferenceType).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListAdvanceAmount($("#data_date").val());
		},
		add: function() {
			advanceAmount = {};
			finalAdvanceAmount = {};

			configData = {};
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ", mode);
			document.getElementById("modaltitle").innerHTML = 'Add New Advance Amount';

			rdt050 = classification.rdt050;
			console.log("rdt050 : ", rdt050);

			str050 = '<option value="">--Select Option--</option>';
			rdt050.forEach(obj050 => { str050 += '<option value="' + obj050.cls_code + '">' + obj050.cls_code + ' - ' + obj050.description + '</option>'; });
			document.getElementById("reference_type").innerHTML = str050; $('#reference_type').select2();

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#reference_id").val(''); $("#reference_id").removeClass("is-invalid");
			$("#reference_type").val('').change();
			$("#advance_insurance_amount_in_baht").val(''); $("#advance_insurance_amount_in_baht").removeClass("is-invalid");
			$("#advance_other_asset_amount_in_baht").val(''); $("#advance_other_asset_amount_in_baht").removeClass("is-invalid");

			/*			if(mode){
							document.getElementById("modaltitle").innerHTML = 'Add New Advance Amount';	
						}*/

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Advance Amount';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Advance Amount';
			}

			rdt050 = classification.rdt050;

			str050 = '<option value="">--Select Option--</option>';
			rdt050.forEach(obj050 => { str050 += '<option value="' + obj050.cls_code + '">' + obj050.cls_code + ' - ' + obj050.description + '</option>'; });
			document.getElementById("reference_type").innerHTML = str050; $('#reference_type').select2();

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationadvanceAmountdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#reference_id").val(''); $("#reference_id").removeClass("is-invalid");
			$("#reference_type").val('').change();
			$("#advance_insurance_amount_in_baht").val(''); $("#advance_insurance_amount_in_baht").removeClass("is-invalid");
			$("#advance_other_asset_amount_in_baht").val(''); $("#advance_other_asset_amount_in_baht").removeClass("is-invalid");

			/*if(mode != 'edit'){
				configData.mode = "copy";
				document.getElementById("modaltitle").innerHTML = 'Copy Advance Amount';	
			}else {	
				document.getElementById("modaltitle").innerHTML = 'Edit Advance Amount';
			}*/

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(advanceAmount);
			console.log("data : ", data);

			$.ajax({
				url: '/rdt/maintenance/crd/advanceamount/detail',
				type: "POST",
				data: data, // look data
				contentType: 'advanceamount/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("RES : ", res);
					advanceAmount = res.advanceAmount;
					finalAdvanceAmount = res.finalAdvanceAmount;

					/*					str050 = '<option value="">--Select Option--</option>';
										rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
										document.getElementById("reference_type").innerHTML= str050; $('#reference_type').select2();
					*/
					$("#data_date").val(advanceAmount.data_date); $("#data_date").removeClass("is-invalid");
					$("#reference_type").val(advanceAmount.reference_type).change();
					$("#reference_id").val(advanceAmount.reference_id); $("#reference_id").removeClass("is-invalid");
					$("#advance_insurance_amount_in_baht").val(advanceAmount.advance_insurance_amount_in_baht); $("#advance_insurance_amount_in_baht").removeClass("is-invalid");
					$("#advance_other_asset_amount_in_baht").val(advanceAmount.advance_other_asset_amount_in_baht); $("#advance_other_asset_amount_in_baht").removeClass("is-invalid");
					$("#dept_code").val(advanceAmount.dept_code);

					if (mode == 'copy') {
						delete advanceAmount['OBJID'];
						delete advanceAmount['GRPHID'];
					}

					/*if(mode != 'copy'){
						advanceAmount = res.advanceAmount;						
					}else {
						delete advanceAmount['OBJID'];
					}*/

					management.getListAdvanceAmount($("#data_date").val());
				}, error: function(xhr, ajaxOption, throwError) {
					toastr.error("Get Data Error");
				}
			});
		},
		copy: function(obj) {
			console.log("obj : ", obj);
			advanceAmount = obj;

			management.edit('copy');
		},
		submit: function() {
			configData.mode = mode;
			configData.data = {}
			configData.data = advanceAmount;

			configData.data.data_date = $("#data_date").val() || '';
			configData.data.reference_id = $("#reference_id").val() || '';
			configData.data.reference_type = $("#reference_type").val() || '';
			configData.data.advance_insurance_amount_in_baht = $("#advance_insurance_amount_in_baht").val() || '';
			configData.data.advance_other_asset_amount_in_baht = $("#advance_other_asset_amount_in_baht").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalAdvanceAmount = finalAdvanceAmount;

			console.log('submitfinalAdvanceAmount :', finalAdvanceAmount);
			console.log(configData);
			console.log('submitmode :', configData.mode);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.reference_id == '') { $("#reference_id").addClass("is-invalid"); } else { $("#reference_id").removeClass("is-invalid"); }

			if (configData.data.reference_type == '') {
				$("#form-group_reference_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_reference_type .select2-selection--single").removeClass("is-invalid");
			}

			var search_data_date = $("#search_data_date").val()
			if (configData.data.data_date != ''
				&& configData.data.reference_id != ''
				&& configData.data.reference_type != ''
				&& configData.data.dept_code != '') {
				console.log("Config Data : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/advanceamount/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'advanceamount/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Detail : ", res);
						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							page.search(numPage);
							$("#editModal").modal("hide");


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
				url: '/rdt/maintenance/crd/advanceamount/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == 'SUCCESS') {
						setTimeout(function() {
							toastr.success(res.msg);
							_hideLoading();
						}, 500);
						document.getElementById("txtSelectRowDelete").innerHTML = "";
						page.search(numPage);
					} else {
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
		management.getListAdvanceAmount($('#data_date').val());
	});

});
