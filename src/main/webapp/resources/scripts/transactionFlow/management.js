var selectRemove = [];
var indexRelatedLoanorInvestment =null;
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
				html += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
			});
		}
		return html;
	}

	function loadClassification(ds, callback) {
		_showLoading();
		$.ajax({
			url: '/rdt/maintenance/crd/transactionflow/getList?ds=' + (ds || ''),
			type: 'GET',
			contentType: 'application/json',
			dataType: 'json',
			crossDomain: true,
			success: function(res) {
				classification = Object.assign(classification || {}, res || {});
				callback(res);
				_hideLoading();
			},
			error: function(xhr) {
				toastr.error(xhr.responseText || 'Load data failed');
				_hideLoading();
			}
		});
	}

	function reloadSelect2($el, data, value) {
		if (!$el || !$el.length) return;
		if ($el.hasClass('select2-hidden-accessible')) {
			$el.select2('destroy');
		}
		$el.html(buildOption(data));
		$el.select2({ width: '100%', dropdownParent: $('#editModal').length ? $('#editModal') : $('body') });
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
		if (!matched) {
			$el.append('<option value="' + strValue + '">' + strValue + '</option>');
			$el.val(strValue).trigger('change');
		}
	}

	return {
		getListTransactionFlow: function(ds, done) {
			var c1 = $("#movement_type").val() || "";
			var c2 = $("#transaction_purpose").val() || "";
			var c3 = $("#currency").val() || "";
			var c4 = $("#from_or_to_transaction_type").val() || "";
			var c5 = $("#country_of_beneficiary_or_sender").val() || "";
			var c6 = $("#relationship_with_beneficiary_or_sender").val() || "";
			loadClassification(ds, function(res) {
				reloadSelect2($("#movement_type"), res.rdt042 || [], c1);
				reloadSelect2($("#transaction_purpose"), res.rdt060 || [], c2);
				reloadSelect2($("#currency"), res.rdt020 || [], c3);
				reloadSelect2($("#from_or_to_transaction_type"), res.rdt032 || [], c4);
				reloadSelect2($("#country_of_beneficiary_or_sender"), res.rdt015 || [], c5);
				reloadSelect2($("#relationship_with_beneficiary_or_sender"), res.rdt051 || [], c6);
				if (typeof done === 'function') done(res);
			});
		},
		getListRelatedLoanorInvestment: function(ds, done) {
			var c1 = $("#RelatedLoanorInvestment_investment_type").val() || "";
			var c2 = $("#RelatedLoanorInvestment_financial_market_instrument_type").val() || "";
			var c3 = $("#RelatedLoanorInvestment_term_range").val() || "";
			var c4 = $("#RelatedLoanorInvestment_interest_rate_type").val() || "";
			var c5 = $("#RelatedLoanorInvestment_loan_declaration_type").val() || "";
			var c6 = $("#RelatedLoanorInvestment_repayment_due_indicator").val() || "";
			loadClassification(ds, function(res) {
				reloadSelect2($("#RelatedLoanorInvestment_investment_type"), res.rdt038 || [], c1);
				reloadSelect2($("#RelatedLoanorInvestment_financial_market_instrument_type"), res.rdt030 || [], c2);
				reloadSelect2($("#RelatedLoanorInvestment_term_range"), res.rdt057 || [], c3);
				reloadSelect2($("#RelatedLoanorInvestment_interest_rate_type"), res.rdt037 || [], c4);
				reloadSelect2($("#RelatedLoanorInvestment_loan_declaration_type"), res.rdt041 || [], c5);
				reloadSelect2($("#RelatedLoanorInvestment_repayment_due_indicator"), res.rdt053 || [], c6);
				if (typeof done === 'function') done(res);
			});
		},
		getListBOTReferenceDocument: function(ds, done) {
			var c = $("#BOTReferenceDocument_bot_document_type").val() || "";
			loadClassification(ds, function(res) {
				reloadSelect2($("#BOTReferenceDocument_bot_document_type"), res.rdt009 || [], c);
				if (typeof done === 'function') done(res);
			});
		},
		getListRelatedDepositAccount: function(ds, done) {
			var c = $("#RelatedDepositAccount_deposit_fi_code").val() || "";
			loadClassification(ds, function(res) {
				reloadSelect2($("#RelatedDepositAccount_deposit_fi_code"), res.rdt031 || [], c);
				if (typeof done === 'function') done(res);
			});
		},
		add: function() {
			configData.mode = "add"
			mode = 'add'; 
			
			transactionFlow = {};
			finaltransactionFlow = {};
			
			listRelatedLoanorInvestment = [];
			listBOTReferenceDocument = [];
			listRelatedDepositAccount = [];
			
			document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';
			
			document.getElementById("modaltitle").innerHTML = 'Add New Transaction Flow';
			
			
			$("#dataTableAddRelatedLoanorInvestment").css("display", "none");
			$("#dataTableAddBOTReferenceDocument").css("display", "none");
			$("#dataTableAddRelatedDepositAccount").css("display", "none");

			
			rdt042 = classification.rdt042;
			rdt060 = classification.rdt060;
			rdt020 = classification.rdt020;
			rdt032 = classification.rdt032;
			rdt015 = classification.rdt015;
			rdt051 = classification.rdt051;
			rdt038 = classification.rdt038;
			rdt030 = classification.rdt030;
			rdt057 = classification.rdt057;
			rdt037 = classification.rdt037;
			rdt041 = classification.rdt041;
			rdt053 = classification.rdt053;
			rdt009 = classification.rdt009;
			rdt031 = classification.rdt031;

			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj => {str042 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str060 = '<option value="">--Select Option--</option>';
			rdt060.forEach(obj => {str060 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str032 = '<option value="">--Select Option--</option>';
			rdt032.forEach(obj => {str032 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => {str015 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str051 = '<option value="">--Select Option--</option>';
			rdt051.forEach(obj => {str051 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str038 = '<option value="">--Select Option--</option>';
			rdt038.forEach(obj => {str038 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str030 = '<option value="">--Select Option--</option>';
			rdt030.forEach(obj => {str030 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str057 = '<option value="">--Select Option--</option>';
			rdt057.forEach(obj => {str057 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str037 = '<option value="">--Select Option--</option>';
			rdt037.forEach(obj => {str037 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str041 = '<option value="">--Select Option--</option>';
			rdt041.forEach(obj => {str041 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj => {str042 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str053 = '<option value="">--Select Option--</option>';
			rdt053.forEach(obj => {str053 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str009 = '<option value="">--Select Option--</option>';
			rdt009.forEach(obj => {str009 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str031 = '<option value="">--Select Option--</option>';
			rdt031.forEach(obj => {str031 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			document.getElementById("movement_type").innerHTML= str042; $('#movement_type').select2();
			document.getElementById("transaction_purpose").innerHTML= str060; $('#transaction_purpose').select2();
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			document.getElementById("from_or_to_transaction_type").innerHTML= str032; $('#from_or_to_transaction_type').select2();
			document.getElementById("country_of_beneficiary_or_sender").innerHTML= str015; $('#country_of_beneficiary_or_sender').select2();
			document.getElementById("relationship_with_beneficiary_or_sender").innerHTML= str051; $('#relationship_with_beneficiary_or_sender').select2();
			
			$('#reservationdate').datetimepicker({
				format: 'DD/MM/YYYY',
				
			});
	
	
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#transaction_id").val(''); $( "#transaction_id" ).removeClass("is-invalid");
			$("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid");
			$("#movement_type").val('').change(); $( "#form-group_movement_type .select2" ).removeClass("is-invalid");
			$("#transaction_purpose").val('').change(); 
			$("#other_transaction_purpose_description").val(''); 
			$("#installment_number").val(''); 
			$("#currency").val('').change(); 
			$("#transaction_amount_in_original_currency").val(''); 
			$("#from_or_to_transaction_type").val('').change(); 
			$("#beneficiary_or_sender_name").val(''); 
			$("#country_of_beneficiary_or_sender").val('').change(); 
			$("#relationship_with_beneficiary_or_sender").val('').change(); 
			$("#underlying_owner_name").val(''); 
			
	
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			configData.mode = "edit"
            mode = m;			
			
			document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';
			
			$("#dataTableAddRelatedLoanorInvestment").css("display", "none");
			$("#dataTableGuaranteeOrEndorsementAmount_guarantee_and_endorsement_type").css("display", "none");
			$("#dataTableAddRelatedDepositAccount").css("display", "none");

			document.getElementById("modaltitle").innerHTML = 'Edit Transaction Flow';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Transaction Flow';
			}
			
			rdt042 = classification.rdt042;
			rdt060 = classification.rdt060;
			rdt020 = classification.rdt020;
			rdt032 = classification.rdt032;
			rdt015 = classification.rdt015;
			rdt051 = classification.rdt051;
			rdt038 = classification.rdt038;
			rdt030 = classification.rdt030;
			rdt057 = classification.rdt057;
			rdt037 = classification.rdt037;
			rdt041 = classification.rdt041;
			rdt053 = classification.rdt053;
			rdt009 = classification.rdt009;
			rdt031 = classification.rdt031;

			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj => {str042 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str060 = '<option value="">--Select Option--</option>';
			rdt060.forEach(obj => {str060 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str032 = '<option value="">--Select Option--</option>';
			rdt032.forEach(obj => {str032 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => {str015 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str051 = '<option value="">--Select Option--</option>';
			rdt051.forEach(obj => {str051 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str038 = '<option value="">--Select Option--</option>';
			rdt038.forEach(obj => {str038 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str030 = '<option value="">--Select Option--</option>';
			rdt030.forEach(obj => {str030 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str057 = '<option value="">--Select Option--</option>';
			rdt057.forEach(obj => {str057 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str037 = '<option value="">--Select Option--</option>';
			rdt037.forEach(obj => {str037 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str041 = '<option value="">--Select Option--</option>';
			rdt041.forEach(obj => {str041 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj => {str042 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str053 = '<option value="">--Select Option--</option>';
			rdt053.forEach(obj => {str053 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str009 = '<option value="">--Select Option--</option>';
			rdt009.forEach(obj => {str009 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			str031 = '<option value="">--Select Option--</option>';
			rdt031.forEach(obj => {str031 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			document.getElementById("movement_type").innerHTML= str042; $('#movement_type').select2();
			document.getElementById("transaction_purpose").innerHTML= str060; $('#transaction_purpose').select2();
			document.getElementById("currency").innerHTML= str020; $('#currency').select2();
			document.getElementById("from_or_to_transaction_type").innerHTML= str032; $('#from_or_to_transaction_type').select2();
			document.getElementById("country_of_beneficiary_or_sender").innerHTML= str015; $('#country_of_beneficiary_or_sender').select2();
			document.getElementById("relationship_with_beneficiary_or_sender").innerHTML= str051; $('#relationship_with_beneficiary_or_sender').select2();
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
	
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#transaction_id").val(''); $( "#transaction_id" ).removeClass("is-invalid");
			$("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid");
			$("#movement_type").val('').change(); $( "#form-group_movement_type .select2" ).removeClass("is-invalid");
			$("#transaction_purpose").val('').change(); 
			$("#other_transaction_purpose_description").val(''); 
			$("#installment_number").val(''); 
			$("#currency").val('').change(); 
			$("#transaction_amount_in_original_currency").val(''); 
			$("#from_or_to_transaction_type").val('').change(); 
			$("#beneficiary_or_sender_name").val(''); 
			$("#country_of_beneficiary_or_sender").val('').change(); 
			$("#relationship_with_beneficiary_or_sender").val('').change(); 
			$("#underlying_owner_name").val(''); 
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(transactionFlow);
			console.log("data : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/transactionflow/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
					transactionFlow = res.transactionFlow;
					finaltransactionFlow = res.finaltransactionFlow;

					$("#data_date").val(transactionFlow.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#transaction_id").val(transactionFlow.transaction_id); $( "#transaction_id" ).removeClass("is-invalid");
					$("#account_id").val(transactionFlow.account_id); $( "#account_id" ).removeClass("is-invalid");
					$("#movement_type").val(transactionFlow.movement_type).change(); $( "#form-group_movement_type .select2" ).removeClass("is-invalid");
					$("#transaction_purpose").val(transactionFlow.transaction_purpose).change(); 
					$("#other_transaction_purpose_description").val(transactionFlow.other_transaction_purpose_description); 
					$("#installment_number").val(transactionFlow.installment_number); 
					$("#currency").val(transactionFlow.currency).change(); 
					$("#transaction_amount_in_original_currency").val(transactionFlow.transaction_amount_in_original_currency); 
					$("#from_or_to_transaction_type").val(transactionFlow.from_or_to_transaction_type).change(); 
					$("#beneficiary_or_sender_name").val(transactionFlow.beneficiary_or_sender_name); 
					$("#country_of_beneficiary_or_sender").val(transactionFlow.country_of_beneficiary_or_sender).change(); 
					$("#relationship_with_beneficiary_or_sender").val(transactionFlow.relationship_with_beneficiary_or_sender).change(); 
					$("#underlying_owner_name").val(transactionFlow.underlying_owner_name); 
					$("#dept_code").val(transactionFlow.dept_code); 
					if(mode != 'copy'){
						listRelatedLoanorInvestment = res.listRelatedLoanorInvestment;
						listBOTReferenceDocument = res.listBOTReferenceDocument;
						listRelatedDepositAccount = res.listRelatedDepositAccount;
					
						if (listRelatedLoanorInvestment.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listRelatedLoanorInvestment.length; i++) {
								
								var investment_type = listRelatedLoanorInvestment[i].investment_type;
								var investment_type_obj = rdt038.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].investment_type);
								if (investment_type_obj) {
									investment_type = investment_type_obj.cls_code + " - " + investment_type_obj.description;
								} 
								
								var financial_market_instrument_type = listRelatedLoanorInvestment[i].financial_market_instrument_type;
								var financial_market_instrument_type_obj = rdt030.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].financial_market_instrument_type);
								if (financial_market_instrument_type_obj) {
									financial_market_instrument_type = financial_market_instrument_type_obj.cls_code + " - " + financial_market_instrument_type_obj.description;
								} 
								
								var term_range = listRelatedLoanorInvestment[i].term_range;
								var term_range_obj = rdt057.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].term_range);
								if (term_range_obj) {
									term_range = term_range_obj.cls_code + " - " + term_range_obj.description;
								} 
								
								var interest_rate_type = listRelatedLoanorInvestment[i].interest_rate_type;
								var interest_rate_type_obj = rdt037.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].interest_rate_type);
								if (interest_rate_type_obj) {
									interest_rate_type = interest_rate_type_obj.cls_code + " - " + interest_rate_type_obj.description;
								} 
								
								var loan_declaration_type = listRelatedLoanorInvestment[i].loan_declaration_type;
								var lloan_declaration_type_obj = rdt041.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].loan_declaration_type);
								if (lloan_declaration_type_obj) {
									loan_declaration_type = lloan_declaration_type_obj.cls_code + " - " + lloan_declaration_type_obj.description;
								} 
								
								var repayment_due_indicator = listRelatedLoanorInvestment[i].repayment_due_indicator;
								var repayment_due_indicator_obj = rdt053.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].repayment_due_indicator);
								if (repayment_due_indicator_obj) {
									repayment_due_indicator = repayment_due_indicator_obj.cls_code + " - " + repayment_due_indicator_obj.description;
								} 
								strHtml += '<tr id="rowRelatedLoanorInvestment_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectRelatedLoanorInvestment" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelatedLoanorInvestment('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].data_date + '</td>';
								strHtml += '<td>' + investment_type + '</td>';
								strHtml += '<td>' + financial_market_instrument_type + '</td>';
								strHtml += '<td>' + term_range + '</td>';
								strHtml += '<td>' + interest_rate_type + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate_margin + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].first_installment_date + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].first_disbursement_date + '</td>';
								strHtml += '<td>' + listRelatedLoanorInvestment[i].maturity_date + '</td>';
								strHtml += '<td>' + loan_declaration_type + '</td>';
								strHtml += '<td>' + repayment_due_indicator + '</td>';
								
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = "";
							document.getElementById("dataTableEditRelatedLoanorInvestment").style.display = "";
						}
						
						if (listBOTReferenceDocument.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listBOTReferenceDocument.length; i++) {
								
								var bot_document_type = listBOTReferenceDocument[i].bot_document_type;
								var bot_document_type_obj = rdt009.find(eml => eml.cls_code == listBOTReferenceDocument[i].bot_document_type);
								if (bot_document_type_obj) {
									bot_document_type = bot_document_type_obj.cls_code + " - " + bot_document_type_obj.description;
								} 
				
								strHtml += '<tr id="rowBOTReferenceDocument_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectBOTReferenceDocument" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBOTReferenceDocument('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listBOTReferenceDocument[i].data_date + '</td>';
								strHtml += '<td>' + bot_document_type + '</td>';
								strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_number + '</td>';
								strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_date + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = "";
							document.getElementById("dataTableEditBOTReferenceDocument").style.display = "";
						}
						
						if (listRelatedDepositAccount.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listRelatedDepositAccount.length; i++) {
								var deposit_fi_code = listRelatedDepositAccount[i].deposit_fi_code;
								var deposit_fi_code_obj = rdt031.find(eml => eml.cls_code == listRelatedDepositAccount[i].deposit_fi_code);
								if (deposit_fi_code_obj) {
									deposit_fi_code = deposit_fi_code_obj.cls_code + " - " + deposit_fi_code_obj.description;
								} 
				
								strHtml += '<tr id="rowRelatedDepositAccount_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectRelatedDepositAccount" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelatedDepositAccount('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listRelatedDepositAccount[i].data_date + '</td>';
								strHtml += '<td>' + deposit_fi_code + '</td>';
								strHtml += '<td>' + listRelatedDepositAccount[i].deposit_account_number + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = "";
							document.getElementById("dataTableEditRelatedDepositAccount").style.display = "";
						}
						
						
						
						
					}else{
						delete transactionFlow['OBJID'];
						delete transactionFlow['GRPHID'];
					}
	
			
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
			
			
			
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			transactionFlow = obj;
			delete transactionFlow["GRPHID"];
			
			listRelatedLoanorInvestment = [];
			listBOTReferenceDocument = [];
			listRelatedDepositAccount = [];
				
			management.edit('copy');
			
		},
		submit: function () {
			configData = {};
			configData.data = {}
			configData.mode = mode; 
			configData.data = transactionFlow;
			configData.finaltransactionFlow = finaltransactionFlow;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.transaction_id = $("#transaction_id").val() || '';
			configData.data.account_id = $("#account_id").val() || '';
			configData.data.movement_type = $("#movement_type").val() || '';
			configData.data.transaction_purpose = $("#transaction_purpose").val() || '';
			configData.data.other_transaction_purpose_description = $("#other_transaction_purpose_description").val() || '';
			configData.data.installment_number = $("#installment_number").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.transaction_amount_in_original_currency = $("#transaction_amount_in_original_currency").val() || '';
			configData.data.from_or_to_transaction_type = $("#from_or_to_transaction_type").val() || '';
			configData.data.beneficiary_or_sender_name = $("#beneficiary_or_sender_name").val() || '';
			configData.data.country_of_beneficiary_or_sender = $("#country_of_beneficiary_or_sender").val() || '';
			configData.data.relationship_with_beneficiary_or_sender = $("#relationship_with_beneficiary_or_sender").val() || '';
			configData.data.underlying_owner_name = $("#underlying_owner_name").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
	
			
			for(var obj in listRelatedLoanorInvestment) {
				obj.transaction_id = configData.data.transaction_id;
				obj.dept_code = configData.data.dept_code;
			}
			for(var obj in listBOTReferenceDocument) {
				obj.transaction_id = configData.data.transaction_id;
				obj.dept_code = configData.data.dept_code;
			}
	
			for(var obj in listRelatedDepositAccount) {
				obj.transaction_id = configData.data.transaction_id;
				obj.dept_code = configData.data.dept_code;
			}
			
			configData.listRelatedLoanorInvestment = listRelatedLoanorInvestment;
			configData.listBOTReferenceDocument = listBOTReferenceDocument;
			configData.listRelatedDepositAccount = listRelatedDepositAccount;
			console.log(configData);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.transaction_id == ''){$( "#transaction_id" ).addClass("is-invalid"); }else{$( "#transaction_id" ).removeClass("is-invalid");}
			if(configData.data.account_id == ''){$( "#account_id" ).addClass("is-invalid"); }else{$( "#account_id" ).removeClass("is-invalid");}
			if(configData.data.transaction_amount_in_original_currency == ''){$( "#transaction_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#transaction_amount_in_original_currency" ).removeClass("is-invalid");}


			if(configData.data.movement_type == ''){
				$( "#form-group_movement_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_movement_type .select2-selection--single" ).removeClass("is-invalid");
			}
			if(configData.data.currency == ''){
				$( "#form-group_currency .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_currency .select2-selection--single" ).removeClass("is-invalid");
			}
			
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != '' 
				&& configData.data.transaction_id != ''
			 	&& configData.data.account_id != '' 
				&& configData.data.movement_type != '' 
				&& configData.data.currency != '' 
				&& configData.data.transaction_amount_in_original_currency != '' 
	
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/transactionflow/processing',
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
				
			}else{
				toastr.error('Required Data');
			}
		},
		
		
		
		addRelatedLoanorInvestment : function() {	
			indexRelatedLoanorInvestment = null;
			document.getElementById("RelatedLoanorInvestment_investment_type").innerHTML= str038; $('#RelatedLoanorInvestment_investment_type').select2();
			document.getElementById("RelatedLoanorInvestment_financial_market_instrument_type").innerHTML= str030; $('#RelatedLoanorInvestment_financial_market_instrument_type').select2();
			document.getElementById("RelatedLoanorInvestment_term_range").innerHTML= str057; $('#RelatedLoanorInvestment_term_range').select2();
			document.getElementById("RelatedLoanorInvestment_interest_rate_type").innerHTML= str037; $('#RelatedLoanorInvestment_interest_rate_type').select2();
			document.getElementById("RelatedLoanorInvestment_loan_declaration_type").innerHTML= str041; $('#RelatedLoanorInvestment_loan_declaration_type').select2();
			document.getElementById("RelatedLoanorInvestment_repayment_due_indicator").innerHTML= str053; $('#RelatedLoanorInvestment_repayment_due_indicator').select2();


			var data_date = $("#data_date").val() || '';
			
			$('#reservationdateRelatedLoanorInvestment').datetimepicker({
				format: 'DD/MM/YYYY',
			});
		
			
			$('#reservationdateRelatedLoanorInvestment_first_installment_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateRelatedLoanorInvestment_first_disbursement_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateRelatedLoanorInvestment_maturity_date').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#RelatedLoanorInvestment_data_date").val(data_date);
			$("#RelatedLoanorInvestment_investment_type").val('').change();
			$("#RelatedLoanorInvestment_financial_market_instrument_type").val('').change();
			$("#RelatedLoanorInvestment_term_range").val('').change();
			$("#RelatedLoanorInvestment_interest_rate_type").val('').change();
			$("#RelatedLoanorInvestment_interest_rate").val('');
			$("#RelatedLoanorInvestment_interest_rate_margin").val('');
			$("#RelatedLoanorInvestment_first_installment_date").val('');
			$("#RelatedLoanorInvestment_first_disbursement_date").val('');
			$("#RelatedLoanorInvestment_maturity_date").val('');
			$("#RelatedLoanorInvestment_loan_declaration_type").val('').change();
			$("#RelatedLoanorInvestment_repayment_due_indicator").val('').change();
			
			
			$("#RelatedLoanorInvestment_data_date" ).removeClass("is-invalid");
			
			document.getElementById("RelatedLoanorInvestment_modaltitle").innerHTML= 'Add New Related Loanor Investment';
			
			$("#RelatedLoanorInvestment_editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		confirmRelatedLoanorInvestment: function () {
			var data_date = $("#RelatedLoanorInvestment_data_date").val() || '';
			var investment_type = $("#RelatedLoanorInvestment_investment_type").val() || '';
			var financial_market_instrument_type = $("#RelatedLoanorInvestment_financial_market_instrument_type").val() || '';
			var term_range = $("#RelatedLoanorInvestment_term_range").val() || '';
			var interest_rate_type = $("#RelatedLoanorInvestment_interest_rate_type").val() || '';
			var interest_rate = $("#RelatedLoanorInvestment_interest_rate").val() || '';
			var interest_rate_margin = $("#RelatedLoanorInvestment_interest_rate_margin").val() || '';
			var first_installment_date = $("#RelatedLoanorInvestment_first_installment_date").val() || '';
			var first_disbursement_date = $("#RelatedLoanorInvestment_first_disbursement_date").val() || '';
			var maturity_date = $("#RelatedLoanorInvestment_maturity_date").val() || '';
			var loan_declaration_type = $("#RelatedLoanorInvestment_loan_declaration_type").val() || '';
			var repayment_due_indicator = $("#RelatedLoanorInvestment_repayment_due_indicator").val() || '';
			
			if(data_date == ''){$( "#RelatedLoanorInvestment_data_date" ).addClass("is-invalid"); }else{$( "#RelatedLoanorInvestment_data_date" ).removeClass("is-invalid");}
	
			if(data_date != ''){
				if(indexRelatedLoanorInvestment == null){
					var obj = {
						"data_date":data_date,
						"investment_type":investment_type,
						"financial_market_instrument_type":financial_market_instrument_type,
						"term_range":term_range,
						"interest_rate_type":interest_rate_type,
						"interest_rate":interest_rate,
						"interest_rate_margin":interest_rate_margin,
						"first_installment_date":first_installment_date,
						"first_disbursement_date":first_disbursement_date,
						"maturity_date":maturity_date,
						"loan_declaration_type":loan_declaration_type,
						"repayment_due_indicator":repayment_due_indicator
					};
					listRelatedLoanorInvestment.push(obj);
				}else{
					var obj = listRelatedLoanorInvestment[indexRelatedLoanorInvestment];
					
					obj.data_date = data_date;
					obj.investment_type = investment_type;
					obj.financial_market_instrument_type = financial_market_instrument_type;
					obj.term_range = term_range;
					obj.interest_rate_type = interest_rate_type;
					obj.interest_rate = interest_rate;
					obj.interest_rate_margin = interest_rate_margin;
					obj.first_installment_date = first_installment_date;
					obj.first_disbursement_date = first_disbursement_date;
					obj.maturity_date = maturity_date;
					obj.loan_declaration_type = loan_declaration_type;
					obj.repayment_due_indicator = repayment_due_indicator;
					
			
					listRelatedLoanorInvestment[indexRelatedLoanorInvestment] = obj;
				}
				
				if (listRelatedLoanorInvestment.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listRelatedLoanorInvestment.length; i++) {
						
						var investment_type = listRelatedLoanorInvestment[i].investment_type;
						var investment_type_obj = rdt038.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].investment_type);
						if (investment_type_obj) {
							investment_type = investment_type_obj.cls_code + " - " + investment_type_obj.description;
						} 
						
						var financial_market_instrument_type = listRelatedLoanorInvestment[i].financial_market_instrument_type;
						var financial_market_instrument_type_obj = rdt030.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].financial_market_instrument_type);
						if (financial_market_instrument_type_obj) {
							financial_market_instrument_type = financial_market_instrument_type_obj.cls_code + " - " + financial_market_instrument_type_obj.description;
						} 
						
						var term_range = listRelatedLoanorInvestment[i].term_range;
						var term_range_obj = rdt057.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].term_range);
						if (term_range_obj) {
							term_range = term_range_obj.cls_code + " - " + term_range_obj.description;
						} 
						
						var interest_rate_type = listRelatedLoanorInvestment[i].interest_rate_type;
						var interest_rate_type_obj = rdt037.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].interest_rate_type);
						if (interest_rate_type_obj) {
							interest_rate_type = interest_rate_type_obj.cls_code + " - " + interest_rate_type_obj.description;
						} 
						
						var loan_declaration_type = listRelatedLoanorInvestment[i].loan_declaration_type;
						var lloan_declaration_type_obj = rdt041.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].loan_declaration_type);
						if (lloan_declaration_type_obj) {
							loan_declaration_type = lloan_declaration_type_obj.cls_code + " - " + lloan_declaration_type_obj.description;
						} 
						
						var repayment_due_indicator = listRelatedLoanorInvestment[i].repayment_due_indicator;
						var repayment_due_indicator_obj = rdt053.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].repayment_due_indicator);
						if (repayment_due_indicator_obj) {
							repayment_due_indicator = repayment_due_indicator_obj.cls_code + " - " + repayment_due_indicator_obj.description;
						} 
						strHtml += '<tr id="rowRelatedLoanorInvestment_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectRelatedLoanorInvestment" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelatedLoanorInvestment('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listRelatedLoanorInvestment[i].data_date + '</td>';
						strHtml += '<td>' + investment_type + '</td>';
						strHtml += '<td>' + financial_market_instrument_type + '</td>';
						strHtml += '<td>' + term_range + '</td>';
						strHtml += '<td>' + interest_rate_type + '</td>';
						strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate + '</td>';
						strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate_margin + '</td>';
						strHtml += '<td>' + listRelatedLoanorInvestment[i].first_installment_date + '</td>';
						strHtml += '<td>' + listRelatedLoanorInvestment[i].first_disbursement_date + '</td>';
						strHtml += '<td>' + listRelatedLoanorInvestment[i].maturity_date + '</td>';
						strHtml += '<td>' + loan_declaration_type + '</td>';
						strHtml += '<td>' + repayment_due_indicator + '</td>';
						
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = strHtml;
				}
				management.cancelRelatedLoanorInvestment();
				$("#RelatedLoanorInvestment_editModal").modal("hide");
			}
			
		},
		cancelRelatedLoanorInvestment: function () {
			
			$("#RelatedLoanorInvestment_data_date").val('');
			$("#RelatedLoanorInvestment_investment_type").val('').change();
			$("#RelatedLoanorInvestment_financial_market_instrument_type").val('').change();
			$("#RelatedLoanorInvestment_term_range").val('').change();
			$("#RelatedLoanorInvestment_interest_rate_type").val('').change();
			$("#RelatedLoanorInvestment_interest_rate").val('');
			$("#RelatedLoanorInvestment_interest_rate_margin").val('');
			$("#RelatedLoanorInvestment_first_installment_date").val('');
			$("#RelatedLoanorInvestment_first_disbursement_date").val('');
			$("#RelatedLoanorInvestment_maturity_date").val('');
			$("#RelatedLoanorInvestment_loan_declaration_type").val('').change();
			$("#RelatedLoanorInvestment_repayment_due_indicator").val('').change();
			
			
			$("#RelatedLoanorInvestment_data_date" ).removeClass("is-invalid");
			
			
		},	
		editRelatedLoanorInvestment: function (i) {

			indexRelatedLoanorInvestment = i;
			management.cancelRelatedLoanorInvestment();
			
			document.getElementById("RelatedLoanorInvestment_modaltitle").innerHTML= 'Edit Related Loanor Investment';
			
			document.getElementById("RelatedLoanorInvestment_investment_type").innerHTML= str038; $('#RelatedLoanorInvestment_investment_type').select2();
			document.getElementById("RelatedLoanorInvestment_financial_market_instrument_type").innerHTML= str030; $('#RelatedLoanorInvestment_financial_market_instrument_type').select2();
			document.getElementById("RelatedLoanorInvestment_term_range").innerHTML= str057; $('#RelatedLoanorInvestment_term_range').select2();
			document.getElementById("RelatedLoanorInvestment_interest_rate_type").innerHTML= str037; $('#RelatedLoanorInvestment_interest_rate_type').select2();
			document.getElementById("RelatedLoanorInvestment_loan_declaration_type").innerHTML= str041; $('#RelatedLoanorInvestment_loan_declaration_type').select2();
			document.getElementById("RelatedLoanorInvestment_repayment_due_indicator").innerHTML= str053; $('#RelatedLoanorInvestment_repayment_due_indicator').select2();
			
			$('#reservationdateRelatedLoanorInvestment').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateRelatedLoanorInvestment_first_installment_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateRelatedLoanorInvestment_first_disbursement_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateRelatedLoanorInvestment_maturity_date').datetimepicker({format: 'DD/MM/YYYY',});
			

			var objRelatedLoanorInvestment = listRelatedLoanorInvestment[i];
			$("#RelatedLoanorInvestment_data_date").val(objRelatedLoanorInvestment.data_date);
			$("#RelatedLoanorInvestment_investment_type").val(objRelatedLoanorInvestment.investment_type).change();
			$("#RelatedLoanorInvestment_financial_market_instrument_type").val(objRelatedLoanorInvestment.financial_market_instrument_type).change();
			$("#RelatedLoanorInvestment_term_range").val(objRelatedLoanorInvestment.term_range).change();
			$("#RelatedLoanorInvestment_interest_rate_type").val(objRelatedLoanorInvestment.interest_rate_type).change();
			$("#RelatedLoanorInvestment_interest_rate").val(objRelatedLoanorInvestment.interest_rate);
			$("#RelatedLoanorInvestment_interest_rate_margin").val(objRelatedLoanorInvestment.interest_rate_margin);
			$("#RelatedLoanorInvestment_first_installment_date").val(objRelatedLoanorInvestment.first_installment_date);
			$("#RelatedLoanorInvestment_first_disbursement_date").val(objRelatedLoanorInvestment.first_disbursement_date);
			$("#RelatedLoanorInvestment_maturity_date").val(objRelatedLoanorInvestment.maturity_date);
			$("#RelatedLoanorInvestment_loan_declaration_type").val(objRelatedLoanorInvestment.loan_declaration_type).change();
			$("#RelatedLoanorInvestment_repayment_due_indicator").val(objRelatedLoanorInvestment.repayment_due_indicator).change();
			
			$("#RelatedLoanorInvestment_editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		
		deleteRelatedLoanorInvestment: function () {
			var deleteRow = [];
			$('input[name="selectRelatedLoanorInvestment"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			
			deleteRow.forEach(function(toRemoveIndex){
			    listRelatedLoanorInvestment.splice(toRemoveIndex,1);
			});
			if (listRelatedLoanorInvestment.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listRelatedLoanorInvestment.length; i++) {
						
					var investment_type = listRelatedLoanorInvestment[i].investment_type;
					var investment_type_obj = rdt038.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].investment_type);
					if (investment_type_obj) {
						investment_type = investment_type_obj.cls_code + " - " + investment_type_obj.description;
					} 
					
					var financial_market_instrument_type = listRelatedLoanorInvestment[i].financial_market_instrument_type;
					var financial_market_instrument_type_obj = rdt030.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].financial_market_instrument_type);
					if (financial_market_instrument_type_obj) {
						financial_market_instrument_type = financial_market_instrument_type_obj.cls_code + " - " + financial_market_instrument_type_obj.description;
					} 
					
					var term_range = listRelatedLoanorInvestment[i].term_range;
					var term_range_obj = rdt057.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].term_range);
					if (term_range_obj) {
						term_range = term_range_obj.cls_code + " - " + term_range_obj.description;
					} 
					
					var interest_rate_type = listRelatedLoanorInvestment[i].interest_rate_type;
					var interest_rate_type_obj = rdt037.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].interest_rate_type);
					if (interest_rate_type_obj) {
						interest_rate_type = interest_rate_type_obj.cls_code + " - " + interest_rate_type_obj.description;
					} 
					
					var loan_declaration_type = listRelatedLoanorInvestment[i].loan_declaration_type;
					var lloan_declaration_type_obj = rdt041.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].loan_declaration_type);
					if (lloan_declaration_type_obj) {
						loan_declaration_type = lloan_declaration_type_obj.cls_code + " - " + lloan_declaration_type_obj.description;
					} 
					
					var repayment_due_indicator = listRelatedLoanorInvestment[i].repayment_due_indicator;
					var repayment_due_indicator_obj = rdt053.find(eml => eml.cls_code == listRelatedLoanorInvestment[i].repayment_due_indicator);
					if (repayment_due_indicator_obj) {
						repayment_due_indicator = repayment_due_indicator_obj.cls_code + " - " + repayment_due_indicator_obj.description;
					} 
					strHtml += '<tr id="rowRelatedLoanorInvestment_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectRelatedLoanorInvestment" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelatedLoanorInvestment('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listRelatedLoanorInvestment[i].data_date + '</td>';
					strHtml += '<td>' + investment_type + '</td>';
					strHtml += '<td>' + financial_market_instrument_type + '</td>';
					strHtml += '<td>' + term_range + '</td>';
					strHtml += '<td>' + interest_rate_type + '</td>';
					strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate + '</td>';
					strHtml += '<td>' + listRelatedLoanorInvestment[i].interest_rate_margin + '</td>';
					strHtml += '<td>' + listRelatedLoanorInvestment[i].first_installment_date + '</td>';
					strHtml += '<td>' + listRelatedLoanorInvestment[i].first_disbursement_date + '</td>';
					strHtml += '<td>' + listRelatedLoanorInvestment[i].maturity_date + '</td>';
					strHtml += '<td>' + loan_declaration_type + '</td>';
					strHtml += '<td>' + repayment_due_indicator + '</td>';
					
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			}	
		},
		
		//###########################################################
		addBOTReferenceDocument : function() {	
			document.getElementById("BOTReferenceDocument_bot_document_type").innerHTML= str009; $('#BOTReferenceDocument_bot_document_type').select2();

			var data_date = $("#data_date").val() || '';
			
			$('#reservationdateBOTReferenceDocument').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateBOTReferenceDocument_bot_document_date').datetimepicker({format: 'DD/MM/YYYY',});
			$("#BOTReferenceDocument_data_date").val(data_date);
			$("#BOTReferenceDocument_bot_document_type").val('').change();
			$("#BOTReferenceDocument_bot_document_number").val('');
			$("#BOTReferenceDocument_bot_document_date").val('');
			
			$("#BOTReferenceDocument_data_date" ).removeClass("is-invalid");
			$("#form-group_BOTReferenceDocument_bot_document_type  .select2-selection--single" ).removeClass("is-invalid");
			$("#BOTReferenceDocument_bot_document_number").removeClass("is-invalid");
			$("#BOTReferenceDocument_bot_document_date").removeClass("is-invalid");
			
			$("#dataTableAddBOTReferenceDocument").css("display", "");
		},
		confirmBOTReferenceDocument: function () {
			var data_date = $("#BOTReferenceDocument_data_date").val() || '';
			var bot_document_type = $("#BOTReferenceDocument_bot_document_type").val() || '';
			var bot_document_number = $("#BOTReferenceDocument_bot_document_number").val() || '';
			var bot_document_date = $("#BOTReferenceDocument_bot_document_date").val() || '';
			
			if(data_date == ''){$( "#BOTReferenceDocument_data_date" ).addClass("is-invalid"); }else{$( "#BOTReferenceDocument_data_date" ).removeClass("is-invalid");}
			if(bot_document_type == ''){$("#form-group_BOTReferenceDocument_bot_document_type .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_BOTReferenceDocument_bot_document_type  .select2-selection--single" ).removeClass("is-invalid");}
			if(bot_document_number == ''){$( "#BOTReferenceDocument_bot_document_number" ).addClass("is-invalid"); }else{$( "#BOTReferenceDocument_bot_document_number" ).removeClass("is-invalid");}

			if(data_date != '' && bot_document_type != '' && bot_document_number != ''){
				var obj = {
					"data_date":data_date,
					"bot_document_type":bot_document_type,
					"bot_document_number":bot_document_number,
					"bot_document_date":bot_document_date
				};
				listBOTReferenceDocument.push(obj);
				if (listBOTReferenceDocument.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listBOTReferenceDocument.length; i++) {
						
						var bot_document_type = listBOTReferenceDocument[i].bot_document_type;
						var bot_document_type_obj = rdt009.find(eml => eml.cls_code == listBOTReferenceDocument[i].bot_document_type);
						if (bot_document_type_obj) {
							bot_document_type = bot_document_type_obj.cls_code + " - " + bot_document_type_obj.description;
						} 
		
						strHtml += '<tr id="rowBOTReferenceDocument_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectBOTReferenceDocument" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBOTReferenceDocument('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listBOTReferenceDocument[i].data_date + '</td>';
						strHtml += '<td>' + bot_document_type + '</td>';
						strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_number + '</td>';
						strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_date + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = strHtml;
				}
				management.cancelBOTReferenceDocument();
			}
			
		},
		cancelBOTReferenceDocument: function () {
		
			$("#BOTReferenceDocument_data_date").val('');
			$("#BOTReferenceDocument_bot_document_type").val('').change();
			$("#BOTReferenceDocument_bot_document_number").val('');
			$("#BOTReferenceDocument_bot_document_date").val('');
			
			$("#BOTReferenceDocument_data_date" ).removeClass("is-invalid");
			$("#form-group_BOTReferenceDocument_bot_document_type  .select2-selection--single" ).removeClass("is-invalid");
			$("#BOTReferenceDocument_bot_document_number").removeClass("is-invalid");
			$("#BOTReferenceDocument_bot_document_date").removeClass("is-invalid");
			
			$("#dataTableAddBOTReferenceDocument").css("display", "none");		
		},	
		editBOTReferenceDocument: function (i) {

			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditBOTReferenceDocument('+i+')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" onclick="management.confirmEditBOTReferenceDocument('+i+')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" id="reservationdateBOTReferenceDocument_'+i+'" data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateBOTReferenceDocument_'+i+'" ';
			strHtml += 'id="BOTReferenceDocument_data_date_'+i+'" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateBOTReferenceDocument_'+i+'" ';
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
			strHtml += 'id="form-group_BOTReferenceDocument_bot_document_type_'+i+'"> ';
			strHtml += '<select id="BOTReferenceDocument_bot_document_type_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="BOTReferenceDocument_bot_document_number_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" id="reservationdateBOTReferenceDocument_bot_document_date_'+i+'" data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateBOTReferenceDocument_bot_document_date_'+i+'" ';
			strHtml += 'id="BOTReferenceDocument_bot_document_date_'+i+'" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateBOTReferenceDocument_bot_document_date_'+i+'" ';
			strHtml += 'data-toggle="datetimepicker"> ';
			strHtml += '<div class="input-group-text"> ';
			strHtml += '<i class="fa fa-calendar"></i> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</td> ';			
			strHtml += '</tr> ';
			
			document.getElementById("rowBOTReferenceDocument_"+i).innerHTML = strHtml;
			$('#reservationdateBOTReferenceDocument_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateBOTReferenceDocument_bot_document_date_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			document.getElementById("BOTReferenceDocument_bot_document_type_"+i).innerHTML= str009;
			var objBOTReferenceDocument = listBOTReferenceDocument[i];
			$("#BOTReferenceDocument_data_date_"+i).val(objBOTReferenceDocument.data_date);
			$("#BOTReferenceDocument_bot_document_type_"+i).val(objBOTReferenceDocument.bot_document_type).change();
			$("#BOTReferenceDocument_bot_document_number_"+i).val(objBOTReferenceDocument.bot_document_number);
			$("#BOTReferenceDocument_bot_document_date_"+i).val(objBOTReferenceDocument.bot_document_date);
			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditBOTReferenceDocument: function (i) {
			var data_date = $("#BOTReferenceDocument_data_date_"+i).val() || '';
			var bot_document_type = $("#BOTReferenceDocument_bot_document_type_"+i).val() || '';
			var bot_document_number = $("#BOTReferenceDocument_bot_document_number_"+i).val() || '';
			var bot_document_date = $("#BOTReferenceDocument_bot_document_date_"+i).val() || '';
		
			
			if(data_date == ''){$( "#BOTReferenceDocument_data_date_"+i ).addClass("is-invalid"); }else{$( "#BOTReferenceDocument_data_date_"+i ).removeClass("is-invalid");}
			if(bot_document_type == ''){$("#form-group_BOTReferenceDocument_bot_document_type_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( ".form-group_BOTReferenceDocument_bot_document_type_"+i+"  .select2-selection--single" ).removeClass("is-invalid");}
			if(bot_document_number == ''){$( "#BOTReferenceDocument_bot_document_number_"+i ).addClass("is-invalid"); }else{$( "#BOTReferenceDocument_bot_document_number_"+i ).removeClass("is-invalid");}

			if(data_date != '' && bot_document_type != '' && bot_document_number != ''){
				var obj = listBOTReferenceDocument[i];
			
				obj.data_date = data_date,
				obj.bot_document_type = bot_document_type,
				obj.bot_document_number = bot_document_number,
				obj.bot_document_date = bot_document_date,
				listBOTReferenceDocument[i] = obj;

				var strHtml = '';
			
				var bot_document_type = listBOTReferenceDocument[i].bot_document_type;
				var bot_document_type_obj = rdt009.find(eml => eml.cls_code == listBOTReferenceDocument[i].bot_document_type);
				if (bot_document_type_obj) {
					bot_document_type = bot_document_type_obj.cls_code + " - " + bot_document_type_obj.description;
				} 

				strHtml += '<tr id="rowBOTReferenceDocument_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectBOTReferenceDocument" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBOTReferenceDocument('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listBOTReferenceDocument[i].data_date + '</td>';
				strHtml += '<td>' + bot_document_type + '</td>';
				strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_number + '</td>';
				strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_date + '</td>';
				strHtml += "</tr>";			
				document.getElementById("rowBOTReferenceDocument_"+i).innerHTML = strHtml;
			}
			
		},
		deleteBOTReferenceDocument: function () {
			var deleteRow = [];
			$('input[name="selectBOTReferenceDocument"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
		
			deleteRow.sort();
			deleteRow.reverse();
			
			deleteRow.forEach(function(toRemoveIndex){
			    listBOTReferenceDocument.splice(toRemoveIndex,1);
			});
			if (listBOTReferenceDocument.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listBOTReferenceDocument.length; i++) {
			
					var bot_document_type = listBOTReferenceDocument[i].bot_document_type;
					var bot_document_type_obj = rdt009.find(eml => eml.cls_code == listBOTReferenceDocument[i].bot_document_type);
					if (bot_document_type_obj) {
						bot_document_type = bot_document_type_obj.cls_code + " - " + bot_document_type_obj.description;
					} 
	
					strHtml += '<tr id="rowBOTReferenceDocument_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectBOTReferenceDocument" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBOTReferenceDocument('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listBOTReferenceDocument[i].data_date + '</td>';
					strHtml += '<td>' + bot_document_type + '</td>';
					strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_number + '</td>';
					strHtml += '<td>' + listBOTReferenceDocument[i].bot_document_date + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			}	
		},
		


		//###########################################################
		addRelatedDepositAccount : function() {	
			console.log("addRelatedDepositAccount");
			document.getElementById("RelatedDepositAccount_deposit_fi_code").innerHTML= str031; $('#RelatedDepositAccount_deposit_fi_code').select2();

			var data_date = $("#data_date").val() || '';
			
			$('#reservationdateRelatedDepositAccount').datetimepicker({format: 'DD/MM/YYYY',});
			$("#RelatedDepositAccount_data_date").val(data_date);
			$("#RelatedDepositAccount_deposit_fi_code").val('').change();
			$("#RelatedDepositAccount_deposit_account_number").val('');
		
			
			$("#RelatedDepositAccount_data_date" ).removeClass("is-invalid");
			$( "#form-group_RelatedDepositAccount_deposit_fi_code  .select2-selection--single" ).removeClass("is-invalid");
			$("#RelatedDepositAccount_deposit_account_number").removeClass("is-invalid");
			$("#dataTableAddRelatedDepositAccount").css("display", "");
		},
		confirmRelatedDepositAccount: function () {
			var data_date = $("#RelatedDepositAccount_data_date").val() || '';
			var deposit_fi_code = $("#RelatedDepositAccount_deposit_fi_code").val() || '';
			var deposit_account_number = $("#RelatedDepositAccount_deposit_account_number").val() || '';
			
			if(data_date == ''){$( "#RelatedDepositAccount_data_date" ).addClass("is-invalid"); }else{$( "#RelatedDepositAccount_data_date" ).removeClass("is-invalid");}
			if(deposit_fi_code == ''){$("#form-group_RelatedDepositAccount_deposit_fi_code .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_RelatedDepositAccount_deposit_fi_code .select2-selection--single" ).removeClass("is-invalid");}

			if(data_date != ''  && deposit_fi_code != '' ){
				var obj = {
					"data_date":data_date,
					"deposit_fi_code":deposit_fi_code,
					"deposit_account_number":deposit_account_number,
				};
				listRelatedDepositAccount.push(obj);
				if (listRelatedDepositAccount.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listRelatedDepositAccount.length; i++) {
						var deposit_fi_code = listRelatedDepositAccount[i].deposit_fi_code;
						var deposit_fi_code_obj = rdt031.find(eml => eml.cls_code == listRelatedDepositAccount[i].deposit_fi_code);
						if (deposit_fi_code_obj) {
							deposit_fi_code = deposit_fi_code_obj.cls_code + " - " + deposit_fi_code_obj.description;
						} 
		
						strHtml += '<tr id="rowRelatedDepositAccount_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectRelatedDepositAccount" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelatedDepositAccount('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listRelatedDepositAccount[i].data_date + '</td>';
						strHtml += '<td>' + deposit_fi_code + '</td>';
						strHtml += '<td>' + listRelatedDepositAccount[i].deposit_account_number + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = strHtml;
				}
				management.cancelRelatedDepositAccount();
			}
			
		},
		cancelRelatedDepositAccount: function () {
		
			$("#RelatedDepositAccount_data_date").val('');
			$("#RelatedDepositAccount_data_date").val(data_date);
			$("#RelatedDepositAccount_deposit_fi_code").val('').change();
			$("#RelatedDepositAccount_deposit_account_number").val('');
			
			
			$("#RelatedDepositAccount_data_date" ).removeClass("is-invalid");
			$( "#form-group_RelatedDepositAccount_deposit_fi_code  .select2-selection--single" ).removeClass("is-invalid");
			$("#RelatedDepositAccount_deposit_account_number").removeClass("is-invalid");
			
			$("#dataTableAddRelatedDepositAccount").css("display", "none");		
		},	
		editRelatedDepositAccount: function (i) {

			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditRelatedDepositAccount('+i+')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" onclick="management.confirmEditRelatedDepositAccount('+i+')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" id="reservationdateRelatedDepositAccount_'+i+'" ';
			strHtml += 'name="reservationdateRelatedDepositAccount_'+i+'" data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateRelatedDepositAccount_'+i+'" ';
			strHtml += 'id="RelatedDepositAccount_data_date_'+i+'" name="RelatedDepositAccount_data_date_'+i+'" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateRelatedDepositAccount_'+i+'" ';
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
			strHtml += 'id="form-group_RelatedDepositAccount_deposit_fi_code_'+i+'"> ';
			strHtml += '<select id="RelatedDepositAccount_deposit_fi_code_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="RelatedDepositAccount_deposit_account_number_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '</tr> ';
			
			document.getElementById("rowRelatedDepositAccount_"+i).innerHTML = strHtml;
			$('#reservationdateRelatedDepositAccount_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			
			
			document.getElementById("RelatedDepositAccount_deposit_fi_code_"+i).innerHTML= str031;
			
			var objRelatedDepositAccount = listRelatedDepositAccount[i];
			console.log("objRelatedDepositAccount : ",objRelatedDepositAccount);
			$("#RelatedDepositAccount_data_date_"+i).val(objRelatedDepositAccount.data_date);
			$("#RelatedDepositAccount_deposit_fi_code_"+i).val(objRelatedDepositAccount.deposit_fi_code).change();
			$("#RelatedDepositAccount_deposit_account_number_"+i).val(objRelatedDepositAccount.deposit_account_number);

			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditRelatedDepositAccount: function (i) {
			var data_date = $("#RelatedDepositAccount_data_date_"+i).val() || '';
			var deposit_fi_code = $("#RelatedDepositAccount_deposit_fi_code_"+i).val() || '';
			var deposit_account_number = $("#RelatedDepositAccount_deposit_account_number_"+i).val() || '';
			
			if(data_date == ''){$( "#RelatedDepositAccount_data_date_"+i ).addClass("is-invalid"); }else{$( "#RelatedDepositAccount_data_date_"+i ).removeClass("is-invalid");}
			if(deposit_fi_code == ''){$("#form-group_RelatedDepositAccount_deposit_fi_code_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_RelatedDepositAccount_deposit_fi_code_"+i+" .select2-selection--single" ).removeClass("is-invalid");}
			
			if(data_date != '' && deposit_fi_code != ''){
			
				var obj = listRelatedDepositAccount[i];
			
				obj.data_date = data_date,
				obj.deposit_fi_code = deposit_fi_code,
				obj.deposit_account_number = deposit_account_number,
				listRelatedDepositAccount[i] = obj;

				var strHtml = '';
				
				var deposit_fi_code = listRelatedDepositAccount[i].deposit_fi_code;
				var deposit_fi_code_obj = rdt031.find(eml => eml.cls_code == listRelatedDepositAccount[i].deposit_fi_code);
				if (deposit_fi_code_obj) {
					deposit_fi_code = deposit_fi_code_obj.cls_code + " - " + deposit_fi_code_obj.description;
				} 
	
				strHtml += '<tr id="rowRelatedDepositAccount_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectRelatedDepositAccount" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelatedDepositAccount('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listRelatedDepositAccount[i].data_date + '</td>';
				strHtml += '<td>' + deposit_fi_code + '</td>';
				strHtml += '<td>' + listRelatedDepositAccount[i].deposit_account_number + '</td>';
				strHtml += "</tr>";				
				document.getElementById("rowRelatedDepositAccount_"+i).innerHTML = strHtml;
			}
			
		},
		deleteRelatedDepositAccount: function () {
			var deleteRow = [];
			$('input[name="selectRelatedDepositAccount"]:checked').each(function() {			
				deleteRow.push(this.value);
			});
		
			deleteRow.sort();
			deleteRow.reverse();
			
			deleteRow.forEach(function(toRemoveIndex){
			    listRelatedDepositAccount.splice(toRemoveIndex,1);
			});
			if (listRelatedDepositAccount.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listRelatedDepositAccount.length; i++) {
					
					var deposit_fi_code = listRelatedDepositAccount[i].deposit_fi_code;
					var deposit_fi_code_obj = rdt031.find(eml => eml.cls_code == listRelatedDepositAccount[i].deposit_fi_code);
					if (deposit_fi_code_obj) {
						deposit_fi_code = deposit_fi_code_obj.cls_code + " - " + deposit_fi_code_obj.description;
					} 
					strHtml += '<tr id="rowRelatedDepositAccount_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectRelatedDepositAccount" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelatedDepositAccount('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listRelatedDepositAccount[i].data_date + '</td>';
					strHtml += '<td>' + deposit_fi_code + '</td>';
					strHtml += '<td>' + listRelatedDepositAccount[i].deposit_account_number + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';
			}	
		},
		remove: function(){
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });
			
			document.getElementById('modal_delete_data').innerHTML=''+selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
		},
		confirmRemove: function(){
			$("#modal-delete").modal("hide");
			_showLoading();
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/transactionflow/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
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
		selectCreditAccount: function (id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_entity").val('');
			document.getElementById("dataTableCreditAccount").innerHTML= '';
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		
			
			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
		
		},
		searchCreditAccount : function () {
			console.log('searchCreditAccount');
			
			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';
			var data_date = $("#data_date").val() || '';
			 
			if(search_select_CreditAccount != ''){
				document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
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
							strHtml += '<td>'+option.account_id+'</td>';
							strHtml += '<td>'+option.entity_id+'</td>';
							strHtml += '<td>'+option.original_contract_number+'</td>';
							strHtml += '</tr>'
						});
						document.getElementById("dataTableCreditAccount").innerHTML= strHtml;
						
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditAccount").innerHTML= '';
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
						toastr.error("Search Data Error");
					}
				});
				
				
			}
			
		},
		selectRoleCreditAccount : function (obj) {
			document.getElementById(obj.id).value = obj.account_id;
			$("#currency").val(obj.currency).change();  

			setTimeout(function() { $("#modalCreditAccount").modal("hide"); }, 100);	
		},
		
		
		updateTableCreditAccount: function() {		
			$("#tableCreditAccount").DataTable();	
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;	
		},	
		
		/*######################################################*/
		
	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListTransactionFlow($('#data_date').val());
	});

});
