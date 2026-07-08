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

	function buildOption(list) {
		var html = '<option value="">--Select Option--</option>';
		if (list && list.length > 0) {
			list.forEach(function(obj) {
				html += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
			});
		}
		return html;
	}

	function reloadSelect2($el, data, value) {
		if (!$el || !$el.length) return;
		if ($el.hasClass("select2-hidden-accessible")) $el.select2('destroy');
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
		if (!matched) {
			$el.append('<option value="' + strValue + '">' + strValue + '</option>');
			$el.val(strValue).trigger('change');
		}
	}

	return {
		getListSae: function(ds, done) {
			_showLoading();
			$.ajax({
				url: "/rdt/maintenance/sbr/sae/getList?ds=" + (ds || ''),
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;
					management.renderSaeDropdowns();
					if (typeof done === 'function') done(res);
				},
				error: function() {
					toastr.error('Load data failed');
				},
				complete: function() {
					_hideLoading();
				}
			});
		},
		renderSaeDropdowns: function() {
			reloadSelect2($("#type_person_juristic"), classification.rdt014, null);
			reloadSelect2($("#inspection_result"), classification.rdtSAE01, null);

			var permGrp = classification.permGrp || '';
			var deptHtml = '';
			if (permGrp) {
				permGrp.split(',').forEach(function(d) {
					deptHtml += '<option value="' + d.trim() + '">' + d.trim() + '</option>';
				});
			}
			if ($("#dept_code").hasClass("select2-hidden-accessible")) { $("#dept_code").select2("destroy"); }
			$("#dept_code").html(deptHtml);
			$("#dept_code").select2({ width: '100%' });
		},
		getList: function() {
			management.getListSae($("#data_date").val());
		},
		add: function(m) {
			sae = {};
			finalSae = {};
			configData = {};
			configData.mode = "add";
			mode = m || 'add';
			document.getElementById("modaltitle").innerHTML = 'Add New SAE';

			management.getListSae($('#data_date').val(), function() {
				$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY' });
				$('#reservationdate_edd').datetimepicker({ format: 'DD/MM/YYYY' });
				$('#reservationdate_start').datetimepicker({ format: 'DD/MM/YYYY' });
				$('#reservationdate_end').datetimepicker({ format: 'DD/MM/YYYY' });

				$("#data_date").val('').removeClass("is-invalid");
				$("#reference_number").val('').removeClass("is-invalid");
				$("#date_EDD_finish").val('').removeClass("is-invalid");
				$("#detail_observed_behaviors_after_EDD").val('');

				reloadSelect2($("#type_person_juristic"), classification.rdt014, '');
				reloadSelect2($("#inspection_result"), classification.rdtSAE01, '');
				$("#dept_code").val($("#dept_code option:first").val()).trigger("change");

				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			});
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit";
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit SAE';
			if (mode == 'copy') {
				configData.mode = "copy";
				document.getElementById("modaltitle").innerHTML = 'Copy SAE';
			}

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: '/rdt/maintenance/sbr/sae/detail',
				type: "POST",
				data: JSON.stringify(sae),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					sae = res.sae;
					finalSae = res.finalSae;

					management.getListSae(sae.data_date, function() {
						$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY' });
						$('#reservationdate_edd').datetimepicker({ format: 'DD/MM/YYYY' });
						$('#reservationdate_start').datetimepicker({ format: 'DD/MM/YYYY' });
						$('#reservationdate_end').datetimepicker({ format: 'DD/MM/YYYY' });

						$("#data_date").val(sae.data_date || '').removeClass("is-invalid");
						$("#reference_number").val(sae.reference_number || '').removeClass("is-invalid");
						$("#date_EDD_finish").val(_fmtDate(sae.date_EDD_finish) || '').removeClass("is-invalid");
						$("#detail_observed_behaviors_after_EDD").val(sae.detail_observed_behaviors_after_EDD || '');

						reloadSelect2($("#type_person_juristic"), classification.rdt014, sae.type_person_juristic);
						reloadSelect2($("#inspection_result"), classification.rdtSAE01, sae.inspection_result);
						$("#dept_code").val(sae.dept_code || '').trigger("change");

						if (mode == 'copy') {
							delete sae["OBJID"];
							delete sae["GRPHID"];
						}
					});
				},
				error: function() {
					toastr.error("Get Data Error");
				}
			});
		},
		copy: function(obj) {
			sae = obj;
			delete sae["GRPHID"];
			management.edit('copy');
		},
		submit: function() {
			configData.mode = mode;
			configData.data = {};
			configData.data = sae;

			configData.data.data_date = $("#data_date").val() || '';
			configData.data.reference_number = $("#reference_number").val() || '';
			configData.data.type_person_juristic = $("#type_person_juristic").val() || '';
			configData.data.date_EDD_finish = $("#date_EDD_finish").val() || '';
			configData.data.inspection_result = $("#inspection_result").val() || '';
			configData.data.detail_observed_behaviors_after_EDD = $("#detail_observed_behaviors_after_EDD").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalSae = finalSae;

			// Validation
			var valid = true;
			function _chkTxt(id, val) { if (!val) { $("#"+id).addClass("is-invalid"); valid=false; } else { $("#"+id).removeClass("is-invalid"); } }
			function _chkSel(id, val) { var $s=$("#"+id).next(".select2-container").find(".select2-selection--single"); if (!val) { $s.addClass("is-invalid"); valid=false; } else { $s.removeClass("is-invalid"); } }
			_chkTxt("data_date", configData.data.data_date);
			_chkTxt("reference_number", configData.data.reference_number);
			_chkTxt("date_EDD_finish", configData.data.date_EDD_finish);
			_chkSel("inspection_result", configData.data.inspection_result);

			if (!valid) return;

			$.ajax({
				url: '/rdt/maintenance/sbr/sae/processing',
				type: "POST",
				data: JSON.stringify(configData),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					if (res.status == "SUCCESS") {
						toastr.success('Save Data Successfully');
						$("#editModal").modal("hide");
						page.search(numPage);
					} else {
						toastr.error('Failed: ' + res.msg);
					}
				},
				error: function() {
					toastr.error('Failed! Please inform the relevant person.');
				}
			});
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
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById('modal_delete_data').innerHTML = '' + selectRemove.length;
		},
		confirmRemove: function() {
			$("#modal-delete").modal("hide");
			_showLoading();
			var data = {};
			data.objIds = selectRemove.toString();
			$.ajax({
				url: '/rdt/maintenance/sbr/sae/remove',
				type: "POST",
				data: JSON.stringify(data),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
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
				},
				error: function() {
					setTimeout(function() {
						toastr.error('Failed Delete!');
						_hideLoading();
					}, 500);
				}
			});
		}
	};

}();

jQuery(document).ready(function() {
	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListSae($('#data_date').val());
	});
});
