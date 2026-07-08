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
		_showLoading();
		$.ajax({
			url: "/rdt/maintenance/crd/creditline/getList?ds=" + (ds || ''),
			type: "GET",
			contentType: 'application/json',
			dataType: "json",
			crossDomain: true,
			success: function(res) {
				classification = res;
				callback(res);
				_hideLoading();
			},
			error: function(xhr, ajaxOptions, thrownError) {
				toastr.error(xhr.responseText || 'Load data failed');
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
		getListOverrideOrDeviation: function(ds, done) {
			var current = $("#OverrideOrDeviation_override_and_deviation_type").val() || "";
			loadClassification(ds, function(res) {
				if (res.rdt045) rdt045 = res.rdt045;
				str045 = buildOption(rdt045);
				reloadSelect2($("#OverrideOrDeviation_override_and_deviation_type"), rdt045, current);
				if (typeof done === 'function') { done(res); }
			});
		},
		getListCLLT: function(ds, done) {
			var current = $("#CreditLineLoanType_loan_and_contingent_type").val() || "";
			loadClassification(ds, function(res) {
				if (res.rdt040) rdt040 = res.rdt040;
				str040 = buildOption(rdt040);
				reloadSelect2($("#CreditLineLoanType_loan_and_contingent_type"), rdt040, current);
				if (typeof done === 'function') { done(res); }
			});
		},
		getListCreditLine: function(ds, done) {
			var currentJointFlag = $("#joint_flag").val() || "";
			var currentShareFlag = $("#share_flag").val() || "";
			var currentCreditLineRevolvingType = $("#credit_line_revolving_type").val() || "";
			var currentCreditLineCommittedType = $("#credit_line_committed_type").val() || "";
			var currentCurrency = $("#currency").val() || "";

			loadClassification(ds, function(res) {
				// อัปเดต globals จาก response (กัน fallback ใช้ globals เดิม)
				if (res.rdt035) rdt035 = res.rdt035;
				if (res.rdtCL10) rdtCL10 = res.rdtCL10;
				if (res.rdtCL11) rdtCL11 = res.rdtCL11;
				if (res.rdt018) rdt018 = res.rdt018;
				if (res.rdt017) rdt017 = res.rdt017;
				if (res.rdt020) rdt020 = res.rdt020;
				if (res.rdt040) rdt040 = res.rdt040;
				if (res.rdt034) rdt034 = res.rdt034;
				if (res.rdtGE06) rdtGE06 = res.rdtGE06;
				if (res.rdt045) rdt045 = res.rdt045;

				// อัปเดต str* globals ที่ของเดิมใช้
				str035 = buildOption(rdt035);
				strCL10 = buildOption(rdtCL10);
				strCL11 = buildOption(rdtCL11);
				str018 = buildOption(rdt018);
				str017 = buildOption(rdt017);
				str020 = buildOption(rdt020);
				str040 = buildOption(rdt040);
				str034 = buildOption(rdt034);
				strGE06 = buildOption(rdtGE06);
				str045 = buildOption(rdt045);

				reloadSelect2($("#joint_flag"), rdtCL10, currentJointFlag);
				reloadSelect2($("#share_flag"), rdtCL11, currentShareFlag);
				reloadSelect2($("#credit_line_revolving_type"), rdt018, currentCreditLineRevolvingType);
				reloadSelect2($("#credit_line_committed_type"), rdt017, currentCreditLineCommittedType);
				reloadSelect2($("#currency"), rdt020, currentCurrency);

				if ($("#joint_flag option[value='" + currentJointFlag + "']").length) {
					$("#joint_flag").val(currentJointFlag).trigger('change');
				}
				if ($("#share_flag option[value='" + currentShareFlag + "']").length) {
					$("#share_flag").val(currentShareFlag).trigger('change');
				}
				if ($("#credit_line_revolving_type option[value='" + currentCreditLineRevolvingType + "']").length) {
					$("#credit_line_revolving_type").val(currentCreditLineRevolvingType).trigger('change');
				}
				if ($("#credit_line_committed_type option[value='" + currentCreditLineCommittedType + "']").length) {
					$("#credit_line_committed_type").val(currentCreditLineCommittedType).trigger('change');
				}
				if ($("#currency option[value='" + currentCurrency + "']").length) {
					$("#currency").val(currentCurrency).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListCreditLine($("#data_date").val());
		},
		add: function() {
			mode = 'add';
			creditLine = {};
			
			listCreditLineLoanType = [];
			listCreditLineProtection = [];
			listOverrideOrDeviation = [];
			
			document.getElementById("dataTableEditCreditLineLoanType").innerHTML = '';
			document.getElementById("dataTableEditCreditLineProtection").innerHTML = '';
			//document.getElementById("dataTableEditOverrideOrDeviation").innerHTML = '';
			
			$("#dataTableAddCreditLineLoanType").css("display", "none");
			$("#dataTableGuaranteeOrEndorsementAmount_guarantee_and_endorsement_type").css("display", "none");
			//$("#dataTableAddOverrideOrDeviation").css("display", "none");
			
			document.getElementById("modaltitle").innerHTML = 'Add New Credit Line';
		
			rdt035 = classification.rdt035;
			rdtCL10 = classification.rdtCL10;
			rdtCL11 = classification.rdtCL11;
			rdt018 = classification.rdt018;
			rdt017 = classification.rdt017;
			rdt020 = classification.rdt020;
			rdt040 = classification.rdt040;
			rdt034 = classification.rdt034;
			rdtGE06 = classification.rdtGE06;
			rdt045 = classification.rdt045;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strCL10 = '<option value="">--Select Option--</option>';
			rdtCL10.forEach(obj => {strCL10 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strCL11 = '<option value="">--Select Option--</option>';
			rdtCL11.forEach(obj => {strCL11 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str018 = '<option value="">--Select Option--</option>';
			rdt018.forEach(obj => {str018 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str017 = '<option value="">--Select Option--</option>';
			rdt017.forEach(obj => {str017 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str040 = '<option value="">--Select Option--</option>';
			rdt040.forEach(obj => {str040 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str034 = '<option value="">--Select Option--</option>';
			rdt034.forEach(obj => {str034 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strGE06 = '<option value="">--Select Option--</option>';
			rdtGE06.forEach(obj => {strGE06 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str045 = '<option value="">--Select Option--</option>';
			rdt045.forEach(obj => {str045 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
		
			document.getElementById("joint_flag").innerHTML= strCL10; $('#joint_flag').select2();
			document.getElementById("share_flag").innerHTML= strCL11; $('#share_flag').select2();
			document.getElementById("credit_line_revolving_type").innerHTML= str018; $('#credit_line_revolving_type').select2();
			document.getElementById("credit_line_committed_type").innerHTML= str017; $('#credit_line_committed_type').select2();
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_credit_line_approve_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_credit_line_effective_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_availability_period_end_date').datetimepicker({format: 'DD/MM/YYYY',});
		//	$('#reservationdate_closed_date').datetimepicker({format: 'DD/MM/YYYY',});
	
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#credit_line_id").val(''); $( "#credit_line_id" ).removeClass("is-invalid");
			$("#entity_id").val(''); $( "#entity_id" ).removeClass("is-invalid");
			$("#counterparty_name").val(''); 
			$("#parent_credit_line_id").val(''); 
			$("#root_credit_line_id").val(''); $( "#root_credit_line_id" ).removeClass("is-invalid");
			$("#level_number").val(''); $( "#level_number" ).removeClass("is-invalid");
			$("#credit_line_approval_branch_number").val(''); $( "#credit_line_approval_branch_number" ).removeClass("is-invalid");
			$("#credit_line_branch_number").val(''); $( "#credit_line_branch_number" ).removeClass("is-invalid");
			$("#joint_flag").val('').change(); $( "#joint_flag" ).removeClass("is-invalid");
			$("#share_flag").val('').change(); $( "#share_flag" ).removeClass("is-invalid");
			$("#credit_line_revolving_type").val('').change(); $( "#credit_line_revolving_type" ).removeClass("is-invalid");
			$("#credit_line_committed_type").val('').change(); $( "#credit_line_committed_type" ).removeClass("is-invalid");
			$("#application_id").val('').change(); 
			$("#credit_line_approve_date").val(''); $( "#credit_line_approve_date" ).removeClass("is-invalid");
			$("#credit_line_effective_date").val(''); $( "#credit_line_effective_date" ).removeClass("is-invalid");
			$("#delegation_level_authority").val(''); 
			$("#currency").val('').change(); $( "#currency" ).removeClass("is-invalid");
			$("#credit_line_amount_in_original_currency").val(''); $( "#credit_line_amount_in_original_currency" ).removeClass("is-invalid");
			$("#availability_period_end_date").val(''); 
			if(typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig){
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
		edit : function (m) {
			
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Credit Line';
			if(mode == 'copy'){
				document.getElementById("modaltitle").innerHTML = 'Copy Credit Line';
			}
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#credit_line_id").val(''); $( "#credit_line_id" ).removeClass("is-invalid");
			$("#entity_id").val(''); $( "#entity_id" ).removeClass("is-invalid");
			$("#counterparty_name").val(''); 
			$("#parent_credit_line_id").val(''); 
			$("#root_credit_line_id").val(''); $( "#root_credit_line_id" ).removeClass("is-invalid");
			$("#level_number").val(''); $( "#level_number" ).removeClass("is-invalid");
			$("#credit_line_approval_branch_number").val(''); $( "#credit_line_approval_branch_number" ).removeClass("is-invalid");
			$("#credit_line_branch_number").val(''); $( "#credit_line_branch_number" ).removeClass("is-invalid");
			$("#joint_flag").val('').change(); $( "#joint_flag" ).removeClass("is-invalid");
			$("#share_flag").val('').change(); $( "#share_flag" ).removeClass("is-invalid");
			$("#credit_line_revolving_type").val('').change(); $( "#credit_line_revolving_type" ).removeClass("is-invalid");
			$("#credit_line_committed_type").val('').change(); $( "#credit_line_committed_type" ).removeClass("is-invalid");
			$("#application_id").val('').change(); 
			$("#credit_line_approve_date").val(''); $( "#credit_line_approve_date" ).removeClass("is-invalid");
			$("#credit_line_effective_date").val(''); $( "#credit_line_effective_date" ).removeClass("is-invalid");
			$("#delegation_level_authority").val(''); 
			$("#currency").val('').change();; $( "#currency" ).removeClass("is-invalid");
			$("#credit_line_amount_in_original_currency").val(''); $( "#credit_line_amount_in_original_currency" ).removeClass("is-invalid");
			$("#availability_period_end_date").val(''); 
		//	$("#closed_date").val(''); 

			
			document.getElementById("dataTableEditCreditLineLoanType").innerHTML = '';
			document.getElementById("dataTableEditCreditLineProtection").innerHTML = '';
			//document.getElementById("dataTableEditOverrideOrDeviation").innerHTML = '';
			
			rdt035 = classification.rdt035;
			rdtCL10 = classification.rdtCL10;
			rdtCL11 = classification.rdtCL11;
			rdt018 = classification.rdt018;
			rdt017 = classification.rdt017;
			rdt020 = classification.rdt020;
			rdt040 = classification.rdt040;
			rdt034 = classification.rdt034;
			rdtGE06 = classification.rdtGE06;
			rdt045 = classification.rdt045;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strCL10 = '<option value="">--Select Option--</option>';
			rdtCL10.forEach(obj => {strCL10 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strCL11 = '<option value="">--Select Option--</option>';
			rdtCL11.forEach(obj => {strCL11 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str018 = '<option value="">--Select Option--</option>';
			rdt018.forEach(obj => {str018 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str017 = '<option value="">--Select Option--</option>';
			rdt017.forEach(obj => {str017 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str040 = '<option value="">--Select Option--</option>';
			rdt040.forEach(obj => {str040 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str034 = '<option value="">--Select Option--</option>';
			rdt034.forEach(obj => {str034 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			strGE06 = '<option value="">--Select Option--</option>';
			rdtGE06.forEach(obj => {strGE06 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str045 = '<option value="">--Select Option--</option>';
			rdt045.forEach(obj => {str045 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			document.getElementById("joint_flag").innerHTML= strCL10; $('#joint_flag').select2();
			document.getElementById("share_flag").innerHTML= strCL11; $('#share_flag').select2();
			document.getElementById("credit_line_revolving_type").innerHTML= str018; $('#credit_line_revolving_type').select2();
			document.getElementById("credit_line_committed_type").innerHTML= str017; $('#credit_line_committed_type').select2();
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_credit_line_approve_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_credit_line_effective_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdate_availability_period_end_date').datetimepicker({format: 'DD/MM/YYYY',});
			//$('#reservationdate_closed_date').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(creditLine);
			$.ajax({
				url: '/rdt/maintenance/crd/creditline/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					creditLine = res.creditLine;

					$("#data_date").val(creditLine.data_date); 
					$("#credit_line_id").val(creditLine.credit_line_id);
					$("#entity_id").val(creditLine.entity_id);
					$("#parent_credit_line_id").val(creditLine.parent_credit_line_id);
					$("#root_credit_line_id").val(creditLine.root_credit_line_id);
					$("#level_number").val(creditLine.level_number);
					$("#credit_line_approval_branch_number").val(creditLine.credit_line_approval_branch_number);
					$("#credit_line_branch_number").val(creditLine.credit_line_branch_number);
					$("#joint_flag").val(creditLine.joint_flag).change()
					$("#share_flag").val(creditLine.share_flag).change()
					$("#credit_line_revolving_type").val(creditLine.credit_line_revolving_type).change()
					$("#credit_line_committed_type").val(creditLine.credit_line_committed_type).change()
					$("#application_id").val(creditLine.application_id);
					$("#credit_line_approve_date").val(creditLine.credit_line_approve_date);
					$("#credit_line_effective_date").val(creditLine.credit_line_effective_date);
					$("#delegation_level_authority").val(creditLine.delegation_level_authority);
					$("#currency").val(creditLine.currency).change(); 
					$("#credit_line_amount_in_original_currency").val(creditLine.credit_line_amount_in_original_currency);
					$("#dept_code").val(creditLine.dept_code).change(); 
					$("#availability_period_end_date").val(creditLine.availability_period_end_date);
					//$("#closed_date").val(creditLine.closed_date);
					
					if(mode != 'copy'){
						listCreditLineLoanType = res.listCreditLineLoanType;
						listCreditLineProtection = res.listCreditLineProtection;
						listOverrideOrDeviation = res.listOverrideOrDeviation;
					
						if (listCreditLineLoanType.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCreditLineLoanType.length; i++) {
								
								var application_purpose = listCreditLineLoanType[i].loan_and_contingent_type;
								var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listCreditLineLoanType[i].loan_and_contingent_type);
								if (loan_and_contingent_type_obj) {
									loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
								} 
								strHtml += '<tr id="rowCreditLineLoanType_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectCreditLineLoanType" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineLoanType('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listCreditLineLoanType[i].data_date + '</td>';
								strHtml += '<td>' + loan_and_contingent_type + '</td>';
								strHtml += '<td>' + listCreditLineLoanType[i].original_loan_and_contingent_type + '</td>';
								
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditCreditLineLoanType").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditCreditLineLoanType").innerHTML = "";
							document.getElementById("dataTableEditCreditLineLoanType").style.display = "";
						}
						
						if (listCreditLineProtection.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCreditLineProtection.length; i++) {
						
	
								strHtml += '<tr id="rowCreditLineProtection_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectCreditLineProtection" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineProtection('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listCreditLineProtection[i].data_date + '</td>';
								strHtml += '<td>' + listCreditLineProtection[i].pledge_or_endorsement_id + '</td>';
								strHtml += '<td>' + listCreditLineProtection[i].protection_amount_in_baht + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditCreditLineProtection").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditCreditLineProtection").innerHTML = "";
							document.getElementById("dataTableEditCreditLineProtection").style.display = "";
						}
						/*
						if (listOverrideOrDeviation.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listOverrideOrDeviation.length; i++) {
						
								var override_and_deviation_type = listOverrideOrDeviation[i].override_and_deviation_type;
								var aoverride_and_deviation_type_obj = rdt045.find(eml => eml.cls_code == listOverrideOrDeviation[i].override_and_deviation_type);
								if (aoverride_and_deviation_type_obj) {
									override_and_deviation_type = aoverride_and_deviation_type_obj.cls_code + " - " + aoverride_and_deviation_type_obj.description;
								} 
								strHtml += '<tr id="rowOverrideOrDeviation_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectOverrideOrDeviation" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editOverrideOrDeviation('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listOverrideOrDeviation[i].data_date + '</td>';
								strHtml += '<td>' + override_and_deviation_type + '</td>';
								strHtml += '<td>' + listOverrideOrDeviation[i].reason + '</td>';
								strHtml += '<td>' + listOverrideOrDeviation[i].reason_code + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditOverrideOrDeviation").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditOverrideOrDeviation").innerHTML = "";
							document.getElementById("dataTableEditOverrideOrDeviation").style.display = "";
						}
						*/
						if(typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig){
						LKFieldsConfig.forEach(config => {
						    const fieldID = config.fields_name;
						    if (fieldID && $("#" + fieldID).length) {
						        $("#" + fieldID).val((creditLine[fieldID]));
						        
						        if(config.display_name_type.toUpperCase() == 'DATE'){
									var data = creditLine[fieldID] || "";
									if(data != ""){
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
						
					}else{
						delete creditLine['OBJID'];
						delete creditLine['GRPHID'];
					}
	
			
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
			
			
			
		},
		copy : function (obj) {

			creditLine = obj;
			delete creditLine["GRPHID"];
			listCreditLineLoanType = [];
			listCreditLineProtection = [];
			istOverrideOrDeviation = [];
			
			management.edit('copy');
			
		},
		submit: function () {
			console.log("mode : "+mode);
			configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = creditLine;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.credit_line_id = $("#credit_line_id").val() || '';
			configData.data.entity_id = $("#entity_id").val() || '';
			configData.data.counterparty_name = $("#counterparty_name").val() || '';
			configData.data.parent_credit_line_id = $("#parent_credit_line_id").val() || '';
			configData.data.root_credit_line_id = $("#root_credit_line_id").val() || '';
			configData.data.level_number = $("#level_number").val() || '';
			configData.data.credit_line_approval_branch_number = $("#credit_line_approval_branch_number").val() || '';
			configData.data.credit_line_branch_number = $("#credit_line_branch_number").val() || '';
			configData.data.joint_flag = $("#joint_flag").val() || '';
			configData.data.share_flag = $("#share_flag").val() || '';
			configData.data.credit_line_revolving_type = $("#credit_line_revolving_type").val() || '';
			configData.data.credit_line_committed_type = $("#credit_line_committed_type").val() || '';
			configData.data.application_id = $("#application_id").val() || '';
			configData.data.credit_line_approve_date = $("#credit_line_approve_date").val() || '';
			configData.data.credit_line_effective_date = $("#credit_line_effective_date").val() || '';
			configData.data.delegation_level_authority = $("#delegation_level_authority").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.credit_line_amount_in_original_currency = $("#credit_line_amount_in_original_currency").val() || '';
			configData.data.availability_period_end_date = $("#availability_period_end_date").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			
			/*var closed_date = $("#closed_date").val() || '';
			if(closed_date != ''){
				var arr = closed_date.split("/");
				closed_date = arr[2]+"-"+arr[1]+"-"+arr[0];
			}
			configData.data.remark_1 = closed_date;*/
			if(typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig){
			LKFieldsConfig.forEach(config => {
			    const fieldID = config.fields_name;
			    if (fieldID && $("#" + fieldID).length) {
			        configData.data[fieldID] = $("#" + fieldID).val() || "";
			        
		        	if(config.display_name_type.toUpperCase() == 'DATE'){
						var data = $("#" + fieldID).val() || "";
						if(data != ""){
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
			
			for(var obj in listCreditLineLoanType) {
				obj.credit_line_id = configData.data.credit_line_id;
				obj.dept_code = configData.data.dept_code;
			}
			for(var obj in listCreditLineProtection) {
				obj.credit_line_id = configData.data.credit_line_id;
				obj.dept_code = configData.data.dept_code;
			}
			for(var obj in listOverrideOrDeviation) {
				obj.credit_line_id = configData.data.credit_line_id;
				obj.dept_code = configData.data.dept_code;
			}
			
			console.log(configData);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.credit_line_id == ''){$( "#credit_line_id" ).addClass("is-invalid"); }else{$( "#credit_line_id" ).removeClass("is-invalid");}
			if(configData.data.entity_id == ''){$( "#entity_id" ).addClass("is-invalid"); }else{$( "#entity_id" ).removeClass("is-invalid");}
			if(configData.data.root_credit_line_id == ''){$( "#root_credit_line_id" ).addClass("is-invalid"); }else{$( "#root_credit_line_id" ).removeClass("is-invalid");}
			if(configData.data.level_number == ''){$( "#level_number" ).addClass("is-invalid"); }else{$( "#level_number" ).removeClass("is-invalid");}
			if(configData.data.credit_line_approval_branch_number == ''){$( "#credit_line_approval_branch_number" ).addClass("is-invalid"); }else{$( "#credit_line_approval_branch_number" ).removeClass("is-invalid");}
			if(configData.data.credit_line_branch_number == ''){$( "#credit_line_branch_number" ).addClass("is-invalid"); }else{$( "#credit_line_branch_number" ).removeClass("is-invalid");}			

			if(configData.data.credit_line_approve_date == ''){$( "#credit_line_approve_date" ).addClass("is-invalid"); }else{$( "#credit_line_approve_date" ).removeClass("is-invalid");}
			if(configData.data.credit_line_effective_date == ''){$( "#credit_line_effective_date" ).addClass("is-invalid"); }else{$( "#credit_line_effective_date" ).removeClass("is-invalid");}
			if(configData.data.credit_line_amount_in_original_currency == ''){$( "#credit_line_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#credit_line_amount_in_original_currency" ).removeClass("is-invalid");}
			if(configData.data.dept_code == ''){$( "#dept_code" ).addClass("is-invalid"); }else{$( "#dept_code" ).removeClass("is-invalid");}
			

			if(configData.data.joint_flag == ''){
				$( "#form-group_joint_flage .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_joint_flage .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.share_flag == ''){
				$( "#form-group_share_flag .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_share_flag .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.credit_line_revolving_type == ''){
				$( "#form-group_credit_line_revolving_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_credit_line_revolving_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.credit_line_committed_type == ''){
				$( "#form-group_credit_line_committed_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_credit_line_committed_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.currency == ''){
				$( "#form-group_currency .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_currency .select2-selection--single" ).removeClass("is-invalid");
			}
			
			configData.listCreditLineLoanType = listCreditLineLoanType;
			configData.listCreditLineProtection = listCreditLineProtection;
			configData.listOverrideOrDeviation = listOverrideOrDeviation;
	
		
			
			if(configData.data.data_date != '' && configData.data.account_id != '' && configData.data.entity_id != '' && configData.data.original_contract_number != '' && 
			configData.data.original_account_number != '' && configData.data.branch_number != '' && configData.data.contract_date != '' && 
			configData.data.effective_date != '' && configData.data.original_loan_and_contingent_type != '' && configData.data.loan_and_contingent_type != '' && 
			configData.data.share_lending_type != '' && configData.data.currency != '' && configData.data.credit_line_assignment_flag != '' && 
			configData.data.been_extended_flag != '' 
		
	
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/creditline/processing',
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
							page.search(numPage);
                        } else {
                            toastr.error('Failed added data ! ' + res.msg);
                        }
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
				
			}else{
				toastr.error('Required Data');
			}
		},
		
		
		
		addCreditLineLoanType : function() {	
/*			document.getElementById("CreditLineLoanType_loan_and_contingent_type").innerHTML= str040; $('#CreditLineLoanType_loan_and_contingent_type').select2();
*/			
			var data_date = $("#data_date").val() || '';
			
			$('#reservationdateCreditLineLoanType').datetimepicker({format: 'DD/MM/YYYY',});
			$("#CreditLineLoanType_data_date").val(data_date);
			$("#CreditLineLoanType_loan_and_contingent_type").val('').change();
			$("#CreditLineLoanType_original_loan_and_contingent_type").val('');
			
			document.getElementById("CreditLineLoanType_loan_and_contingent_type").innerHTML= str040; $('#CreditLineLoanType_loan_and_contingent_type').select2();
			
			$("#CreditLineLoanType_data_date" ).removeClass("is-invalid");
			$("#CreditLineLoanType_original_loan_and_contingent_type").removeClass("is-invalid");
			$( "#form-group_CreditLineLoanType_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");
			$("#dataTableAddCreditLineLoanType").css("display", "");
		},
		confirmCreditLineLoanType: function () {
			var data_date = $("#CreditLineLoanType_data_date").val() || '';
			var loan_and_contingent_type = $("#CreditLineLoanType_loan_and_contingent_type").val() || '';
			var original_loan_and_contingent_type = $("#CreditLineLoanType_original_loan_and_contingent_type").val() || '';
			
			if(data_date == ''){$( "#CreditLineLoanType_data_date" ).addClass("is-invalid"); }else{$( "#CreditLineLoanType_data_date" ).removeClass("is-invalid");}
			if(loan_and_contingent_type == ''){$("#form-group_CreditLineLoanType_loan_and_contingent_type .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_CreditLineLoanType_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");}
			if(original_loan_and_contingent_type == ''){$( "#CreditLineLoanType_original_loan_and_contingent_type" ).addClass("is-invalid"); }else{$( "#CreditLineLoanType_original_loan_and_contingent_type" ).removeClass("is-invalid");}

			if(data_date != '' && loan_and_contingent_type != '' && original_loan_and_contingent_type != ''){
				var obj = {
					"data_date":data_date,
					"loan_and_contingent_type":loan_and_contingent_type,
					"original_loan_and_contingent_type":original_loan_and_contingent_type
				};
				listCreditLineLoanType.push(obj);
				if (listCreditLineLoanType.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listCreditLineLoanType.length; i++) {
						
						var loan_and_contingent_type = listCreditLineLoanType[i].loan_and_contingent_type;
						var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listCreditLineLoanType[i].loan_and_contingent_type);
						if (loan_and_contingent_type_obj) {
							loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
						} 
						strHtml += '<tr id="rowCreditLineLoanType_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectCreditLineLoanType" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineLoanType('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listCreditLineLoanType[i].data_date + '</td>';
						strHtml += '<td>' + loan_and_contingent_type + '</td>';
						strHtml += '<td>' + listCreditLineLoanType[i].original_loan_and_contingent_type + '</td>';
						
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditCreditLineLoanType").innerHTML = strHtml;
				}
				management.cancelCreditLineLoanType();
			}
			
		},
		cancelCreditLineLoanType: function () {
			
			$("#CreditLineLoanType_data_date").val('');
			$("#CreditLineLoanType_loan_and_contingent_type").val('').change();
			$("#CreditLineLoanType_original_loan_and_contingent_type").val('');

			
			$("#CreditLineLoanType_data_date" ).removeClass("is-invalid");
			$("#form-group_CreditLineLoanType_loan_and_contingent_type .select2-selection--single" ).removeClass("is-invalid");
			$("#CreditLineLoanType_original_loan_and_contingent_type").removeClass("is-invalid");
			
			
			$("#dataTableAddCreditLineLoanType").css("display", "none");		
		},	
		editCreditLineLoanType: function (i) {

			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditCreditLineLoanType('+i+')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" onclick="management.confirmEditCreditLineLoanType('+i+')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" id="reservationdateCreditLineLoanType_'+i+'" ';
			strHtml += 'name="reservationdateCreditLineLoanType_'+i+'" data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateCreditLineLoanType_'+i+'" ';
			strHtml += 'id="CreditLineLoanType_data_date_'+i+'" name="CreditLineLoanType_data_date_'+i+'" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateCreditLineLoanType_'+i+'" ';
			strHtml += 'data-toggle="datetimepicker"> ';
			strHtml += '<div class="input-group-text"> ';
			strHtml += '<i class="fa fa-calendar"></i> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group_CreditLineLoanType_loan_and_contingent_type_'+i+'"> ';
			strHtml += '<select id="CreditLineLoanType_loan_and_contingent_type_'+i+'" ';
			strHtml += 'name="CreditLineLoanType_loan_and_contingent_type_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';	
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="CreditLineLoanType_original_loan_and_contingent_type_'+i+'" ';
			strHtml += 'name="CreditLineLoanType_original_loan_and_contingent_type_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
										
			strHtml += '</tr> ';
			
			document.getElementById("rowCreditLineLoanType_"+i).innerHTML = strHtml;
			$('#reservationdateCreditLineLoanType_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			document.getElementById("CreditLineLoanType_loan_and_contingent_type_"+i).innerHTML= str040;
			
			var objCreditLineLoanType = listCreditLineLoanType[i];
			console.log("objCreditLineLoanType : ",objCreditLineLoanType);
			$("#CreditLineLoanType_data_date_"+i).val(objCreditLineLoanType.data_date);
			$("#CreditLineLoanType_original_loan_and_contingent_type_"+i).val(objCreditLineLoanType.original_loan_and_contingent_type);
			$("#CreditLineLoanType_loan_and_contingent_type_"+i).val(objCreditLineLoanType.loan_and_contingent_type);
			
			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditCreditLineLoanType: function (i) {
			var data_date = $("#CreditLineLoanType_data_date_"+i).val() || '';
			var loan_and_contingent_type = $("#CreditLineLoanType_loan_and_contingent_type_"+i).val() || '';
			var original_loan_and_contingent_type = $("#CreditLineLoanType_original_loan_and_contingent_type_"+i).val() || '';

			
			if(data_date == ''){$( "#CreditLineLoanType_data_date_"+i ).addClass("is-invalid"); }else{$( "#CreditLineLoanType_data_date_"+i ).removeClass("is-invalid");}
			if(original_loan_and_contingent_type == ''){$( "#CreditLineLoanType_original_loan_and_contingent_type_"+i ).addClass("is-invalid"); }else{$( "#CreditLineLoanType_original_loan_and_contingent_type_"+i ).removeClass("is-invalid");}
			if(loan_and_contingent_type == ''){$("#form-group_CreditLineLoanType_loan_and_contingent_type_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_CreditLineLoanType_loan_and_contingent_type_"+i+"  .select2-selection--single" ).removeClass("is-invalid");}

			if(data_date != '' && original_loan_and_contingent_type != '' && loan_and_contingent_type != ''){
				var obj = listCreditLineLoanType[i];
			
				obj.data_date = data_date,
				obj.original_loan_and_contingent_type = original_loan_and_contingent_type,
				obj.loan_and_contingent_type = loan_and_contingent_type,
				listCreditLineLoanType[i] = obj;

				var strHtml = '';
				var loan_and_contingent_type = listCreditLineLoanType[i].loan_and_contingent_type;
				var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listCreditLineLoanType[i].loan_and_contingent_type);
				if (loan_and_contingent_type_obj) {
					loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
				} 
				strHtml += '<tr id="rowCreditLineLoanType_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectCreditLineLoanType" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineLoanType('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listCreditLineLoanType[i].data_date + '</td>';
				strHtml += '<td>' + loan_and_contingent_type + '</td>';
				strHtml += '<td>' + listCreditLineLoanType[i].original_loan_and_contingent_type + '</td>';
			
				strHtml += "</tr>";				
				document.getElementById("rowCreditLineLoanType_"+i).innerHTML = strHtml;
			}
			
		},
		deleteCreditLineLoanType: function () {
			var deleteRow = [];
			$('input[name="selectCreditLineLoanType"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listCreditLineLoanType.splice(toRemoveIndex,1);
			});
			if (listCreditLineLoanType.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listCreditLineLoanType.length; i++) {
					var loan_and_contingent_type = listCreditLineLoanType[i].loan_and_contingent_type;
					var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listCreditLineLoanType[i].loan_and_contingent_type);
					if (loan_and_contingent_type_obj) {
						loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
					} 
					strHtml += '<tr id="rowCreditLineLoanType_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectCreditLineLoanType" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineLoanType('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listCreditLineLoanType[i].data_date + '</td>';
					strHtml += '<td>' + loan_and_contingent_type + '</td>';
					strHtml += '<td>' + listCreditLineLoanType[i].original_loan_and_contingent_type + '</td>';
				
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditCreditLineLoanType").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditCreditLineLoanType").innerHTML = '';
			}	
		},
		
		/*########################################################*/
		addCreditLineProtection : function() {

			var data_date = $("#data_date").val() || '';
			$('#reservationdateCreditLineProtection').datetimepicker({format: 'DD/MM/YYYY',});
			$("#CreditLineProtection_data_date").val(data_date);
			$("#CreditLineProtection_pledge_or_endorsement_id").val('');
			$("#CreditLineProtection_protection_amount_in_baht").val('');
			
			$( "#CreditLineProtection_data_date" ).removeClass("is-invalid");
			$( "#CreditLineProtection_pledge_or_endorsement_id" ).removeClass("is-invalid");
			$( "#CreditLineProtection_protection_amount_in_baht" ).removeClass("is-invalid");
			
			$("#dataTableAddCreditLineProtection").css("display", "");
		},
		confirmCreditLineProtection: function () {
			var data_date = $("#CreditLineProtection_data_date").val() || '';
			var pledge_or_endorsement_id = $("#CreditLineProtection_pledge_or_endorsement_id").val() || '';
			var protection_amount_in_baht = $("#CreditLineProtection_protection_amount_in_baht").val() || '';
			
			if(data_date == ''){$( "#CreditLineProtection_data_date" ).addClass("is-invalid"); }else{$( "#CreditLineProtection_data_date" ).removeClass("is-invalid");}
			if(pledge_or_endorsement_id == ''){$( "#CreditLineProtection_pledge_or_endorsement_id" ).addClass("is-invalid"); }else{$( "#CreditLineProtection_pledge_or_endorsement_id" ).removeClass("is-invalid");}

			if(data_date != '' && pledge_or_endorsement_id != '' ){
				var obj = {
					"data_date":data_date,
					"pledge_or_endorsement_id":pledge_or_endorsement_id,
					"protection_amount_in_baht":protection_amount_in_baht
				};
				listCreditLineProtection.push(obj);
				if (listCreditLineProtection.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listCreditLineProtection.length; i++) {
						
	
						strHtml += '<tr id="rowCreditLineProtection_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectCreditLineProtection" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineProtection('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listCreditLineProtection[i].data_date + '</td>';
						strHtml += '<td>' + listCreditLineProtection[i].pledge_or_endorsement_id + '</td>';
						strHtml += '<td>' + listCreditLineProtection[i].protection_amount_in_baht + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditCreditLineProtection").innerHTML = strHtml;
				}
				management.cancelCreditLineProtection();
				
			}
			
		},
		cancelCreditLineProtection: function () {
			$("#CreditLineProtection_data_date").val('');
			$("#CreditLineProtection_pledge_or_endorsement_id").val('');
			$("#CreditLineProtection_protection_amount_in_baht").val('');
			
			$( "#CreditLineProtection_data_date" ).removeClass("is-invalid");
			$( "#CreditLineProtection_pledge_or_endorsement_id" ).removeClass("is-invalid");
			$( "#CreditLineProtection_protection_amount_in_baht" ).removeClass("is-invalid");
			
			$("#dataTableAddCreditLineProtection").css("display", "none");		
		},
		editCreditLineProtection: function (i) {

			var strHtml = '';
			strHtml += '<tr> '; 
			strHtml += '<td class="action"><i class="fas fa-check" '; 
			strHtml += 'aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditCreditLineProtection('+i+')"></i> <i '; 
			strHtml += 'class="fas fa-times" aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditCreditLineProtection('+i+')"></i></td> '; 
			strHtml += '<td> '; 
			strHtml += '<div class="form-group"> '; 
			strHtml += '<div class="input-group date" '; 
			strHtml += 'id="reservationdateCreditLineProtection_'+i+'" '; 
			strHtml += 'name="reservationdateCreditLineProtection_'+i+'" '; 
			strHtml += 'data-target-input="nearest"> '; 
			strHtml += '<input type="text" '; 
			strHtml += 'class="form-control datetimepicker-input form-control-sm" '; 
			strHtml += 'data-target="#reservationdateCreditLineProtection_'+i+'" '; 
			strHtml += 'id="CreditLineProtection_data_date_'+i+'" '; 
			strHtml += 'name="CreditLineProtection_data_date_'+i+'" /> '; 
			strHtml += '<div class="input-group-append" '; 
			strHtml += 'data-target="#reservationdateCreditLineProtection_'+i+'" '; 
			strHtml += 'data-toggle="datetimepicker"> '; 
			strHtml += '<div class="input-group-text"> '; 
			strHtml += '<i class="fa fa-calendar"></i> '; 
			strHtml += '</div> '; 
			strHtml += '</div> '; 
			strHtml += '</div> '; 
			strHtml += '</div> '; 
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" id="CreditLineProtection_pledge_or_endorsement_id_'+i+'" ';
			strHtml += 'name="CreditLineProtection_pledge_or_endorsement_id_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td>  ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" id="CreditLineProtection_protection_amount_in_baht_'+i+'" ';
			strHtml += 'name="CreditLineProtection_protection_amount_in_baht_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td>  ';			
			strHtml += '</tr> '; 
			
			
			document.getElementById("rowCreditLineProtection_"+i).innerHTML = strHtml;
			$('#reservationdateCreditLineProtection_'+i).datetimepicker({format: 'DD/MM/YYYY',});

			
			var objCreditLineProtection = listCreditLineProtection[i];
		
			$("#CreditLineProtection_data_date_"+i).val(objCreditLineProtection.data_date);
			$("#CreditLineProtection_pledge_or_endorsement_id_"+i).val(objCreditLineProtection.pledge_or_endorsement_id);
			$("#CreditLineProtection_protection_amount_in_baht_"+i).val(objCreditLineProtection.protection_amount_in_baht);
			
		},
		confirmEditCreditLineProtection: function (i) {
			var data_date = $("#CreditLineProtection_data_date_"+i).val() || '';
			var pledge_or_endorsement_id = $("#CreditLineProtection_pledge_or_endorsement_id_"+i).val() || '';
			var protection_amount_in_baht = $("#CreditLineProtection_protection_amount_in_baht_"+i).val() || '';
			
			if(data_date == ''){$( "#CreditLineProtection_data_date_"+i ).addClass("is-invalid"); }else{$( "#CreditLineProtection_data_date_"+i ).removeClass("is-invalid");}
			if(pledge_or_endorsement_id == ''){$( "#CreditLineProtection_pledge_or_endorsement_id_"+i ).addClass("is-invalid"); }else{$( "#CreditLineProtection_pledge_or_endorsement_id_"+i ).removeClass("is-invalid");}

			if(data_date != '' && pledge_or_endorsement_id != ''){
				var obj = listCreditLineProtection[i];
			
				obj.data_date = data_date,
				obj.pledge_or_endorsement_id = pledge_or_endorsement_id,
				obj.protection_amount_in_baht = protection_amount_in_baht,
				listCreditLineProtection[i] = obj;

				var strHtml = '';
			
				strHtml += '<tr id="rowCreditLineProtection_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectCreditLineProtection" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineProtection('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listCreditLineProtection[i].data_date + '</td>';
				strHtml += '<td>' + listCreditLineProtection[i].pledge_or_endorsement_id + '</td>';
				strHtml += '<td>' + listCreditLineProtection[i].protection_amount_in_baht + '</td>';
				strHtml += "</tr>";				
				document.getElementById("rowCreditLineProtection_"+i).innerHTML = strHtml;
			}
			
		},
		deleteCreditLineProtection: function (index) {
			var deleteRow = [];
			$('input[name="selectCreditLineProtection"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listCreditLineProtection.splice(toRemoveIndex,1);
			});
			
			if (listCreditLineProtection.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listCreditLineProtection.length; i++) {
				
					strHtml += '<tr id="rowCreditLineProtection_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectCreditLineProtection" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCreditLineProtection('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listCreditLineProtection[i].data_date + '</td>';
					strHtml += '<td>' + listCreditLineProtection[i].pledge_or_endorsement_id + '</td>';
					strHtml += '<td>' + listCreditLineProtection[i].protection_amount_in_baht + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditCreditLineProtection").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditCreditLineProtection").innerHTML = '';
			}	
		},
		/*#############################################*/
		addOverrideOrDeviation : function() {
			document.getElementById("OverrideOrDeviation_override_and_deviation_type").innerHTML= str045; $('#OverrideOrDeviation_override_and_deviation_type').select2();

			var data_date = $("#data_date").val() || '';
			$('#reservationdateOverrideOrDeviation').datetimepicker({format: 'DD/MM/YYYY',});
			$("#OverrideOrDeviation_data_date").val(data_date);
			$("#OverrideOrDeviation_override_and_deviation_type").val('').change();
			$("#OverrideOrDeviation_reason").val('');
			$("#OverrideOrDeviation_reason_code").val('');
			
			$( "#OverrideOrDeviation_data_date" ).removeClass("is-invalid");
			$( "#OverrideOrDeviation_reason" ).removeClass("is-invalid");
			$( "#form-group-OverrideOrDeviation_override_and_deviation_type  .select2-selection--single" ).removeClass("is-invalid");
			
			$("#dataTableAddOverrideOrDeviation").css("display", "");
		},
		confirmOverrideOrDeviation: function () {
			var data_date = $("#OverrideOrDeviation_data_date").val() || '';	
			var override_and_deviation_type = $("#OverrideOrDeviation_override_and_deviation_type").val() || '';
			var reason = $("#OverrideOrDeviation_reason").val() || '';
			var reason_code = $("#OverrideOrDeviation_reason_code").val() || '';
			
			if(data_date == ''){$( "#OverrideOrDeviation_data_date" ).addClass("is-invalid"); }else{$( "#OverrideOrDeviation_data_date" ).removeClass("is-invalid");}
			if(reason == ''){$( "#OverrideOrDeviation_reason" ).addClass("is-invalid"); }else{$( "#OverrideOrDeviation_reason" ).removeClass("is-invalid");}
			if(override_and_deviation_type == ''){$("#form-group_OverrideOrDeviation_override_and_deviation_type .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_OverrideOrDeviation_override_and_deviation_type  .select2-selection--single" ).removeClass("is-invalid");}
			if(data_date != '' && reason != '' && override_and_deviation_type != ''){
				var obj = {
					"data_date":data_date,
					"reason":reason,
					"override_and_deviation_type":override_and_deviation_type,
					"reason_code":reason_code
				};
				listOverrideOrDeviation.push(obj);
				if (listOverrideOrDeviation.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listOverrideOrDeviation.length; i++) {
						
						var override_and_deviation_type = listOverrideOrDeviation[i].override_and_deviation_type;
						var aoverride_and_deviation_type_obj = rdt045.find(eml => eml.cls_code == listOverrideOrDeviation[i].override_and_deviation_type);
						if (aoverride_and_deviation_type_obj) {
							override_and_deviation_type = aoverride_and_deviation_type_obj.cls_code + " - " + aoverride_and_deviation_type_obj.description;
						} 
						strHtml += '<tr id="rowOverrideOrDeviation_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectOverrideOrDeviation" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editOverrideOrDeviation('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listOverrideOrDeviation[i].data_date + '</td>';
						strHtml += '<td>' + override_and_deviation_type + '</td>';
						strHtml += '<td>' + listOverrideOrDeviation[i].reason + '</td>';
						strHtml += '<td>' + listOverrideOrDeviation[i].reason_code + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditOverrideOrDeviation").innerHTML = strHtml;
				}
				management.cancelOverrideOrDeviation();
				
			}
			
		},
		cancelOverrideOrDeviation: function () {
			$("#OverrideOrDeviation_data_date").val('');
			$("#OverrideOrDeviation_reason").val('');
			$("#OverrideOrDeviation_override_and_deviation_type").val('').change();
			
			$( "#OverrideOrDeviation_data_date" ).removeClass("is-invalid");
			$( "#OverrideOrDeviation_reason" ).removeClass("is-invalid");
			$( "#form-group-OverrideOrDeviation_override_and_deviation_type  .select2-selection--single" ).removeClass("is-invalid");
			
			$("#dataTableAddOverrideOrDeviation").css("display", "none");		
		},
		editOverrideOrDeviation: function (i) {

			var strHtml = '';
			strHtml += '<tr> '; 
			strHtml += '<td class="action"><i class="fas fa-check" '; 
			strHtml += 'aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditOverrideOrDeviation('+i+')"></i> <i '; 
			strHtml += 'class="fas fa-times" aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditOverrideOrDeviation('+i+')"></i></td> '; 
			strHtml += '<td> '; 
			strHtml += '<div class="form-group"> '; 
			strHtml += '<div class="input-group date" '; 
			strHtml += 'id="reservationdateOverrideOrDeviation_'+i+'" '; 
			strHtml += 'name="reservationdateOverrideOrDeviation_'+i+'" '; 
			strHtml += 'data-target-input="nearest"> '; 
			strHtml += '<input type="text" '; 
			strHtml += 'class="form-control datetimepicker-input form-control-sm" '; 
			strHtml += 'data-target="#reservationdateOverrideOrDeviation_'+i+'" '; 
			strHtml += 'id="OverrideOrDeviation_data_date_'+i+'" '; 
			strHtml += 'name="OverrideOrDeviation_data_date_'+i+'" /> '; 
			strHtml += '<div class="input-group-append" '; 
			strHtml += 'data-target="#reservationdateOverrideOrDeviation_'+i+'" '; 
			strHtml += 'data-toggle="datetimepicker"> '; 
			strHtml += '<div class="input-group-text"> '; 
			strHtml += '<i class="fa fa-calendar"></i> '; 
			strHtml += '</div> '; 
			strHtml += '</div> '; 
			strHtml += '</div> '; 
			strHtml += '</div> '; 
			strHtml += '</td> ';
			
			strHtml += '<td> '; 
			strHtml += '<div class="form-group" '; 
			strHtml += 'id="form-group-OverrideOrDeviation_override_and_deviation_type_'+i+'"> '; 
			strHtml += '<select id="OverrideOrDeviation_override_and_deviation_type_'+i+'" '; 
			strHtml += 'class="form-control select2  form-control-sm" '; 
			strHtml += 'style="width: 100%;"></select> '; 
			strHtml += '</div> '; 
			strHtml += '</td> '; 	
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" id="OverrideOrDeviation_reason_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td>  ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" id="OverrideOrDeviation_reason_code_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td>  ';			
			strHtml += '</tr> '; 
			
			
			document.getElementById("rowOverrideOrDeviation_"+i).innerHTML = strHtml;
			$('#reservationdateOverrideOrDeviation_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			document.getElementById("OverrideOrDeviation_override_and_deviation_type_"+i).innerHTML= str045;
			
			var objOverrideOrDeviation = listOverrideOrDeviation[i];
		
			$("#OverrideOrDeviation_data_date_"+i).val(objOverrideOrDeviation.data_date);	
			$("#OverrideOrDeviation_override_and_deviation_type_"+i).val(objOverrideOrDeviation.override_and_deviation_type);
			$("#OverrideOrDeviation_reason_"+i).val(objOverrideOrDeviation.reason);
			$("#OverrideOrDeviation_reason_code_"+i).val(objOverrideOrDeviation.reason_code);
			
			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditOverrideOrDeviation: function (i) {
			var data_date = $("#OverrideOrDeviation_data_date_"+i).val() || '';
			var override_and_deviation_type = $("#OverrideOrDeviation_override_and_deviation_type_"+i).val() || '';
			var reason = $("#OverrideOrDeviation_reason_"+i).val() || '';
			var reason_code = $("#OverrideOrDeviation_reason_code_"+i).val() || '';
			console.log("reason : ",reason);
			console.log("override_and_deviation_type : ",override_and_deviation_type);
			if(data_date == ''){$( "#OverrideOrDeviation_data_date_"+i ).addClass("is-invalid"); }else{$( "#OverrideOrDeviation_data_date_"+i ).removeClass("is-invalid");}
			if(override_and_deviation_type == ''){
				$("#form-group-OverrideOrDeviation_override_and_deviation_type_"+i+" .select2-selection--single").addClass("is-invalid"); 
			}else{
			
				$("#form-group-OverrideOrDeviation_override_and_deviation_type_"+i+" .select2-selection--single" ).removeClass("is-invalid");
			}
			if(reason == ''){
				$( "#OverrideOrDeviation_reason_"+i ).addClass("is-invalid"); 
			}else{
				$( "#OverrideOrDeviation_reason_"+i ).removeClass("is-invalid");
			}

			if(data_date != '' && reason != '' && override_and_deviation_type != ''){
				var obj = listOverrideOrDeviation[i];
			
				obj.data_date = data_date,
				obj.reason = reason,
				obj.reason_code = reason_code,
				obj.override_and_deviation_type = override_and_deviation_type,
				listOverrideOrDeviation[i] = obj;

				var strHtml = '';
				var override_and_deviation_type = listOverrideOrDeviation[i].override_and_deviation_type;
				var override_and_deviation_type_obj = rdt045.find(eml => eml.cls_code == listOverrideOrDeviation[i].override_and_deviation_type);
				if (override_and_deviation_type_obj) {
					override_and_deviation_type = override_and_deviation_type_obj.cls_code + " - " + override_and_deviation_type_obj.description;
				} 
				strHtml += '<tr id="rowOverrideOrDeviation_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectOverrideOrDeviation" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editOverrideOrDeviation('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listOverrideOrDeviation[i].data_date + '</td>';
			
				strHtml += '<td>' + override_and_deviation_type + '</td>';
				strHtml += '<td>' + listOverrideOrDeviation[i].reason + '</td>';
				strHtml += '<td>' + listOverrideOrDeviation[i].reason_code + '</td>';
				strHtml += "</tr>";				
				document.getElementById("rowOverrideOrDeviation_"+i).innerHTML = strHtml;
			}
			
		},
		deleteOverrideOrDeviation: function (index) {
			var deleteRow = [];
			$('input[name="selectOverrideOrDeviation"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listOverrideOrDeviation.splice(toRemoveIndex,1);
			});
			
			if (listOverrideOrDeviation.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listOverrideOrDeviation.length; i++) {
					var override_and_deviation_type = listOverrideOrDeviation[i].override_and_deviation_type;
					var override_and_deviation_type_obj = rdt045.find(eml => eml.cls_code == listOverrideOrDeviation[i].override_and_deviation_type);
					if (override_and_deviation_type_obj) {
						override_and_deviation_type = override_and_deviation_type_obj.cls_code + " - " + override_and_deviation_type_obj.description;
					} 
					strHtml += '<tr id="rowOverrideOrDeviation_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectOverrideOrDeviation" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editOverrideOrDeviation('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listOverrideOrDeviation[i].data_date + '</td>';
					
					strHtml += '<td>' + override_and_deviation_type + '</td>';
					strHtml += '<td>' + listOverrideOrDeviation[i].reason + '</td>';
					strHtml += '<td>' + listOverrideOrDeviation[i].reason_code + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditOverrideOrDeviation").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditOverrideOrDeviation").innerHTML = '';
			}	
		},
		
		remove : function(){
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });
			
			document.getElementById('modal_delete_data').innerHTML=''+selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
		},
		confirmRemove : function(){
			$("#modal-delete").modal("hide");
			_showLoading();
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/creditline/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success(res.msg);
							$('#_mgmt_loading_overlay').hide();
						}, 500);
						page.search(numPage);
					}else{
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
		selectEntityId: function (id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_entity").val('');
			document.getElementById("dataTableEntityId").innerHTML= '';
			document.getElementById("btnSearchEntityId").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchEntityId").disabled = false;
			if(id == 'entity_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Select Entity Id ';
			}else if(id == 'parent_credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Select Parent Credit Line Id ';
			}else if(id == 'root_credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Select Root Credit Line Id ';
			}
			
			var table = $("#tableEntityId").DataTable();
			$("#modalEntityId").modal({ backdrop: "static", keyboard: false, show: true });
		
		},
		searchEntityId : function () {
			console.log('searchEntityId');
			
			var search_select_entity = $("#search_select_entity").val() || '';
			if(search_select_entity != ''){
				document.getElementById("btnSearchEntityId").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchEntityId").disabled = true;
				
				configData = {};
				configData.entity = search_select_entity;
				var table = $('#tableEntityId').DataTable();
				document.getElementById("dataTableEntityId").innerHTML = '';
				table.clear().draw();
				table.destroy();
			
				$.ajax({
					url: '/rdt/counterpartyweb/getdatalist',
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
							strHtml += "<tr ondblclick='management.selectRoleEntityId(" + obj + ")'>";
							strHtml += '<td>'+option.entity_id+'</td>';
							strHtml += '<td>'+option.counterparty_id+'</td>';
							strHtml += '<td>'+option.display_name+'</td>';
							strHtml += '</tr>'
						});
						document.getElementById("dataTableEntityId").innerHTML= strHtml;
						
						setTimeout(function() { management.updateTableEntityId(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableEntityId").innerHTML= '';
						setTimeout(function() { management.updateTableEntityId(); }, 300);
						toastr.error("Search Data Error");
					}
				});
				
				
			}
			
		},
		selectRoleEntityId : function (obj) {
			document.getElementById(obj.id).value = obj.entity_id;
			document.getElementById("counterparty_name").value = obj.display_name;
			setTimeout(function() { $("#modalEntityId").modal("hide"); }, 100);	
		},
		
		
		updateTableEntityId: function() {		
			$("#tableEntityId").DataTable();	
			document.getElementById("btnSearchEntityId").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchEntityId").disabled = false;	
		},	
		
		/*######################################################*/
		selectCreditLine: function (id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_creditLine").val('');
			document.getElementById("dataTableCreditLine").innerHTML= '';
			document.getElementById("btnSearchCreditLine").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditLine").disabled = false;
			var table = $("#tableCreditLine").DataTable();
			
			if(id == 'parent_credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Parent Credit Line ID ';
			}else if(id == 'root_credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Root Credit Line Id';
			}
			
			$("#modalCreditLine").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchCreditLine : function () {
			var search_select_creditLine = $("#search_select_creditLine").val() || '';
			if(search_select_creditLine != ''){
				document.getElementById("btnSearchCreditLine").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditLine").disabled = true;
				
				configData = {};
				configData.creditLine = search_select_creditLine;
				
				var table = $('#tableCreditLine').DataTable();
				document.getElementById("dataTableCreditLine").innerHTML = '';
				table.clear().draw();
				table.destroy();
			
				$.ajax({
					url: '/rdt/maintenance/crd/creditline/getdatalist',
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
							strHtml += "<tr ondblclick='management.selectRoleCreditLine(" + obj + ")'>";
							strHtml += '<td>'+option.credit_line_id+'</td>';
							strHtml += '<td>'+option.parent_credit_line_id+'</td>';
							strHtml += '<td>'+option.root_credit_line_id+'</td>';
							strHtml += '<td>'+option.level_number+'</td>';
						
							strHtml += '</tr>'
						});
						document.getElementById("dataTableCreditLine").innerHTML= strHtml;
						setTimeout(function() { management.updateTableCreditLine(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditLine").innerHTML= '';
						setTimeout(function() { management.updateTableCreditLine(); }, 300);
						toastr.error("Search Data Error");
					}
				});
				
			}
			
		},
		selectRoleCreditLine : function (obj) {
			document.getElementById(obj.id).value = obj.credit_line_id;
			setTimeout(function() { $("#modalCreditLine").modal("hide"); }, 100);	
		},
		updateTableCreditLine: function() {	
			$("#tableCreditLine").DataTable();
			document.getElementById("btnSearchCreditLine").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditLine").disabled = false;	
		},
		
		/*######################################################*/
		selectApplication: function (id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_Application").val('');
			document.getElementById("dataTableApplication").innerHTML= '';
			document.getElementById("btnSearchApplication").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchApplication").disabled = false;
			var table = $("#tableApplication").DataTable();
		
			$("#modalApplication").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchApplication : function () {
			var search_select_Application = $("#search_select_Application").val() || '';
			if(search_select_Application != ''){
				document.getElementById("btnSearchApplication").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchApplication").disabled = true;
				
				configData = {};
				configData.data = search_select_Application;
				
				var table = $('#tableApplication').DataTable();
				document.getElementById("dataTableApplication").innerHTML = '';
				table.clear().draw();
				table.destroy();
			
				$.ajax({
					url: '/rdt/maintenance/crd/application/getdatalist',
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
							strHtml += "<tr ondblclick='management.selectRoleApplication(" + obj + ")'>";
							strHtml += '<td>'+option.application_id+'</td>';
							strHtml += '<td>'+option.currency+'</td>';
			
						
							strHtml += '</tr>'
						});
						document.getElementById("dataTableApplication").innerHTML= strHtml;
						setTimeout(function() { management.updateTableApplication(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableApplication").innerHTML= '';
						setTimeout(function() { management.updateTableApplication(); }, 300);
						toastr.error("Search Data Error");
					}
				});
				
			}
			
		},
		selectRoleApplication : function (obj) {
			document.getElementById(obj.id).value = obj.application_id;
			setTimeout(function() { $("#modalApplication").modal("hide"); }, 100);	
		},
		updateTableApplication: function() {	
			$("#tableApplication").DataTable();
			document.getElementById("btnSearchApplication").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchApplication").disabled = false;	
		},
		
	};

}();
jQuery(document).ready(function() {


});
