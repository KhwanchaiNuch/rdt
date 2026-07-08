var selectRemove = [];
interestplan = {};
finalinterestplan = {};
InterestIntr = {};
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
			url: "/rdt/maintenance/crd/interestplan/getList?fq=D&ds=" + (ds || ''),
			type: "GET",
			contentType: 'application/json',
			dataType: "json",
			crossDomain: true,
			success: function(res) {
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

		getListInterestplan: function(ds, done) {
			var currentInterestCalculation = $("#interest_calculation").val() || "";
			var currentWholeAmount = $("#whole_amount_interest_calculation_flag").val() || "";
			var currentFlatRate = $("#flat_rate_flag").val() || "";
			var currentBillingInterest = $("#billing_interest_flag").val() || "";

			loadClassification(ds, function(res) {
				rdt036 = res.rdt036;
				rdtINTP11 = res.rdtINTP11;
				rdtINTP14 = res.rdtINTP14;
				rdtINTP15 = res.rdtINTP15;

				reloadSelect2($("#interest_calculation"), res.rdt036, currentInterestCalculation);
				reloadSelect2($("#whole_amount_interest_calculation_flag"), res.rdtINTP11, currentWholeAmount);
				reloadSelect2($("#flat_rate_flag"), res.rdtINTP14, currentFlatRate);
				reloadSelect2($("#billing_interest_flag"), res.rdtINTP15, currentBillingInterest);

				if ($("#interest_calculation option[value='" + currentInterestCalculation + "']").length) {
					$("#interest_calculation").val(currentInterestCalculation).trigger('change');
				}
				if ($("#whole_amount_interest_calculation_flag option[value='" + currentWholeAmount + "']").length) {
					$("#whole_amount_interest_calculation_flag").val(currentWholeAmount).trigger('change');
				}
				if ($("#flat_rate_flag option[value='" + currentFlatRate + "']").length) {
					$("#flat_rate_flag").val(currentFlatRate).trigger('change');
				}
				if ($("#billing_interest_flag option[value='" + currentBillingInterest + "']").length) {
					$("#billing_interest_flag").val(currentBillingInterest).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListInterestplan($("#data_date").val());
		},

		add: function() {
			interestplan = {};
			finalinterestplan = {};
			InterestIntr = {};

			configData.mode = "add"
			mode = 'add';



			var data_date = $("#data_date").val() || '';
			$('#reservationdate_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_interest_rate_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_interest_rate_end_date').datetimepicker({ format: 'DD/MM/YYYY', });
			
			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#interest_rate_effective_date").val(''); $("#interest_rate_effective_date").removeClass("is-invalid");
			$("#account_id").val(''); $("#account_id").removeClass("is-invalid");
			$("#interest_rate_end_date").val('');
			$("#tier_by_balance_threshold").val(''); $("#tier_by_balance_threshold").removeClass("is-invalid");
			$("#reference_rate_id").val(''); $("#reference_rate_id").removeClass("is-invalid");
			$("#interest_calculation").val('').change();
			$("#other_interest_calculation_description").val('');
			$("#margin_or_interest_rate").val(''); $("#margin_or_interest_rate").removeClass("is-invalid");
			$("#whole_amount_interest_calculation_flag").val('').change();$("#whole_amount_interest_calculation_flag").removeClass("is-invalid");
			$("#fixed_rate_quoted_from_reference_rate_id").val('');
			$("#fixed_rate_quoted_from_reference_rate_margin").val('');
			$("#flat_rate_flag").val('').change();$("#flat_rate_flag").removeClass("is-invalid");
			$("#billing_interest_flag").val('').change();$("#billing_interest_flag").removeClass("is-invalid");


			document.getElementById("interest_calculation").innerHTML = str036; $('#interest_calculation').select2();
			document.getElementById("whole_amount_interest_calculation_flag").innerHTML = strINTP11; $('#whole_amount_interest_calculation_flag').select2();
			document.getElementById("flat_rate_flag").innerHTML = strINTP14; $('#flat_rate_flag').select2();
			document.getElementById("billing_interest_flag").innerHTML = strINTP15; $('#billing_interest_flag').select2();

			document.getElementById("modaltitle").innerHTML = 'Add New Interest Plan';


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Interest Reference';

			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Interest Reference';
			}
			
			$('#reservationdate_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_interest_rate_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_interest_rate_end_date').datetimepicker({ format: 'DD/MM/YYYY', });

			document.getElementById("interest_calculation").innerHTML = str036; $('#interest_calculation').select2();
			document.getElementById("whole_amount_interest_calculation_flag").innerHTML = strINTP11; $('#whole_amount_interest_calculation_flag').select2();
			document.getElementById("flat_rate_flag").innerHTML = strINTP14; $('#flat_rate_flag').select2();
			document.getElementById("billing_interest_flag").innerHTML = strINTP15; $('#billing_interest_flag').select2();


			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#interest_rate_effective_date").val(''); $("#interest_rate_effective_date").removeClass("is-invalid");
			$("#account_id").val(''); $("#account_id").removeClass("is-invalid");
			$("#interest_rate_end_date").val('');
			$("#tier_by_balance_threshold").val(''); $("#tier_by_balance_threshold").removeClass("is-invalid");
			$("#reference_rate_id").val(''); $("#reference_rate_id").removeClass("is-invalid");
			$("#interest_calculation").val('').change();
			$("#other_interest_calculation_description").val('');
			$("#margin_or_interest_rate").val(''); $("#margin_or_interest_rate").removeClass("is-invalid");
			$("#whole_amount_interest_calculation_flag").val('').change();$("#whole_amount_interest_calculation_flag").removeClass("is-invalid");
			$("#fixed_rate_quoted_from_reference_rate_id").val('');
			$("#fixed_rate_quoted_from_reference_rate_margin").val('');
			$("#flat_rate_flag").val('').change();$("#flat_rate_flag").removeClass("is-invalid");
			$("#billing_interest_flag").val('').change();$("#billing_interest_flag").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		/*	var data = JSON.stringify(interestplan);
			console.log("data : ", data);

			$.ajax({
				url: '/rdt/maintenance/crd/interestplan/detail',
				type: "POST",
				data: data, // look data
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					interestplan = res.interestplan;*/


					$("#data_date").val(interestplan.data_date); $("#data_date").removeClass("is-invalid");
					$("#interest_rate_effective_date").val(interestplan.interest_rate_effective_date); $("#interest_rate_effective_date").removeClass("is-invalid");
					$("#account_id").val(interestplan.account_id); $("#account_id").removeClass("is-invalid");
					$("#interest_rate_end_date").val(interestplan.interest_rate_end_date);
					$("#tier_by_balance_threshold").val(interestplan.tier_by_balance_threshold); $("#tier_by_balance_threshold").removeClass("is-invalid");
					$("#reference_rate_id").val(interestplan.reference_rate_id); $("#reference_rate_id").removeClass("is-invalid");
					$("#interest_calculation").val(interestplan.interest_calculation).change();
					$("#other_interest_calculation_description").val(interestplan.other_interest_calculation_description);
					$("#margin_or_interest_rate").val(interestplan.margin_or_interest_rate); $("#margin_or_interest_rate").removeClass("is-invalid");
					$("#whole_amount_interest_calculation_flag").val(interestplan.whole_amount_interest_calculation_flag).change();$("#whole_amount_interest_calculation_flag").removeClass("is-invalid");
					$("#fixed_rate_quoted_from_reference_rate_id").val(interestplan.fixed_rate_quoted_from_reference_rate_id);
					$("#fixed_rate_quoted_from_reference_rate_margin").val(interestplan.fixed_rate_quoted_from_reference_rate_margin);
					$("#flat_rate_flag").val(interestplan.flat_rate_flag).change();$("#flat_rate_flag").removeClass("is-invalid");
					$("#billing_interest_flag").val(interestplan.billing_interest_flag).change();$("#billing_interest_flag").removeClass("is-invalid");

		

					$("#dept_code").val(interestplan.dept_code);

					if (mode == 'copy') {
						delete interestplan['OBJID'];
						delete interestplan['GRPHID'];
					}

					/*if(mode != 'copy'){
						data.interestplan = res.interestplan;
						
					}else {
						delete interestplan['OBJID'];
					}*/

					management.getListInterestplan($("#data_date").val());
				/*}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});*/



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			interestplan = obj;
			delete interestplan["GRPHID"];
			management.edit('copy');

		},
		submit: function() {
			configData.mode = mode;
			configData.data = {}
			configData.data = interestplan;

			configData.data.data_date = $("#data_date").val() || '';
			configData.data.interest_rate_effective_date = $("#interest_rate_effective_date").val() || '';
			configData.data.interest_rate_end_date = $("#interest_rate_end_date").val() || '';
			configData.data.tier_by_balance_threshold = $("#tier_by_balance_threshold").val() || '';
			configData.data.reference_rate_id = $("#reference_rate_id").val() || '';
			configData.data.interest_calculation = $("#interest_calculation").val() || '';
			configData.data.other_interest_calculation_description = $("#other_interest_calculation_description").val() || '';
			configData.data.margin_or_interest_rate = $("#margin_or_interest_rate").val() || '';
			configData.data.whole_amount_interest_calculation_flag = $("#whole_amount_interest_calculation_flag").val() || '';
			configData.data.fixed_rate_quoted_from_reference_rate_id = $("#fixed_rate_quoted_from_reference_rate_id").val() || '';
			configData.data.fixed_rate_quoted_from_reference_rate_margin = $("#fixed_rate_quoted_from_reference_rate_margin").val() || '';
			configData.data.flat_rate_flag = $("#flat_rate_flag").val() || '';
			configData.data.billing_interest_flag = $("#billing_interest_flag").val() || '';
			configData.data.account_id  = $("#account_id").val() || '';

			configData.data.dept_code = $("#dept_code").val() || '';

			configData.finalinterestplan = finalinterestplan;
			console.log('Enjoy : interestplan', interestplan);
			console.log(configData);
			console.log('mode :', configData.mode);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.interest_rate_effective_date == '') { $("#interest_rate_effective_date").addClass("is-invalid"); } else { $("#interest_rate_effective_date").removeClass("is-invalid"); }
			if (configData.data.tier_by_balance_threshold == '') { $("#tier_by_balance_threshold").addClass("is-invalid"); } else { $("#tier_by_balance_threshold").removeClass("is-invalid"); }
			if (configData.data.reference_rate_id == '') { $("#reference_rate_id").addClass("is-invalid"); } else { $("#reference_rate_id").removeClass("is-invalid"); }
			if (configData.data.margin_or_interest_rate == '') { $("#margin_or_interest_rate").addClass("is-invalid"); } else { $("#margin_or_interest_rate").removeClass("is-invalid"); }
			if (configData.data.whole_amount_interest_calculation_flag == '') { $("#form-group_whole_amount_interest_calculation_flag .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_whole_amount_interest_calculation_flag  .select2-selection--single").removeClass("is-invalid"); }
			if (configData.data.flat_rate_flag == '') { $("#form-group_flat_rate_flag .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_flat_rate_flag  .select2-selection--single").removeClass("is-invalid"); }
			if (configData.data.billing_interest_flag == '') { $("#form-group_billing_interest_flag .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_billing_interest_flag  .select2-selection--single").removeClass("is-invalid"); }
			if (configData.data.account_id == '') { $("#account_id").addClass("is-invalid"); } else { $("#account_id").removeClass("is-invalid"); }



			console.log("configData : ", configData);

			if (configData.data.data_date != '' 
			&& configData.data.interest_rate_effective_date != '' 
			&& configData.data.tier_by_balance_threshold != ''
				&& configData.data.reference_rate_id != '' 
				&& configData.data.margin_or_interest_rate != '' 
				&& configData.data.whole_amount_interest_calculation_flag != ''
				&& configData.data.flat_rate_flag != '' 
				&& configData.data.billing_interest_flag != ''
				&& configData.data.account_id != '') {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/interestplan/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							objDetail = configData.data;
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								page.search(numPage);
							}
							//page.search(numPage);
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
				url: '/rdt/maintenance/crd/interestplan/remove',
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
			//			objSelected = {};
			//			objSelected.id = id;
			//			$("#search_select_entity").val('');
					document.getElementById("dataTableCreditAccount").innerHTML= '';
					document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
					document.getElementById("btnSearchCreditAccount").disabled = false;

			var table = $('#tableCreditAccount').DataTable();
				document.getElementById("dataTableCreditAccount").innerHTML = '';
				table.clear().draw();
				table.destroy();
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


		/*######################################################*/

	};

}();
jQuery(document).ready(function() {


});
