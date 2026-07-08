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
		getListBankingAgentTransaction: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {

			model = {};
			finalmodel = {};
			configData.mode = "add"
			mode = 'add';

			document.getElementById("modaltitle").innerHTML = 'Add New Banking Agent Transaction ';

			var rdt035 = classification.rdt035;
			var rdt015 = classification.rdt015;
			var rdt022 = classification.rdt022;
			var rdt020 = classification.rdt020;
			var rdt068 = classification.rdt068;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => { str035 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => { str015 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => { str022 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => { str020 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str068 = '<option value="">--Select Option--</option>';
			rdt068.forEach(obj => { str068 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			document.getElementById("counterparty_identification_type").innerHTML = str035; $('#counterparty_identification_type').select2();
			document.getElementById("country").innerHTML = str015; $('#country').select2();
			document.getElementById("location_code").innerHTML = str022; $('#location_code').select2();
			document.getElementById("banking_agent_type").innerHTML = str068; $('#banking_agent_type').select2();
			document.getElementById("currency").innerHTML = str020; $('#currency').select2();

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#counterparty_identification").val(''); $("#counterparty_identification").removeClass("is-invalid");
			$("#counterparty_identification_type").val('').change(); $("#counterparty_identification_type").removeClass("is-invalid");
			$("#country").val('').change(); $("#country").removeClass("is-invalid");
			$("#location_code").val('').change();
			$("#banking_agent_type").val('').change(); $("#banking_agent_type").removeClass("is-invalid");
			$("#banking_agent_type_description").val('');
			$("#currency").val('').change(); $("#currency").removeClass("is-invalid");
			$("#total_volume_of_transactions").val(''); $("#total_volume_of_transactions").removeClass("is-invalid");
			$("#total_amount_of_transactions").val(''); $("#total_amount_of_transactions").removeClass("is-invalid");
			$("#fee_from_customer").val(''); $("#fee_from_customer").removeClass("is-invalid");
			$("#fee_share_to_bank").val(''); $("#fee_share_to_bank").removeClass("is-invalid");
			$("#transaction_limit_per_service_point").val(''); $("#transaction_limit_per_service_point").removeClass("is-invalid");
			$("#transaction_limit_per_transaction").val(''); $("#transaction_limit_per_transaction").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			console.log("model : ", model);
			mode = m
			configData = {};
			configData.mode = mode

			document.getElementById("modaltitle").innerHTML = 'Edit Banking Agent Transaction ';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Banking Agent Transaction ';
			}

			var rdt035 = classification.rdt035;
			var rdt015 = classification.rdt015;
			var rdt022 = classification.rdt022;
			var rdt020 = classification.rdt020;
			var rdt068 = classification.rdt068;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => { str035 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => { str015 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => { str022 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => { str020 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str068 = '<option value="">--Select Option--</option>';
			rdt068.forEach(obj => { str068 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			document.getElementById("counterparty_identification_type").innerHTML = str035; $('#counterparty_identification_type').select2();
			document.getElementById("country").innerHTML = str015; $('#country').select2();
			document.getElementById("location_code").innerHTML = str022; $('#location_code').select2();
			document.getElementById("banking_agent_type").innerHTML = str068; $('#banking_agent_type').select2();
			document.getElementById("currency").innerHTML = str020; $('#currency').select2();

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#counterparty_identification").val(''); $("#counterparty_identification").removeClass("is-invalid");
			$("#counterparty_identification_type").val('').change(); $("#counterparty_identification_type").removeClass("is-invalid");
			$("#country").val('').change(); $("#country").removeClass("is-invalid");
			$("#location_code").val('').change();
			$("#banking_agent_type").val('').change(); $("#banking_agent_type").removeClass("is-invalid");
			$("#banking_agent_type_description").val('');
			$("#currency").val('').change(); $("#currency").removeClass("is-invalid");
			$("#total_volume_of_transactions").val(''); $("#total_volume_of_transactions").removeClass("is-invalid");
			$("#total_amount_of_transactions").val(''); $("#total_amount_of_transactions").removeClass("is-invalid");
			$("#fee_from_customer").val(''); $("#fee_from_customer").removeClass("is-invalid");
			$("#fee_share_to_bank").val(''); $("#fee_share_to_bank").removeClass("is-invalid");
			$("#transaction_limit_per_service_point").val(''); $("#transaction_limit_per_service_point").removeClass("is-invalid");
			$("#transaction_limit_per_transaction").val(''); $("#transaction_limit_per_transaction").removeClass("is-invalid");


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });


			$("#data_date").val(model.data_date); $("#data_date").removeClass("is-invalid");
			$("#counterparty_identification").val(model.counterparty_identification); $("#counterparty_identification").removeClass("is-invalid");
			$("#counterparty_identification_type").val(model.counterparty_identification_type).change(); $("#counterparty_identification_type").removeClass("is-invalid");
			$("#country").val(model.country).change(); $("#country").removeClass("is-invalid");
			$("#location_code").val(model.location_code).change();
			$("#banking_agent_type").val(model.banking_agent_type).change(); $("#banking_agent_type").removeClass("is-invalid");
			$("#banking_agent_type_description").val(model.banking_agent_type_description);
			$("#currency").val(model.currency).change(); $("#currency").removeClass("is-invalid");
			$("#total_volume_of_transactions").val(model.total_volume_of_transactions); $("#total_volume_of_transactions").removeClass("is-invalid");
			$("#total_amount_of_transactions").val(model.total_amount_of_transactions); $("#total_amount_of_transactions").removeClass("is-invalid");
			$("#fee_from_customer").val(model.fee_from_customer); $("#fee_from_customer").removeClass("is-invalid");
			$("#fee_share_to_bank").val(model.fee_share_to_bank); $("#fee_share_to_bank").removeClass("is-invalid");
			$("#transaction_limit_per_service_point").val(model.transaction_limit_per_service_point); $("#transaction_limit_per_service_point").removeClass("is-invalid");
			$("#transaction_limit_per_transaction").val(model.transaction_limit_per_transaction); $("#transaction_limit_per_transaction").removeClass("is-invalid");


			if (mode == 'copy') {
				delete model['OBJID'];
				delete model['GRPHID'];
			}
		},
		copy: function(obj) {
			console.log("obj : ", obj);
			model = obj;

			$.ajax({
				url: '../../maintenance/bpn/bat/detail',
				type: "POST",
				data: JSON.stringify(obj), // look here!
				contentType: 'guarantororEndorser/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					if (res.dataMaintenance) {
						model = res.dataMaintenance;
					}

					management.edit('copy');

				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				}
			});




		},
		submit: function() {
			console.log("xx : ", $("#counterparty_identification").val());
			configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = model;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.counterparty_identification = $("#counterparty_identification").val() || '';
			configData.data.counterparty_identification_type = $("#counterparty_identification_type").val() || '';
			configData.data.country = $("#country").val() || '';
			configData.data.location_code = $("#location_code").val() || '';
			configData.data.banking_agent_type = $("#banking_agent_type").val() || '';
			configData.data.banking_agent_type_description = $("#banking_agent_type_description").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.total_volume_of_transactions = $("#total_volume_of_transactions").val() || '';
			configData.data.total_amount_of_transactions = $("#total_amount_of_transactions").val() || '';
			configData.data.fee_from_customer = $("#fee_from_customer").val() || '';
			configData.data.fee_share_to_bank = $("#fee_share_to_bank").val() || '';
			configData.data.transaction_limit_per_service_point = $("#transaction_limit_per_service_point").val() || '';
			configData.data.transaction_limit_per_transaction = $("#transaction_limit_per_transaction").val() || '';

			configData.data.dept_code = $("#dept_code").val() || 'TL';
			configData.pageType = pageType;
			console.log(configData);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.counterparty_identification == '') {
				$("#counterparty_identification").addClass("is-invalid");
			} else { $("#counterparty_identification").removeClass("is-invalid"); }

			if (configData.data.counterparty_identification_type == '') {
				$("#form-group_counterparty_identification_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_counterparty_identification_type .select2-selection--single").removeClass("is-invalid");
			}
			if (configData.data.country == '') {
				$("#form-group_country .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_country .select2-selection--single").removeClass("is-invalid");
			}

			if (configData.data.banking_agent_type == '') {
				$("#form-group_banking_agent_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_banking_agent_type .select2-selection--single").removeClass("is-invalid");
			}
			if (configData.data.currency == '') {
				$("#form-group_currency .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_currency .select2-selection--single").removeClass("is-invalid");
			}
			if (configData.data.total_volume_of_transactions == '') { $("#total_volume_of_transactions").addClass("is-invalid"); } else { $("#total_volume_of_transactions").removeClass("is-invalid"); }
			if (configData.data.total_amount_of_transactions == '') { $("#total_amount_of_transactions").addClass("is-invalid"); } else { $("#total_amount_of_transactions").removeClass("is-invalid"); }
			if (configData.data.fee_from_customer == '') { $("#fee_from_customer").addClass("is-invalid"); } else { $("#fee_from_customer").removeClass("is-invalid"); }
			if (configData.data.fee_share_to_bank == '') { $("#fee_share_to_bank").addClass("is-invalid"); } else { $("#fee_share_to_bank").removeClass("is-invalid"); }
			if (configData.data.transaction_limit_per_service_point == '') { $("#transaction_limit_per_service_point").addClass("is-invalid"); } else { $("#transaction_limit_per_service_point").removeClass("is-invalid"); }
			if (configData.data.transaction_limit_per_transaction == '') { $("#transaction_limit_per_transaction").addClass("is-invalid"); } else { $("#transaction_limit_per_transaction").removeClass("is-invalid"); }






			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.counterparty_identification != ''
				&& configData.data.counterparty_identification_type != ''
				&& configData.data.banking_agent_type != ''
				&& configData.data.currency != ''
				&& configData.data.total_volume_of_transactions != ''
				&& configData.data.total_amount_of_transactions != ''
				&& configData.data.fee_from_customer != ''
				&& configData.data.fee_share_to_bank != ''
				&& configData.data.transaction_limit_per_service_point != ''
				&& configData.data.transaction_limit_per_transaction != ''

			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '../../maintenance/bpn/bat/processing',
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
							if (pageType == 'maintenance') {
								objDetail = configData.data;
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
			data.pageType = pageType;
			console.log('data : ', data);
			var res = $.ajax({
				url: '../../maintenance/bpn/bat/remove',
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

		},
		refresh: function() {
			var data_date = $("#search_data_date").val() || '';

			if (data_date == '') {
				$("#search_data_date").addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../../maintenance/bpn/bat/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph, "BAT");
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});



		}



	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListBankingAgentTransaction($('#data_date').val());
	});

});
