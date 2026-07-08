var m ='';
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

	function loadClassification(ds, callback) {
		_showLoading();
		$.ajax({
			url: '/rdt/maintenance/ctp/debtorgroup/getList?ds=' + (ds || ''),
			type: 'GET',
			contentType: 'application/json',
			dataType: 'json',
			crossDomain: true,
			success: function(res) {
				classification = Object.assign(classification || {}, res || {});
				callback(res);
				_hideLoading();
			},
			error: function(xhr) {
				toastr.error(xhr.responseText || 'Load data failed');
				_hideLoading();
			}
		});
	}

	function reloadSelect2($el, data, value) {
		if (!$el || !$el.length) return;
		if ($el.hasClass('select2-hidden-accessible')) {
			$el.select2('destroy');
		}
		$el.html(buildOption(data));
		$el.select2({ width: '100%', dropdownParent: $('#editModal').length ? $('#editModal') : $('body') });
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
		getListCounterpartyDebtorGroup: function(ds, done) {
			var current = $("#counterparty_debtor_group_reason").val() || "";
			loadClassification(ds, function(res) {
				reloadSelect2($("#counterparty_debtor_group_reason"), res.rdt023 || [], current);
				if (typeof done === 'function') done(res);
			});
		},
		getListDebtorGroup: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		//main function to initiate the module

		addDebtor: function(mode) {
			console.log('classification : ', classification);
			m = mode;
			rdt023 = classification.rdt023;

	
			str023 = '<option value="">--Select Option--</option>';
			rdt023.forEach(obj023 => { str023 += '<option value="' + obj023.cls_code + '">' + obj023.cls_code + ' - ' + obj023.description + '</option>'; });

			if (mode = 'add') {
				document.getElementById("modaltitle").innerHTML = 'Add New Debtor Group';
			}
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			debtorGroup = {};
			$("#data_date").removeClass("is-invalid");
			$("#debtor_group_id").removeClass("is-invalid");
			$("#debtor_group_name").removeClass("is-invalid");
			listCounterpartyDebtorGroup = [];
			document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = '';

			document.getElementById("counterparty_debtor_group_reason").innerHTML = str023;




			$("#data_date").val('');
			$("#debtor_group_id").val('');
			$("#debtor_group_name").val('');


			$('#degtorGroupForm .select2').select2({ dropdownParent: $('body') });
			$('#dataTableAddCounterpartyDebtorGroup .select2').select2({ dropdownParent: $('body') });


			management.cancelCounterpartyDebtorGroup();



		},
		editDebtor: function(mode) {
			m = mode;
			$("#data_date").val('');
			$("#debtor_group_id").val('');
			$("#debtor_group_name").val('');


			var data = JSON.stringify(debtorGroup);
			console.log("DATA : " + data);
			$.ajax({
				url: '/rdt/maintenance/ctp/debtorgroup/dg/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {


					$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

					debtorGroup = res.debtorGroup


					$("#data_date").removeClass("is-invalid");
					$("#debtor_group_id").removeClass("is-invalid");
					$("#debtor_group_name").removeClass("is-invalid");

					document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = '';


					str023 = '<option value="">--Select Option--</option>';
					rdt023.forEach(obj023 => { str023 += '<option value="' + obj023.cls_code + '">' + obj023.cls_code + ' - ' + obj023.description + '</option>'; });


					document.getElementById("counterparty_debtor_group_reason").innerHTML = str023;


					$('#degtorGroupForm .select2').select2({ dropdownParent: $('body') });
					$('#dataTableAddCounterpartyDebtorGroup .select2').select2({ dropdownParent: $('body') });

					$("#data_date").val(debtorGroup.data_date);
					$("#debtor_group_id").val(debtorGroup.debtor_group_id);
					$("#debtor_group_name").val(debtorGroup.debtor_group_name);
					$("#dept_code").val(debtorGroup.dept_code).change();



					if (mode == 'edit') {
						document.getElementById("modaltitle").innerHTML = 'Edit Debtor Group';
						listCounterpartyDebtorGroup = res.counterpartyDebtorGroup;

						console.log("listCounterpartyDebtorGroup length : ", listCounterpartyDebtorGroup.length);

						if (listCounterpartyDebtorGroup.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCounterpartyDebtorGroup.length; i++) {

								var debtor_group_reason = listCounterpartyDebtorGroup[i].debtor_group_reason;
								var debtor_group_reason_obj = rdt023.find(eml => eml.cls_code == listCounterpartyDebtorGroup[i].debtor_group_reason);
								if (debtor_group_reason_obj) {
									debtor_group_reason = debtor_group_reason_obj.cls_code + " - " + debtor_group_reason_obj.description;
								}

								console.log(listCounterpartyDebtorGroup[i]);
								strHtml += '<tr id="rowCounterpartyDebtorGroup_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectCounterpartyDebtorGroup" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyDebtorGroup(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].data_date + '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].debtor_group_id + '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].counterparty_id + '</td>';
								strHtml += '<td>' + debtor_group_reason + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = strHtml;

						} else {
							document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = "";
							document.getElementById("dataTableEditCounterpartyDebtorGroup").style.display = "";
						}


						management.cancelCounterpartyDebtorGroup();
					}

					if (mode == 'copy') {
						document.getElementById("modaltitle").innerHTML = 'Copy Debtor Group';

						delete debtorGroup['OBJID'];
						delete debtorGroup['GRPHID'];
						/*listCounterpartyDebtorGroup = res.counterpartyDebtorGroup;
						for (var obj in listCounterpartyDebtorGroup) { delete obj['OBJID']; }
						console.log("listCounterpartyDebtorGroup length : ", listCounterpartyDebtorGroup.length);

						if (listCounterpartyDebtorGroup.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCounterpartyDebtorGroup.length; i++) {

								var debtor_group_reason = listCounterpartyDebtorGroup[i].debtor_group_reason;
								var debtor_group_reason_obj = rdt023.find(eml => eml.cls_code == listCounterpartyDebtorGroup[i].debtor_group_reason);
								if (debtor_group_reason_obj) {
									debtor_group_reason = debtor_group_reason_obj.cls_code + " - " + debtor_group_reason_obj.description;
								}

								console.log(listCounterpartyDebtorGroup[i]);
								strHtml += '<tr id="rowCounterpartyDebtorGroup_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectCounterpartyDebtorGroup" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyDebtorGroup(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].data_date + '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].debtor_group_id + '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].counterparty_id + '</td>';
								strHtml += '<td>' + debtor_group_reason + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = strHtml;

						} else {
							document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = "";
							document.getElementById("dataTableEditCounterpartyDebtorGroup").style.display = "";
						}*/


						management.cancelCounterpartyDebtorGroup();
					}



				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copyDebtor: function(obj) {
			rdt023 = classification.rdt023;


			listCounterpartyDebtorGroup = [];

			console.log("data_type : ", obj.data_type);
			console.log("obj : ", obj);

			debtorGroup = obj;

			management.editDebtor('copy');
			listCounterpartyDebtorGroup = [];

			/*	var data = {};
				data.counterparty_id = obj.counterparty_id;
				data.pcs_dte = obj.pcs_dte;*/

			/*$.ajax({
				url: '/rdt/maintenance/ctp/jcp/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					listCounterpartyXId = res.counterpartyXId;
					listBusinessLoanProfile = res.businessLoanProfile;
					listCounterpartyEntity = res.counterpartyEntity;
					
					for(var obj in listCounterpartyXId) {delete obj['OBJID'];}
					for(var obj in listBusinessLoanProfile) {delete obj['OBJID'];}
					for(var obj in listCounterpartyEntity) {delete obj['OBJID'];}
		
					
					delete juristicCounterparty['OBJID'];
					delete juristicCounterparty['counterparty_id'];
			
					management.editJuristic();
					
				}, 
				error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});*/

		},
		submit: function() {

			configData = {};
			configData.data = {}
			configData.mode = m;
			configData.data = debtorGroup;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.debtor_group_id = $("#debtor_group_id").val() || '';
			configData.data.debtor_group_name = $("#debtor_group_name").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';



			for (var obj in listCounterpartyDebtorGroup) {
				obj.debtor_group_id = configData.data.debtor_group_id;
				obj.dept_code = configData.data.dept_code;
			}


			configData.listCounterpartyDebtorGroup = listCounterpartyDebtorGroup;
			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.debtor_group_id == '') { $("#debtor_group_id").addClass("is-invalid"); } else { $("#debtor_group_id").removeClass("is-invalid"); }
			if (configData.data.debtor_group_name == '') { $("#debtor_group_name").addClass("is-invalid"); } else { $("#debtor_group_name").removeClass("is-invalid"); }
			if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }
			console.log('configData : ', configData);
			console.log('configData : ', configData.listCounterpartyDebtorGroup);
			if (configData.data.data_date != '' && configData.data.debtor_group_id != '' && configData.data.debtor_group_name != '') {

				$.ajax({
					url: '/rdt/maintenance/ctp/debtorgroup/dg/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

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

			} else {
				toastr.error('Required Data');
			}

		},

		addCounterpartyDebtorGroup: function() {

			var data_date = $("#data_date").val() || '';
			var debtor_group_id = $("#debtor_group_id").val() || '';
			$("#counterparty_debtor_group_data_date").val(data_date);
			$("#counterparty_debtor_group_debtor_group_id").val(debtor_group_id);
			$("#dataTableAddCounterpartyDebtorGroup").css("display", "");

		},


		confirmCounterpartyDebtorGroup: function() {

			var data_date = $("#counterparty_debtor_group_data_date").val() || '';
			var debtor_group_id = $("#counterparty_debtor_group_debtor_group_id").val() || '';
			var counterparty_id = $("#counterparty_debtor_group_counterparty_id").val() || '';
			var debtor_group_reason = $("#counterparty_debtor_group_reason").val() || '';

			console.log("CounterpartyDebtorGroup ConFirm ");
			console.log("Debtor_group_id : ", debtor_group_id);
			console.log("Counterparty_id : ", counterparty_id);
			console.log("Debtor_group_reason : ", debtor_group_reason);

			if (data_date == '') { $("#counterparty_debtor_group_data_date").addClass("is-invalid"); } else { $("#counterpartyxid_data_date").removeClass("is-invalid"); }
			if (debtor_group_id == '') { $("#counterparty_debtor_group_debtor_group_id").addClass("is-invalid"); } else { $("#counterparty_debtor_group_debtor_group_id").removeClass("is-invalid"); }
			if (counterparty_id == '') { $("#counterparty_debtor_group_counterparty_id").addClass("is-invalid"); } else { $("#counterparty_debtor_group_counterparty_id").removeClass("is-invalid"); }
			if (debtor_group_reason == '') { $("#form-group_counterparty_debtor_group_reason" + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_counterparty_debtor_group_reason"+ "  .select2-selection--single").removeClass("is-invalid"); }



			if (data_date != '' && debtor_group_id != '' && counterparty_id != '' && debtor_group_reason != '') {
				var obj = {
					"data_date": data_date,
					"debtor_group_id": debtor_group_id,
					"counterparty_id": counterparty_id,
					"debtor_group_reason": debtor_group_reason,
				};
				listCounterpartyDebtorGroup.push(obj);
				if (listCounterpartyDebtorGroup.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listCounterpartyDebtorGroup.length; i++) {
						var debtor_gruop_reason_obj = listCounterpartyDebtorGroup[i].debtor_group_reason;
						var debtor_gruop_reason_obj = rdt023.find(eml => eml.cls_code == listCounterpartyDebtorGroup[i].debtor_group_reason);
						if (debtor_gruop_reason_obj) {
							debtor_group_reason = debtor_gruop_reason_obj.cls_code + " - " + debtor_gruop_reason_obj.description;
						}
						strHtml += '<tr id="rowCounterpartyDebtorGroup_' + i + '">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectCounterpartyDebtorGroup" value="' + i + '">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyDebtorGroup(' + i + ')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listCounterpartyDebtorGroup[i].data_date + '</td>';
						strHtml += '<td>' + listCounterpartyDebtorGroup[i].debtor_group_id + '</td>';
						strHtml += '<td>' + listCounterpartyDebtorGroup[i].counterparty_id + '</td>';
						strHtml += '<td>' + debtor_group_reason + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = strHtml;

				}
				management.cancelCounterpartyDebtorGroup();
			}

		},
		cancelCounterpartyDebtorGroup: function() {

			$("#counterparty_debtor_group_data_date").val('');
			$("#counterparty_debtor_group_debtor_group_id").val('');
			$("#counterparty_debtor_group_counterparty_id").val('');
			$("#counterparty_debtor_group_reason").val('').change();

			$("#counterparty_debtor_group_data_date").removeClass("is-invalid");
			$("#counterparty_debtor_group_debtor_group_id").removeClass("is-invalid");
			$("#counterparty_debtor_group_counterparty_id").removeClass("is-invalid");
			$("#counterparty_debtor_group_reason").removeClass("is-invalid");
			$("#dataTableAddCounterpartyDebtorGroup").css("display", "none");

		},
		editCounterpartyDebtorGroup: function(index) {

			var strHtml = '';
			strHtml += '<td class="action">';
			strHtml += '<i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditCounterpartyDebtorGroup(' + index + ')"></i>';
			strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.confirmEditCounterpartyDebtorGroup(' + index + ')"></i>';
			strHtml += '</td>';
			strHtml += '<td><div class="form-group">';
			strHtml += '<div class="input-group date" id="reservationdatecounterparty_' + index + '" name="reservationdatecounterparty_' + index + '" data-target-input="nearest">';
			strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdatecounterparty_' + index + '" id="counterparty_debtor_group_data_date_' + index + '" name = "counterparty_debtor_group_data_date' + index + '"/>';
			strHtml += '<div class="input-group-append" data-target="#reservationdatecounterparty_' + index + '" data-toggle="datetimepicker">';
			strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div>';
			strHtml += '</div></div></div></td>';
			strHtml += '<td><div class="form-group"><input type="text" id="counterparty_debtor_group_debtor_group_id_' + index + '" name="counterparty_debtor_group_debtor_group_id_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group"><input type="text" id="counterparty_debtor_group_counterparty_id_' + index + '" name="counterparty_debtor_group_counterparty_id_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group" id="form-group_counterparty_debtor_group_reason_' + index + '"><select id="counterparty_debtor_group_reason_' + index + '" name="counterparty_debtor_group_reason_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';




			document.getElementById("rowCounterpartyDebtorGroup_" + index).innerHTML = strHtml;
			document.getElementById("counterparty_debtor_group_reason_" + index).innerHTML = str023;

			$('#reservationdatecounterparty_' + index).datetimepicker({ format: 'DD/MM/YYYY', });

			var objCounterpartyDebtorGroup = listCounterpartyDebtorGroup[index];

			$("#counterparty_debtor_group_data_date_" + index).val(objCounterpartyDebtorGroup.data_date);
			$("#counterparty_debtor_group_debtor_group_id_" + index).val(objCounterpartyDebtorGroup.debtor_group_id);
			$("#counterparty_debtor_group_counterparty_id_" + index).val(objCounterpartyDebtorGroup.counterparty_id);
			$("#counterparty_debtor_group_reason_" + index).val(objCounterpartyDebtorGroup.debtor_group_reason).change();


			$('.select2').select2({ dropdownParent: $('body') });

		},
		confirmEditCounterpartyDebtorGroup: function(i) {
			var data_date = $("#counterparty_debtor_group_data_date_" + i).val() || '';
			var debtor_group_id = $("#counterparty_debtor_group_debtor_group_id_" + i).val() || '';
			var counterparty_id = $("#counterparty_debtor_group_counterparty_id_" + i).val() || '';
			var debtor_group_reason = $("#counterparty_debtor_group_reason_" + i).val() || '';

			console.log("CounterpartyDebtorGroup Edit ");
			console.log("Debtor_group_id : ", debtor_group_id);
			console.log("Counterparty_id : ", counterparty_id);
			console.log("Debtor_group_reason : ", debtor_group_reason);

			if (data_date == '') { $("#counterparty_debtor_group_data_date_" + i).addClass("is-invalid"); } else { $("#counterpartyxid_data_date_" + i).removeClass("is-invalid"); }
			if (debtor_group_id == '') { $("#counterparty_debtor_group_debtor_group_id_" + i).addClass("is-invalid"); } else { $("#counterparty_debtor_group_debtor_group_id_" + i).removeClass("is-invalid"); }
			if (counterparty_id == '') { $("#counterparty_debtor_group_counterparty_id_" + i).addClass("is-invalid"); } else { $("#counterparty_debtor_group_counterparty_id_" + i).removeClass("is-invalid"); }
			if (debtor_group_reason == '') { $("#form-group_counterparty_debtor_group_reason_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_counterparty_debtor_group_reason_" + i + "  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && debtor_group_id != '' && counterparty_id != '' && debtor_group_reason != '') {
				var obj = listCounterpartyDebtorGroup[i];
				obj.data_date = data_date,
					obj.debtor_group_id = debtor_group_id,
					obj.counterparty_id = counterparty_id,
					obj.debtor_group_reason = debtor_group_reason,
					listCounterpartyDebtorGroup[i] = obj;
				var strHtml = '';
				var debtor_group_reason = listCounterpartyDebtorGroup[i].debtor_group_reason;
				var debtor_group_reason_obj = rdt023.find(eml => eml.cls_code == listCounterpartyDebtorGroup[i].debtor_group_reason);
				if (debtor_group_reason_obj) {
					debtor_group_reason = debtor_group_reason_obj.cls_code + " - " + debtor_group_reason_obj.description;
				}
				strHtml += '<tr id="rowCounterpartyDebtorGroup_' + i + '">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectCounterpartyDebtorGroup" value="' + i + '">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyDebtorGroup(' + i + ')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listCounterpartyDebtorGroup[i].data_date + '</td>';
				strHtml += '<td>' + listCounterpartyDebtorGroup[i].debtor_group_id + '</td>';
				strHtml += '<td>' + listCounterpartyDebtorGroup[i].counterparty_id + '</td>';
				strHtml += '<td>' + debtor_group_reason + '</td>';
				strHtml += "</tr>";
				document.getElementById("rowCounterpartyDebtorGroup_" + i).innerHTML = strHtml;
			}
		},

		deleteCounterpartyDebtorGroup: function() {
			var deleteRow = [];
			$('input[name="selectCounterpartyDebtorGroup"]:checked').each(function() {
				deleteRow.push(this.value);
			});

			deleteRow.sort();
			deleteRow.reverse();

			deleteRow.forEach(function(toRemoveIndex) {
				listCounterpartyDebtorGroup.splice(toRemoveIndex, 1);
			});

			console.log('listCounterpartyDebtorGroup : ', listCounterpartyDebtorGroup);

			if (listCounterpartyDebtorGroup.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listCounterpartyDebtorGroup.length; i++) {
					var debtor_gruop_reason_obj = listCounterpartyDebtorGroup[i].debtor_group_reason;
					var debtor_gruop_reason_obj = rdt023.find(eml => eml.cls_code == listCounterpartyDebtorGroup[i].debtor_group_reason);
					if (debtor_gruop_reason_obj) {
						debtor_group_reason = debtor_gruop_reason_obj.cls_code + " - " + debtor_gruop_reason_obj.description;
					}
					strHtml += '<tr id="rowCounterpartyDebtorGroup_' + i + '">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectCounterpartyDebtorGroup" value="' + i + '">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyDebtorGroup(' + i + ')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listCounterpartyDebtorGroup[i].data_date + '</td>';
					strHtml += '<td>' + listCounterpartyDebtorGroup[i].debtor_group_id + '</td>';
					strHtml += '<td>' + listCounterpartyDebtorGroup[i].counterparty_id + '</td>';
					strHtml += '<td>' + debtor_group_reason + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = strHtml;
			} else {
				document.getElementById("dataTableEditCounterpartyDebtorGroup").innerHTML = '';
			}



		},


		showData: function(id) {
			console.log("ID : ", id);
			var element = document.querySelector('#' + id);
			var display = element.style.display;
			console.log("display : ", display);
			if (display == 'none') {
				document.getElementById(id).style.display = "";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-up"></i>';
			} else {
				document.getElementById(id).style.display = "none";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-down"></i>';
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
				url: '/rdt/maintenance/ctp/debtorgroup/dg/remove',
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
							$('#_mgmt_loading_overlay').hide();
						}, 500);
						document.getElementById("txtSelectRowDelete").innerHTML = "";
						page.search(numPage);
					} else {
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

		}

	}
}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListDebtorGroup($('#data_date').val());
	});

});
