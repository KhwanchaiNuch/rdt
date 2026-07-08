var selectRemove = [];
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
			url: "/rdt/maintenance/crd/outstandingmonthly/getList?ds=" + (ds || ''),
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
		getListOstdMonthly: function(ds, done) {
			var currentAssetClass = $("#asset_and_contingent_class").val() || "";
			var currentAssetClassReason = $("#asset_and_contingent_class_reason").val() || "";
			var currentCurrency = $("#currency").val() || "";
			var currentAccountStatus = $("#account_status").val() || "";

			loadClassification(ds, function(res) {
				rdt006 = res.rdt006;
				rdt007 = res.rdt007;
				rdt019 = res.rdt019;
				rdt020 = res.rdt020;
				rdt042 = res.rdt042;

				reloadSelect2($("#asset_and_contingent_class"), res.rdt006, currentAssetClass);
				reloadSelect2($("#asset_and_contingent_class_reason"), res.rdt007, currentAssetClassReason);
				reloadSelect2($("#currency"), res.rdt020, currentCurrency);
				reloadSelect2($("#account_status"), res.rdt019, currentAccountStatus);

				if ($("#asset_and_contingent_class option[value='" + currentAssetClass + "']").length) {
					$("#asset_and_contingent_class").val(currentAssetClass).trigger('change');
				}
				if ($("#asset_and_contingent_class_reason option[value='" + currentAssetClassReason + "']").length) {
					$("#asset_and_contingent_class_reason").val(currentAssetClassReason).trigger('change');
				}
				if ($("#currency option[value='" + currentCurrency + "']").length) {
					$("#currency").val(currentCurrency).trigger('change');
				}
				if ($("#account_status option[value='" + currentAccountStatus + "']").length) {
					$("#account_status").val(currentAccountStatus).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListOstdMonthly($("#data_date").val());
		},
		add: function() {

			ostdMonthly = {};
			finalOutstaningMonthly = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';
			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];

			//document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			//document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			//document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';

			document.getElementById("modaltitle").innerHTML = 'Add New Outstanding Monthly';


			//$("#dataTableAddRelatedLoanorInvestment").css("display", "none");
			//$("#dataTableAddBOTReferenceDocument").css("display", "none");
			//$("#dataTableAddRelatedDepositAccount").css("display", "none");


			rdt006 = classification.rdt006;
			rdt007 = classification.rdt007;
			rdt019 = classification.rdt019;
			rdt020 = classification.rdt020;
			rdt042 = classification.rdt042;


			str006 = '<option value="">--Select Option--</option>';
			rdt006.forEach(obj => { str006 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str007 = '<option value="">--Select Option--</option>';
			rdt007.forEach(obj => { str007 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => { str020 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str019 = '<option value="">--Select Option--</option>';
			rdt019.forEach(obj => { str019 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj => { str042 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });


			document.getElementById("asset_and_contingent_class").innerHTML = str006; $('#asset_and_contingent_class').select2();
			document.getElementById("asset_and_contingent_class_reason").innerHTML = str007; $('#asset_and_contingent_class_reason').select2();
			document.getElementById("currency").innerHTML = str020; $('#currency').select2();
			document.getElementById("account_status").innerHTML = str019; $('#account_status').select2();

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#account_id").val(''); $("#account_id").removeClass("is-invalid");
			$("#asset_and_contingent_class").val('').change(); $("")
			$("#asset_and_contingent_class_reason").val('').change();
			$("#currency").val('').change();
			$("#outstanding_amount_in_original_currency").val(''); $("#outstanding_amount_in_original_currency").removeClass("is-invalid");
			$("#outstanding_amount_in_baht").val(''); $("#outstanding_amount_in_baht").removeClass("is-invalid");
			$("#credit_equivalent_amount_in_baht").val('');
			$("#accrued_fee_amount_in_baht").val(''); $("#accrued_fee_amount_in_baht").removeClass("is-invalid");
			$("#accrued_interest_receivables_in_baht").val('');
			$("#undue_interest_receivables_in_baht").val('');
			$("#contractual_interest_receivables_in_baht").val('');
			$("#current_effective_interest_rate").val('');
			$("#unearned_revenue_in_original_currency").val('');
			$("#unearned_revenue_in_baht").val('');
			$("#total_interest_and_fee_rate").val('');
			$("#suspended_interest_amount_in_baht").val(''); $("#suspended_interest_amount_in_baht").removeClass("is-invalid");
			$("#days_past_due").val('');
			$("#account_status").val('').change(); $("#account_status").removeClass("is-invalid");
			$("#unamortized_modification_gain_loss_amount_in_baht").val('');
			$("#unamortized_loan_related_fee_amount_in_baht").val('');
			$("#unamortized_loan_related_cost_amount_in_baht").val('');
			$("#below_market_rate_loan_adjusted_amount_in_baht").val('');

			if (typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig) {
				LKFieldsConfig.forEach(config => {
					const fieldID = config.fields_name;
					if (fieldID && $("#" + fieldID).length) {
						$("#" + fieldID).val('');
					} else {
						console.warn(`Invalid fieldID: ${fieldID}`);
					}
				});
			}

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;

			//document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			//document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			//document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';

			//$("#dataTableAddRelatedLoanorInvestment").css("display", "none");
			//$("#dataTableGuaranteeOrEndorsementAmount_guarantee_and_endorsement_type").css("display", "none");
			//$("#dataTableAddRelatedDepositAccount").css("display", "none");

			document.getElementById("modaltitle").innerHTML = 'Edit Outstanding Monthly';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Outstanding Monthly';
			}

			rdt006 = classification.rdt006;
			rdt007 = classification.rdt007;
			rdt019 = classification.rdt019;
			rdt020 = classification.rdt020;
			rdt042 = classification.rdt042;

			str006 = '<option value="">--Select Option--</option>';
			rdt006.forEach(obj => { str006 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str007 = '<option value="">--Select Option--</option>';
			rdt007.forEach(obj => { str007 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => { str020 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str019 = '<option value="">--Select Option--</option>';
			rdt019.forEach(obj => { str019 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj => { str042 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			document.getElementById("asset_and_contingent_class").innerHTML = str006; $('#asset_and_contingent_class').select2();
			document.getElementById("asset_and_contingent_class_reason").innerHTML = str007; $('#asset_and_contingent_class_reason').select2();
			document.getElementById("currency").innerHTML = str020; $('#currency').select2();
			document.getElementById("account_status").innerHTML = str019; $('#account_status').select2();

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#account_id").val(''); $("#account_id").removeClass("is-invalid");
			$("#asset_and_contingent_class").val('').change();
			$("#asset_and_contingent_class_reason").val('').change();
			$("#currency").val('').change();
			$("#outstanding_amount_in_original_currency").val(''); $("#outstanding_amount_in_original_currency").removeClass("is-invalid");
			$("#outstanding_amount_in_baht").val(''); $("#outstanding_amount_in_baht").removeClass("is-invalid");
			$("#credit_equivalent_amount_in_baht").val('');
			$("#accrued_fee_amount_in_baht").val('');
			$("#accrued_interest_receivables_in_baht").val(''); $("#accrued_fee_amount_in_baht").removeClass("is-invalid");
			$("#undue_interest_receivables_in_baht").val('');
			$("#contractual_interest_receivables_in_baht").val('');
			$("#current_effective_interest_rate").val('');
			$("#unearned_revenue_in_original_currency").val('');
			$("#unearned_revenue_in_baht").val('');
			$("#total_interest_and_fee_rate").val('');
			$("#suspended_interest_amount_in_baht").val(''); $("#suspended_interest_amount_in_baht").removeClass("is-invalid");
			$("#days_past_due").val('');
			$("#account_status").val('').change(); $("#account_status").removeClass("is-invalid");
			$("#unamortized_modification_gain_loss_amount_in_baht").val('');
			$("#unamortized_loan_related_fee_amount_in_baht").val('');
			$("#unamortized_loan_related_cost_amount_in_baht").val('');
			$("#below_market_rate_loan_adjusted_amount_in_baht").val('');

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(ostdMonthly);
			console.log("data : ", data);
			$.ajax({
				url: '/rdt/maintenance/crd/outstandingmonthly/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					ostdMonthly = res.ostdMonthly;
					finalOutstaningMonthly = res.finalOutstaningMonthly;

					$("#data_date").val(ostdMonthly.data_date); $("#data_date").removeClass("is-invalid");
					$("#account_id").val(ostdMonthly.account_id); $("#account_id").removeClass("is-invalid");
					$("#asset_and_contingent_class").val(ostdMonthly.asset_and_contingent_class).change();
					$("#asset_and_contingent_class_reason").val(ostdMonthly.asset_and_contingent_class_reason).change();
					$("#currency").val(ostdMonthly.currency).change();
					$("#outstanding_amount_in_original_currency").val(ostdMonthly.outstanding_amount_in_original_currency);
					$("#outstanding_amount_in_baht").val(ostdMonthly.outstanding_amount_in_baht);
					$("#credit_equivalent_amount_in_baht").val(ostdMonthly.credit_equivalent_amount_in_baht);
					$("#accrued_fee_amount_in_baht").val(ostdMonthly.accrued_fee_amount_in_baht);
					$("#accrued_interest_receivables_in_baht").val(ostdMonthly.accrued_interest_receivables_in_baht);
					$("#undue_interest_receivables_in_baht").val(ostdMonthly.undue_interest_receivables_in_baht);
					$("#contractual_interest_receivables_in_baht").val(ostdMonthly.contractual_interest_receivables_in_baht);
					$("#current_effective_interest_rate").val(ostdMonthly.current_effective_interest_rate);
					$("#unearned_revenue_in_original_currency").val(ostdMonthly.unearned_revenue_in_original_currency);
					$("#unearned_revenue_in_baht").val(ostdMonthly.unearned_revenue_in_baht);
					$("#total_interest_and_fee_rate").val(ostdMonthly.total_interest_and_fee_rate);
					$("#suspended_interest_amount_in_baht").val(ostdMonthly.suspended_interest_amount_in_baht);
					$("#days_past_due").val(ostdMonthly.days_past_due);
					$("#account_status").val(ostdMonthly.account_status).change();
					$("#unamortized_modification_gain_loss_amount_in_baht").val(ostdMonthly.unamortized_modification_gain_loss_amount_in_baht);
					$("#unamortized_loan_related_fee_amount_in_baht").val(ostdMonthly.unamortized_loan_related_fee_amount_in_baht);
					$("#unamortized_loan_related_cost_amount_in_baht").val(ostdMonthly.unamortized_loan_related_cost_amount_in_baht);
					$("#below_market_rate_loan_adjusted_amount_in_baht").val(ostdMonthly.below_market_rate_loan_adjusted_amount_in_baht);
					$("#dept_code").val(ostdMonthly.dept_code);
					if (mode == 'copy') {
						delete ostdMonthly['OBJID'];
						delete ostdMonthly['GRPHID'];
					}
					if (typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig) {
						LKFieldsConfig.forEach(config => {
							const fieldID = config.fields_name;
							if (fieldID && $("#" + fieldID).length) {
								$("#" + fieldID).val((ostdMonthly[fieldID]));

								if (config.display_name_type.toUpperCase() == 'DATE') {
									var data = ostdMonthly[fieldID] || "";
									if (data != "") {
										var parts = data.split("-");
										var formattedDate = parts[2] + "/" + parts[1] + "/" + parts[0];
										$("#" + fieldID).val(formattedDate);

									}

								}

							} else {
								console.warn(`Invalid fieldID: ${fieldID}`);
							}
						});
					}

					management.getListOstdMonthly($("#data_date").val());
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			ostdMonthly = obj;
			delete ostdMonthly["GRPHID"];
			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];

			management.edit('copy');

		},
		submit: function() {
			//configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = ostdMonthly;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.account_id = $("#account_id").val() || '';
			configData.data.asset_and_contingent_class = $("#asset_and_contingent_class").val() || '';
			configData.data.asset_and_contingent_class_reason = $("#asset_and_contingent_class_reason").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.outstanding_amount_in_original_currency = $("#outstanding_amount_in_original_currency").val() || '';
			configData.data.outstanding_amount_in_baht = $("#outstanding_amount_in_baht").val() || '';
			configData.data.credit_equivalent_amount_in_baht = $("#credit_equivalent_amount_in_baht").val() || '';
			configData.data.accrued_fee_amount_in_baht = $("#accrued_fee_amount_in_baht").val() || '';
			configData.data.accrued_interest_receivables_in_baht = $("#accrued_interest_receivables_in_baht").val() || '';
			configData.data.undue_interest_receivables_in_baht = $("#undue_interest_receivables_in_baht").val() || '';
			configData.data.contractual_interest_receivables_in_baht = $("#contractual_interest_receivables_in_baht").val() || '';
			configData.data.current_effective_interest_rate = $("#current_effective_interest_rate").val() || '';
			configData.data.unearned_revenue_in_original_currency = $("#unearned_revenue_in_original_currency").val() || '';
			configData.data.unearned_revenue_in_baht = $("#unearned_revenue_in_baht").val() || '';
			configData.data.total_interest_and_fee_rate = $("#total_interest_and_fee_rate").val() || '';
			configData.data.suspended_interest_amount_in_baht = $("#suspended_interest_amount_in_baht").val() || '';
			configData.data.days_past_due = $("#days_past_due").val() || '';
			configData.data.account_status = $("#account_status").val() || '';
			configData.data.unamortized_modification_gain_loss_amount_in_baht = $("#unamortized_modification_gain_loss_amount_in_baht").val() || '';
			configData.data.unamortized_loan_related_fee_amount_in_baht = $("#unamortized_loan_related_fee_amount_in_baht").val() || '';
			configData.data.unamortized_loan_related_cost_amount_in_baht = $("#unamortized_loan_related_cost_amount_in_baht").val() || '';
			configData.data.below_market_rate_loan_adjusted_amount_in_baht = $("#below_market_rate_loan_adjusted_amount_in_baht").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalOutstaningMonthly = finalOutstaningMonthly;
			console.log('pong : ostdMonthly', ostdMonthly);
			console.log(configData);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			//if(configData.data.transaction_id == ''){$( "#transaction_id" ).addClass("is-invalid"); }else{$( "#transaction_id" ).removeClass("is-invalid");}
			if (configData.data.account_id == '') { $("#account_id").addClass("is-invalid"); } else { $("#account_id").removeClass("is-invalid"); }
			//if(configData.data.transaction_amount_in_original_currency == ''){$( "#transaction_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#transaction_amount_in_original_currency" ).removeClass("is-invalid");}


			//if(configData.data.movement_type == ''){
			//	$( "#form-group_movement_type .select2-selection--single" ).addClass("is-invalid"); 
			//}else{
			//	$( "#form-group_movement_type .select2-selection--single" ).removeClass("is-invalid");
			//}

			//if(configData.data.asset_and_contingent_class == ''){
			//	$("#form-group_asset_and_contingent_class .select2-selection--single" ).addClass('is-invalid'); 
			//}else{
			// 	$("#form-group_asset_and_contingent_class .select2-selection--single" ).removeClass("is-invalid");
			//} 
			//if(configData.data.asset_and_contingent_class_reason == ''){
			//	$("#form-group_asset_and_contingent_class_reason .select2-selection--single" ).addClass('is-invalid'); 
			//}else{
			//	$("#form-group_asset_and_contingent_class_reason .select2-selection--single" ).removeClass("is-invalid");
			//}		  



			/*if (LKFieldsConfig.length > 0) {

				for (var i = 0; i < LKFieldsConfig.length; i++) {

					configData.data[ostdMonthly[LKFieldsConfig[i].fields_name]] = $("#" + ostdMonthly[LKFieldsConfig[i].fields_name]).val() || "";
				}
			}*/
			if (typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig) {
				LKFieldsConfig.forEach(config => {
					const fieldID = config.fields_name;
					if (fieldID && $("#" + fieldID).length) {
						configData.data[fieldID] = $("#" + fieldID).val() || "";

						if (config.display_name_type.toUpperCase() == 'DATE') {
							var data = $("#" + fieldID).val() || "";
							if (data != "") {
								var parts = data.split("/");
								var formattedDate = parts[2] + "-" + parts[1] + "-" + parts[0];
								configData.data[fieldID] = formattedDate;
							}

						}
					} else {
						console.warn(`Invalid fieldID: ${fieldID}`);
					}
				});
			}


			if (configData.data.currency == '') {
				$("#form-group_currency .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_currency .select2-selection--single").removeClass("is-invalid");
			}

			if (configData.data.outstanding_amount_in_original_currency == '') { $("#outstanding_amount_in_original_currency").addClass("is-invalid"); } else { $("#outstanding_amount_in_original_currency").removeClass("is-invalid"); }
			if (configData.data.outstanding_amount_in_baht == '') { $("#outstanding_amount_in_baht").addClass("is-invalid"); } else { $("#outstanding_amount_in_baht").removeClass("is-invalid"); }
			if (configData.data.accrued_fee_amount_in_baht == '') { $("#accrued_fee_amount_in_baht").addClass("is-invalid"); } else { $("#accrued_fee_amount_in_baht").removeClass("is-invalid"); }
			if (configData.data.suspended_interest_amount_in_baht == '') { $("#suspended_interest_amount_in_baht").addClass("is-invalid"); } else { $("#suspended_interest_amount_in_baht").removeClass("is-invalid"); }

			if (configData.data.account_status == '') {
				$("#form-group_account_status .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_account_status .select2-selection--single").removeClass("is-invalid");
			}


			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.account_id != ''
				&& configData.data.currency != ''
				&& configData.data.outstanding_amount_in_original_currency != ''
				&& configData.data.outstanding_amount_in_baht != ''
				&& configData.data.accrued_fee_amount_in_baht != ''
				&& configData.data.suspended_interest_amount_in_baht != ''
				&& configData.data.account_status != ''
				&& configData.data.dept_code != ''
			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/outstandingmonthly/processing',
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
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								page.search(numPage);
							}
						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});

			} else {
				toastr.error('Required Data ');
			}
		},


		remove: function() {
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function(i) {
				selectRemove[i] = $(this).val();
			});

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
				url: '/rdt/maintenance/crd/outstandingmonthly/remove',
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

		},
		selectCreditAccount: function(id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_entity").val('');
			document.getElementById("dataTableCreditAccount").innerHTML = '';
			document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;


			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });

		},
		searchCreditAccount: function() {
			console.log('searchCreditAccount');

			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';
			var data_date = $("#data_date").val() || '';
			if (search_select_CreditAccount != '') {
				document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditAccount").disabled = true;

				configData = {};
				configData.data = search_select_CreditAccount;
				configData.data_date = data_date;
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
						console.log(res);
						var option = res.data;
						var strHtml = '';
						option.forEach(option => {
							option.id = objSelected.id;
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
			document.getElementById(obj.id).value = obj.account_id;
			$("#currency").val(obj.currency).change();

			setTimeout(function() { $("#modalCreditAccount").modal("hide"); }, 100);
		},


		updateTableCreditAccount: function() {
			$("#tableCreditAccount").DataTable();
			document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		},

		/*######################################################*/

	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListOstdMonthly($('#data_date').val());
	});

});
