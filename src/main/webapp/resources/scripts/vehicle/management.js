var selectRemove = [];


var management = function () {
    return {
        renderVehicleDropdown: function () {
            rdt072 = (classification && classification.rdt072) ? classification.rdt072 : [];
            rdt073 = (classification && classification.rdt073) ? classification.rdt073 : [];

            var str072 = '<option value="">--Select Option--</option>';
            rdt072.forEach(function (obj) {
                str072 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
            });

            var str073 = '<option value="">--Select Option--</option>';
            rdt073.forEach(function (obj) {
                str073 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
            });

            $("#vehicle_brand").html(str072);
            $("#vehicle_type").html(str073);

            if ($("#vehicle_brand").hasClass("select2-hidden-accessible")) {
                $("#vehicle_brand").select2("destroy");
            }
            if ($("#vehicle_type").hasClass("select2-hidden-accessible")) {
                $("#vehicle_type").select2("destroy");
            }

            $("#vehicle_brand").select2({
                width: "100%",
                dropdownParent: $("#editModal")
            });

            $("#vehicle_type").select2({
                width: "100%",
                dropdownParent: $("#editModal")
            });
        },

        setDropdownValue: function () {
            var brandVal = vehicle.vehicle_brand ? String(vehicle.vehicle_brand) : "";
            var typeVal = vehicle.vehicle_type ? String(vehicle.vehicle_type) : "";

            $("#vehicle_brand").val(brandVal).trigger("change");
            $("#vehicle_type").val(typeVal).trigger("change");

            $("#vehicle_brand").removeClass("is-invalid");
            $("#vehicle_type").removeClass("is-invalid");
        },

        initDatePicker: function () {
            if ($("#reservationdate").data("datetimepicker")) {
                $("#reservationdate").datetimepicker("destroy");
            }

            $("#reservationdate").datetimepicker({
                format: "DD/MM/YYYY"
            });

            $("#reservationdate")
                .off("change.datetimepicker")
                .on("change.datetimepicker", function () {
                    management.getList(function () {
                        $("#vehicle_brand").val("").trigger("change");
                        $("#vehicle_type").val("").trigger("change");
                    });
                });
        },

        resetForm: function () {
            $("#data_date").val("").removeClass("is-invalid");
            $("#collateral_id").val("").removeClass("is-invalid");
            $("#vehicle_brand").val("").removeClass("is-invalid");
            $("#other_vehicle_brand_description").val("").removeClass("is-invalid");
            $("#vehicle_type").val("").removeClass("is-invalid");
            $("#dept_code").val("").removeClass("is-invalid");
        },

        getList: function (callback) {
            $.ajax({
                url: "../crd/vehicle/getList?ds=" + ($("#data_date").val() || ""),
                type: "GET",
                contentType: "application/json",
                dataType: "json",
                crossDomain: true,
                success: function (res) {
                    classification = res || {};
                    management.renderVehicleDropdown();

                    if (typeof callback === "function") {
                        callback();
                    }
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    console.log("getList error:", xhr);
                    toastr.error("Load classification error");
                }
            });
        },

        add: function () {
			$("#vehicle_brand").val("").trigger("change");
			$("#vehicle_type").val("").trigger("change");
			
            vehicle = {};
            finalvehicle = {};
            configData = {};
            configData.mode = "add";
            mode = "add";

            $("#modaltitle").html("Add New Vehicle");

            management.resetForm();
			$("#dept_code").val($("#dept_code option:first").val()).trigger("change");


            $("#editModal")
                .off("shown.bs.modal")
                .on("shown.bs.modal", function () {
                    management.initDatePicker();
                    management.getList(function () {
                        $("#vehicle_brand").val("").trigger("change");
                        $("#vehicle_type").val("").trigger("change");
                    });
                });

            $("#editModal").modal({
                backdrop: "static",
                keyboard: false,
                show: true
            });
        },

		edit: function (m) {
			$("#vehicle_brand").val("").trigger("change");
						$("#vehicle_type").val("").trigger("change");
		    configData = {};
		    configData.mode = "edit";
		    mode = m || "edit";

		    $("#modaltitle").html("Edit Vehicle");

		    if (mode === "copy") {
		        configData.mode = "copy";
		        mode = "copy";
		        $("#modaltitle").html("Copy Vehicle");
		    }

		    management.resetForm();

		    $("#editModal")
		        .off("shown.bs.modal")
		        .on("shown.bs.modal", function () {
		            management.initDatePicker();
		        });

		    $("#editModal").modal({
		        backdrop: "static",
		        keyboard: false,
		        show: true
		    });

		    var req = currentVehicleKey && currentVehicleKey.OBJID ? currentVehicleKey : {
		        collateral_id: objDetail ? objDetail.collateral_id : "",
		        OBJID: objDetail ? objDetail.OBJID : "",
		        data_date: objDetail ? objDetail.data_date : "",
		        dept_code: objDetail ? objDetail.dept_code : ""
		    };

		    console.log("edit req:", req);

		    $.ajax({
		        url: "/rdt/maintenance/crd/vehicle/detail",
		        type: "POST",
		        data: JSON.stringify(req),
		        contentType: "application/json; charset=utf-8",
		        dataType: "json",
		        crossDomain: true,
		        success: function (res) {
		            console.log("detail response:", res);

		            vehicle = $.extend({}, res.rdt || {});
		            finalvehicle = res.finalvehicle || res.final || {};

		            $("#data_date").val(vehicle.data_date || "").removeClass("is-invalid");
		            $("#collateral_id").val(vehicle.collateral_id || "").removeClass("is-invalid");
		            $("#other_vehicle_brand_description").val(vehicle.other_vehicle_brand_description || "").removeClass("is-invalid");
		            $("#dept_code").val(vehicle.dept_code || "").change().removeClass("is-invalid");

		            management.getList(function () {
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
		        error: function (xhr, ajaxOptions, thrownError) {
		            console.log("detail error:", xhr);
		            toastr.error("Get Data Error");
		        }
		    });
		},

        copy: function (obj) {
            console.log("copy obj:", obj);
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

            if (configData.data.data_date === "") {
                $("#data_date").addClass("is-invalid");
            } else {
                $("#data_date").removeClass("is-invalid");
            }

            if (configData.data.collateral_id === "") {
                $("#collateral_id").addClass("is-invalid");
            } else {
                $("#collateral_id").removeClass("is-invalid");
            }

            if (configData.data.vehicle_brand === "") {
                $("#vehicle_brand").addClass("is-invalid");
            } else {
                $("#vehicle_brand").removeClass("is-invalid");
            }

           /* if (configData.data.other_vehicle_brand_description === "") {
                $("#other_vehicle_brand_description").addClass("is-invalid");
            } else {
                $("#other_vehicle_brand_description").removeClass("is-invalid");
            }*/

            if (configData.data.vehicle_type === "") {
                $("#vehicle_type").addClass("is-invalid");
            } else {
                $("#vehicle_type").removeClass("is-invalid");
            }

            if (configData.data.dept_code === "") {
                $("#dept_code").addClass("is-invalid");
            } else {
                $("#dept_code").removeClass("is-invalid");
            }
			
			console.log("configData.data.dept_code -> ",configData.data.dept_code)
			
            if (
                configData.data.data_date !== "" &&
                configData.data.collateral_id !== "" &&
                configData.data.vehicle_brand !== "" &&
                configData.data.vehicle_type !== "" &&
                configData.data.dept_code !== ""
            ) {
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
                                if (configData.mode === "edit") {
                                    page.view(configData.data);
                                }
                            }
                        } else {
                            toastr.error("Failed added data ! " + (res.msg || ""));
                        }
                    },
                    error: function (xhr, ajaxOptions, thrownError) {
                        console.log("submit error:", xhr);
                        toastr.error("Failed added data ! Please inform the relevant person.");
                    }
                });
            } else {
                toastr.error("Required Data");
            }
        },

        selectRowDelete: function () {
            var type = [];
            $("input[name='selectRow']:checked").each(function (i) {
                type[i] = $(this).val();
            });

            if (type.length > 0) {
                $("#txtSelectRowDelete").html("Selected : &nbsp;" + type.length + "&nbsp; Rows");
            } else {
                $("#txtSelectRowDelete").html("");
            }
        },

        remove: function () {
            selectRemove = [];
            $("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });

            $("#modal_delete_data").html("" + selectRemove.length);
            $("#modal-delete").modal({
                backdrop: "static",
                keyboard: false,
                show: true
            });
        },

        confirmRemove: function () {
            $("#modal-delete").modal("hide");
            $("#loadingModal").modal({
                backdrop: "static",
                keyboard: false,
                show: true
            });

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
                        setTimeout(function () {
                            toastr.success(res.msg);
                            $("#loadingModal").modal("hide");
                        }, 500);
                        page.search(numPage);
                    } else {
                        setTimeout(function () {
                            toastr.error(res.msg);
                            $("#loadingModal").modal("hide");
                        }, 500);
                    }
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    setTimeout(function () {
                        toastr.error("Failed Delete !");
                        $("#loadingModal").modal("hide");
                    }, 500);
                }
            });
        }
    };
}();

jQuery(document).ready(function () {
	console.log('management++');
});