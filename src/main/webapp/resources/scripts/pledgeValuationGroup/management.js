var selectRemove = [];
PledgeValuationGroup = {};
finalPledgeValuationGroup = {};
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
		getListPledgeValuationGroup: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {

			configData.mode = "add"
			mode = 'add';
			console.log("mode : ", mode);

			document.getElementById("modaltitle").innerHTML = 'Add New Pledge Valuation Group';

			$("#data_date").val('');
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationpledgevaluationgroupdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#pledge_valuation_id").val(''); $("#pledge_valuation_id").removeClass("is-invalid");
			$("#valuation_group_id").val(''); $("#valuation_group_id").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {

			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Pledge Valuation Group';

			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Pledge Valuation Group';
			}
			/*document.getElementById("modaltitle").innerHTML = 'Edit Pledge Valuation Group';
			if(mode == 'copy'){
				document.getElementById("modaltitle").innerHTML = 'Copy Pledge Valuation Group';
			}*/


			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#pledge_valuation_id").val(''); $("#pledge_valuation_id").removeClass("is-invalid");
			$("#valuation_group_id").val(''); $("#valuation_group_id").removeClass("is-invalid");

			//var data = JSON.stringify(PledgeValuationGroup);
			console.log("PledgeValuationGroup : ", PledgeValuationGroup);



			if (mode == 'copy') {
				delete PledgeValuationGroup['OBJID'];
				delete PledgeValuationGroup['GRPHID'];
			}
	console.log("PledgeValuationGroup.pledge_valuation_id : ", PledgeValuationGroup.pledge_valuation_id);
			$("#data_date").val(PledgeValuationGroup.data_date); $("#data_date").removeClass("is-invalid");
			$("#pledge_valuation_id").val(PledgeValuationGroup.pledge_valuation_id); $("#pledge_valuation_id").removeClass("is-invalid");
			$("#valuation_group_id").val(PledgeValuationGroup.valuation_group_id); $("#valuation_group_id").removeClass("is-invalid");					//$("#dept_code").val(portfolio.dept_code); 

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationpledgevaluationgroupdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

			


		},
		copy: function(obj) {
			console.log("obj : ", obj);
			PledgeValuationGroup = obj;
			delete PledgeValuationGroup["GRPHID"];
			management.edit('copy');

		},
		submit: function() {
			//configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = PledgeValuationGroup;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.pledge_valuation_id = $("#pledge_valuation_id").val() || '';
			configData.data.valuation_group_id = $("#valuation_group_id").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalPledgeValuationGroup = finalPledgeValuationGroup;


			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.pledge_valuation_id == '') { $("#pledge_valuation_id").addClass("is-invalid"); } else { $("#pledge_valuation_id").removeClass("is-invalid"); }
			if (configData.data.valuation_group_id == '') { $("#valuation_group_id").addClass("is-invalid"); } else { $("#valuation_group_id").removeClass("is-invalid"); }
			if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }



			console.log("configData : ", configData);
			objDetail = configData.data;

			if (configData.data.data_date != ''
				&& configData.data.pledge_valuation_id != ''
				&& configData.data.valuation_group_id != ''
				&& configData.data.dept_code != ''
			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/pledgevaluationgroup/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'pledgeValuationGroup/json; charset=utf-8',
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
				url: '/rdt/maintenance/crd/pledgevaluationgroup/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'pledgeValuationGroup/json; charset=utf-8',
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


		/*######################################################*/

	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListPledgeValuationGroup($('#data_date').val());
	});

});
