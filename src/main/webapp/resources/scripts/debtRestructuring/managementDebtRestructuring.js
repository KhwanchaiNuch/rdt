var selectRemove = [];
debtRestructuring = {};
finalDebtRestructuring = {};
listdebtRestructuringMethod = [];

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
            url: "/rdt/maintenance/crd/dr/getList?ds=" + (ds || ''),
            type: "GET",
            contentType: "application/json",
            dataType: "json",
            crossDomain: true,
            success: function(res) {
                classification = res || {};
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
        if (!$el.length) return;

        if ($el.hasClass("select2-hidden-accessible")) {
            $el.select2("destroy");
        }

        $el.html(buildOption(data));

        var config = {
            width: "100%"
        };

        if (dropdownParent) {
            config.dropdownParent = dropdownParent;
        }

        $el.select2(config);

        if (value !== undefined && value !== null && value !== "" &&
            $el.find("option[value='" + value + "']").length) {
            $el.val(String(value)).trigger("change");
        } else {
            $el.val("").trigger("change");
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

    function renderDebtRestructuringMethodTable() {
        var strHtml = '';
        if (listdebtRestructuringMethod.length > 0) {
            for (var i = 0; i < listdebtRestructuringMethod.length; i++) {
                var dr_method = listdebtRestructuringMethod[i].dr_method;
                var dr_method_obj = (rdt025 || []).find(function(eml) {
                    return eml.cls_code == listdebtRestructuringMethod[i].dr_method;
                });
                if (dr_method_obj) {
                    dr_method = dr_method_obj.cls_code + " - " + dr_method_obj.description;
                }

                strHtml += '<tr id="rowDebtRestructuringMethod_' + i + '">';
                strHtml += '<td class="action">';
                strHtml += '<input type="checkbox" name="selectDebtRestructuringMethod" value="' + i + '">';
                strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editDebtRestructuringMethod(' + i + ')"></i>';
                strHtml += '</td>';
                strHtml += '<td>' + (listdebtRestructuringMethod[i].data_date || '') + '</td>';
                strHtml += '<td>' + (listdebtRestructuringMethod[i].debt_restructuring_date || '') + '</td>';
                strHtml += '<td>' + (listdebtRestructuringMethod[i].account_id || '') + '</td>';
                strHtml += '<td>' + (dr_method || '') + '</td>';
                strHtml += '<td>' + (listdebtRestructuringMethod[i].other_dr_method_description || '') + '</td>';
                strHtml += "</tr>";
            }
        }
        document.getElementById("dataTableEditDebtRestructuringMethod").innerHTML = strHtml;
    }

    return {
        getListDebtMain: function(ds, done) {
            var currentPreDrAsset = $("#pre_dr_asset_and_contingent_class").val() || (debtRestructuring && debtRestructuring.pre_dr_asset_and_contingent_class) || "";
            var currentDrPolicyGroup = $("#dr_policy_group").val() || (debtRestructuring && debtRestructuring.dr_policy_group) || "";

            loadClassification(ds, function(res) {
                rdt006 = res.rdt006 || [];
                rdt026 = res.rdt026 || [];

                reloadSelect2($("#pre_dr_asset_and_contingent_class"), rdt006, currentPreDrAsset);
                reloadSelect2($("#dr_policy_group"), rdt026, currentDrPolicyGroup);

                if (typeof done === "function") done(res);
            });
        },

        getListDebtRestructuringMethod: function(ds, done) {
            var currentMethod = $("#drm_dr_medtod").val() || "";

            loadClassification(ds, function(res) {
                rdt025 = res.rdt025 || [];
                reloadSelect2($("#drm_dr_medtod"), rdt025, currentMethod);

                if (typeof done === "function") done(res);
            });
        },

        // main function to initiate the module
        getList: function() {
            var ds = $("#data_date").val() || "";
            management.getListDebtMain(ds);
            management.getListDebtRestructuringMethod(ds);
        },

        addDebt: function(mode) {
            console.log(mode);
            configData.mode = "add";

            if (mode == 'add') {
                document.getElementById("modaltitle").innerHTML = 'Add New Debt Restructuring';

                $("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
                $('#datadate').datetimepicker({ format: 'DD/MM/YYYY' });
                $('#debtrestructuringdate').datetimepicker({ format: 'DD/MM/YYYY' });
                $('#newmoneydate').datetimepicker({ format: 'DD/MM/YYYY' });
                $('#reservationdatedrmdatadate').datetimepicker({ format: 'DD/MM/YYYY' });
                $('#reservationdatedrm').datetimepicker({ format: 'DD/MM/YYYY' });

                debtRestructuring = {};

                $("#data_date").removeClass("is-invalid");
                $("#debt_restructuring_date").removeClass("is-invalid");
                $("#organization_id").removeClass("is-invalid");
                $("#account_id").removeClass("is-invalid");
                $("#pre_dr_asset_and_contingent_class").removeClass("is-invalid");
                $("#days_past_due").removeClass("is-invalid");
                $("#post_dr_outstanding_amount_in_baht").removeClass("is-invalid");
                $("#post_dr_interest_amount_in_baht").removeClass("is-invalid");
                $("#principal_hair_cut_amount_in_baht").removeClass("is-invalid");
                $("#interest_hair_cut_amount_in_baht").removeClass("is-invalid");
                $("#modification_gain_loss_amount_in_baht").removeClass("is-invalid");

                listdebtRestructuringMethod = [];
                document.getElementById("dataTableEditDebtRestructuringMethod").innerHTML = '';

                $("#data_date").val('');
                $("#debt_restructuring_date").val('');
                $("#account_id").val('');
                $("#pre_dr_asset_and_contingent_class").val('').change();
                $("#days_past_due").val('');
                $("#post_dr_outstanding_amount_in_baht").val('');
                $("#post_dr_interest_amount_in_baht").val('');
                $("#principal_hair_cut_amount_in_baht").val('');
                $("#interest_hair_cut_amount_in_baht").val('');
                $("#conditional_principal_hair_cut_amount_in_baht").val('');
                $("#conditional_interest_hair_cut_amount_in_baht").val('');
                $("#modification_gain_loss_amount_in_baht").val('');
                $("#dr_policy_group").val('').change();
                $("#new_money_date").val('');

                $('#degtRestructuringMethodForm .select2').select2({ dropdownParent: $('body') });
                $('#dataTableAddDebtRestructuringMethod .select2').select2({ dropdownParent: $('body') });

                management.getListDebtMain($("#data_date").val());
                management.getListDebtRestructuringMethod($("#data_date").val());

                management.cancelDebtRestructuringMethod();
            }
        },

        editDebt: function(m) {
            mode = m;
            configData = {};
            configData.mode = "edit";
            console.log(mode);

            $('#datadate').datetimepicker({ format: 'DD/MM/YYYY' });
            $('#debtrestructuringdate').datetimepicker({ format: 'DD/MM/YYYY' });
            $('#newmoneydate').datetimepicker({ format: 'DD/MM/YYYY' });

            $("#data_date").val('');
            $("#debt_restructuring_date").val('');
            $("#account_id").val('');
            $("#pre_dr_asset_and_contingent_class").val('').change();
            $("#days_past_due").val('');
            $("#post_dr_outstanding_amount_in_baht").val('');
            $("#post_dr_interest_amount_in_baht").val('');
            $("#principal_hair_cut_amount_in_baht").val('');
            $("#interest_hair_cut_amount_in_baht").val('');
            $("#conditional_principal_hair_cut_amount_in_baht").val('');
            $("#conditional_interest_hair_cut_amount_in_baht").val('');
            $("#modification_gain_loss_amount_in_baht").val('');
            $("#dr_policy_group").val('').change();
            $("#new_money_date").val('');

            var data = JSON.stringify(debtRestructuring);
            console.log("DATA : " + data);

            $.ajax({
                url: '/rdt/maintenance/crd/dr/detail',
                type: "POST",
                data: data,
                contentType: 'application/json; charset=utf-8',
                dataType: "json",
                crossDomain: true,
                success: function(res) {
                    $("#editModal").modal({ backdrop: "static", keyboard: false, show: true });

                    debtRestructuring = res.debtRestructuring || {};

                    $("#data_date").removeClass("is-invalid");
                    $("#debt_restructuring_date").removeClass("is-invalid");
                    $("#account_id").removeClass("is-invalid");
                    $("#pre_dr_asset_and_contingent_class").removeClass("is-invalid");
                    $("#days_past_due").removeClass("is-invalid");
                    $("#post_dr_outstanding_amount_in_baht").removeClass("is-invalid");
                    $("#post_dr_interest_amount_in_baht").removeClass("is-invalid");
                    $("#principal_hair_cut_amount_in_baht").removeClass("is-invalid");
                    $("#interest_hair_cut_amount_in_baht").removeClass("is-invalid");
                    $("#modification_gain_loss_amount_in_baht").removeClass("is-invalid");

                    document.getElementById("dataTableEditDebtRestructuringMethod").innerHTML = '';

                    $('#degtRestructuringMethodForm .select2').select2({ dropdownParent: $('body') });
                    $('#dataTableAddDebtRestructuringMethod .select2').select2({ dropdownParent: $('body') });

                    management.getListDebtMain(debtRestructuring.data_date, function() {
                        $("#pre_dr_asset_and_contingent_class").val(debtRestructuring.pre_dr_asset_and_contingent_class || '').trigger("change");
                        $("#dr_policy_group").val(debtRestructuring.dr_policy_group || '').trigger("change");
                    });

                    management.getListDebtRestructuringMethod(debtRestructuring.data_date);

                    $("#data_date").val(debtRestructuring.data_date || '');
                    $("#debt_restructuring_date").val(debtRestructuring.debt_restructuring_date || '');
                    $("#account_id").val(debtRestructuring.account_id || '');
                    $("#days_past_due").val(debtRestructuring.days_past_due || '');
                    $("#post_dr_outstanding_amount_in_baht").val(debtRestructuring.post_dr_outstanding_amount_in_baht || '');
                    $("#post_dr_interest_amount_in_baht").val(debtRestructuring.post_dr_interest_amount_in_baht || '');
                    $("#principal_hair_cut_amount_in_baht").val(debtRestructuring.principal_hair_cut_amount_in_baht || '');
                    $("#interest_hair_cut_amount_in_baht").val(debtRestructuring.interest_hair_cut_amount_in_baht || '');
                    $("#conditional_interest_hair_cut_amount_in_baht").val(debtRestructuring.conditional_interest_hair_cut_amount_in_baht || '');
                    $("#conditional_principal_hair_cut_amount_in_baht").val(debtRestructuring.conditional_principal_hair_cut_amount_in_baht || '');
                    $("#modification_gain_loss_amount_in_baht").val(debtRestructuring.modification_gain_loss_amount_in_baht || '');
                    $("#new_money_date").val(debtRestructuring.new_money_date || '');

                    if (mode == 'edit') {
                        document.getElementById("modaltitle").innerHTML = 'Edit Debt Restructuring';
                        listdebtRestructuringMethod = res.debtRestructuringMethod || [];
                        listdebtRestructuringMethod.forEach(function(item) {
                            item.account_id = $("#account_id").val();
                        });
                        renderDebtRestructuringMethodTable();
                        management.cancelDebtRestructuringMethod();
                    }

                    if (mode == 'copy') {
                        document.getElementById("modaltitle").innerHTML = 'Copy Debt Restructuring';

                        listdebtRestructuringMethod = res.debtRestructuringMethod || [];
                        listdebtRestructuringMethod.forEach(function(item) {
                            delete item.OBJID;
                            delete item.GRPHID;
                        });

                        delete debtRestructuring.OBJID;
                        delete debtRestructuring.GRPHID;

                        renderDebtRestructuringMethodTable();
                        management.cancelDebtRestructuringMethod();
                    }
                },
                error: function() {
                    toastr.error("Get Data Error");
                }
            });
        },

        copyDebt: function(obj) {
            listdebtRestructuringMethod = [];
            console.log("obj : ", obj);
            debtRestructuring = obj;
            management.editDebt('copy');
        },

        submit: function() {
            configData.mode = mode;
            configData.data = {};
            configData.data = debtRestructuring;
            configData.listdebtRestructuringMethod = listdebtRestructuringMethod;

            configData.data.data_date = $("#data_date").val() || '';
            configData.data.debt_restructuring_date = $("#debt_restructuring_date").val() || '';
            configData.data.account_id = $("#account_id").val() || '';
            configData.data.pre_dr_asset_and_contingent_class = $("#pre_dr_asset_and_contingent_class").val() || '';
            configData.data.days_past_due = $("#days_past_due").val() || '';
            configData.data.post_dr_outstanding_amount_in_baht = $("#post_dr_outstanding_amount_in_baht").val() || '';
            configData.data.post_dr_interest_amount_in_baht = $("#post_dr_interest_amount_in_baht").val() || '';
            configData.data.principal_hair_cut_amount_in_baht = $("#principal_hair_cut_amount_in_baht").val() || '';
            configData.data.interest_hair_cut_amount_in_baht = $("#interest_hair_cut_amount_in_baht").val() || '';
            configData.data.modification_gain_loss_amount_in_baht = $("#modification_gain_loss_amount_in_baht").val() || '';
            configData.data.conditional_principal_hair_cut_amount_in_baht = $("#conditional_principal_hair_cut_amount_in_baht").val() || '';
            configData.data.conditional_interest_hair_cut_amount_in_baht = $("#conditional_interest_hair_cut_amount_in_baht").val() || '';
            configData.data.dr_policy_group = $("#dr_policy_group").val() || '';
            configData.data.new_money_date = $("#new_money_date").val() || '';
            configData.data.dept_code = $("#dept_code").val() || '';
            configData.finalDebtRestructuring = finalDebtRestructuring;

            listdebtRestructuringMethod.forEach(function(obj) {
                obj.data_date = configData.data.data_date;
                obj.debt_restructuring_date = configData.data.debt_restructuring_date;
                obj.account_id = configData.data.account_id;
                obj.dept_code = configData.data.dept_code;
            });

            if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
            if (configData.data.debt_restructuring_date == '') { $("#debt_restructuring_date").addClass("is-invalid"); } else { $("#debt_restructuring_date").removeClass("is-invalid"); }
            if (configData.data.account_id == '') { $("#account_id").addClass("is-invalid"); } else { $("#account_id").removeClass("is-invalid"); }
            if (configData.data.pre_dr_asset_and_contingent_class == '') { $("#pre_dr_asset_and_contingent_class").addClass("is-invalid"); } else { $("#pre_dr_asset_and_contingent_class").removeClass("is-invalid"); }
            if (configData.data.days_past_due == '') { $("#days_past_due").addClass("is-invalid"); } else { $("#days_past_due").removeClass("is-invalid"); }
            if (configData.data.post_dr_outstanding_amount_in_baht == '') { $("#post_dr_outstanding_amount_in_baht").addClass("is-invalid"); } else { $("#post_dr_outstanding_amount_in_baht").removeClass("is-invalid"); }
            if (configData.data.post_dr_interest_amount_in_baht == '') { $("#post_dr_interest_amount_in_baht").addClass("is-invalid"); } else { $("#post_dr_interest_amount_in_baht").removeClass("is-invalid"); }
            if (configData.data.principal_hair_cut_amount_in_baht == '') { $("#principal_hair_cut_amount_in_baht").addClass("is-invalid"); } else { $("#principal_hair_cut_amount_in_baht").removeClass("is-invalid"); }
            if (configData.data.interest_hair_cut_amount_in_baht == '') { $("#interest_hair_cut_amount_in_baht").addClass("is-invalid"); } else { $("#interest_hair_cut_amount_in_baht").removeClass("is-invalid"); }
            if (configData.data.modification_gain_loss_amount_in_baht == '') { $("#modification_gain_loss_amount_in_baht").addClass("is-invalid"); } else { $("#modification_gain_loss_amount_in_baht").removeClass("is-invalid"); }
            if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }

            if (configData.data.pre_dr_asset_and_contingent_class == '') {
                $("#form-group_pre_dr_asset_and_contingent .select2-selection--single").addClass("is-invalid");
            } else {
                $("#form-group_pre_dr_asset_and_contingent .select2-selection--single").removeClass("is-invalid");
            }

            if (
                configData.data.account_id != '' &&
                configData.data.debt_restructuring_date != '' &&
                configData.data.pre_dr_asset_and_contingent_class != '' &&
                configData.data.days_past_due != '' &&
                configData.data.post_dr_outstanding_amount_in_baht != '' &&
                configData.data.post_dr_interest_amount_in_baht != '' &&
                configData.data.principal_hair_cut_amount_in_baht != '' &&
                configData.data.interest_hair_cut_amount_in_baht != '' &&
                configData.data.modification_gain_loss_amount_in_baht != ''
            ) {
                $.ajax({
                    url: '/rdt/maintenance/crd/debtrestructuring/processing',
                    type: "POST",
                    data: JSON.stringify(configData),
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
                    },
                    error: function() {
                        toastr.error('Failed added data ! Please inform the relevant person.');
                    }
                });
            } else {
                toastr.error('Required Data');
            }
        },

        addDebtRestructuringMethod: function() {
            var data_date2 = $("#data_date").val() || '';
            var debt_restructuring_date2 = $("#debt_restructuring_date").val() || '';
            var account_id2 = $("#account_id").val() || '';

            $("#drm_data_date").val(data_date2);
            $("#drm_account_id").val(account_id2);
            $("#drm_date").val(debt_restructuring_date2);

            $("#dataTableAddDebtRestructuringMethod").css("display", "");
            $('#reservationdatedrmdatadate').datetimepicker({ format: 'DD/MM/YYYY' });
            $('#reservationdatedrm').datetimepicker({ format: 'DD/MM/YYYY' });

            management.getListDebtRestructuringMethod(data_date2);
        },

        confirmDebtRestructuringMethod: function() {
            var data_date = $("#drm_data_date").val() || '';
            var debt_restructuring_date = $("#drm_date").val() || '';
            var account_id = $("#drm_account_id").val() || '';
            var dr_method = $("#drm_dr_medtod").val() || '';
            var other_dr_method_description = $("#drm_other_dr_method_description").val() || '';

            if (data_date == '') { $("#drm_data_date").addClass("is-invalid"); } else { $("#drm_data_date").removeClass("is-invalid"); }
            if (debt_restructuring_date == '') { $("#drm_date").addClass("is-invalid"); } else { $("#drm_date").removeClass("is-invalid"); }
            if (account_id == '') { $("#drm_account_id").addClass("is-invalid"); } else { $("#drm_account_id").removeClass("is-invalid"); }
            if (dr_method == '') { $("#form-group_drm_dr_medtod .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_drm_dr_medtod .select2-selection--single").removeClass("is-invalid"); }

            if (data_date != '' && debt_restructuring_date != '' && account_id != '' && dr_method != '') {
                listdebtRestructuringMethod.push({
                    data_date: data_date,
                    debt_restructuring_date: debt_restructuring_date,
                    account_id: account_id,
                    dr_method: dr_method,
                    other_dr_method_description: other_dr_method_description
                });
                renderDebtRestructuringMethodTable();
                management.cancelDebtRestructuringMethod();
            }
        },

        cancelDebtRestructuringMethod: function() {
            $("#drm_data_date").val('');
            $("#drm_date").val('');
            $("#drm_account_id").val('');
            $("#drm_dr_medtod").val('').change();
            $("#drm_other_dr_method_description").val('');

            $("#drm_data_date").removeClass("is-invalid");
            $("#drm_date").removeClass("is-invalid");
            $("#drm_account_id").removeClass("is-invalid");
            $("#drm_dr_medtod").removeClass("is-invalid");
            $("#dataTableAddDebtRestructuringMethod").css("display", "none");
        },

        editDebtRestructuringMethod: function(index) {
            $('#reservationdatedrmdatadate_' + index).datetimepicker({ format: 'DD/MM/YYYY' });
            $('#reservationdatedrm_' + index).datetimepicker({ format: 'DD/MM/YYYY' });

            var data_date2 = $("#data_date").val() || '';
            var debt_restructuring_date2 = $("#debt_restructuring_date").val() || '';
            var account_id2 = $("#account_id").val() || '';
            var strHtml = '';

            strHtml += '<td class="action">';
            strHtml += '<i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditDebtRestructuringMethod(' + index + ')"></i>';
            strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.confirmEditDebtRestructuringMethod(' + index + ')"></i>';
            strHtml += '</td>';

            strHtml += '<td><div class="form-group">';
            strHtml += '<div class="input-group date" id="reservationdatedrmdatadate_' + index + '" name="reservationdatedrmdatadate_' + index + '" data-target-input="nearest">';
            strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdatedrmdatadate_' + index + '" id="drm_data_date_' + index + '" name="drm_data_date' + index + '"/>';
            strHtml += '<div class="input-group-append" data-target="#reservationdatedrmdatadate_' + index + '" data-toggle="datetimepicker">';
            strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div>';
            strHtml += '</div></div></div></td>';

            strHtml += '<td><div class="form-group">';
            strHtml += '<div class="input-group date" id="reservationdatedrm_' + index + '" name="reservationdatedrm_' + index + '" data-target-input="nearest">';
            strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdatedrm_' + index + '" id="drm_date_' + index + '" name="drm_date' + index + '"/>';
            strHtml += '<div class="input-group-append" data-target="#reservationdatedrm_' + index + '" data-toggle="datetimepicker">';
            strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div>';
            strHtml += '</div></div></div></td>';

            strHtml += '<td><div class="form-group"><input type="text" id="drm_account_id_' + index + '" name="drm_account_id_' + index + '" class="form-control form-control-sm"></div></td>';
            strHtml += '<td><div class="form-group" id="form-group_drm_dr_medtod_' + index + '"><select id="drm_dr_medtod_' + index + '" name="drm_dr_medtod_' + index + '" class="form-control select2 form-control-sm" style="width: 100%;"></select></div></td>';
            strHtml += '<td><div class="form-group"><input type="text" id="drm_other_dr_method_description_' + index + '" name="drm_other_dr_method_description_' + index + '" class="form-control form-control-sm"></div></td>';

            document.getElementById("rowDebtRestructuringMethod_" + index).innerHTML = strHtml;

            var objdebtRestructuringMethod = listdebtRestructuringMethod[index];

            $("#drm_data_date_" + index).val(data_date2);
            $("#drm_date_" + index).val(debt_restructuring_date2);
            $("#drm_account_id_" + index).val(account_id2);
            $("#drm_other_dr_method_description_" + index).val(objdebtRestructuringMethod.other_dr_method_description || '');

            reloadSelect2($("#drm_dr_medtod_" + index), rdt025 || [], objdebtRestructuringMethod.dr_method);
            $('.select2').select2({ dropdownParent: $('body') });
        },

        confirmEditDebtRestructuringMethod: function(i) {
            var data_date = $("#drm_data_date_" + i).val() || '';
            var debt_restructuring_date = $("#drm_date_" + i).val() || '';
            var account_id = $("#drm_account_id_" + i).val() || '';
            var dr_method = $("#drm_dr_medtod_" + i).val() || '';
            var other_dr_method_description = $("#drm_other_dr_method_description_" + i).val() || '';

            if (data_date == '') { $("#drm_data_date_" + i).addClass("is-invalid"); } else { $("#drm_data_date_" + i).removeClass("is-invalid"); }
            if (debt_restructuring_date == '') { $("#drm_date_" + i).addClass("is-invalid"); } else { $("#drm_date_" + i).removeClass("is-invalid"); }
            if (account_id == '') { $("#drm_account_id_" + i).addClass("is-invalid"); } else { $("#drm_account_id_" + i).removeClass("is-invalid"); }
            if (dr_method == '') { $("#form-group_drm_dr_medtod_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_drm_dr_medtod_" + i + " .select2-selection--single").removeClass("is-invalid"); }

            if (data_date != '' && debt_restructuring_date != '' && account_id != '' && dr_method != '') {
                listdebtRestructuringMethod[i].data_date = data_date;
                listdebtRestructuringMethod[i].debt_restructuring_date = debt_restructuring_date;
                listdebtRestructuringMethod[i].account_id = account_id;
                listdebtRestructuringMethod[i].dr_method = dr_method;
                listdebtRestructuringMethod[i].other_dr_method_description = other_dr_method_description;
                renderDebtRestructuringMethodTable();
            }
        },

        deleteDebtRestructuringMethod: function() {
            var deleteRow = [];
            $('input[name="selectDebtRestructuringMethod"]:checked').each(function() {
                deleteRow.push(parseInt(this.value, 10));
            });

            deleteRow.sort(function(a, b) { return b - a; });
            deleteRow.forEach(function(toRemoveIndex) {
                listdebtRestructuringMethod.splice(toRemoveIndex, 1);
            });

            renderDebtRestructuringMethodTable();
            mode = "";
        },

        showData: function(id) {
            var element = document.querySelector('#' + id);
            var display = element.style.display;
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

            $("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
            document.getElementById('modal_delete_data').innerHTML = '' + selectRemove.length;
        },

        confirmRemove: function() {
            $("#modal-delete").modal("hide");
            $("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

            var data = {};
            data.objIds = selectRemove.toString();

            $.ajax({
                url: '/rdt/maintenance/crd/dr/remove',
                type: "POST",
                data: JSON.stringify(data),
                contentType: 'application/json; charset=utf-8',
                dataType: "json",
                crossDomain: true,
                success: function(res) {
                    if (res.status == 'SUCCESS') {
                        setTimeout(function() {
                            toastr.success(res.msg);
                            $("#loadingModal").modal("hide");
                        }, 500);
                        document.getElementById("txtSelectRowDelete").innerHTML = "";
                        page.search(numPage);
                    } else {
                        setTimeout(function() {
                            toastr.error(res.msg);
                            $("#loadingModal").modal("hide");
                        }, 500);
                    }
                },
                error: function() {
                    setTimeout(function() {
                        toastr.error('Failed Delete ! ');
                        $("#loadingModal").modal("hide");
                    }, 500);
                }
            });
        },

        selectCreditAccount: function(id) {
            objSelected = {};
            objSelected.id = id;
            $("#search_select_entity").val('');
            $("#search_select_CreditAccount").val('');
            document.getElementById("dataTableCreditAccount").innerHTML = '';
            document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
            document.getElementById("btnSearchCreditAccount").disabled = false;

            $("#tableCreditAccount").DataTable();
            $("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
        },

        searchCreditAccount: function() {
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
                    data: JSON.stringify(configData),
                    contentType: 'application/json; charset=utf-8',
                    dataType: "json",
                    crossDomain: true,
                    success: function(res) {
                        var option = res.data;
                        var strHtml = '';
                        option.forEach(function(option) {
                            option.id = objSelected.id;
                            var obj = JSON.stringify(option);
                            strHtml += "<tr ondblclick='management.selectRoleCreditAccount(" + obj + ")'>";
                            strHtml += '<td>' + option.account_id + '</td>';
                            strHtml += '<td>' + option.entity_id + '</td>';
                            strHtml += '<td>' + option.original_contract_number + '</td>';
                            strHtml += '</tr>';
                        });
                        document.getElementById("dataTableCreditAccount").innerHTML = strHtml;

                        setTimeout(function() { management.updateTableCreditAccount(); }, 300);
                    },
                    error: function() {
                        document.getElementById("dataTableCreditAccount").innerHTML = '';
                        setTimeout(function() { management.updateTableCreditAccount(); }, 300);
                        toastr.error("Search Data Error");
                    }
                });
            }
        },

        selectRoleCreditAccount: function(obj) {
            $("#account_id").val(obj.account_id);
            $("#drm_account_id").val(obj.account_id);

            var strHtml = "";
            strHtml += '<td>' + obj.account_id + '</td>';
            document.getElementById("drm_account_id").innerHTML = strHtml;

            setTimeout(function() { $("#modalCreditAccount").modal("hide"); }, 100);
        },

        updateTableCreditAccount: function() {
            $("#tableCreditAccount").DataTable();
            document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
            document.getElementById("btnSearchCreditAccount").disabled = false;
        },

        updateTd: function() {
            var strHtml = "";
            strHtml += '<td>' + $("#data_date").val() + '</td>';
            document.getElementById("drm_dated").innerHTML = strHtml;

            strHtml = "";
            strHtml += '<td>' + $("#debt_restructuring_date").val() + '</td>';
            document.getElementById("drm_dateres").innerHTML = strHtml;
        }
    };

}();

jQuery(document).ready(function() {

});