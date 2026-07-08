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
		getListRealEstateRelationship: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {

			RealEstateRelationship = {};
			finalRealEstateRelationship = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';

			document.getElementById("modaltitle").innerHTML = 'Add New Real Estate Relationship';

			$("#data_date").datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#land_collateral_id").val(''); $("#land_collateral_id").removeClass("is-invalid");
			$("#collateral_id").val(''); $("#collateral_id").removeClass("is-invalid");
			$("#real_group_name").val(''); $("#real_group_name").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Real Estate Relationship';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Real Estate Relationship';
			}

			$("#data_date").datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationrealestaterelationshipdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#land_collateral_id").val(''); $("#land_collateral_id").removeClass("is-invalid");
			$("#collateral_id").val(''); $("#collateral_id").removeClass("is-invalid");
			$("#real_group_name").val(''); $("#real_group_name").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(RealEstateRelationship);
			console.log("data : ", data);
			$.ajax({
				url: '/rdt/maintenance/crd/realestaterelationship/detail',
				type: "POST",
				data: data, // look here! 
				contentType: 'application/json; charset=utf-8',
				headers: {
					'Accept': 'application/json',
					'Content-Type': 'application/json'
				},
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					RealEstateRelationship = res.RealEstateRelationship;
					finalRealEstateRelationship = res.finalRealEstateRelationship;

					$("#data_date").val(RealEstateRelationship.data_date); $("#data_date").removeClass("is-invalid");
					$("#land_collateral_id").val(RealEstateRelationship.land_collateral_id); $("#land_collateral_id").removeClass("is-invalid");
					$("#collateral_id").val(RealEstateRelationship.collateral_id); $("#collateral_id").removeClass("is-invalid");
					$("#real_group_name").val(RealEstateRelationship.real_group_name); $("#real_group_name").removeClass("is-invalid");

					if (mode == 'copy') {
						delete RealEstateRelationship['OBJID'];
						delete RealEstateRelationship['GRPHID'];
					}


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			RealEstateRelationship = obj;
			delete RealEstateRelationship["GRPHID"];
			management.edit('copy');

		},
		submit: function() {
			configData.mode = mode;
			configData.data = {}
			configData.data = RealEstateRelationship;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.land_collateral_id = $("#land_collateral_id").val() || '';
			configData.data.collateral_id = $("#collateral_id").val() || '';
			configData.data.real_group_name = $("#real_group_name").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalRealEstateRelationship = finalRealEstateRelationship;
			console.log('Enjoy : RealEstateRelationship', RealEstateRelationship);
			console.log(configData);
			console.log('mode :', configData.mode);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.land_collateral_id == '') { $("#land_collateral_id").addClass("is-invalid"); } else { $("#land_collateral_id").removeClass("is-invalid"); }
			if (configData.data.collateral_id == '') { $("#collateral_id").addClass("is-invalid"); } else { $("#collateral_id").removeClass("is-invalid"); }
			if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }


			if (configData.data.data_date != ''
				&& configData.data.land_collateral_id != ''
				&& configData.data.collateral_id != ''
				&& configData.data.dept_code != ''
			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/realestaterelationship/processing',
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
				url: '/rdt/maintenance/crd/realestaterelationship/remove',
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


		/*######################################################*/

	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListRealEstateRelationship($('#data_date').val());
	});

});
