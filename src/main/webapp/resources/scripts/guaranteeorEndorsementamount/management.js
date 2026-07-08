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
			url: "/rdt/maintenance/crd/guaranteeorendorsementamount/getList?ds=" + (ds || ''),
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
		getListGuaranteeorEndorsementamount: function(ds, done) {
			var currentGuaranteeType = $("#guarantee_and_endorsement_type").val() || "";
			var currentClaimFlag = $("#claim_flag").val() || "";

			loadClassification(ds, function(res) {
				rdt034 = res.rdt034;
				rdtGEA_07 = res.rdtGEA_07;
				reloadSelect2($("#guarantee_and_endorsement_type"), res.rdt034, currentGuaranteeType);
				reloadSelect2($("#claim_flag"), res.rdtGEA_07, currentClaimFlag);

				if ($("#guarantee_and_endorsement_type option[value='" + currentGuaranteeType + "']").length) {
					$("#guarantee_and_endorsement_type").val(currentGuaranteeType).trigger('change');
				}
				if ($("#claim_flag option[value='" + currentClaimFlag + "']").length) {
					$("#claim_flag").val(currentClaimFlag).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListGuaranteeorEndorsementamount($("#data_date").val());
		},
		add: function() {

			guaranteeorEndorsementamount = {};
			finalguaranteeorEndorsementamount = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';

			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];

			//document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			//document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			//document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';

			document.getElementById("modaltitle").innerHTML = 'Add New Guarantor or Endorser Amount';


			//$("#dataTableAddRelatedLoanorInvestment").css("display", "none");
			//$("#dataTableAddBOTReferenceDocument").css("display", "none");
			//$("#dataTableAddRelatedDepositAccount").css("display", "none");

			rdt034 = classification.rdt034;
			rdtGEA_07 = classification.rdtGEA_07;

			//rdt006 = classification.rdt006;
			//rdt007 = classification.rdt007;
			//rdt019 = classification.rdt019;
			//rdt020 = classification.rdt020;
			//rdt042 = classification.rdt042;


			str034 = '<option value="">--Select Option--</option>';
			rdt034.forEach(obj => { str034 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strGEA_07 = '<option value="">--Select Option--</option>';
			rdtGEA_07.forEach(obj => { strGEA_07 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			document.getElementById("guarantee_and_endorsement_type").innerHTML = str034; $('#guarantee_and_endorsement_type').select2();
			document.getElementById("claim_flag").innerHTML = strGEA_07; $('#claim_flag').select2();


			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#pledge_or_endorsement_id").val(''); $("#pledge_or_endorsement_id").removeClass("is-invalid");
			$("#guarantor_or_endorser_group_id").val(''); $("#guarantor_or_endorser_group_id").removeClass("is-invalid");
			$("#guarantee_and_endorsement_type").val('').change(); $("#guarantee_and_endorsement_type").removeClass("is-invalid");
			$("#guarantee_amount_in_baht").val(''); $("#guarantee_amount_in_baht").removeClass("is-invalid");
			$("#claim_flag").val('').change();

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;

			document.getElementById("modaltitle").innerHTML = 'Edit Guarantor or Endorser';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Guarantor or Endorser';
			}

			rdt034 = classification.rdt034;
			rdtGEA_07 = classification.rdtGEA_07;

			str034 = '<option value="">--Select Option--</option>';
			rdt034.forEach(obj => { str034 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strGEA_07 = '<option value="">--Select Option--</option>';
			rdtGEA_07.forEach(obj => { strGEA_07 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			document.getElementById("guarantee_and_endorsement_type").innerHTML = str034; $('#guarantee_and_endorsement_type').select2();
			document.getElementById("claim_flag").innerHTML = strGEA_07; $('#claim_flag').select2();


			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#pledge_or_endorsement_id").val(''); $("#pledge_or_endorsement_id").removeClass("is-invalid");
			$("#guarantor_or_endorser_group_id").val(''); $("#guarantor_or_endorser_group_id").removeClass("is-invalid");
			$("#guarantee_and_endorsement_type").val('').change(); $("#guarantee_and_endorsement_type").removeClass("is-invalid");
			$("#guarantee_amount_in_baht").val(''); $("#guarantee_amount_in_baht").removeClass("is-invalid");
			$("#claim_flag").val('').change();


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(guaranteeorEndorsementamount);
			console.log("data : ", data);
			$.ajax({
				url: '/rdt/maintenance/crd/guaranteeorendorsementamount/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					guaranteeorEndorsementamount = res.guaranteeorEndorsementamount;
					finalguaranteeorEndorsementamount = res.finalguaranteeorEndorsementamount;

					$("#data_date").val(guaranteeorEndorsementamount.data_date); $("#data_date").removeClass("is-invalid");
					$("#pledge_or_endorsement_id").val(guaranteeorEndorsementamount.pledge_or_endorsement_id); $("#pledge_or_endorsement_id").removeClass("is-invalid");
					$("#guarantor_or_endorser_group_id").val(guaranteeorEndorsementamount.guarantor_or_endorser_group_id); $("#guarantor_or_endorser_group_id").removeClass("is-invalid");
					$("#guarantee_and_endorsement_type").val(guaranteeorEndorsementamount.guarantee_and_endorsement_type).change(); $("#guarantee_and_endorsement_type").removeClass("is-invalid");
					$("#guarantee_amount_in_baht").val(guaranteeorEndorsementamount.guarantee_amount_in_baht); $("#guarantee_amount_in_baht").removeClass("is-invalid");
					$("#claim_flag").val(guaranteeorEndorsementamount.claim_flag).change();

					management.getListGuaranteeorEndorsementamount(guaranteeorEndorsementamount.data_date, function() {
						$("#guarantee_and_endorsement_type").val(String(guaranteeorEndorsementamount.guarantee_and_endorsement_type || '')).trigger('change');
						$("#claim_flag").val(String(guaranteeorEndorsementamount.claim_flag || '')).trigger('change');
					});

					if (mode == 'copy') {
						delete guaranteeorEndorsementamount['OBJID'];
						delete guaranteeorEndorsementamount['GRPHID'];
					}


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			guaranteeorEndorsementamount = obj;
			delete guaranteeorEndorsementamount["GRPHID"];
			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];

			management.edit('copy');

		},
		submit: function() {
			configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = guaranteeorEndorsementamount;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.pledge_or_endorsement_id = $("#pledge_or_endorsement_id").val() || '';
			configData.data.guarantor_or_endorser_group_id = $("#guarantor_or_endorser_group_id").val() || '';
			configData.data.guarantee_and_endorsement_type = $("#guarantee_and_endorsement_type").val() || '';
			configData.data.guarantee_amount_in_baht = $("#guarantee_amount_in_baht").val() || '';
			configData.data.claim_flag = $("#claim_flag").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalguaranteeorEndorsementamount = finalguaranteeorEndorsementamount;

			//console.log('pong : guaranteeorEndorsementamount',guaranteeorEndorsementamount);
			console.log(configData);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.pledge_or_endorsement_id == '') { $("#pledge_or_endorsement_id").addClass("is-invalid"); } else { $("#pledge_or_endorsement_id").removeClass("is-invalid"); }
			if (configData.data.guarantor_or_endorser_group_id == '') { $("#guarantor_or_endorser_group_id").addClass("is-invalid"); } else { $("#guarantor_or_endorser_group_id").removeClass("is-invalid"); }
			//if(configData.data.guarantee_and_endorsement_type == ''){$("#form-group_guarantee_and_endorsement_type").addClass("is-invalid");}else{$("#form-group_guarantee_and_endorsement_type").removeClass("is-invalid");} 	    
			if (configData.data.guarantee_amount_in_baht == '') { $("#guarantee_amount_in_baht").addClass("is-invalid"); } else { $("#guarantee_amount_in_baht").removeClass("is-invalid"); }
			if (configData.data.guarantee_and_endorsement_type == '') {
				$("#form-group_guarantee_and_endorsement_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_guarantee_and_endorsement_type .select2-selection--single").removeClass("is-invalid");
			}
			//if(configData.data.claim_flag == ''){
			//	$( "#form-group_claim_flag .select2-selection--single" ).addClass("is-invalid"); 
			//}else{
			//	$( "#form-group_claim_flag .select2-selection--single" ).removeClass("is-invalid");
			//}


			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.pledge_or_endorsement_id != ''
				&& configData.data.guarantor_or_endorser_group_id != ''
				&& configData.data.guarantee_and_endorsement_type != ''
				&& configData.data.guarantee_amount_in_baht != ''
				//&& configData.data.claim_flag != ''  
			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/guaranteeorendorsementamount/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Successfully added data');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								objDetail = configData.data;
								page.search(numPage);
							} else {
								setTimeout(function() { _hideLoading(); }, 500);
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
				url: '/rdt/maintenance/crd/guaranteeorendorsementamount/remove',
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
		management.getListGuaranteeorEndorsementamount($('#data_date').val());
	});

});
