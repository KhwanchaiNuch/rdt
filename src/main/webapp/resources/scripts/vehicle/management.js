var selectRemove = [];

var management = function () {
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

	return {
		renderVehicleDropdown: function () {
			rdt072 = (classification && classification.rdt072) ? classification.rdt072 : [];
			rdt073 = (classification && classification.rdt073) ? classification.rdt073 : [];

			$("#vehicle_brand").html(buildOption(rdt072));
			$("#vehicle_type").html(buildOption(rdt073));

			if ($("#vehicle_brand").hasClass("select2-hidden-accessible")) { $("#vehicle_brand").select2("destroy"); }
			if ($("#vehicle_type").hasClass("select2-hidden-accessible")) { $("#vehicle_type").select2("destroy"); }

			$("#vehicle_brand").select2({ width: "100%", dropdownParent: $("#editModal") });
			$("#vehicle_type").select2({ width: "100%", dropdownParent: $("#editModal") });
		},

		getListVehicle: function (ds, done) {
			_showLoading();
			$.ajax({
				url: "/rdt/maintenance/crd/vehicle/getList?ds=" + (ds || ""),
				type: "GET",
				contentType: "application/json",
				dataType: "json",
				crossDomain: true,
				success: function (res) {
					classification = res || {};
					management.renderVehicleDropdown();
					if (typeof done === "function") { done(res); }
				},
				error: function () {
					toastr.error("Load classification error");
				},
				complete: function() { _hideLoading(); }
			});
		},

		add: function () {
			vehicle = {};
			finalvehicle = {};
			configData = {};
			configData.mode = "add";
			mode = "add";

			document.getElementById("modaltitle").innerHTML = "Add New Vehicle";

			rdt072 = (classification && classification.rdt072) ? classification.rdt072 : [];
			rdt073 = (classification && classification.rdt073) ? classification.rdt073 : [];

			$("#vehicle_brand").html(buildOption(rdt072));
			$("#vehicle_type").html(buildOption(rdt073));
			if ($("#vehicle_brand").hasClass("select2-hidden-accessible")) { $("#vehicle_brand").select2("destroy"); }
			if ($("#vehicle_type").hasClass("select2-hidden-accessible")) { $("#vehicle_type").select2("destroy"); }
			$("#vehicle_brand").select2({ width: "100%", dropdownParent: $("#editModal") });
			$("#vehicle_type").select2({ width: "100%", dropdownParent: $("#editModal") });

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY' });

			$("#data_date").val("").removeClass("is-invalid");
			$("#collateral_id").val("").removeClass("is-invalid");
			$("#vehicle_brand").val("").trigger("change");
			$("#other_vehicle_brand_description").val("").removeClass("is-invalid");
			$("#vehicle_type").val("").trigger("change");
			$("#dept_code").val($("#dept_code option:first").val()).trigger("change");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},

		edit: function (m) {
			configData = {};
			configData.mode = "edit";
			mode = m || "edit";

			document.getElementById("modaltitle").innerHTML = "Edit Vehicle";
			if (mode === "copy") {
				configData.mode = "copy";
				mode = "copy";
				document.getElementById("modaltitle").innerHTML = "Copy Vehicle";
			}

			$("#data_date").val("").removeClass("is-invalid");
			$("#collateral_id").val("").removeClass("is-invalid");
			$("#vehicle_brand").val("").trigger("change");
			$("#other_vehicle_brand_description").val("").removeClass("is-invalid");
			$("#vehicle_type").val("").trigger("change");

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY' });

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

			var req = currentVehicleKey && currentVehicleKey.OBJID ? currentVehicleKey : {
				collateral_id: objDetail ? objDetail.collateral_id : "",
				OBJID: objDetail ? objDetail.OBJID : "",
				data_date: objDetail ? objDetail.data_date : "",
				dept_code: objDetail ? objDetail.dept_code : ""
			};

			$.ajax({
				url: "/rdt/maintenance/crd/vehicle/detail",
				type: "POST",
				data: JSON.stringify(req),
				contentType: "application/json; charset=utf-8",
				dataType: "json",
				crossDomain: true,
				success: function (res) {
					vehicle = $.extend({}, res.rdt || {});
					finalvehicle = res.finalvehicle || res.final || {};

					$("#data_date").val(vehicle.data_date || "").removeClass("is-invalid");
					$("#collateral_id").val(vehicle.collateral_id || "").removeClass("is-invalid");
					$("#other_vehicle_brand_description").val(vehicle.other_vehicle_brand_description || "").removeClass("is-invalid");
					$("#dept_code").val(vehicle.dept_code || "").change().removeClass("is-invalid");

					management.getListVehicle(vehicle.data_date, function () {
						$("#vehicle_brand").val(String(vehicle.vehicle_brand || "")).trigger("change");
						$("#vehicle_type").val(String(vehicle.vehicle_type || "")).trigger("change");
						$("#vehicle_brand").removeClass("is-invalid");
						$("#vehicle_type").removeClass("is-invalid");

						if (mode === "copy") {
							delete vehicle["OBJID"];
							delete vehicle["GRPHID"];
							$("#collateral_id").val("");
							vehicle.collateral_id = "";
						}
					});
				},
				error: function () {
					toastr.error("Get Data Error");
				}
			});
		},

		copy: function (obj) {
			vehicle = $.extend({}, obj);
			delete vehicle["GRPHID"];
			management.edit("copy");
		},

		submit: function () {
			configData.mode = mode;
			configData.data = vehicle || {};
			configData.data.data_date = $("#data_date").val() || "";
			configData.data.collateral_id = $("#collateral_id").val() || "";
			configData.data.vehicle_brand = $("#vehicle_brand").val() || "";
			configData.data.other_vehicle_brand_description = $("#other_vehicle_brand_description").val() || "";
			configData.data.vehicle_type = $("#vehicle_type").val() || "";
			configData.data.dept_code = $("#dept_code").val() || "";
			configData.finalvehicle = finalvehicle || {};

			if (configData.data.data_date === "") { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.collateral_id === "") { $("#collateral_id").addClass("is-invalid"); } else { $("#collateral_id").removeClass("is-invalid"); }
			if (configData.data.vehicle_brand === "") { $("#vehicle_brand").addClass("is-invalid"); } else { $("#vehicle_brand").removeClass("is-invalid"); }
			if (configData.data.vehicle_type === "") { $("#vehicle_type").addClass("is-invalid"); } else { $("#vehicle_type").removeClass("is-invalid"); }
			if (configData.data.dept_code === "") { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }

			if (configData.data.data_date !== "" && configData.data.collateral_id !== "" &&
				configData.data.vehicle_brand !== "" && configData.data.vehicle_type !== "" &&
				configData.data.dept_code !== "") {
				$.ajax({
					url: "/rdt/maintenance/crd/vehicle/processing",
					type: "POST",
					data: JSON.stringify(configData),
					contentType: "application/json; charset=utf-8",
					dataType: "json",
					crossDomain: true,
					success: function (res) {
						if (res.status === "SUCCESS") {
							toastr.success("Save Data Successfully");
							$("#editModal").modal("hide");
							if (PrgMode === "MANAGEMENT") {
								page.search(numPage);
								if (configData.mode === "edit") { page.view(configData.data); }
							}
						} else {
							toastr.error("Failed added data ! " + (res.msg || ""));
						}
					},
					error: function () {
						toastr.error("Failed added data ! Please inform the relevant person.");
					}
				});
			} else {
				toastr.error("Required Data");
			}
		},

		selectRowDelete: function () {
			var type = [];
			$("input[name='selectRow']:checked").each(function (i) { type[i] = $(this).val(); });
			if (type.length > 0) {
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;" + type.length + "&nbsp; Rows";
			} else {
				document.getElementById("txtSelectRowDelete").innerHTML = "";
			}
		},

		remove: function () {
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) { selectRemove[i] = $(this).val(); });
			document.getElementById("modal_delete_data").innerHTML = "" + selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
		},

		confirmRemove: function () {
			$("#modal-delete").modal("hide");
			_showLoading();
			var data = {};
			data.objIds = selectRemove.toString();
			$.ajax({
				url: "/rdt/maintenance/crd/vehicle/remove",
				type: "POST",
				data: JSON.stringify(data),
				contentType: "application/json; charset=utf-8",
				dataType: "json",
				crossDomain: true,
				success: function (res) {
					if (res.status === "SUCCESS") {
						setTimeout(function () { toastr.success(res.msg); _hideLoading(); }, 500);
						page.search(numPage);
					} else {
						setTimeout(function () { toastr.error(res.msg); _hideLoading(); }, 500);
					}
				},
				error: function () {
					setTimeout(function () { toastr.error("Failed Delete !"); _hideLoading(); }, 500);
				}
			});
		}
	};

}();

jQuery(document).ready(function() {
	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListVehicle($('#data_date').val(), function() {
			$("#vehicle_brand").val("").trigger("change");
			$("#vehicle_type").val("").trigger("change");
		});
	});
});
