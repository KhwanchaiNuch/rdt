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

    function loadClassification(ds, callback) {
        $('body').append($('#loadingModal'));
        $("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

        $.ajax({
            url: "/rdt/maintenance/crd/application/getList?ds=" + (ds || ''),
            type: "GET",
            contentType: "application/json",
            dataType: "json",
            crossDomain: true,
            success: function(res) {
                classification = res;
                if (typeof callback === "function") {
                    callback(res);
                }
                setTimeout(function() {
                    $("#loadingModal").modal("hide");
                }, 300);
            },
            error: function(xhr) {
                toastr.error(xhr.responseText || "Load data failed");
                setTimeout(function() {
                    $("#loadingModal").modal("hide");
                }, 300);
            }
        });
    }

	function reloadSelect2($el, data, value) {
			    // 1. destroy select2 เดิม (ถ้ามี)
			    if ($el.hasClass("select2-hidden-accessible")) {
			        $el.select2('destroy');
			    }

			    // 2. set option ใหม่
			    $el.html(buildOption(data));

			    // 3. init select2 ใหม่
			    $el.select2({
			        width: '100%'
			    });

			    // 4. set ค่า (ถ้ามี)
			    if (value && $el.find("option[value='" + value + "']").length) {
			        $el.val(String(value)).trigger('change');
			    } else {
			        $el.val(null).trigger('change');
			    }
			}


    function setInvalidSelect(selector, invalid) {
        var $el = $(selector);
        if (!$el.length) return;
        if (invalid) {
            $el.addClass("is-invalid");
        } else {
            $el.removeClass("is-invalid");
        }
    }

    function renderApplicationPurposeTable() {
        var strHtml = "";
        if (listApplicationPurpose.length > 0) {
            for (var i = 0; i < listApplicationPurpose.length; i++) {
                var application_purpose = listApplicationPurpose[i].application_purpose;
                var application_purpose_obj = (rdt005 || []).find(function(eml) {
                    return eml.cls_code == listApplicationPurpose[i].application_purpose;
                });
                if (application_purpose_obj) {
                    application_purpose = application_purpose_obj.cls_code + " - " + application_purpose_obj.description;
                }

                strHtml += '<tr id="rowApplicationPurpose_' + i + '">';
                strHtml += '<td class="action">';
                strHtml += '<input type="checkbox" name="selectApplicationPurpose" value="' + i + '">';
                strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationPurpose(' + i + ')"></i>';
                strHtml += '</td>';
                strHtml += '<td>' + (listApplicationPurpose[i].data_date || '') + '</td>';
                strHtml += '<td>' + (application_purpose || '') + '</td>';
                strHtml += '</tr>';
            }
        }
        document.getElementById("dataTableEditApplicationPurpose").innerHTML = strHtml;
    }

    function renderApplicationLendingBusinessTable() {
        var strHtml = "";
        if (listApplicationLendingBusiness.length > 0) {
            for (var i = 0; i < listApplicationLendingBusiness.length; i++) {
                var lending_business_type = listApplicationLendingBusiness[i].lending_business_type;
                var lending_business_type_obj = (rdt010 || []).find(function(eml) {
                    return eml.cls_code == listApplicationLendingBusiness[i].lending_business_type;
                });
                if (lending_business_type_obj) {
                    lending_business_type = lending_business_type_obj.cls_code + " - " + lending_business_type_obj.description;
                }

                strHtml += '<tr id="rowApplicationLendingBusiness_' + i + '">';
                strHtml += '<td class="action">';
                strHtml += '<input type="checkbox" name="selectApplicationLendingBusiness" value="' + i + '">';
                strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLendingBusiness(' + i + ')"></i>';
                strHtml += '</td>';
                strHtml += '<td>' + (listApplicationLendingBusiness[i].data_date || '') + '</td>';
                strHtml += '<td>' + (lending_business_type || '') + '</td>';
                strHtml += '</tr>';
            }
        }
        document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = strHtml;
    }

    function renderApplicationLoanTypeTable() {
        var strHtml = "";
        if (listApplicationLoanType.length > 0) {
            for (var i = 0; i < listApplicationLoanType.length; i++) {
                var loan_and_contingent_type = listApplicationLoanType[i].loan_and_contingent_type;
                var loan_and_contingent_type_obj = (rdt040 || []).find(function(eml) {
                    return eml.cls_code == listApplicationLoanType[i].loan_and_contingent_type;
                });
                if (loan_and_contingent_type_obj) {
                    loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
                }

                strHtml += '<tr id="rowApplicationLoanType_' + i + '">';
                strHtml += '<td class="action">';
                strHtml += '<input type="checkbox" name="selectApplicationLoanType" value="' + i + '">';
                strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLoanType(' + i + ')"></i>';
                strHtml += '</td>';
                strHtml += '<td>' + (listApplicationLoanType[i].data_date || '') + '</td>';
                strHtml += '<td>' + (loan_and_contingent_type || '') + '</td>';
                strHtml += '<td>' + (listApplicationLoanType[i].original_loan_and_contingent_type || '') + '</td>';
                strHtml += '</tr>';
            }
        }
        document.getElementById("dataTableEditApplicationLoanType").innerHTML = strHtml;
    }

    function renderApplicationStatusTable() {
        var strHtml = "";
        if (listApplicationStatus.length > 0) {
            for (var i = 0; i < listApplicationStatus.length; i++) {
                var loan_and_contingent_type = listApplicationStatus[i].loan_and_contingent_type;
                var loan_and_contingent_type_obj = (rdt040 || []).find(function(eml) {
                    return eml.cls_code == listApplicationStatus[i].loan_and_contingent_type;
                });
                if (loan_and_contingent_type_obj) {
                    loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
                }

                var application_status = listApplicationStatus[i].application_status;
                var application_status_obj = (rdt003 || []).find(function(eml) {
                    return eml.cls_code == listApplicationStatus[i].application_status;
                });
                if (application_status_obj) {
                    application_status = application_status_obj.cls_code + " - " + application_status_obj.description;
                }

                var group_approval_flag = listApplicationStatus[i].group_approval_flag;
                var group_approval_flag_obj = (rdtAPPS09 || []).find(function(eml) {
                    return eml.cls_code == listApplicationStatus[i].group_approval_flag;
                });
                if (group_approval_flag_obj) {
                    group_approval_flag = group_approval_flag_obj.cls_code + " - " + group_approval_flag_obj.description;
                }

                strHtml += '<tr id="rowApplicationStatus_' + i + '">';
                strHtml += '<td class="action">';
                strHtml += '<input type="checkbox" name="selectApplicationStatus" value="' + i + '">';
                strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationStatus(' + i + ')"></i>';
                strHtml += '</td>';
                strHtml += '<td>' + (listApplicationStatus[i].data_date || '') + '</td>';
                strHtml += '<td>' + (loan_and_contingent_type || '') + '</td>';
                strHtml += '<td>' + (listApplicationStatus[i].original_loan_and_contingent_type || '') + '</td>';
                strHtml += '<td>' + (application_status || '') + '</td>';
                strHtml += '<td>' + (listApplicationStatus[i].approval_amount_in_original_currency || '') + '</td>';
                strHtml += '<td>' + (group_approval_flag || '') + '</td>';
                strHtml += '</tr>';
            }
        }
        document.getElementById("dataTableEditApplicationStatus").innerHTML = strHtml;
    }

    function openEditModal() {
        $("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
    }

    return {

        getListApplication: function(ds, done) {
            var currentCurrency = $("#currency").val() || (application && application.currency) || "";
            var currentOnlineFlag = $("#online_flag").val() || (application && application.online_flag) || "";

            loadClassification(ds, function(res) {
                rdt020 = res.rdt020 || [];
                rdtAPP08 = res.rdtAPP08 || [];

                reloadSelect2($("#currency"), rdt020, currentCurrency);
                reloadSelect2($("#online_flag"), rdtAPP08, currentOnlineFlag);

                if (typeof done === "function") done(res);
            });
        },

        getListApplicationCustomer: function(ds, done) {
            var currentCustomerIdentificationType =
                $("#customer_identification_type").val() ||
                (applicationCustomer && applicationCustomer.customer_identification_type) || "";

            var currentCustomerIdentificationTypeCountry =
                $("#customer_identification_type_country").val() ||
                (applicationCustomer && applicationCustomer.customer_identification_type_country) || "";

            loadClassification(ds, function(res) {
                rdt035 = res.rdt035 || [];
                rdt015 = res.rdt015 || [];

                reloadSelect2($("#customer_identification_type"), rdt035, currentCustomerIdentificationType);
                reloadSelect2($("#customer_identification_type_country"), rdt015, currentCustomerIdentificationTypeCountry);

                if (typeof done === "function") done(res);
            });
        },

        getListApplicationPurpose: function(ds, done) {
            var currentApplicationPurpose = $("#ApplicationPurpose_application_purpose").val() || "";

            loadClassification(ds, function(res) {
                rdt005 = res.rdt005 || [];
                reloadSelect2($("#ApplicationPurpose_application_purpose"), rdt005, currentApplicationPurpose);
                if (typeof done === "function") done(res);
            });
        },

        getListApplicationLendingBusiness: function(ds, done) {
            var currentLendingBusinessType = $("#ApplicationLendingBusiness_lending_business_type").val() || "";

            loadClassification(ds, function(res) {
                rdt010 = res.rdt010 || [];
                reloadSelect2($("#ApplicationLendingBusiness_lending_business_type"), rdt010, currentLendingBusinessType);
                if (typeof done === "function") done(res);
            });
        },

        getListApplicationLoanType: function(ds, done) {
            var currentLoanType = $("#ApplicationLoanType_loan_and_contingent_type").val() || "";

            loadClassification(ds, function(res) {
                rdt040 = res.rdt040 || [];
                reloadSelect2($("#ApplicationLoanType_loan_and_contingent_type"), rdt040, currentLoanType);
                if (typeof done === "function") done(res);
            });
        },

        getListApplicationStatus: function(ds, done) {
            var currentStatusLoanType = $("#ApplicationStatus_loan_and_contingent_type").val() || "";
            var currentApplicationStatus = $("#ApplicationStatus_application_status").val() || "";
            var currentGroupApprovalFlag = $("#ApplicationStatus_group_approval_flag").val() || "";

            loadClassification(ds, function(res) {
                rdt040 = res.rdt040 || [];
                rdt003 = res.rdt003 || [];
                rdtAPPS09 = res.rdtAPPS09 || [];

                reloadSelect2($("#ApplicationStatus_loan_and_contingent_type"), rdt040, currentStatusLoanType);
                reloadSelect2($("#ApplicationStatus_application_status"), rdt003, currentApplicationStatus);
                reloadSelect2($("#ApplicationStatus_group_approval_flag"), rdtAPPS09, currentGroupApprovalFlag);

                if (typeof done === "function") done(res);
            });
        },

        getList: function() {
            management.getListApplication($("#data_date").val());
            management.getListApplicationCustomer($("#data_date").val());
            management.getListApplicationPurpose($("#ApplicationPurpose_data_date").val() || $("#data_date").val());
            management.getListApplicationLendingBusiness($("#ApplicationLendingBusiness_data_date").val() || $("#data_date").val());
            management.getListApplicationLoanType($("#ApplicationLoanType_data_date").val() || $("#data_date").val());
            management.getListApplicationStatus($("#ApplicationStatus_data_date").val() || $("#data_date").val());
        },

        add: function() {
            configData.mode = "add";
            mmode = "add";

            $("#data_date").val("");
            $("#application_id").val("");
            $("#currency").val("").change();
            $("#application_date").val("");
            $("#branch_number").val("");
            $("#application_amount_in_original_currency").val("");
            $("#online_flag").val("").change();

            $("#customer_identification_type").val("").change();
            $("#customer_identification_type_country").val("").change();
            $("#customer_identification_number").val("");
            $("#counterparty_name").val("");

            $("#data_date").removeClass("is-invalid");
            $("#application_id").removeClass("is-invalid");
            $("#currency").removeClass("is-invalid");
            $("#application_date").removeClass("is-invalid");
            $("#branch_number").removeClass("is-invalid");
            $("#application_amount_in_original_currency").removeClass("is-invalid");
            $("#online_flag").removeClass("is-invalid");

            $("#customer_identification_type").removeClass("is-invalid");
            $("#customer_identification_type_country").removeClass("is-invalid");
            $("#customer_identification_number").removeClass("is-invalid");
            $("#counterparty_name").removeClass("is-invalid");

            document.getElementById("modaltitle").innerHTML = "Add New Application";

            application = {};
            applicationCustomer = {};
            finalApplication = {};

            listApplicationPurpose = [];
            listApplicationLendingBusiness = [];
            listApplicationLoanType = [];
            listApplicationStatus = [];

            document.getElementById("dataTableEditApplicationPurpose").innerHTML = "";
            document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = "";
            document.getElementById("dataTableEditApplicationLoanType").innerHTML = "";
            document.getElementById("dataTableEditApplicationStatus").innerHTML = "";

            management.cancelApplicationPurpose();
            management.cancelApplicationLendingBusiness();
            management.cancelApplicationLoanType();
            management.cancelApplicationStatus();

            management.getListApplication($("#data_date").val());
            management.getListApplicationCustomer($("#data_date").val());
            management.getListApplicationPurpose($("#data_date").val());
            management.getListApplicationLendingBusiness($("#data_date").val());
            management.getListApplicationLoanType($("#data_date").val());
            management.getListApplicationStatus($("#data_date").val());

            openEditModal();
        },

        edit: function(mode) {
            configData.mode = "edit";
            mmode = "edit";

            $("#data_date").val("");
            $("#application_id").val("");
            $("#currency").val("").change();
            $("#application_date").val("");
            $("#branch_number").val("");
            $("#application_amount_in_original_currency").val("");
            $("#online_flag").val("").change();

            document.getElementById("modaltitle").innerHTML = "Edit Application";
            if (mode == "copy") {
                configData.mode = "copy";
                mmode = "copy";
                document.getElementById("modaltitle").innerHTML = "Copy Application";
            }

            $("#customer_identification_type").val("").change();
            $("#customer_identification_type_country").val("").change();
            $("#customer_identification_number").val("");
            $("#counterparty_name").val("");

            $("#data_date").removeClass("is-invalid");
            $("#application_id").removeClass("is-invalid");
            $("#currency").removeClass("is-invalid");
            $("#application_date").removeClass("is-invalid");
            $("#branch_number").removeClass("is-invalid");
            $("#application_amount_in_original_currency").removeClass("is-invalid");
            $("#online_flag").removeClass("is-invalid");

            $("#customer_identification_type").removeClass("is-invalid");
            $("#customer_identification_type_country").removeClass("is-invalid");
            $("#customer_identification_number").removeClass("is-invalid");
            $("#counterparty_name").removeClass("is-invalid");

            var data = JSON.stringify(application);

            $.ajax({
                url: "/rdt/maintenance/crd/application/detail",
                type: "POST",
                data: data,
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                crossDomain: true,
                success: function(res) {
                    application = res.application || {};
                    applicationCustomer = res.applicationCustomer || {};
                    finalApplication = res.finalApplication || {};

                    document.getElementById("dataTableEditApplicationPurpose").innerHTML = "";
                    document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = "";
                    document.getElementById("dataTableEditApplicationLoanType").innerHTML = "";
                    document.getElementById("dataTableEditApplicationStatus").innerHTML = "";

                    management.cancelApplicationPurpose();
                    management.cancelApplicationLendingBusiness();
                    management.cancelApplicationLoanType();
                    management.cancelApplicationStatus();

                    management.getListApplication(application.data_date, function() {
                        $("#currency").val(String(application.currency || "")).trigger("change");
                        $("#online_flag").val(String(application.online_flag || "")).trigger("change");
                    });

                    management.getListApplicationCustomer(application.data_date, function() {
                        $("#customer_identification_type").val(String(applicationCustomer.customer_identification_type || "")).trigger("change");
                        $("#customer_identification_type_country").val(String(applicationCustomer.customer_identification_type_country || "")).trigger("change");
                    });

                    management.getListApplicationPurpose(application.data_date);
                    management.getListApplicationLendingBusiness(application.data_date);
                    management.getListApplicationLoanType(application.data_date);
                    management.getListApplicationStatus(application.data_date);

                    $("#data_date").val(application.data_date || "");
                    $("#application_id").val(application.application_id || "");
                    $("#application_date").val(application.application_date || "");
                    $("#branch_number").val(application.branch_number || "");
                    $("#application_amount_in_original_currency").val(application.application_amount_in_original_currency || "");
                    $("#dept_code").val(application.dept_code || "").change();

                    $("#customer_identification_number").val(applicationCustomer.customer_identification_number || "");
                    $("#counterparty_name").val(applicationCustomer.counterparty_name || "");

                    if (mode != "copy") {
                        listApplicationPurpose = res.listApplicationPurpose || [];
                        listApplicationLendingBusiness = res.listApplicationLendingBusiness || [];
                        listApplicationLoanType = res.listApplicationLoanType || [];
                        listApplicationStatus = res.listApplicationStatus || [];

                        renderApplicationPurposeTable();
                        renderApplicationLendingBusinessTable();
                        renderApplicationLoanTypeTable();
                        renderApplicationStatusTable();
                    } else {
                        delete application["OBJID"];
                        delete application["GRPHID"];
                        delete applicationCustomer["OBJID"];
                    }

                    openEditModal();
                },
                error: function() {
                    toastr.error("Get Data Error");
                }
            });
        },

        copy: function(obj) {
            application = obj;
            delete application["GRPHID"];
            listApplicationPurpose = [];
            listApplicationLendingBusiness = [];
            listApplicationLoanType = [];
            listApplicationStatus = [];
            management.edit("copy");
        },

        submit: function() {
            configData = {};
            configData.data = {};
            configData.mode = mmode;

            configData.data = application;
            configData.data.data_date = $("#data_date").val() || "";
            configData.data.application_id = $("#application_id").val() || "";
            configData.data.currency = $("#currency").val() || "";
            configData.data.application_date = $("#application_date").val() || "";
            configData.data.branch_number = $("#branch_number").val() || "";
            configData.data.application_amount_in_original_currency = $("#application_amount_in_original_currency").val() || "";
            configData.data.online_flag = $("#online_flag").val() || "";
            configData.data.dept_code = $("#dept_code").val() || "";

            applicationCustomerData = {};
            applicationCustomerData = applicationCustomer;
            applicationCustomerData.data_date = configData.data.data_date;
            applicationCustomerData.application_id = configData.data.application_id;
            applicationCustomerData.dept_code = configData.data.dept_code;
            applicationCustomerData.customer_identification_type = $("#customer_identification_type").val() || "";
            applicationCustomerData.customer_identification_type_country = $("#customer_identification_type_country").val() || "";
            applicationCustomerData.customer_identification_number = $("#customer_identification_number").val() || "";
            applicationCustomerData.counterparty_name = $("#counterparty_name").val() || "";
            configData.applicationCustomer = applicationCustomerData;

            listApplicationPurpose.forEach(function(obj) {
                obj.data_date = configData.data.data_date;
                obj.application_id = configData.data.application_id;
                obj.dept_code = configData.data.dept_code;
            });

            listApplicationLendingBusiness.forEach(function(obj) {
                obj.data_date = configData.data.data_date;
                obj.application_id = configData.data.application_id;
                obj.dept_code = configData.data.dept_code;
            });

            listApplicationLoanType.forEach(function(obj) {
                obj.data_date = configData.data.data_date;
                obj.application_id = configData.data.application_id;
                obj.dept_code = configData.data.dept_code;
            });

            listApplicationStatus.forEach(function(obj) {
                obj.data_date = configData.data.data_date;
                obj.application_id = configData.data.application_id;
                obj.dept_code = configData.data.dept_code;
            });

            configData.listApplicationPurpose = listApplicationPurpose;
            configData.listApplicationLendingBusiness = listApplicationLendingBusiness;
            configData.listApplicationLoanType = listApplicationLoanType;
            configData.listApplicationStatus = listApplicationStatus;
            configData.finalApplication = finalApplication;

            var valid = true;

            if (configData.data.data_date == "") { $("#data_date").addClass("is-invalid"); valid = false; } else { $("#data_date").removeClass("is-invalid"); }
            if (configData.data.application_id == "") { $("#application_id").addClass("is-invalid"); valid = false; } else { $("#application_id").removeClass("is-invalid"); }
            if (configData.data.currency == "") { setInvalidSelect(".form-group-currency .select2-selection--single", true); valid = false; } else { setInvalidSelect(".form-group-currency .select2-selection--single", false); }
            if (configData.data.application_date == "") { $("#application_date").addClass("is-invalid"); valid = false; } else { $("#application_date").removeClass("is-invalid"); }
            if (configData.data.branch_number == "") { $("#branch_number").addClass("is-invalid"); valid = false; } else { $("#branch_number").removeClass("is-invalid"); }
            if (configData.data.application_amount_in_original_currency == "") { $("#application_amount_in_original_currency").addClass("is-invalid"); valid = false; } else { $("#application_amount_in_original_currency").removeClass("is-invalid"); }
            if (configData.data.online_flag == "") { setInvalidSelect(".form-group-online_flag .select2-selection--single", true); valid = false; } else { setInvalidSelect(".form-group-online_flag .select2-selection--single", false); }

            if (configData.applicationCustomer.customer_identification_type == "") { setInvalidSelect(".form-group-customer_identification_type .select2-selection--single", true); valid = false; } else { setInvalidSelect(".form-group-customer_identification_type .select2-selection--single", false); }
            if (configData.applicationCustomer.customer_identification_type_country == "") { setInvalidSelect(".form-group-customer_identification_type_country .select2-selection--single", true); valid = false; } else { setInvalidSelect(".form-group-customer_identification_type_country .select2-selection--single", false); }
            if (configData.applicationCustomer.customer_identification_number == "") { $("#customer_identification_number").addClass("is-invalid"); valid = false; } else { $("#customer_identification_number").removeClass("is-invalid"); }

            if (!valid) {
                toastr.error("Required Data");
                return;
            }

            $.ajax({
                url: "/rdt/maintenance/crd/application/processing",
                type: "POST",
                data: JSON.stringify(configData),
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                crossDomain: true,
                success: function(res) {
                    if (res.status == "SUCCESS") {
                        toastr.success("Save Data Successfully");
                        $("#editModal").modal("hide");
                        if (PrgMode == "MANAGEMENT") {
                            page.search(numPage);
                        }
                    } else {
                        toastr.error("Failed added data ! " + res.msg);
                    }
                },
                error: function() {
                    toastr.error("Failed added data ! Please inform the relevant person.");
                }
            });
        },

        addApplicationPurpose: function() {
            var data_date = $("#data_date").val() || "";

            $("#ApplicationPurpose_data_date").val(data_date);
            $("#ApplicationPurpose_application_purpose").val("").change();

            $("#ApplicationPurpose_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group_ApplicationPurpose_application_purpose .select2-selection--single", false);

            $('#reservationdateApplicationPurpose').datetimepicker({ format: 'DD/MM/YYYY' });
            management.getListApplicationPurpose(data_date);

            $("#dataTableAddApplicationPurpose").css("display", "");
        },

        confirmApplicationPurpose: function() {
            var data_date = $("#ApplicationPurpose_data_date").val() || "";
            var application_purpose = $("#ApplicationPurpose_application_purpose").val() || "";

            if (data_date == "") { $("#ApplicationPurpose_data_date").addClass("is-invalid"); } else { $("#ApplicationPurpose_data_date").removeClass("is-invalid"); }
            if (application_purpose == "") { setInvalidSelect("#form-group_ApplicationPurpose_application_purpose .select2-selection--single", true); } else { setInvalidSelect("#form-group_ApplicationPurpose_application_purpose .select2-selection--single", false); }

            if (data_date != "" && application_purpose != "") {
                listApplicationPurpose.push({
                    data_date: data_date,
                    application_purpose: application_purpose
                });
                renderApplicationPurposeTable();
                management.cancelApplicationPurpose();
            }
        },

        cancelApplicationPurpose: function() {
            $("#ApplicationPurpose_data_date").val("");
            $("#ApplicationPurpose_application_purpose").val("").change();

            $("#ApplicationPurpose_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group_ApplicationPurpose_application_purpose .select2-selection--single", false);

            $("#dataTableAddApplicationPurpose").css("display", "none");
        },

        editApplicationPurpose: function(i) {
            var obj = listApplicationPurpose[i];

            var strHtml = '';
            strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditApplicationPurpose(' + i + ')"></i> ';
            strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditApplicationPurpose(' + i + ')"></i></td>';
            strHtml += '<td><div class="form-group"><div class="input-group date" id="reservationdateApplicationPurpose_' + i + '" data-target-input="nearest">';
            strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateApplicationPurpose_' + i + '" id="ApplicationPurpose_data_date_' + i + '" />';
            strHtml += '<div class="input-group-append" data-target="#reservationdateApplicationPurpose_' + i + '" data-toggle="datetimepicker"><div class="input-group-text"><i class="fa fa-calendar"></i></div></div>';
            strHtml += '</div></div></td>';
            strHtml += '<td><div class="form-group" id="form-group_ApplicationPurpose_application_purpose_' + i + '">';
            strHtml += '<select id="ApplicationPurpose_application_purpose_' + i + '" class="form-control select2 form-control-sm" style="width:100%;"></select>';
            strHtml += '</div></td>';

            document.getElementById("rowApplicationPurpose_" + i).innerHTML = strHtml;

            $('#reservationdateApplicationPurpose_' + i).datetimepicker({ format: 'DD/MM/YYYY' });
            $("#ApplicationPurpose_data_date_" + i).val(obj.data_date || "");
            reloadSelect2($("#ApplicationPurpose_application_purpose_" + i), rdt005 || [], obj.application_purpose);
        },

        confirmEditApplicationPurpose: function(i) {
            var data_date = $("#ApplicationPurpose_data_date_" + i).val() || "";
            var application_purpose = $("#ApplicationPurpose_application_purpose_" + i).val() || "";

            if (data_date == "") { $("#ApplicationPurpose_data_date_" + i).addClass("is-invalid"); } else { $("#ApplicationPurpose_data_date_" + i).removeClass("is-invalid"); }
            if (application_purpose == "") { setInvalidSelect("#form-group_ApplicationPurpose_application_purpose_" + i + " .select2-selection--single", true); } else { setInvalidSelect("#form-group_ApplicationPurpose_application_purpose_" + i + " .select2-selection--single", false); }

            if (data_date != "" && application_purpose != "") {
                listApplicationPurpose[i].data_date = data_date;
                listApplicationPurpose[i].application_purpose = application_purpose;
                renderApplicationPurposeTable();
            }
        },

        cancelEditApplicationPurpose: function(i) {
            renderApplicationPurposeTable();
        },

        deleteApplicationPurpose: function() {
            var deleteRow = [];
            $('input[name="selectApplicationPurpose"]:checked').each(function() {
                deleteRow.push(parseInt(this.value, 10));
            });
            deleteRow.sort(function(a, b) { return b - a; });
            deleteRow.forEach(function(index) {
                listApplicationPurpose.splice(index, 1);
            });
            renderApplicationPurposeTable();
        },

        addApplicationLendingBusiness: function() {
            var data_date = $("#data_date").val() || "";

            $("#ApplicationLendingBusiness_data_date").val(data_date);
            $("#ApplicationLendingBusiness_lending_business_type").val("").change();

            $("#ApplicationLendingBusiness_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group-ApplicationLendingBusiness_lending_business_type .select2-selection--single", false);

            $('#reservationdateApplicationLendingBusiness').datetimepicker({ format: 'DD/MM/YYYY' });
            management.getListApplicationLendingBusiness(data_date);

            $("#dataTableAddApplicationLendingBusiness").css("display", "");
        },

        confirmApplicationLendingBusiness: function() {
            var data_date = $("#ApplicationLendingBusiness_data_date").val() || "";
            var lending_business_type = $("#ApplicationLendingBusiness_lending_business_type").val() || "";

            if (data_date == "") { $("#ApplicationLendingBusiness_data_date").addClass("is-invalid"); } else { $("#ApplicationLendingBusiness_data_date").removeClass("is-invalid"); }
            if (lending_business_type == "") { setInvalidSelect("#form-group-ApplicationLendingBusiness_lending_business_type .select2-selection--single", true); } else { setInvalidSelect("#form-group-ApplicationLendingBusiness_lending_business_type .select2-selection--single", false); }

            if (data_date != "" && lending_business_type != "") {
                listApplicationLendingBusiness.push({
                    data_date: data_date,
                    lending_business_type: lending_business_type
                });
                renderApplicationLendingBusinessTable();
                management.cancelApplicationLendingBusiness();
            }
        },

        cancelApplicationLendingBusiness: function() {
            $("#ApplicationLendingBusiness_data_date").val("");
            $("#ApplicationLendingBusiness_lending_business_type").val("").change();

            $("#ApplicationLendingBusiness_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group-ApplicationLendingBusiness_lending_business_type .select2-selection--single", false);

            $("#dataTableAddApplicationLendingBusiness").css("display", "none");
        },

        editApplicationLendingBusiness: function(i) {
            var obj = listApplicationLendingBusiness[i];

            var strHtml = '';
            strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditApplicationLendingBusiness(' + i + ')"></i> ';
            strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditApplicationLendingBusiness(' + i + ')"></i></td>';
            strHtml += '<td><div class="form-group"><div class="input-group date" id="reservationdateApplicationLendingBusiness_' + i + '" data-target-input="nearest">';
            strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateApplicationLendingBusiness_' + i + '" id="ApplicationLendingBusiness_data_date_' + i + '" />';
            strHtml += '<div class="input-group-append" data-target="#reservationdateApplicationLendingBusiness_' + i + '" data-toggle="datetimepicker"><div class="input-group-text"><i class="fa fa-calendar"></i></div></div>';
            strHtml += '</div></div></td>';
            strHtml += '<td><div class="form-group" id="form-group-ApplicationLendingBusiness_lending_business_type_' + i + '">';
            strHtml += '<select id="ApplicationLendingBusiness_lending_business_type_' + i + '" class="form-control select2 form-control-sm" style="width:100%;"></select>';
            strHtml += '</div></td>';

            document.getElementById("rowApplicationLendingBusiness_" + i).innerHTML = strHtml;

            $('#reservationdateApplicationLendingBusiness_' + i).datetimepicker({ format: 'DD/MM/YYYY' });
            $("#ApplicationLendingBusiness_data_date_" + i).val(obj.data_date || "");
            reloadSelect2($("#ApplicationLendingBusiness_lending_business_type_" + i), rdt010 || [], obj.lending_business_type);
        },

        confirmEditApplicationLendingBusiness: function(i) {
            var data_date = $("#ApplicationLendingBusiness_data_date_" + i).val() || "";
            var lending_business_type = $("#ApplicationLendingBusiness_lending_business_type_" + i).val() || "";

            if (data_date == "") { $("#ApplicationLendingBusiness_data_date_" + i).addClass("is-invalid"); } else { $("#ApplicationLendingBusiness_data_date_" + i).removeClass("is-invalid"); }
            if (lending_business_type == "") { setInvalidSelect("#form-group-ApplicationLendingBusiness_lending_business_type_" + i + " .select2-selection--single", true); } else { setInvalidSelect("#form-group-ApplicationLendingBusiness_lending_business_type_" + i + " .select2-selection--single", false); }

            if (data_date != "" && lending_business_type != "") {
                listApplicationLendingBusiness[i].data_date = data_date;
                listApplicationLendingBusiness[i].lending_business_type = lending_business_type;
                renderApplicationLendingBusinessTable();
            }
        },

        cancelEditApplicationLendingBusiness: function(i) {
            renderApplicationLendingBusinessTable();
        },

        deleteApplicationLendingBusiness: function() {
            var deleteRow = [];
            $('input[name="selectApplicationLendingBusiness"]:checked').each(function() {
                deleteRow.push(parseInt(this.value, 10));
            });
            deleteRow.sort(function(a, b) { return b - a; });
            deleteRow.forEach(function(index) {
                listApplicationLendingBusiness.splice(index, 1);
            });
            renderApplicationLendingBusinessTable();
        },

        addApplicationLoanType: function() {
            var data_date = $("#data_date").val() || "";

            $("#ApplicationLoanType_data_date").val(data_date);
            $("#ApplicationLoanType_loan_and_contingent_type").val("").change();
            $("#ApplicationLoanType_original_loan_and_contingent_type").val("");

            $("#ApplicationLoanType_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group-ApplicationLoanType_loan_and_contingent_type .select2-selection--single", false);
            $("#ApplicationLoanType_original_loan_and_contingent_type").removeClass("is-invalid");

            $('#reservationdateApplicationLoanType').datetimepicker({ format: 'DD/MM/YYYY' });
            management.getListApplicationLoanType(data_date);

            $("#dataTableAddApplicationLoanType").css("display", "");
        },

        confirmApplicationLoanType: function() {
            var data_date = $("#ApplicationLoanType_data_date").val() || "";
            var loan_and_contingent_type = $("#ApplicationLoanType_loan_and_contingent_type").val() || "";
            var original_loan_and_contingent_type = $("#ApplicationLoanType_original_loan_and_contingent_type").val() || "";

            if (data_date == "") { $("#ApplicationLoanType_data_date").addClass("is-invalid"); } else { $("#ApplicationLoanType_data_date").removeClass("is-invalid"); }
            if (loan_and_contingent_type == "") { setInvalidSelect("#form-group-ApplicationLoanType_loan_and_contingent_type .select2-selection--single", true); } else { setInvalidSelect("#form-group-ApplicationLoanType_loan_and_contingent_type .select2-selection--single", false); }
            if (original_loan_and_contingent_type == "") { $("#ApplicationLoanType_original_loan_and_contingent_type").addClass("is-invalid"); } else { $("#ApplicationLoanType_original_loan_and_contingent_type").removeClass("is-invalid"); }

            if (data_date != "" && loan_and_contingent_type != "" && original_loan_and_contingent_type != "") {
                listApplicationLoanType.push({
                    data_date: data_date,
                    loan_and_contingent_type: loan_and_contingent_type,
                    original_loan_and_contingent_type: original_loan_and_contingent_type
                });
                renderApplicationLoanTypeTable();
                management.cancelApplicationLoanType();
            }
        },

        cancelApplicationLoanType: function() {
            $("#ApplicationLoanType_data_date").val("");
            $("#ApplicationLoanType_loan_and_contingent_type").val("").change();
            $("#ApplicationLoanType_original_loan_and_contingent_type").val("");

            $("#ApplicationLoanType_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group-ApplicationLoanType_loan_and_contingent_type .select2-selection--single", false);
            $("#ApplicationLoanType_original_loan_and_contingent_type").removeClass("is-invalid");

            $("#dataTableAddApplicationLoanType").css("display", "none");
        },

        editApplicationLoanType: function(i) {
            var obj = listApplicationLoanType[i];

            var strHtml = '';
            strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditApplicationLoanType(' + i + ')"></i> ';
            strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditApplicationLoanType(' + i + ')"></i></td>';
            strHtml += '<td><div class="form-group"><div class="input-group date" id="reservationdateApplicationLoanType_' + i + '" data-target-input="nearest">';
            strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateApplicationLoanType_' + i + '" id="ApplicationLoanType_data_date_' + i + '" />';
            strHtml += '<div class="input-group-append" data-target="#reservationdateApplicationLoanType_' + i + '" data-toggle="datetimepicker"><div class="input-group-text"><i class="fa fa-calendar"></i></div></div>';
            strHtml += '</div></div></td>';
            strHtml += '<td><div class="form-group" id="form-group-ApplicationLoanType_loan_and_contingent_type_' + i + '">';
            strHtml += '<select id="ApplicationLoanType_loan_and_contingent_type_' + i + '" class="form-control select2 form-control-sm" style="width:100%;"></select>';
            strHtml += '</div></td>';
            strHtml += '<td><div class="form-group">';
            strHtml += '<input type="text" id="ApplicationLoanType_original_loan_and_contingent_type_' + i + '" class="form-control form-control-sm">';
            strHtml += '</div></td>';

            document.getElementById("rowApplicationLoanType_" + i).innerHTML = strHtml;

            $('#reservationdateApplicationLoanType_' + i).datetimepicker({ format: 'DD/MM/YYYY' });
            $("#ApplicationLoanType_data_date_" + i).val(obj.data_date || "");
            $("#ApplicationLoanType_original_loan_and_contingent_type_" + i).val(obj.original_loan_and_contingent_type || "");
            reloadSelect2($("#ApplicationLoanType_loan_and_contingent_type_" + i), rdt040 || [], obj.loan_and_contingent_type);
        },

        confirmEditApplicationLoanType: function(i) {
            var data_date = $("#ApplicationLoanType_data_date_" + i).val() || "";
            var loan_and_contingent_type = $("#ApplicationLoanType_loan_and_contingent_type_" + i).val() || "";
            var original_loan_and_contingent_type = $("#ApplicationLoanType_original_loan_and_contingent_type_" + i).val() || "";

            if (data_date == "") { $("#ApplicationLoanType_data_date_" + i).addClass("is-invalid"); } else { $("#ApplicationLoanType_data_date_" + i).removeClass("is-invalid"); }
            if (loan_and_contingent_type == "") { setInvalidSelect("#form-group-ApplicationLoanType_loan_and_contingent_type_" + i + " .select2-selection--single", true); } else { setInvalidSelect("#form-group-ApplicationLoanType_loan_and_contingent_type_" + i + " .select2-selection--single", false); }
            if (original_loan_and_contingent_type == "") { $("#ApplicationLoanType_original_loan_and_contingent_type_" + i).addClass("is-invalid"); } else { $("#ApplicationLoanType_original_loan_and_contingent_type_" + i).removeClass("is-invalid"); }

            if (data_date != "" && loan_and_contingent_type != "" && original_loan_and_contingent_type != "") {
                listApplicationLoanType[i].data_date = data_date;
                listApplicationLoanType[i].loan_and_contingent_type = loan_and_contingent_type;
                listApplicationLoanType[i].original_loan_and_contingent_type = original_loan_and_contingent_type;
                renderApplicationLoanTypeTable();
            }
        },

        cancelEditApplicationLoanType: function(i) {
            renderApplicationLoanTypeTable();
        },

        deleteApplicationLoanType: function() {
            var deleteRow = [];
            $('input[name="selectApplicationLoanType"]:checked').each(function() {
                deleteRow.push(parseInt(this.value, 10));
            });
            deleteRow.sort(function(a, b) { return b - a; });
            deleteRow.forEach(function(index) {
                listApplicationLoanType.splice(index, 1);
            });
            renderApplicationLoanTypeTable();
        },

        addApplicationStatus: function() {
            var data_date = $("#data_date").val() || "";

            $("#ApplicationStatus_data_date").val(data_date);
            $("#ApplicationStatus_loan_and_contingent_type").val("").change();
            $("#ApplicationStatus_original_loan_and_contingent_type").val("");
            $("#ApplicationStatus_application_status").val("").change();
            $("#ApplicationStatus_approval_amount_in_original_currency").val("");
            $("#ApplicationStatus_group_approval_flag").val("").change();

            $("#ApplicationStatus_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group-ApplicationStatus_loan_and_contingent_type .select2-selection--single", false);
            $("#ApplicationStatus_original_loan_and_contingent_type").removeClass("is-invalid");

            $('#reservationdateApplicationStatus').datetimepicker({ format: 'DD/MM/YYYY' });
            management.getListApplicationStatus(data_date);

            var index = listApplicationStatus.length;
            var applicationLoanType = listApplicationLoanType[index];
            if (applicationLoanType) {
                $("#ApplicationStatus_data_date").val(applicationLoanType.data_date || "");
                $("#ApplicationStatus_loan_and_contingent_type").val(applicationLoanType.loan_and_contingent_type || "").trigger("change");
                $("#ApplicationStatus_original_loan_and_contingent_type").val(applicationLoanType.original_loan_and_contingent_type || "");
            }

            $("#dataTableAddApplicationStatus").css("display", "");
        },

        confirmApplicationStatus: function() {
            var data_date = $("#ApplicationStatus_data_date").val() || "";
            var loan_and_contingent_type = $("#ApplicationStatus_loan_and_contingent_type").val() || "";
            var original_loan_and_contingent_type = $("#ApplicationStatus_original_loan_and_contingent_type").val() || "";
            var application_status = $("#ApplicationStatus_application_status").val() || "";
            var approval_amount_in_original_currency = $("#ApplicationStatus_approval_amount_in_original_currency").val() || "";
            var group_approval_flag = $("#ApplicationStatus_group_approval_flag").val() || "";

            if (data_date == "") { $("#ApplicationStatus_data_date").addClass("is-invalid"); } else { $("#ApplicationStatus_data_date").removeClass("is-invalid"); }
            if (loan_and_contingent_type == "") { setInvalidSelect("#form-group-ApplicationStatus_loan_and_contingent_type .select2-selection--single", true); } else { setInvalidSelect("#form-group-ApplicationStatus_loan_and_contingent_type .select2-selection--single", false); }
            if (original_loan_and_contingent_type == "") { $("#ApplicationStatus_original_loan_and_contingent_type").addClass("is-invalid"); } else { $("#ApplicationStatus_original_loan_and_contingent_type").removeClass("is-invalid"); }

            if (data_date != "" && loan_and_contingent_type != "" && original_loan_and_contingent_type != "") {
                listApplicationStatus.push({
                    data_date: data_date,
                    loan_and_contingent_type: loan_and_contingent_type,
                    original_loan_and_contingent_type: original_loan_and_contingent_type,
                    application_status: application_status,
                    approval_amount_in_original_currency: approval_amount_in_original_currency,
                    group_approval_flag: group_approval_flag
                });
                renderApplicationStatusTable();
                management.cancelApplicationStatus();
            }
        },

        cancelApplicationStatus: function() {
            $("#ApplicationStatus_data_date").val("");
            $("#ApplicationStatus_loan_and_contingent_type").val("").change();
            $("#ApplicationStatus_original_loan_and_contingent_type").val("");
            $("#ApplicationStatus_application_status").val("").change();
            $("#ApplicationStatus_approval_amount_in_original_currency").val("");
            $("#ApplicationStatus_group_approval_flag").val("").change();

            $("#ApplicationStatus_data_date").removeClass("is-invalid");
            setInvalidSelect("#form-group-ApplicationStatus_loan_and_contingent_type .select2-selection--single", false);
            $("#ApplicationStatus_original_loan_and_contingent_type").removeClass("is-invalid");

            $("#dataTableAddApplicationStatus").css("display", "none");
        },

        editApplicationStatus: function(i) {
            var obj = listApplicationStatus[i];

            var strHtml = '';
            strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditApplicationStatus(' + i + ')"></i> ';
            strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditApplicationStatus(' + i + ')"></i></td>';
            strHtml += '<td><div class="form-group"><div class="input-group date" id="reservationdateApplicationStatus_' + i + '" data-target-input="nearest">';
            strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateApplicationStatus_' + i + '" id="ApplicationStatus_data_date_' + i + '" />';
            strHtml += '<div class="input-group-append" data-target="#reservationdateApplicationStatus_' + i + '" data-toggle="datetimepicker"><div class="input-group-text"><i class="fa fa-calendar"></i></div></div>';
            strHtml += '</div></div></td>';

            strHtml += '<td><div class="form-group" id="form-group-ApplicationStatus_loan_and_contingent_type_' + i + '">';
            strHtml += '<select id="ApplicationStatus_loan_and_contingent_type_' + i + '" class="form-control select2 form-control-sm" style="width:100%;"></select>';
            strHtml += '</div></td>';

            strHtml += '<td><div class="form-group">';
            strHtml += '<input type="text" id="ApplicationStatus_original_loan_and_contingent_type_' + i + '" class="form-control form-control-sm">';
            strHtml += '</div></td>';

            strHtml += '<td><div class="form-group" id="form-group-ApplicationStatus_application_status_' + i + '">';
            strHtml += '<select id="ApplicationStatus_application_status_' + i + '" class="form-control select2 form-control-sm" style="width:100%;"></select>';
            strHtml += '</div></td>';

            strHtml += '<td><div class="form-group">';
            strHtml += '<input type="text" id="ApplicationStatus_approval_amount_in_original_currency_' + i + '" class="form-control form-control-sm">';
            strHtml += '</div></td>';

            strHtml += '<td><div class="form-group" id="form-group-ApplicationStatus_group_approval_flag_' + i + '">';
            strHtml += '<select id="ApplicationStatus_group_approval_flag_' + i + '" class="form-control select2 form-control-sm" style="width:100%;"></select>';
            strHtml += '</div></td>';

            document.getElementById("rowApplicationStatus_" + i).innerHTML = strHtml;

            $('#reservationdateApplicationStatus_' + i).datetimepicker({ format: 'DD/MM/YYYY' });
            $("#ApplicationStatus_data_date_" + i).val(obj.data_date || "");
            $("#ApplicationStatus_original_loan_and_contingent_type_" + i).val(obj.original_loan_and_contingent_type || "");
            $("#ApplicationStatus_approval_amount_in_original_currency_" + i).val(obj.approval_amount_in_original_currency || "");

            reloadSelect2($("#ApplicationStatus_loan_and_contingent_type_" + i), rdt040 || [], obj.loan_and_contingent_type);
            reloadSelect2($("#ApplicationStatus_application_status_" + i), rdt003 || [], obj.application_status);
            reloadSelect2($("#ApplicationStatus_group_approval_flag_" + i), rdtAPPS09 || [], obj.group_approval_flag);
        },

        confirmEditApplicationStatus: function(i) {
            var data_date = $("#ApplicationStatus_data_date_" + i).val() || "";
            var loan_and_contingent_type = $("#ApplicationStatus_loan_and_contingent_type_" + i).val() || "";
            var original_loan_and_contingent_type = $("#ApplicationStatus_original_loan_and_contingent_type_" + i).val() || "";
            var application_status = $("#ApplicationStatus_application_status_" + i).val() || "";
            var approval_amount_in_original_currency = $("#ApplicationStatus_approval_amount_in_original_currency_" + i).val() || "";
            var group_approval_flag = $("#ApplicationStatus_group_approval_flag_" + i).val() || "";

            if (data_date == "") { $("#ApplicationStatus_data_date_" + i).addClass("is-invalid"); } else { $("#ApplicationStatus_data_date_" + i).removeClass("is-invalid"); }
            if (loan_and_contingent_type == "") { setInvalidSelect("#form-group-ApplicationStatus_loan_and_contingent_type_" + i + " .select2-selection--single", true); } else { setInvalidSelect("#form-group-ApplicationStatus_loan_and_contingent_type_" + i + " .select2-selection--single", false); }
            if (original_loan_and_contingent_type == "") { $("#ApplicationStatus_original_loan_and_contingent_type_" + i).addClass("is-invalid"); } else { $("#ApplicationStatus_original_loan_and_contingent_type_" + i).removeClass("is-invalid"); }

            if (data_date != "" && loan_and_contingent_type != "" && original_loan_and_contingent_type != "") {
                listApplicationStatus[i].data_date = data_date;
                listApplicationStatus[i].loan_and_contingent_type = loan_and_contingent_type;
                listApplicationStatus[i].original_loan_and_contingent_type = original_loan_and_contingent_type;
                listApplicationStatus[i].application_status = application_status;
                listApplicationStatus[i].approval_amount_in_original_currency = approval_amount_in_original_currency;
                listApplicationStatus[i].group_approval_flag = group_approval_flag;
                renderApplicationStatusTable();
            }
        },

        cancelEditApplicationStatus: function(i) {
            renderApplicationStatusTable();
        },

        deleteApplicationStatus: function() {
            var deleteRow = [];
            $('input[name="selectApplicationStatus"]:checked').each(function() {
                deleteRow.push(parseInt(this.value, 10));
            });
            deleteRow.sort(function(a, b) { return b - a; });
            deleteRow.forEach(function(index) {
                listApplicationStatus.splice(index, 1);
            });
            renderApplicationStatusTable();
		},

	};

}();
jQuery(document).ready(function() {


});