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
		getListSbe: function(ds, done) {
			_showLoading();
			$.ajax({
				url: "/rdt/maintenance/sbr/sbe/getList?ds=" + (ds || ''),
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;
					management.renderSbeDropdowns();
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
		renderSbeDropdowns: function() {
			reloadSelect2($("#types_reference_numbers_juristic_person"), classification.rdt035, null);
			reloadSelect2($("#country_reference_numbers_juristic_person"), classification.rdt015, null);
			reloadSelect2($("#occupation"), classification.rdt043, null);
			reloadSelect2($("#business_type_code"), classification.rdt010, null);
			reloadSelect2($("#flag_type_person"), classification.rdtSBE01, null);
			reloadSelect2($("#flag_bank_deposit_account"), classification.rdtSBE02, null);
			reloadSelect2($("#flag_electronic_money_account"), classification.rdtSBE03, null);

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
			management.getListSbe($("#data_date").val());
		},
		add: function(m) {
			sbe = {};
			finalSbe = {};
			configData = {};
			configData.mode = "add";
			mode = m || 'add';
			document.getElementById("modaltitle").innerHTML = 'Add New SBE';

			management.getListSbe($('#data_date').val(), function() {
				$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY' });
				$('#reservationdate_abnormality').datetimepicker({ format: 'DD/MM/YYYY' });

				$("#data_date").val('').removeClass("is-invalid");
				$("#reference_number").val('').removeClass("is-invalid");
				$("#behavioral_nature").val('').removeClass("is-invalid");
				$("#behavior_description").val('');
				$("#reference_number_juristic_person").val('').removeClass("is-invalid");
				$("#title").val('');
				$("#name").val('').removeClass("is-invalid");
				$("#middle_name").val('');
				$("#last_name").val('');
				$("#address").val('').removeClass("is-invalid");
				$("#zip_code").val('').removeClass("is-invalid");
				$("#monthly_income").val('');
				$("#registered_capital").val('');
				$("#account_detail").val('');
				$("#date_abnormality_discovered").val('').removeClass("is-invalid");

				reloadSelect2($("#types_reference_numbers_juristic_person"), classification.rdt035, '');
				reloadSelect2($("#country_reference_numbers_juristic_person"), classification.rdt015, '');
				reloadSelect2($("#occupation"), classification.rdt043, '');
				reloadSelect2($("#business_type_code"), classification.rdt010, '');
				reloadSelect2($("#flag_type_person"), classification.rdtSBE01, '');
				reloadSelect2($("#flag_bank_deposit_account"), classification.rdtSBE02, '');
				reloadSelect2($("#flag_electronic_money_account"), classification.rdtSBE03, '');
				$("#dept_code").val($("#dept_code option:first").val()).trigger("change");

				document.getElementById("sbe-person-search-panel").style.display = "none";
				document.getElementById("sbe-person-keyword").value = "";
				document.getElementById("sbe-person-result").innerHTML = '<tr><td colspan="3" style="text-align:center;color:#aaa;">Please search</td></tr>';

				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			});
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit";
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit SBE';
			if (mode == 'copy') {
				configData.mode = "copy";
				document.getElementById("modaltitle").innerHTML = 'Copy SBE';
			}

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

			var data = JSON.stringify(sbe);
			$.ajax({
				url: '/rdt/maintenance/sbr/sbe/detail',
				type: "POST",
				data: data,
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					sbe = res.sbe;
					finalSbe = res.finalSbe;

					management.getListSbe(sbe.data_date, function() {
						$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY' });
						$('#reservationdate_abnormality').datetimepicker({ format: 'DD/MM/YYYY' });

						$("#data_date").val(sbe.data_date || '').removeClass("is-invalid");
						$("#reference_number").val(sbe.reference_number || '').removeClass("is-invalid");
						$("#behavioral_nature").val(sbe.behavioral_nature || '').removeClass("is-invalid");
						$("#behavior_description").val(sbe.behavior_description || '');
						$("#reference_number_juristic_person").val(sbe.reference_number_juristic_person || '').removeClass("is-invalid");
						$("#title").val(sbe.title || '');
						$("#name").val(sbe.name || '').removeClass("is-invalid");
						$("#middle_name").val(sbe.middle_name || '');
						$("#last_name").val(sbe.last_name || '');
						$("#address").val(sbe.address || '').removeClass("is-invalid");
						$("#zip_code").val(sbe.zip_code || '').removeClass("is-invalid");
						$("#monthly_income").val(sbe.monthly_income || '');
						$("#registered_capital").val(sbe.registered_capital || '');
						$("#account_detail").val(sbe.account_detail || '');
						$("#date_abnormality_discovered").val(_fmtDate(sbe.date_abnormality_discovered) || '').removeClass("is-invalid");

						reloadSelect2($("#types_reference_numbers_juristic_person"), classification.rdt035, sbe.types_reference_numbers_juristic_person);
						reloadSelect2($("#country_reference_numbers_juristic_person"), classification.rdt015, sbe.country_reference_numbers_juristic_person);
						reloadSelect2($("#occupation"), classification.rdt043, sbe.occupation);
						reloadSelect2($("#business_type_code"), classification.rdt010, sbe.business_type_code);
						reloadSelect2($("#flag_type_person"), classification.rdtSBE01, sbe.flag_type_person);
						reloadSelect2($("#flag_bank_deposit_account"), classification.rdtSBE02, sbe.flag_bank_deposit_account);
						reloadSelect2($("#flag_electronic_money_account"), classification.rdtSBE03, sbe.flag_electronic_money_account);
						$("#dept_code").val(sbe.dept_code || '').trigger("change");

						document.getElementById("sbe-person-search-panel").style.display = "none";
						document.getElementById("sbe-person-keyword").value = "";
						document.getElementById("sbe-person-result").innerHTML = '<tr><td colspan="3" style="text-align:center;color:#aaa;">Please search</td></tr>';

						if (mode == 'copy') {
							delete sbe["OBJID"];
							delete sbe["GRPHID"];
						}
					});
				},
				error: function() {
					toastr.error("Get Data Error");
				}
			});
		},
		copy: function(obj) {
			sbe = obj;
			delete sbe["GRPHID"];
			management.edit('copy');
		},
		submit: function() {
			configData.mode = mode;
			configData.data = {};
			configData.data = sbe;

			configData.data.data_date = $("#data_date").val() || '';
			configData.data.reference_number = $("#reference_number").val() || '';
			configData.data.behavioral_nature = $("#behavioral_nature").val() || '';
			configData.data.behavior_description = $("#behavior_description").val() || '';
			configData.data.types_reference_numbers_juristic_person = $("#types_reference_numbers_juristic_person").val() || '';
			configData.data.country_reference_numbers_juristic_person = $("#country_reference_numbers_juristic_person").val() || '';
			configData.data.reference_number_juristic_person = $("#reference_number_juristic_person").val() || '';
			configData.data.flag_type_person = $("#flag_type_person").val() || '';
			configData.data.title = $("#title").val() || '';
			configData.data.name = $("#name").val() || '';
			configData.data.middle_name = $("#middle_name").val() || '';
			configData.data.last_name = $("#last_name").val() || '';
			configData.data.address = $("#address").val() || '';
			configData.data.zip_code = $("#zip_code").val() || '';
			configData.data.occupation = $("#occupation").val() || '';
			configData.data.business_type_code = $("#business_type_code").val() || '';
			configData.data.monthly_income = $("#monthly_income").val() || '';
			configData.data.registered_capital = $("#registered_capital").val() || '';
			configData.data.account_detail = $("#account_detail").val() || '';
			configData.data.flag_bank_deposit_account = $("#flag_bank_deposit_account").val() || '';
			configData.data.flag_electronic_money_account = $("#flag_electronic_money_account").val() || '';
			configData.data.date_abnormality_discovered = $("#date_abnormality_discovered").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalSbe = finalSbe;

			var valid = true;
			function _chkTxt(id, val) { if (!val) { $("#"+id).addClass("is-invalid"); valid=false; } else { $("#"+id).removeClass("is-invalid"); } }
			function _chkSel(id, val) { var $s=$("#"+id).next(".select2-container").find(".select2-selection--single"); if (!val) { $s.addClass("is-invalid"); valid=false; } else { $s.removeClass("is-invalid"); } }
			_chkTxt("data_date", configData.data.data_date);
			_chkTxt("reference_number", configData.data.reference_number);
			_chkTxt("behavioral_nature", configData.data.behavioral_nature);
			_chkSel("types_reference_numbers_juristic_person", configData.data.types_reference_numbers_juristic_person);
			_chkSel("country_reference_numbers_juristic_person", configData.data.country_reference_numbers_juristic_person);
			_chkTxt("reference_number_juristic_person", configData.data.reference_number_juristic_person);
			_chkSel("flag_type_person", configData.data.flag_type_person);
			_chkTxt("name", configData.data.name);
			_chkTxt("address", configData.data.address);
			_chkTxt("zip_code", configData.data.zip_code);
			_chkSel("flag_bank_deposit_account", configData.data.flag_bank_deposit_account);
			_chkSel("flag_electronic_money_account", configData.data.flag_electronic_money_account);
			_chkTxt("date_abnormality_discovered", configData.data.date_abnormality_discovered);

			if (!valid) return;

			$.ajax({
				url: '/rdt/maintenance/sbr/sbe/processing',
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
		togglePersonSearch: function() {
			var panel = document.getElementById("sbe-person-search-panel");
			if (panel.style.display === "none") {
				panel.style.display = "block";
				document.getElementById("sbe-person-keyword").focus();
			} else {
				panel.style.display = "none";
			}
		},
		clearPersonSearch: function() {
			document.getElementById("sbe-person-search-panel").style.display = "none";
			document.getElementById("sbe-person-keyword").value = "";
			document.getElementById("sbe-person-result").innerHTML = '<tr><td colspan="3" style="text-align:center;color:#aaa;">Please search</td></tr>';
			$("#reference_number_juristic_person").val("");
			$("#title").val("");
			$("#name").val("");
			$("#middle_name").val("");
			$("#last_name").val("");
			$("#address").val("");
			$("#zip_code").val("");
		},
		searchSbePerson: function() {
			var keyword = document.getElementById("sbe-person-keyword").value.trim();
			var btn = document.getElementById("sbe-person-search-btn");
			btn.disabled = true;
			btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Search';
			document.getElementById("sbe-person-result").innerHTML = '<tr><td colspan="3" style="text-align:center;color:#aaa;"><i class="fas fa-spinner fa-spin"></i> Loading...</td></tr>';
			$.ajax({
				url: '/rdt/maintenance/sbr/sbe/searchPerson',
				type: "POST",
				data: JSON.stringify({ keyword: keyword }),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					var data = res.data || [];
					if (data.length === 0) {
						document.getElementById("sbe-person-result").innerHTML = '<tr><td colspan="3" style="text-align:center;color:#aaa;">No data found</td></tr>';
					} else {
						var html = '';
						data.forEach(function(p) {
							var obj = JSON.stringify(p).replace(/'/g, "&#39;");
							var fullname = [p.title, p.name, p.middle_name, p.last_name].filter(Boolean).join(' ');
							html += '<tr style="cursor:pointer;" ondblclick=\'management.selectSbePerson(' + obj + ')\'>';
							html += '<td>' + (p.reference_number_juristic_person || '') + '</td>';
							html += '<td>' + fullname + '</td>';
							html += '<td>' + (p.data_date || '') + '</td>';
							html += '</tr>';
						});
						document.getElementById("sbe-person-result").innerHTML = html;
					}
				},
				error: function() {
					document.getElementById("sbe-person-result").innerHTML = '<tr><td colspan="3" style="text-align:center;color:#c00;">Error</td></tr>';
				},
				complete: function() {
					btn.disabled = false;
					btn.innerHTML = '<i class="fas fa-search"></i> Search';
				}
			});
		},
		selectSbePerson: function(p) {
			$("#reference_number_juristic_person").val(p.reference_number_juristic_person || '');
			$("#title").val(p.title || '');
			$("#name").val(p.name || '').removeClass("is-invalid");
			$("#middle_name").val(p.middle_name || '');
			$("#last_name").val(p.last_name || '');
			$("#address").val(p.address || '').removeClass("is-invalid");
			$("#zip_code").val(p.zip_code || '').removeClass("is-invalid");
			if (p.country_reference_numbers_juristic_person) {
				$("#country_reference_numbers_juristic_person").val(p.country_reference_numbers_juristic_person).trigger('change');
			}
			document.getElementById("sbe-person-search-panel").style.display = "none";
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
				url: '/rdt/maintenance/sbr/sbe/remove',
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
		management.getListSbe($('#data_date').val());
	});
});
