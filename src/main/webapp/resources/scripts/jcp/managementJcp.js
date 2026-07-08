var selectRemoveJuristic = [];
var deleteRow = [];
var deleteTbChild = '';
var strHtmlDeptCodeOCP = '';
var strHtmlDeptCodeJCP = '';
var strHtmlDeptCodeCPID = '';
var strHtmlDeptCodePLP = '';
var strHtmlDeptCodeBLP = '';
var strHtmlDeptCodeRTR = '';
var strHtmlDeptCodeCPEN = '';
var fcnCodeDelete = '';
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

	function buildOptionCodeOnly(list) {
		// Variant used for rdtADJUST in original (no description suffix)
		var html = '<option value="">--Select Option--</option>';
		if (list && list.length > 0) {
			list.forEach(function(obj) {
				html += '<option value="' + obj.cls_code + '">' + obj.cls_code + '</option>';
			});
		}
		return html;
	}

	function loadClassification(ds, callback) {
			_showLoading();
		$.ajax({
			url: "/rdt/maintenance/ctp/jcp/getList?ds=" + (ds || ''),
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

	function reloadInnerHTML($el, html, value) {
		if (!$el || !$el.length) return;
		$el.html(html);
		if (value && $el.find("option[value='" + value + "']").length) {
			$el.val(String(value));
		}
	}

	return {
		//main function to initiate the module
		getListJuristic: function(ds, done) {
			var currentOrdinaryCounterpartyType = $("#ordinary_counterparty_type").val() || "";
			var currentOrdinaryCountryOfResidence = $("#ordinary_country_of_residence").val() || "";
			var currentOrdinaryNationality = $("#ordinary_nationality").val() || "";
			var currentRelationshipToReporterType = $("#relationship_to_reporter_type").val() || "";
			var currentEmploymentStatus = $("#personalloanprofile_employment_status").val() || "";
			var currentEmploymentCharacteristic = $("#personalloanprofile_employment_characteristic").val() || "";
			var currentOccupation = $("#personalloanprofile_occupation").val() || "";

			loadClassification(ds, function(res) {
				rdt014 = res.rdt014;
				rdt015 = res.rdt015;
				rdt010 = res.rdt010;
				rdt022 = res.rdt022;
				rdt035 = res.rdt035;
				rdt056 = res.rdt056;
				rdtJCP13 = res.rdtJCP13;
				rdt052 = res.rdt052;
				rdt028 = res.rdt028;
				rdt027 = res.rdt027;
				rdt043 = res.rdt043;
				rdtP022 = res.rdtP022;
				rdtADJUST = res.rdtADJUST;

				// Keep original behavior: use innerHTML (no select2 destroy/init for jcp)
				str014 = buildOption(res.rdt014);
				str015 = buildOption(res.rdt015);
				str052 = buildOption(res.rdt052);
				strP022 = buildOption(res.rdtP022);
				strADJUST = buildOptionCodeOnly(res.rdtADJUST);
				str028 = buildOption(res.rdt028);
				str027 = buildOption(res.rdt027);
				str043 = buildOption(res.rdt043);

				reloadInnerHTML($("#ordinary_counterparty_type"), str014, currentOrdinaryCounterpartyType);
				reloadInnerHTML($("#ordinary_country_of_residence"), str015, currentOrdinaryCountryOfResidence);
				reloadInnerHTML($("#ordinary_nationality"), str015, currentOrdinaryNationality);
				reloadInnerHTML($("#relationship_to_reporter_type"), str052, currentRelationshipToReporterType);
				reloadInnerHTML($("#personalloanprofile_employment_status"), str028, currentEmploymentStatus);
				reloadInnerHTML($("#personalloanprofile_employment_characteristic"), str027, currentEmploymentCharacteristic);
				reloadInnerHTML($("#personalloanprofile_occupation"), str043, currentOccupation);

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getListCounterpartyxId: function(ds, done) {
			var cIdType = $("#counterpartyxid_identification_type").val() || "";
			var cIdCountry = $("#counterpartyxid_identification_type_country").val() || "";
			var cAdjust = $("#counterpartyxid_adjust_flag").val() || "";
			loadClassification(ds, function(res) {
				rdt035 = res.rdt035; str035 = buildOption(res.rdt035);
				rdt015 = res.rdt015; str015 = buildOption(res.rdt015);
				rdtADJUST = res.rdtADJUST; strADJUST = buildOptionCodeOnly(res.rdtADJUST);
				reloadInnerHTML($("#counterpartyxid_identification_type"), str035, cIdType);
				reloadInnerHTML($("#counterpartyxid_identification_type_country"), str015, cIdCountry);
				reloadInnerHTML($("#counterpartyxid_adjust_flag"), strADJUST, cAdjust);
				if (typeof done === 'function') done(res);
			});
		},
		getListPersonalLoanProfile: function(ds, done) {
			var cEmpStat = $("#personalloanprofile_employment_status").val() || "";
			var cEmpChar = $("#personalloanprofile_employment_characteristic").val() || "";
			var cOccupation = $("#personalloanprofile_occupation").val() || "";
			loadClassification(ds, function(res) {
				rdt028 = res.rdt028; str028 = buildOption(res.rdt028);
				rdt027 = res.rdt027; str027 = buildOption(res.rdt027);
				rdt043 = res.rdt043; str043 = buildOption(res.rdt043);
				reloadInnerHTML($("#personalloanprofile_employment_status"), str028, cEmpStat);
				reloadInnerHTML($("#personalloanprofile_employment_characteristic"), str027, cEmpChar);
				reloadInnerHTML($("#personalloanprofile_occupation"), str043, cOccupation);
				if (typeof done === 'function') done(res);
			});
		},
		getListBusinessLoanProfile: function(ds, done) {
			var cCountry = $("#businessloanprofile_main_factory_country").val() || "";
			var cLocation = $("#businessloanprofile_main_factory_location").val() || "";
			var cFirmSize = $("#businessloanprofile_standardized_firm_size").val() || "";
			loadClassification(ds, function(res) {
				rdt015 = res.rdt015; str015 = buildOption(res.rdt015);
				rdtP022 = res.rdtP022; strP022 = buildOption(res.rdtP022);
				rdt056 = res.rdt056; str056 = buildOption(res.rdt056);
				reloadInnerHTML($("#businessloanprofile_main_factory_country"), str015, cCountry);
				reloadInnerHTML($("#businessloanprofile_main_factory_location"), strP022, cLocation);
				reloadInnerHTML($("#businessloanprofile_standardized_firm_size"), str056, cFirmSize);
				if (typeof done === 'function') done(res);
			});
		},
		getListRelationshipToReporter: function(ds, done) {
			var cType = $("#relationship_to_reporter_type").val() || "";
			loadClassification(ds, function(res) {
				rdt052 = res.rdt052; str052 = buildOption(res.rdt052);
				reloadInnerHTML($("#relationship_to_reporter_type"), str052, cType);
				if (typeof done === 'function') done(res);
			});
		},
		getList: function() {
			management.getListJuristic($("#data_date").val());
		},
		addJuristic: function(dataType) {
			configData = {};
			configData.mode = "add"
			data_type = dataType;
			document.getElementById("tbChild").style.display = "none";
			console.log("classification : ", classification);

			rdt014 = classification.rdt014;
			rdt015 = classification.rdt015;
			rdt010 = classification.rdt010;
			rdt022 = classification.rdt022;
			rdt035 = classification.rdt035;
			rdt056 = classification.rdt056;
			rdtJCP13 = classification.rdtJCP13;
			rdt052 = classification.rdt052;
			rdt028 = classification.rdt028;
			rdt027 = classification.rdt027;
			rdt043 = classification.rdt043;
			rdtP022 = classification.rdtP022;
			rdtADJUST = classification.rdtADJUST;

			str014 = '<option value="">--Select Option--</option>';
			rdt014.forEach(obj014 => { str014 += '<option value="' + obj014.cls_code + '">' + obj014.cls_code + ' - ' + obj014.description + '</option>'; });

			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj015 => { str015 += '<option value="' + obj015.cls_code + '">' + obj015.cls_code + ' - ' + obj015.description + '</option>'; });

			str052 = '<option value="">--Select Option--</option>';
			rdt052.forEach(obj052 => { str052 += '<option value="' + obj052.cls_code + '">' + obj052.cls_code + ' - ' + obj052.description + '</option>'; });

			strP022 = '<option value="">--Select Option--</option>';
			rdtP022.forEach(objP022 => { strP022 += '<option value="' + objP022.cls_code + '">' + objP022.cls_code + ' - ' + objP022.description + '</option>'; });

			strADJUST = '<option value="">--Select Option--</option>';
			rdtADJUST.forEach(objADJUST => { strADJUST += '<option value="' + objADJUST.cls_code + '">' + objADJUST.cls_code + '</option>'; });




			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			juristicCounterparty = {};
			$("#data_date").removeClass("is-invalid");
			$("#counterparty_id").removeClass("is-invalid");

			listCounterpartyXId = [];
			listBusinessLoanProfile = [];
			listCounterpartyEntity = [];
			document.getElementById("dataTableEditCounterpartyXId").innerHTML = '';
			document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = '';
			document.getElementById("dataTableEditCounterpartyEntity").innerHTML = '';
			document.getElementById("dataTableEditCounterpartyXId").innerHTML = '';
			document.getElementById("dataTableEditRelationshipToReporter").innerHTML = '';
			document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = '';


			document.getElementById("counterparty_type").innerHTML = str014;


			document.getElementById("registered_country").innerHTML = str015;
			document.getElementById("nationality_of_headquarter").innerHTML = str015;
			document.getElementById("counterpartyxid_identification_type_country").innerHTML = str015;
			document.getElementById("businessloanprofile_main_factory_country").innerHTML = str015;

			strJCP13 = '<option value="">--Select Option--</option>';
			rdtJCP13.forEach(objJCP13 => { strJCP13 += '<option value="' + objJCP13.cls_code + '">' + objJCP13.cls_code + ' - ' + objJCP13.description + '</option>'; });
			document.getElementById("boi_flag").innerHTML = strJCP13;

			str010 = '<option value="">--Select Option--</option>';
			rdt010.forEach(obj010 => { str010 += '<option value="' + obj010.cls_code + '">' + obj010.cls_code + ' - ' + obj010.description + '</option>'; });
			document.getElementById("primary_business_type").innerHTML = str010;

			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj034 => { str035 += '<option value="' + obj034.cls_code + '">' + obj034.cls_code + ' - ' + obj034.description + '</option>'; });
			document.getElementById("counterpartyxid_identification_type").innerHTML = str035;

			strP022 = '<option value="">--Select Option--</option>';
			rdtP022.forEach(objP022 => { strP022 += '<option value="' + objP022.cls_code + '">' + objP022.cls_code + ' - ' + objP022.description + '</option>'; });
			document.getElementById("businessloanprofile_main_factory_location").innerHTML = strP022;

			str056 = '<option value="">--Select Option--</option>';
			rdt056.forEach(obj055 => { str056 += '<option value="' + obj055.cls_code + '">' + obj055.cls_code + ' - ' + obj055.description + '</option>'; });
			document.getElementById("businessloanprofile_standardized_firm_size").innerHTML = str056;





			$("#data_date").val('');
			$("#counterparty_id").val('');
			$("#counterparty_type").val('').change();
			$("#title_thai").val('');
			$("#registered_business_name_thai").val('');
			$("#title_english").val('');
			$("#registered_business_name_english").val('');
			$("#registered_country").val('').change();
			$("#nationality_of_headquarter").val('').change();
			$("#juristic_date").val('');
			$("#primary_business_type").val('').change();
			$("#boi_flag").val('');

			$('#justicCounterpartyForm .select2').select2({ dropdownParent: $('body') });
			$('#dataTableAddCounterpartyXId .select2').select2({ dropdownParent: $('body') });
			$('#dataTableEditCounterpartyXId .select2').select2({ dropdownParent: $('body') });
			$('#dataTableAddBusinessLoanProfile .select2').select2({ dropdownParent: $('body') });
			$('#dataTableEditBusinessLoanProfile .select2').select2({ dropdownParent: $('body') });

			document.getElementById("adjust_flag").innerHTML = strADJUST;
			document.getElementById("ordinary_adjust_flag").innerHTML = strADJUST;

			management.cancelCounterpartyXId();
			management.cancelBusinessLoanProfile();
			management.cancelCounterpartyEntity();
			management.cancelRelationshipToReporter();
			management.cancelPersonalLoanProfile();

			ordinaryCounterparty = {};
			listRelationshipToReporter = [];
			listPersonalLoanProfile = [];

			document.getElementById("ordinary_counterparty_type").innerHTML = str014;
			document.getElementById("ordinary_country_of_residence").innerHTML = str015;
			document.getElementById("ordinary_nationality").innerHTML = str015;

			document.getElementById("relationship_to_reporter_type").innerHTML = str052;

			str028 = '<option value="">--Select Option--</option>';
			rdt028.forEach(obj028 => { str028 += '<option value="' + obj028.cls_code + '">' + obj028.cls_code + ' - ' + obj028.description + '</option>'; });
			str027 = '<option value="">--Select Option--</option>';
			rdt027.forEach(obj027 => { str027 += '<option value="' + obj027.cls_code + '">' + obj027.cls_code + ' - ' + obj027.description + '</option>'; });
			str043 = '<option value="">--Select Option--</option>';
			rdt043.forEach(obj043 => { str043 += '<option value="' + obj043.cls_code + '">' + obj043.cls_code + ' - ' + obj043.description + '</option>'; });

			document.getElementById("personalloanprofile_employment_status").innerHTML = str028;
			document.getElementById("personalloanprofile_employment_characteristic").innerHTML = str027;
			document.getElementById("personalloanprofile_occupation").innerHTML = str043;

			$("#ordinary_data_date").val('');
			$("#ordinary_counterparty_id").val('');
			$("#ordinary_counterparty_type").val('').change();
			$("#ordinary_title_thai").val('');
			$("#ordinary_first_name_thai").val('');
			$("#ordinary_middle_name_thai").val('');
			$("#ordinary_last_name_thai").val('');
			$("#ordinary_title_english").val('');
			$("#ordinary_first_name_english").val('');
			$("#ordinary_middle_name_english").val('');
			$("#ordinary_last_name_english").val('');
			$("#ordinary_country_of_residence").val('').change();
			$("#ordinary_nationality").val('').change();
			$("#ordinary_birthdate").val('');


			$('#ordinaryCounterpartyForm .select2').select2({ dropdownParent: $('body') });
			$('#dataTableAddRelationshipToReporter .select2').select2({ dropdownParent: $('body') });
			$('#dataTableEditRelationshipToReporter .select2').select2({ dropdownParent: $('body') });
			$('#dataTableAddPersonalLoanProfile .select2').select2({ dropdownParent: $('body') });
			$('#dataTableEditPersonalLoanProfile .select2').select2({ dropdownParent: $('body') });


			if (data_type == "Juristic") {
				document.getElementById("modaltitle").innerHTML = 'Add New Juristic Counterparty';
				document.getElementById("rowJusticCounterpartyForm").style.display = 'block';
				document.getElementById("rowOrdinaryCounterpartyForm").style.display = 'none';
				document.getElementById("rowPersonalLoanProfileForm").style.display = 'none';
				document.getElementById("rowRelationshipToReporterForm").style.display = 'block';

				$("#justicCounterpartyForm input").prop("disabled", false);
				$("#justicCounterpartyForm select").prop("disabled", false);
				$("#btnSaveData").prop("disabled", false);
			} else {
				document.getElementById("modaltitle").innerHTML = 'Add New Ordinary Counterparty';
				document.getElementById("rowJusticCounterpartyForm").style.display = 'none';
				document.getElementById("rowOrdinaryCounterpartyForm").style.display = 'block';
				document.getElementById("rowPersonalLoanProfileForm").style.display = 'block';
				document.getElementById("rowRelationshipToReporterForm").style.display = 'block';
				$("#ordinaryCounterpartyForm input").prop("disabled", false);
				$("#ordinaryCounterpartyForm select").prop("disabled", false);
				$("#btnSaveData").prop("disabled", false);
			}

		},
		editJuristic: function(mode) {
			configData = {};

			rdt014 = classification.rdt014;
			rdt015 = classification.rdt015;
			rdt010 = classification.rdt010;
			rdt022 = classification.rdt022;
			rdt035 = classification.rdt035;
			rdt056 = classification.rdt056;
			rdtJCP13 = classification.rdtJCP13;
			rdt052 = classification.rdt052;
			rdt028 = classification.rdt028;
			rdt027 = classification.rdt027;
			rdt043 = classification.rdt043;
			rdtP022 = classification.rdtP022;
			rdtADJUST = classification.rdtADJUST;


			console.log("data_type editJuristic : ", data_type);
			console.log("tbFinal editJuristic : ", tbFinal);
			if (data_type == "Juristic") {
				configData.mode = "edit"
				document.getElementById("modaltitle").innerHTML = 'Edit Juristic Counterparty';
				document.getElementById("rowJusticCounterpartyForm").style.display = 'block';
				document.getElementById("rowOrdinaryCounterpartyForm").style.display = 'none';
				document.getElementById("rowPersonalLoanProfileForm").style.display = 'none';
				document.getElementById("rowRelationshipToReporterForm").style.display = 'block';
				if (mode == 'copy') {
					configData.mode = "copy"
					document.getElementById("modaltitle").innerHTML = 'Copy Juristic Counterparty';
				}
			} else {
				configData.mode = "edit"
				document.getElementById("modaltitle").innerHTML = 'Edit Ordinary Counterparty';
				document.getElementById("rowJusticCounterpartyForm").style.display = 'none';
				document.getElementById("rowOrdinaryCounterpartyForm").style.display = 'block';
				document.getElementById("rowPersonalLoanProfileForm").style.display = 'block';
				document.getElementById("rowRelationshipToReporterForm").style.display = 'block';
				if (mode == 'copy') {
					configData.mode = "copy"
					document.getElementById("modaltitle").innerHTML = 'Copy Ordinary Counterparty';
				}
			}

			if (mode == 'edit') {
				document.getElementById("tbChild").style.display = "block";
			} else {
				document.getElementById("tbChild").style.display = "none";
			}


			$("#data_date").val('');
			$("#counterparty_id").val('');
			$("#counterparty_type").val('').change();
			$("#title_thai").val('');
			$("#registered_business_name_thai").val('');
			$("#title_english").val('');
			$("#registered_business_name_english").val('');
			$("#registered_country").val('').change();
			$("#nationality_of_headquarter").val('').change();
			$("#juristic_date").val('');
			$("#primary_business_type").val('').change();
			$("#boi_flag").val('');
			$("#adjust_flag").val('').change();

			$("#ordinary_data_date").val('');
			$("#ordinary_counterparty_id").val('');
			$("#ordinary_counterparty_type").val('').change();
			$("#ordinary_title_thai").val('');
			$("#ordinary_first_name_thai").val('');
			$("#ordinary_middle_name_thai").val('');
			$("#ordinary_last_name_thai").val('');
			$("#ordinary_title_english").val('');
			$("#ordinary_first_name_english").val('');
			$("#ordinary_middle_name_english").val('');
			$("#ordinary_last_name_english").val('');
			$("#ordinary_country_of_residence").val('').change();
			$("#ordinary_nationality").val('').change();
			$("#ordinary_birthdate").val('');
			$("#ordinary_dept_code").val('').change();
			$("#ordinary_adjust_flag").val('').change();


			console.log("tbFinal editJuristic : ", tbFinal);
			console.log("data_type juristicCounterparty : ", juristicCounterparty);
			juristicCounterparty.tbFinal = tbFinal;
			var data = juristicCounterparty;
			console.log("data : " + data);
			console.log("data_type : " + data_type);
			console.log("ordinaryCounterparty : ", ordinaryCounterparty);
			console.log("juristicCounterparty : ", juristicCounterparty);

			if (data_type == "Ordinary") {
				ordinaryCounterparty.tbFinal = tbFinal;
				data = ordinaryCounterparty;
			}

			data.data_type = data_type;




			$.ajax({
				url: '/rdt/maintenance/ctp/jcp/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					console.log("res detail : ", res);
					$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
					if (data_type == "Juristic") {
						mdJuristicCounterparty = res.juristicCounterparty

						if (juristicCounterparty.OBJID != mdJuristicCounterparty.OBJID) {
							mdJuristicCounterparty.OBJID_final = juristicCounterparty.OBJID;
						}
						juristicCounterparty = mdJuristicCounterparty;

						$("#data_date").removeClass("is-invalid");
						$("#counterparty_id").removeClass("is-invalid");
						if (res.permUpdate == true) {
							$("#justicCounterpartyForm input").prop("disabled", false);
							$("#justicCounterpartyForm select").prop("disabled", false);
							$("#btnSaveData").prop("disabled", false);
						} else {
							$("#justicCounterpartyForm input").prop("disabled", true);
							$("#justicCounterpartyForm select").prop("disabled", true);
							$("#btnSaveData").prop("disabled", true);
						}

					} else {
						/*mdOrdinaryCounterparty = res.ordinaryCounterparty
						
				
						if(ordinaryCounterparty.OBJID != mdOrdinaryCounterparty.OBJID){
							mdOrdinaryCounterparty.OBJID_final = ordinaryCounterparty.OBJID;
						}*/
						ordinaryCounterparty = res.ordinaryCounterparty;

						$("#ordinary_data_date").removeClass("is-invalid");
						$("#ordinary_counterparty_id").removeClass("is-invalid");

						if (res.permUpdate == true) {
							$("#ordinaryCounterpartyForm input").prop("disabled", false);
							$("#ordinaryCounterpartyForm select").prop("disabled", false);
							$("#btnSaveData").prop("disabled", false);
						} else {
							$("#ordinaryCounterpartyForm input").prop("disabled", true);
							$("#ordinaryCounterpartyForm select").prop("disabled", true);
							$("#btnSaveData").prop("disabled", true);
						}
					}


					document.getElementById("dataTableEditCounterpartyXId").innerHTML = '';
					document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = '';
					document.getElementById("dataTableEditCounterpartyEntity").innerHTML = '';
					document.getElementById("dataTableEditRelationshipToReporter").innerHTML = '';
					document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = '';

					str010 = '<option value="">--Select Option--</option>';
					rdt010.forEach(obj010 => { str010 += '<option value="' + obj010.cls_code + '">' + obj010.cls_code + ' - ' + obj010.description + '</option>'; });
					str014 = '<option value="">--Select Option--</option>';
					rdt014.forEach(obj014 => { str014 += '<option value="' + obj014.cls_code + '">' + obj014.cls_code + ' - ' + obj014.description + '</option>'; });
					str015 = '<option value="">--Select Option--</option>';
					rdt015.forEach(obj015 => { str015 += '<option value="' + obj015.cls_code + '">' + obj015.cls_code + ' - ' + obj015.description + '</option>'; });
					str035 = '<option value="">--Select Option--</option>';
					rdt035.forEach(obj034 => { str035 += '<option value="' + obj034.cls_code + '">' + obj034.cls_code + ' - ' + obj034.description + '</option>'; });
					str022 = '<option value="">--Select Option--</option>';
					rdt022.forEach(obj022 => { str022 += '<option value="' + obj022.cls_code + '">' + obj022.cls_code + ' - ' + obj022.description + '</option>'; });
					str056 = '<option value="">--Select Option--</option>';
					rdt056.forEach(obj055 => { str056 += '<option value="' + obj055.cls_code + '">' + obj055.cls_code + ' - ' + obj055.description + '</option>'; });

					strJCP13 = '<option value="">--Select Option--</option>';
					rdtJCP13.forEach(objJCP13 => { strJCP13 += '<option value="' + objJCP13.cls_code + '">' + objJCP13.cls_code + ' - ' + objJCP13.description + '</option>'; });

					str052 = '<option value="">--Select Option--</option>';
					rdt052.forEach(obj052 => { str052 += '<option value="' + obj052.cls_code + '">' + obj052.cls_code + ' - ' + obj052.description + '</option>'; });

					str028 = '<option value="">--Select Option--</option>';
					rdt028.forEach(obj028 => { str028 += '<option value="' + obj028.cls_code + '">' + obj028.cls_code + ' - ' + obj028.description + '</option>'; });
					str027 = '<option value="">--Select Option--</option>';
					rdt027.forEach(obj027 => { str027 += '<option value="' + obj027.cls_code + '">' + obj027.cls_code + ' - ' + obj027.description + '</option>'; });
					str043 = '<option value="">--Select Option--</option>';
					rdt043.forEach(obj043 => { str043 += '<option value="' + obj043.cls_code + '">' + obj043.cls_code + ' - ' + obj043.description + '</option>'; });
					strP022 = '<option value="">--Select Option--</option>';
					rdtP022.forEach(objP022 => { strP022 += '<option value="' + objP022.cls_code + '">' + objP022.cls_code + ' - ' + objP022.description + '</option>'; });
					strADJUST = '<option value="">--Select Option--</option>';
					rdtADJUST.forEach(objADJUST => { strADJUST += '<option value="' + objADJUST.cls_code + '">' + objADJUST.cls_code + '</option>'; });



					document.getElementById("counterparty_type").innerHTML = str014;
					document.getElementById("registered_country").innerHTML = str015;
					document.getElementById("nationality_of_headquarter").innerHTML = str015;
					document.getElementById("primary_business_type").innerHTML = str010;
					document.getElementById("boi_flag").innerHTML = strJCP13;

					document.getElementById("counterpartyxid_identification_type_country").innerHTML = str015;
					document.getElementById("counterpartyxid_identification_type").innerHTML = str035
					document.getElementById("counterpartyxid_adjust_flag").innerHTML = strADJUST

					document.getElementById("businessloanprofile_main_factory_country").innerHTML = str015;
					document.getElementById("businessloanprofile_main_factory_location").innerHTML = strP022;
					document.getElementById("businessloanprofile_standardized_firm_size").innerHTML = str056;

					document.getElementById("ordinary_counterparty_type").innerHTML = str014;
					document.getElementById("ordinary_country_of_residence").innerHTML = str015;
					document.getElementById("ordinary_nationality").innerHTML = str015;

					document.getElementById("relationship_to_reporter_type").innerHTML = str052;

					document.getElementById("personalloanprofile_employment_status").innerHTML = str028;
					document.getElementById("personalloanprofile_employment_characteristic").innerHTML = str027;
					document.getElementById("personalloanprofile_occupation").innerHTML = str043;

					document.getElementById("adjust_flag").innerHTML = strADJUST;
					document.getElementById("ordinary_adjust_flag").innerHTML = strADJUST;

					$('#justicCounterpartyForm .select2').select2({ dropdownParent: $('body') });
					$('#dataTableAddCounterpartyXId .select2').select2({ dropdownParent: $('body') });
					$('#dataTableEditCounterpartyXId .select2').select2({ dropdownParent: $('body') });
					$('#dataTableAddBusinessLoanProfile .select2').select2({ dropdownParent: $('body') });
					$('#dataTableEditBusinessLoanProfile .select2').select2({ dropdownParent: $('body') });

					$("#data_date").val(juristicCounterparty.data_date);
					$("#counterparty_id").val(juristicCounterparty.counterparty_id);
					$("#counterparty_type").val(juristicCounterparty.counterparty_type).change();
					$("#title_thai").val(juristicCounterparty.title_thai);
					$("#registered_business_name_thai").val(juristicCounterparty.registered_business_name_thai);
					$("#title_english").val(juristicCounterparty.title_english);
					$("#registered_business_name_english").val(juristicCounterparty.registered_business_name_english);
					$("#registered_country").val(juristicCounterparty.registered_country).change();
					$("#nationality_of_headquarter").val(juristicCounterparty.nationality_of_headquarter).change();
					$("#juristic_date").val(juristicCounterparty.juristic_date);
					$("#primary_business_type").val(juristicCounterparty.primary_business_type).change();
					$("#boi_flag").val(juristicCounterparty.boi_flag).change();
					$("#dept_code").val(juristicCounterparty.dept_code).change();
					$("#adjust_flag").val(juristicCounterparty.adjust_flag).change();


					if (juristicCounterparty.display_name == juristicCounterparty.registered_business_name_thai) {
						$("#radio_thai").prop("checked", true);
					} else if (juristicCounterparty.display_name == juristicCounterparty.registered_business_name_english) {
						$("#radio_english").prop("checked", true);
					}

					console.log("ordinaryCounterparty : ", ordinaryCounterparty);

					$("#ordinary_data_date").val(ordinaryCounterparty.data_date);
					$("#ordinary_counterparty_id").val(ordinaryCounterparty.counterparty_id);
					$("#ordinary_counterparty_type").val(ordinaryCounterparty.counterparty_type).change();
					$("#ordinary_title_thai").val(ordinaryCounterparty.title_thai);
					$("#ordinary_first_name_thai").val(ordinaryCounterparty.first_name_thai);
					$("#ordinary_middle_name_thai").val(ordinaryCounterparty.middle_name_thai);
					$("#ordinary_last_name_thai").val(ordinaryCounterparty.last_name_thai);
					$("#ordinary_title_english").val(ordinaryCounterparty.title_english);
					$("#ordinary_first_name_english").val(ordinaryCounterparty.first_name_english);
					$("#ordinary_middle_name_english").val(ordinaryCounterparty.middle_name_english);
					$("#ordinary_last_name_english").val(ordinaryCounterparty.last_name_english);
					$("#ordinary_country_of_residence").val(ordinaryCounterparty.country_of_residence).change();
					$("#ordinary_nationality").val(ordinaryCounterparty.nationality).change();
					$("#ordinary_birthdate").val(ordinaryCounterparty.birthdate);
					$("#ordinary_dept_code").val(ordinaryCounterparty.dept_code).change();
					$("#ordinary_adjust_flag").val(ordinaryCounterparty.adjust_flag).change();

					if (res.permUpdate == true) {
						$("#txtshow_ordinary_dept_code").val(juristicCounterparty.dept_code);
						$("#txtshow_dept_code").val(juristicCounterparty.dept_code);
						document.getElementById("div_ordinary_dept_code").style.display = 'block';
						document.getElementById("div_dept_code").style.display = 'block';

						document.getElementById("div_txtshow_ordinary_dept_code").style.display = 'none';
						document.getElementById("div_txtshow_dept_code").style.display = 'none';
					} else {
						$("#txtshow_ordinary_dept_code").val(ordinaryCounterparty.dept_code);
						$("#txtshow_dept_code").val(juristicCounterparty.dept_code);

						document.getElementById("div_ordinary_dept_code").style.display = 'none';
						document.getElementById("div_dept_code").style.display = 'none';

						document.getElementById("div_txtshow_ordinary_dept_code").style.display = 'block';
						document.getElementById("div_txtshow_dept_code").style.display = 'block';
					}

					if (mode != 'copy') {
						listCounterpartyXId = res.counterpartyXId;
						listBusinessLoanProfile = res.businessLoanProfile;
						listCounterpartyEntity = res.counterpartyEntity;
						finalJuristicCounterparty = res.finalJuristicCounterparty;
						listRelationshipToReporter = res.relationshipToReporter;
						listPersonalLoanProfile = res.personalLoanProfile;

						console.log("listCounterpartyXId length : ", listCounterpartyXId.length);

						if (listCounterpartyXId.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCounterpartyXId.length; i++) {

								var identification_type = listCounterpartyXId[i].identification_type;
								var identification_type_obj = rdt035.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type);
								if (identification_type_obj) {
									identification_type = identification_type_obj.cls_code + " - " + identification_type_obj.description;
								}

								var identification_type_country = listCounterpartyXId[i].identification_type_country;
								var identification_type_country_obj = rdt015.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type_country);
								if (identification_type_country_obj) {
									identification_type_country = identification_type_country_obj.cls_code + " - " + identification_type_country_obj.description;
								}

								var adjust_flag = listCounterpartyXId[i].adjust_flag;
								/*var adjust_flag_obj = rdtADJUST.find(eml => eml.cls_code == listCounterpartyXId[i].adjust_flag);
								if (adjust_flag_obj) {
									adjust_flag = adjust_flag_obj.cls_code + " - " + adjust_flag_obj.description;
								} */

								strHtml += '<tr id="rowCounterpartyXId_' + i + '">';
								strHtml += '<td class="action">';
								if (listCounterpartyXId[i].paramD == true) {
									strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[i].OBJID + '" >';
								} else {
									strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + i + '" disabled>';
								}

								if (listCounterpartyXId[i].paramU == true) {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyXId(' + i + ')"></i>';
								} else {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
								}

								strHtml += '</td>';
								strHtml += '<td>' + listCounterpartyXId[i].data_date + '</td>';
								strHtml += '<td>' + identification_type + '</td>';
								strHtml += '<td>' + identification_type_country + '</td>';
								strHtml += '<td>' + listCounterpartyXId[i].identification_number + '</td>';
								strHtml += '<td>' + listCounterpartyXId[i].branch_fi_code + '</td>'
								strHtml += '<td>' + adjust_flag + '</td>'
								strHtml += '<td>' + listCounterpartyXId[i].dept_code + '</td>'
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditCounterpartyXId").innerHTML = strHtml;
							document.getElementById("dataTableEditCounterpartyXId").style.display = "";
						} else {
							document.getElementById("dataTableEditCounterpartyXId").innerHTML = "";
							document.getElementById("dataTableEditCounterpartyXId").style.display = "";
						}

						if (listBusinessLoanProfile.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listBusinessLoanProfile.length; i++) {

								var main_factory_country = listBusinessLoanProfile[i].main_factory_country;
								var main_factory_country_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_country);
								if (main_factory_country_obj) {
									main_factory_country = main_factory_country_obj.cls_code + " - " + main_factory_country_obj.description;
								}

								var main_factory_location = listBusinessLoanProfile[i].main_factory_location;
								var main_factory_location_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_location);
								if (main_factory_location_obj) {
									main_factory_location = main_factory_location_obj.cls_code + " - " + main_factory_location_obj.description;
								}

								var standardized_firm_size = listBusinessLoanProfile[i].standardized_firm_size;
								var standardized_firm_size_obj = rdt056.find(eml => eml.cls_code == listBusinessLoanProfile[i].standardized_firm_size);
								if (standardized_firm_size_obj) {
									standardized_firm_size = standardized_firm_size_obj.cls_code + " - " + standardized_firm_size_obj.description;
								}


								strHtml += '<tr id="rowBusinessLoanProfile_' + i + '">';
								strHtml += '<td class="action">';
								if (listBusinessLoanProfile[i].paramD == true) {
									strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" >';
								} else {
									strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" disabled>';
								}

								if (listBusinessLoanProfile[i].paramU == true) {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBusinessLoanProfile(' + i + ')"></i>';
								} else {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
								}
								strHtml += '</td>';
								strHtml += '<td>' + listBusinessLoanProfile[i].data_date + '</td>';
								strHtml += '<td>' + main_factory_country + '</td>';
								strHtml += '<td>' + main_factory_location + '</td>';
								strHtml += '<td>' + listBusinessLoanProfile[i].labor + '</td>';
								strHtml += '<td>' + listBusinessLoanProfile[i].domestic_income_in_baht + '</td>';
								strHtml += '<td>' + listBusinessLoanProfile[i].export_income_in_baht + '</td>';
								strHtml += '<td>' + standardized_firm_size + '</td>';
								strHtml += '<td>' + listBusinessLoanProfile[i].dept_code + '</td>';

								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = strHtml;
							document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
						}
						else {
							document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = "";
							document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
						}

						if (listCounterpartyEntity.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCounterpartyEntity.length; i++) {
								strHtml += '<tr id="rowCounterpartyEntity_' + i + '">';
								strHtml += '<td class="action">';
								if (listCounterpartyEntity[i].paramD == true) {
									strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" >';
								} else {
									strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" disabled>';
								}

								if (listCounterpartyEntity[i].paramU == true) {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyEntity(' + i + ')"></i>';
								} else {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
								}
								strHtml += '</td>';
								strHtml += '<td>' + listCounterpartyEntity[i].data_date + '</td>';
								strHtml += '<td>' + listCounterpartyEntity[i].entity_id + '</td>';
								strHtml += '<td>' + listCounterpartyEntity[i].dept_code + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditCounterpartyEntity").innerHTML = strHtml;
							document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
						}
						else {
							document.getElementById("dataTableEditCounterpartyEntity").innerHTML = "";
							document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
						}

						if (listRelationshipToReporter.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listRelationshipToReporter.length; i++) {

								var relationship_to_reporter_type = listRelationshipToReporter[i].relationship_to_reporter_type;
								var relationship_to_reporter_type_obj = rdt052.find(eml => eml.cls_code == listRelationshipToReporter[i].relationship_to_reporter_type);
								if (relationship_to_reporter_type_obj) {
									relationship_to_reporter_type = relationship_to_reporter_type_obj.cls_code + " - " + relationship_to_reporter_type_obj.description;
								}

								strHtml += '<tr id="rowRelationshipToReporter_' + i + '">';
								strHtml += '<td class="action">';
								if (listRelationshipToReporter[i].paramD == true) {
									strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" >';
								} else {
									strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" disabled>';
								}

								if (listRelationshipToReporter[i].paramU == true) {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelationshipToReporter(' + i + ')"></i>';
								} else {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
								}
								strHtml += '</td>';
								strHtml += '<td>' + listRelationshipToReporter[i].data_date + '</td>';
								strHtml += '<td>' + relationship_to_reporter_type + '</td>';
								strHtml += '<td>' + listRelationshipToReporter[i].dept_code + '</td>';
								strHtml += "</tr>";
							}
							console.log('strHtml :', strHtml);
							document.getElementById("dataTableEditRelationshipToReporter").innerHTML = strHtml;

						}
						else {
							document.getElementById("dataTableEditRelationshipToReporter").innerHTML = "";
							document.getElementById("dataTableEditRelationshipToReporter").style.display = "";
						}
						console.log("listPersonalLoanProfile length : ", listPersonalLoanProfile.length);
						if (listPersonalLoanProfile.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listPersonalLoanProfile.length; i++) {
								var employment_status = listPersonalLoanProfile[i].employment_status;
								var employment_status_obj = rdt028.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_status);
								if (employment_status_obj) {
									employment_status = employment_status_obj.cls_code + " - " + employment_status_obj.description;
								}

								var employment_characteristic = listPersonalLoanProfile[i].employment_characteristic;
								var employment_characteristic_obj = rdt027.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_characteristic);
								if (employment_characteristic_obj) {
									employment_characteristic = employment_characteristic_obj.cls_code + " - " + employment_characteristic_obj.description;
								}

								var occupation = listPersonalLoanProfile[i].occupation;
								var occupation_obj = rdt043.find(eml => eml.cls_code == listPersonalLoanProfile[i].occupation);
								if (occupation_obj) {
									occupation = occupation_obj.cls_code + " - " + occupation_obj.description;
								}


								var contact_location = listPersonalLoanProfile[i].contact_location;
								var contact_location_obj = rdtP022.find(eml => eml.cls_code == listPersonalLoanProfile[i].contact_location);
								if (contact_location_obj) {
									contact_location = contact_location_obj.cls_code + " - " + contact_location_obj.description;
								}

								strHtml += '<tr id="rowPersonalLoanProfile_' + i + '">';
								strHtml += '<td class="action">';
								/*strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPersonalLoanProfile(' + i + ')"></i>';*/

								if (listPersonalLoanProfile[i].paramD == true) {
									strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" >';
								} else {
									strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" disabled>';
								}

								if (listPersonalLoanProfile[i].paramU == true) {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPersonalLoanProfile(' + i + ')"></i>';
								} else {
									strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
								}

								strHtml += '</td>';
								strHtml += '<td>' + listPersonalLoanProfile[i].data_date + '</td>';
								strHtml += '<td>' + employment_status + '</td>';
								strHtml += '<td>' + employment_characteristic + '</td>';
								strHtml += '<td>' + occupation + '</td>';
								strHtml += '<td>' + listPersonalLoanProfile[i].original_occupation + '</td>';
								strHtml += '<td>' + listPersonalLoanProfile[i].income_in_baht + '</td>';
								strHtml += '<td>' + listPersonalLoanProfile[i].other_debt_burden_in_baht + '</td>';
								strHtml += '<td>' + contact_location + '</td>';
								strHtml += '<td>' + listPersonalLoanProfile[i].dept_code + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = '';
							document.getElementById("dataTableEditPersonalLoanProfile").style.display = "";
						}

						management.cancelCounterpartyXId();
						management.cancelBusinessLoanProfile();
						management.cancelCounterpartyEntity();
						management.cancelRelationshipToReporter();
						management.cancelPersonalLoanProfile();
					}

					if (mode == 'copy') {
						/*	for(var obj in listCounterpartyXId) {delete obj['OBJID'];}
							for(var obj in listBusinessLoanProfile) {delete obj['OBJID'];}
							for(var obj in listCounterpartyEntity) {delete obj['OBJID'];}*/

						if (data_type == 'Juristic') {
							delete juristicCounterparty['OBJID'];
							delete juristicCounterparty['counterparty_id'];
							delete juristicCounterparty['GRPHID'];
						} else {
							delete ordinaryCounterparty['OBJID'];
							delete ordinaryCounterparty['counterparty_id'];
							delete ordinaryCounterparty['GRPHID'];
						}
					}

					management.getListJuristic($("#data_date").val());
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copyJuristic: function(obj) {

			rdt014 = classification.rdt014;
			rdt015 = classification.rdt015;
			rdt010 = classification.rdt010;
			rdt035 = classification.rdt035;
			rdt022 = classification.rdt022;
			rdt056 = classification.rdt056;
			rdtJCP13 = classification.rdtJCP13;
			rdt052 = classification.rdt056;
			rdt028 = classification.rdt028;
			rdt027 = classification.rdt027;
			rdt043 = classification.rdt043;

			listCounterpartyXId = [];
			listBusinessLoanProfile = [];
			listCounterpartyEntity = [];
			listRelationshipToReporter = [];
			listPersonalLoanProfile = [];
			data_type = obj.data_type;
			console.log("data_type : ", data_type);
			console.log("obj : ", obj);
			if (data_type == "Juristic") {
				juristicCounterparty = obj;
			} else {
				ordinaryCounterparty = obj;
			}

			management.editJuristic('copy');


			/*	var data = {};
				data.counterparty_id = obj.counterparty_id;
				data.pcs_dte = obj.pcs_dte;*/

			/*$.ajax({
				url: '/rdt/maintenance/ctp/jcp/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					listCounterpartyXId = res.counterpartyXId;
					listBusinessLoanProfile = res.businessLoanProfile;
					listCounterpartyEntity = res.counterpartyEntity;
					
					for(var obj in listCounterpartyXId) {delete obj['OBJID'];}
					for(var obj in listBusinessLoanProfile) {delete obj['OBJID'];}
					for(var obj in listCounterpartyEntity) {delete obj['OBJID'];}
		
					
					delete juristicCounterparty['OBJID'];
					delete juristicCounterparty['counterparty_id'];
			
					management.editJuristic();
					
				}, 
				error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});*/

		},
		submit: function() {



			//configData.data = {}

			configData.data_type = data_type;
			if (data_type == "Juristic") {
				configData.data = juristicCounterparty;
				configData.data.data_date = $("#data_date").val() || '';
				configData.data.counterparty_id = $("#counterparty_id").val() || '';
				configData.data.counterparty_type = $("#counterparty_type").val() || '';
				configData.data.title_thai = $("#title_thai").val() || '';
				configData.data.registered_business_name_thai = $("#registered_business_name_thai").val() || '';
				configData.data.title_english = $("#title_english").val() || '';
				configData.data.registered_business_name_english = $("#registered_business_name_english").val() || '';
				configData.data.registered_country = $("#registered_country").val() || '';
				configData.data.nationality_of_headquarter = $("#nationality_of_headquarter").val() || '';;
				configData.data.juristic_date = $("#juristic_date").val() || '';
				configData.data.primary_business_type = $("#primary_business_type").val() || '';
				configData.data.boi_flag = $("#boi_flag").val() || '';
				configData.data.adjust_flag = $("#adjust_flag").val() || '';
				configData.data.dept_code = $("#dept_code").val() || '';
			} else {
				configData.data = ordinaryCounterparty;
				configData.data.data_date = $("#ordinary_data_date").val() || '';
				configData.data.counterparty_id = $("#ordinary_counterparty_id").val() || '';
				configData.data.counterparty_type = $("#ordinary_counterparty_type").val() || '';
				configData.data.title_thai = $("#ordinary_title_thai").val() || '';
				configData.data.first_name_thai = $("#ordinary_first_name_thai").val() || '';
				configData.data.middle_name_thai = $("#ordinary_middle_name_thai").val() || '';
				configData.data.last_name_thai = $("#ordinary_last_name_thai").val() || '';
				configData.data.title_english = $("#ordinary_title_english").val() || '';
				configData.data.first_name_english = $("#ordinary_first_name_english").val() || '';;
				configData.data.middle_name_english = $("#ordinary_middle_name_english").val() || '';
				configData.data.last_name_english = $("#ordinary_last_name_english").val() || '';
				configData.data.country_of_residence = $("#ordinary_country_of_residence").val() || '';
				configData.data.nationality = $("#ordinary_nationality").val() || '';
				configData.data.birthdate = $("#ordinary_birthdate").val() || '';
				configData.data.adjust_flag = $("#ordinary_adjust_flag").val() || '';
				configData.data.dept_code = $("#ordinary_dept_code").val() || '';
			}

			configData.finalJuristicCounterparty = finalJuristicCounterparty;


			console.log('configData : ', configData);

			if (configData.data.data_date == '') {
				$("#data_date").addClass("is-invalid");
				$("#ordinary_data_date").addClass("is-invalid");
			} else {
				$("#data_date").removeClass("is-invalid");
				$("#ordinary_data_date").removeClass("is-invalid");
			}
			if (configData.data.counterparty_id == '') {
				$("#counterparty_id").addClass("is-invalid");
				$("#ordinary_counterparty_id").addClass("is-invalid");
			} else {
				$("#counterparty_id").removeClass("is-invalid");
				$("#ordinary_counterparty_id").removeClass("is-invalid");
			}
			if (data_type == "Juristic") {
				var display_name = $('input[name="display_name"]:checked').val();
				if (display_name == 'Thai') {
					configData.data.display_name = configData.data.registered_business_name_thai;
				} else {
					configData.data.display_name = configData.data.registered_business_name_english;
				}
			} else {
				var display_name = $('input[name="ordinary_display_name"]:checked').val();
				if (display_name == 'Thai') {
					configData.data.display_name = configData.data.title_thai + " " + configData.data.first_name_thai + " " + configData.data.last_name_thai;
					configData.data.display_name.replace("  ", "");
				} else {
					configData.data.display_name = configData.data.title_english + " " + configData.data.first_name_english + " " + configData.data.last_name_english;
					configData.data.display_name.replace("  ", "");
				}
			}


			if (configData.data.data_date != '' && configData.data.counterparty_id != '') {

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing',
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

			} else {
				toastr.error('Required Data');
			}

		},
		closeData: function() {
			page.search(numPage);

		},
		addCounterpartyXId: function() {

			var data_date = $("#data_date").val() || '';
			if (data_type == 'Ordinary') {
				data_date = $("#ordinary_data_date").val() || '';
			}
			$("#counterpartyxid_data_date").val(data_date);
			$("#dataTableAddCounterpartyXId").css("display", "");


		},


		confirmCounterpartyXId: function() {
			var counterparty_id = $("#ordinary_counterparty_id").val() || '';
			if (counterparty_id == '') { counterparty_id = $("#counterparty_id").val() || ''; }

			var data_date = $("#counterpartyxid_data_date").val() || '';
			var identification_type = $("#counterpartyxid_identification_type").val() || '';
			var identification_type_country = $("#counterpartyxid_identification_type_country").val() || '';
			var identification_number = $("#counterpartyxid_identification_number").val() || '';
			var branch_fi_code = $("#counterpartyxid_branch_fi_code").val() || '';
			var dept_code = $("#counterpartyxid_dept_code").val() || '';
			var adjust_flag = $("#counterpartyxid_adjust_flag").val() || '';

			console.log("confirmCounterpartyXId");
			console.log("identification_type : ", identification_type);
			console.log("identification_type_country : ", identification_type_country);
			console.log("identification_number : ", identification_number);

			if (data_date == '') { $("#counterpartyxid_data_date").addClass("is-invalid"); } else { $("#counterpartyxid_data_date").removeClass("is-invalid"); }
			if (identification_type == '') { $("#form-group_counterpartyxid_identification_type .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_counterpartyxid_identification_type  .select2-selection--single").removeClass("is-invalid"); }
			if (identification_type_country == '') { $("#form-group_counterpartyxid_identification_type_country .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_counterpartyxid_identification_type_country .select2-selection--single").removeClass("is-invalid"); }


			if (data_date != '' && identification_type != '' && identification_type_country != '') {
				var configData = {};
				configData.mode = 'add';
				configData.data = {
					"counterparty_id": counterparty_id,
					"data_date": data_date,
					"identification_type": identification_type,
					"identification_type_country": identification_type_country,
					"identification_number": identification_number,
					"branch_fi_code": branch_fi_code,
					"dept_code": dept_code,
					"OBJID": "",
					"tb": "MD_RDT_Counterparty_x_Id",
					"tbFinal": "MD_Final_Counterparty_x_Id",
					"adjust_flag": adjust_flag
				};

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelCounterpartyXId();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listCounterpartyXId = res.counterpartyXId;
									if (listCounterpartyXId.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listCounterpartyXId.length; i++) {

											var identification_type = listCounterpartyXId[i].identification_type;
											var identification_type_obj = rdt035.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type);
											if (identification_type_obj) {
												identification_type = identification_type_obj.cls_code + " - " + identification_type_obj.description;
											}

											var identification_type_country = listCounterpartyXId[i].identification_type_country;
											var identification_type_country_obj = rdt015.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type_country);
											if (identification_type_country_obj) {
												identification_type_country = identification_type_country_obj.cls_code + " - " + identification_type_country_obj.description;
											}

											var adjust_flag = listCounterpartyXId[i].adjust_flag;
											/*var adjust_flag_obj = rdtADJUST.find(eml => eml.cls_code == listCounterpartyXId[i].adjust_flag);
											if (adjust_flag_obj) {
												adjust_flag = adjust_flag_obj.cls_code + " - " + adjust_flag_obj.description;
											}*/

											strHtml += '<tr id="rowCounterpartyXId_' + i + '">';
											strHtml += '<td class="action">';
											if (listCounterpartyXId[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[i].OBJID + '" disabled>';
											}

											if (listCounterpartyXId[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyXId(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].data_date + '</td>';
											strHtml += '<td>' + identification_type + '</td>';
											strHtml += '<td>' + identification_type_country + '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].identification_number + '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].branch_fi_code + '</td>'
											strHtml += '<td>' + adjust_flag + '</td>'
											strHtml += '<td>' + listCounterpartyXId[i].dept_code + '</td>'
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditCounterpartyXId").innerHTML = strHtml;
										document.getElementById("dataTableEditCounterpartyXId").style.display = "";
									} else {
										document.getElementById("dataTableEditCounterpartyXId").innerHTML = "";
										document.getElementById("dataTableEditCounterpartyXId").style.display = "";
									}
								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelCounterpartyXId: function() {

			$("#counterpartyxid_data_date").val('');
			$("#counterpartyxid_identification_type").val('').change();
			$("#counterpartyxid_identification_type_country").val('').change();
			$("#counterpartyxid_identification_number").val('');
			$("#counterpartyxid_branch_fi_code").val('');
			$("#counterpartyxid_adjust_flag").val('').change();

			$("#counterpartyxid_data_date").removeClass("is-invalid");
			$("#counterpartyxid_identification_type").removeClass("is-invalid");
			$("#counterpartyxid_identification_type_country").removeClass("is-invalid");

			$("#dataTableAddCounterpartyXId").css("display", "none");

		},
		editCounterpartyXId: function(index) {

			var strHtml = '';
			strHtml += '<td class="action">';
			strHtml += '<i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditCounterpartyXId(' + index + ')"></i>';
			strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditCounterpartyXId(' + index + ')"></i>';
			strHtml += '</td>';
			strHtml += '<td><div class="form-group">';
			strHtml += '<div class="input-group date" id="reservationdatecounterpartyxid_' + index + '" name="reservationdatecounterpartyxid_' + index + '" data-target-input="nearest">';
			strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdatecounterpartyxid_' + index + '" id="counterpartyxid_data_date_' + index + '" name = "counterpartyxid_data_date_' + index + '"/>';
			strHtml += '<div class="input-group-append" data-target="#reservationdatecounterpartyxid_' + index + '" data-toggle="datetimepicker">';
			strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div>';
			strHtml += '</div></div></div></td>';
			strHtml += '<td><div class="form-group" id="form-group_counterpartyxid_identification_type_' + index + '"><select id="counterpartyxid_identification_type_' + index + '" name="counterpartyxid_identification_type_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';
			strHtml += '<td><div class="form-group" id="form-group_counterpartyxid_identification_type_country_' + index + '"><select id="counterpartyxid_identification_type_country_' + index + '" name="counterpartyxid_identification_type_country_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';
			strHtml += '<td><div class="form-group"><input type="text" id="counterpartyxid_identification_number_' + index + '" name="counterpartyxid_identification_number_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group"><input type="text" id="counterpartyxid_branch_fi_code_' + index + '" name="counterpartyxid_branch_fi_code_' + index + '" class="form-control  form-control-sm"></div></td>';
			/*			
						strHtml += '<td><div class="form-group"><input type="text" id="counterpartyxid_adjust_flag_' + index + '" name="counterpartyxid_adjust_flag_' + index + '" class="form-control  form-control-sm"></div></td>';
						*/
			strHtml += '<td><div class="form-group" id="form-group_counterpartyxid_adjust_flag_' + index + '"><select id="counterpartyxid_adjust_flag_' + index + '" name="counterpartyxid_adjust_flag_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';

			strHtml += '<td><div class="form-group" id="form-group_counterpartyxid_dept_code_' + index + '"><select id="counterpartyxid_dept_code_' + index + '" name="counterpartyxid_dept_code_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';

			document.getElementById("rowCounterpartyXId_" + index).innerHTML = strHtml;
			document.getElementById("counterpartyxid_identification_type_" + index).innerHTML = str035;
			document.getElementById("counterpartyxid_identification_type_country_" + index).innerHTML = str015;
			document.getElementById("counterpartyxid_dept_code_" + index).innerHTML = strHtmlDeptCodeCPID;
			document.getElementById("counterpartyxid_adjust_flag_" + index).innerHTML = strADJUST;
			$('#reservationdatecounterpartyxid_' + index).datetimepicker({ format: 'DD/MM/YYYY', });

			var objCounterpartyXId = listCounterpartyXId[index];

			$("#counterpartyxid_data_date_" + index).val(objCounterpartyXId.data_date);
			$("#counterpartyxid_identification_type_" + index).val(objCounterpartyXId.identification_type).change();
			$("#counterpartyxid_identification_type_country_" + index).val(objCounterpartyXId.identification_type_country).change();
			$("#counterpartyxid_identification_number_" + index).val(objCounterpartyXId.identification_number);
			$("#counterpartyxid_branch_fi_code_" + index).val(objCounterpartyXId.branch_fi_code);
			$("#counterpartyxid_adjust_flag_" + index).val(objCounterpartyXId.adjust_flag).change();
			$("#counterpartyxid_dept_code_" + index).val(objCounterpartyXId.dept_code).change();





			$('.select2').select2({ dropdownParent: $('body') });

		},
		confirmEditCounterpartyXId: function(index) {
			var data_date = $("#counterpartyxid_data_date_" + index).val() || '';
			var identification_type = $("#counterpartyxid_identification_type_" + index).val() || '';
			var identification_type_country = $("#counterpartyxid_identification_type_country_" + index).val() || '';
			var identification_number = $("#counterpartyxid_identification_number_" + index).val() || '';
			var branch_fi_code = $("#counterpartyxid_branch_fi_code_" + index).val() || '';
			var adjust_flag = $("#counterpartyxid_adjust_flag_" + index).val() || '';
			var dept_code = $("#counterpartyxid_dept_code_" + index).val() || '';

			console.log("dept_code : ", dept_code);

			if (data_date == '') { $("#counterpartyxid_data_date_" + index).addClass("is-invalid"); } else { $("#counterpartyxid_data_date_" + index).removeClass("is-invalid"); }
			if (identification_type == '') { $("#form-group_counterpartyxid_identification_type_" + index + " .select2-selection--single").addClass("is-invalid"); } else { $("form-group_counterpartyxid_identification_type_" + index + " .select2-selection--single").removeClass("is-invalid"); }
			if (identification_type_country == '') { $("#form-group_counterpartyxid_identification_type_country_" + index + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_counterpartyxid_identification_type_country_" + index + " .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && identification_type != '' && identification_type_country != '') {
				var objCounterpartyXId = listCounterpartyXId[index];
				objCounterpartyXId.data_date = data_date;
				objCounterpartyXId.identification_type = identification_type;
				objCounterpartyXId.identification_type_country = identification_type_country;
				objCounterpartyXId.identification_number = identification_number;
				objCounterpartyXId.branch_fi_code = branch_fi_code;
				objCounterpartyXId.dept_code = dept_code;
				objCounterpartyXId.adjust_flag = adjust_flag;
				objCounterpartyXId.tb = "MD_RDT_Counterparty_x_Id";
				objCounterpartyXId.tbFinal = "MD_Final_Counterparty_x_Id";


				var configData = {};
				configData.mode = 'edit';
				configData.data = objCounterpartyXId

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelCounterpartyXId();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listCounterpartyXId = res.counterpartyXId;
									if (listCounterpartyXId.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listCounterpartyXId.length; i++) {

											var identification_type = listCounterpartyXId[i].identification_type;
											var identification_type_obj = rdt035.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type);
											if (identification_type_obj) {
												identification_type = identification_type_obj.cls_code + " - " + identification_type_obj.description;
											}

											var identification_type_country = listCounterpartyXId[i].identification_type_country;
											var identification_type_country_obj = rdt015.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type_country);
											if (identification_type_country_obj) {
												identification_type_country = identification_type_country_obj.cls_code + " - " + identification_type_country_obj.description;
											}

											var adjust_flag = listCounterpartyXId[i].adjust_flag;
											/*	var adjust_flag_obj = rdtADJUST.find(eml => eml.cls_code == listCounterpartyXId[i].adjust_flag);
												if (adjust_flag_obj) {
													adjust_flag = adjust_flag_obj.cls_code + " - " + adjust_flag_obj.description;
												}
	*/
											strHtml += '<tr id="rowCounterpartyXId_' + i + '">';
											strHtml += '<td class="action">';
											if (listCounterpartyXId[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[i].OBJID + '" disabled>';
											}

											if (listCounterpartyXId[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyXId(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].data_date + '</td>';
											strHtml += '<td>' + identification_type + '</td>';
											strHtml += '<td>' + identification_type_country + '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].identification_number + '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].branch_fi_code + '</td>'
											strHtml += '<td>' + adjust_flag + '</td>'
											strHtml += '<td>' + listCounterpartyXId[i].dept_code + '</td>'
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditCounterpartyXId").innerHTML = strHtml;
										document.getElementById("dataTableEditCounterpartyXId").style.display = "";
									} else {
										document.getElementById("dataTableEditCounterpartyXId").innerHTML = "";
										document.getElementById("dataTableEditCounterpartyXId").style.display = "";
									}
								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}
		},
		cancelEditCounterpartyXId: function(index) {

			var objCounterpartyXId = listCounterpartyXId[index];


			listCounterpartyXId[index] = objCounterpartyXId;

			var identification_type = listCounterpartyXId[index].identification_type;
			var identification_type_obj = rdt035.find(eml => eml.cls_code == listCounterpartyXId[index].identification_type);
			if (identification_type_obj) {
				identification_type = identification_type_obj.cls_code + " - " + identification_type_obj.description;
			}

			var identification_type_country = listCounterpartyXId[index].identification_type_country;
			var identification_type_country_obj = rdt015.find(eml => eml.cls_code == listCounterpartyXId[index].identification_type_country);
			if (identification_type_country_obj) {
				identification_type_country = identification_type_country_obj.cls_code + " - " + identification_type_country_obj.description;
			}
			var adjust_flag = listCounterpartyXId[index].adjust_flag;
			/*var adjust_flag_obj = rdtADJUST.find(eml => eml.cls_code == listCounterpartyXId[index].adjust_flag);
			if (adjust_flag_obj) {
				adjust_flag = adjust_flag_obj.cls_code + " - " + adjust_flag_obj.description;
			}*/
			console.log("listCounterpartyXId : ", listCounterpartyXId);
			var strHtml = '';
			strHtml += '<td class="action">';
			/*strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + index + '">';
			strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyXId(' + index + ')"></i>';*/
			if (listCounterpartyXId[index].paramD == true) {
				strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[index].OBJID + '" >';
			} else {
				strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[index].OBJID + '" disabled>';
			}

			if (listCounterpartyXId[index].paramU == true) {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyXId(' + index + ')"></i>';
			} else {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
			}
			strHtml += '</td>';
			strHtml += '<td>' + listCounterpartyXId[index].data_date + '</td>';
			strHtml += '<td>' + identification_type + '</td>';
			strHtml += '<td>' + identification_type_country + '</td>';
			strHtml += '<td>' + listCounterpartyXId[index].identification_number + '</td>';
			strHtml += '<td>' + listCounterpartyXId[index].branch_fi_code + '</td>';
			strHtml += '<td>' + adjust_flag + '</td>'
			strHtml += '<td>' + listCounterpartyXId[index].dept_code + '</td>';

			document.getElementById("rowCounterpartyXId_" + index).innerHTML = strHtml;


		},

		deleteCounterpartyXId: function() {

			deleteRow = [];
			deleteTbChild = 'MD_RDT_Counterparty_x_Id'
			$("input[name='selectCounterpartyXId']:checked").each(function(i) {
				deleteRow[i] = $(this).val();
			});
			fcnCodeDelete = 'COUNTERPARTY_CPID';
			document.getElementById('modal_delete_dataTbChild').innerHTML = '' + deleteRow.length;
			$("#modal-deleteTbChild").modal({ backdrop: "static", keyboard: false, show: true });

		},

		confirmRemoveTbChild: function() {
			$("#modal-deleteTbChild").modal("hide");
			var data = {};

			data.objIds = deleteRow.toString();
			data.tb = deleteTbChild;
			data.fcnCode = fcnCodeDelete;

			console.log('data : ', data);
			var res = $.ajax({
				url: '/rdt/maintenance/ctp/jcp/remove2',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					if (res.status == "SUCCESS") {
						toastr.success('Delete Data Successfully');
						management.cancelCounterpartyXId();

						juristicCounterparty.tbFinal = tbFinal;
						var data = juristicCounterparty;
						if (data_type == "Ordinary") {
							ordinaryCounterparty.tbFinal = tbFinal;
							data = ordinaryCounterparty;
						}
						data.data_type = data_type;


						$.ajax({
							url: '/rdt/maintenance/ctp/jcp/detail',
							type: "POST",
							data: JSON.stringify(data), // look here!
							contentType: 'application/json; charset=utf-8',
							dataType: "json",
							crossDomain: true,
							success: function(res) {
								console.log(res);
								if (deleteTbChild == 'MD_RDT_Counterparty_x_Id') {


									listCounterpartyXId = res.counterpartyXId;
									if (listCounterpartyXId.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listCounterpartyXId.length; i++) {

											var identification_type = listCounterpartyXId[i].identification_type;
											var identification_type_obj = rdt035.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type);
											if (identification_type_obj) {
												identification_type = identification_type_obj.cls_code + " - " + identification_type_obj.description;
											}

											var identification_type_country = listCounterpartyXId[i].identification_type_country;
											var identification_type_country_obj = rdt015.find(eml => eml.cls_code == listCounterpartyXId[i].identification_type_country);
											if (identification_type_country_obj) {
												identification_type_country = identification_type_country_obj.cls_code + " - " + identification_type_country_obj.description;
											}

											strHtml += '<tr id="rowCounterpartyXId_' + i + '">';
											strHtml += '<td class="action">';
											if (listCounterpartyXId[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectCounterpartyXId" value="' + listCounterpartyXId[i].OBJID + '" disabled>';
											}

											if (listCounterpartyXId[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyXId(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].data_date + '</td>';
											strHtml += '<td>' + identification_type + '</td>';
											strHtml += '<td>' + identification_type_country + '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].identification_number + '</td>';
											strHtml += '<td>' + listCounterpartyXId[i].branch_fi_code + '</td>'
											strHtml += '<td>' + listCounterpartyXId[i].dept_code + '</td>'
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditCounterpartyXId").innerHTML = strHtml;
										document.getElementById("dataTableEditCounterpartyXId").style.display = "";
									} else {
										document.getElementById("dataTableEditCounterpartyXId").innerHTML = "";
										document.getElementById("dataTableEditCounterpartyXId").style.display = "";
									}
								}


								console.log('deleteTbChild : ', deleteTbChild);
								if (deleteTbChild == 'MD_RDT_Business_Loan_Profile') {
									listBusinessLoanProfile = res.businessLoanProfile;
									console.log('listBusinessLoanProfile : ', listBusinessLoanProfile);
									if (listBusinessLoanProfile.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listBusinessLoanProfile.length; i++) {
											var main_factory_country = listBusinessLoanProfile[i].main_factory_country;
											var main_factory_country_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_country);
											if (main_factory_country_obj) {
												main_factory_country = main_factory_country_obj.cls_code + " - " + main_factory_country_obj.description;
											}

											var main_factory_location = listBusinessLoanProfile[i].main_factory_location;
											var main_factory_location_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_location);
											if (main_factory_location_obj) {
												main_factory_location = main_factory_location_obj.cls_code + " - " + main_factory_location_obj.description;
											}

											var standardized_firm_size = listBusinessLoanProfile[i].standardized_firm_size;
											var standardized_firm_size_obj = rdt056.find(eml => eml.cls_code == listBusinessLoanProfile[i].standardized_firm_size);
											if (standardized_firm_size_obj) {
												standardized_firm_size = standardized_firm_size_obj.cls_code + " - " + standardized_firm_size_obj.description;
											}

											strHtml += '<tr id="rowBusinessLoanProfile_' + i + '">';
											strHtml += '<td class="action">';

											if (listBusinessLoanProfile[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" disabled>';
											}

											if (listBusinessLoanProfile[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBusinessLoanProfile(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].data_date + '</td>';
											strHtml += '<td>' + main_factory_country + '</td>';
											strHtml += '<td>' + main_factory_location + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].labor + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].domestic_income_in_baht + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].export_income_in_baht + '</td>';
											strHtml += '<td>' + standardized_firm_size + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = strHtml;
										document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
									} else {
										document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = "";
										document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
									}
								}
								if (deleteTbChild == 'MD_RDT_Counterparty_Entity') {
									listCounterpartyEntity = res.counterpartyEntity;
									if (listCounterpartyEntity.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listCounterpartyEntity.length; i++) {
											strHtml += '<tr id="rowCounterpartyEntity_' + i + '">';
											strHtml += '<td class="action">';
											if (listCounterpartyEntity[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" disabled>';
											}

											if (listCounterpartyEntity[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyEntity(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].data_date + '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].entity_id + '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditCounterpartyEntity").innerHTML = strHtml;
										document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
									} else {
										document.getElementById("dataTableEditCounterpartyEntity").innerHTML = "";
										document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
									}
								}
								if (deleteTbChild == 'MD_RDT_Relationship_To_Reporter') {
									listRelationshipToReporter = res.relationshipToReporter;
									if (listRelationshipToReporter.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listRelationshipToReporter.length; i++) {

											var relationship_to_reporter_type = listRelationshipToReporter[i].relationship_to_reporter_type;
											var relationship_to_reporter_type_obj = rdt052.find(eml => eml.cls_code == listRelationshipToReporter[i].relationship_to_reporter_type);
											if (relationship_to_reporter_type_obj) {
												relationship_to_reporter_type = relationship_to_reporter_type_obj.cls_code + " - " + relationship_to_reporter_type_obj.description;
											}

											strHtml += '<tr id="rowRelationshipToReporter_' + i + '">';
											strHtml += '<td class="action">';
											if (listRelationshipToReporter[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" disabled>';
											}

											if (listRelationshipToReporter[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelationshipToReporter(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listRelationshipToReporter[i].data_date + '</td>';
											strHtml += '<td>' + relationship_to_reporter_type + '</td>';
											strHtml += '<td>' + listRelationshipToReporter[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										console.log('strHtml :', strHtml);
										document.getElementById("dataTableEditRelationshipToReporter").innerHTML = strHtml;
										document.getElementById("dataTableEditRelationshipToReporter").style.display = "";
									} else {
										document.getElementById("dataTableEditRelationshipToReporter").innerHTML = "";
										document.getElementById("dataTableEditRelationshipToReporter").style.display = "";
									}
								}

								if (deleteTbChild == 'MD_RDT_Personal_Loan_Profile') {
									listPersonalLoanProfile = res.personalLoanProfile;
									if (listPersonalLoanProfile.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listPersonalLoanProfile.length; i++) {

											var employment_status = listPersonalLoanProfile[i].employment_status;
											var employment_status_obj = rdt028.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_status);
											if (employment_status_obj) {
												employment_status = employment_status_obj.cls_code + " - " + employment_status_obj.description;
											}

											var employment_characteristic = listPersonalLoanProfile[i].employment_characteristic;
											var employment_characteristic_obj = rdt027.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_characteristic);
											if (employment_characteristic_obj) {
												employment_characteristic = employment_characteristic_obj.cls_code + " - " + employment_characteristic_obj.description;
											}

											var occupation = listPersonalLoanProfile[i].occupation;
											var occupation_obj = rdt043.find(eml => eml.cls_code == listPersonalLoanProfile[i].occupation);
											if (occupation_obj) {
												occupation = occupation_obj.cls_code + " - " + occupation_obj.description;
											}


											var contact_location = listPersonalLoanProfile[i].contact_location;
											var contact_location_obj = rdtP022.find(eml => eml.cls_code == listPersonalLoanProfile[i].contact_location);
											if (contact_location_obj) {
												contact_location = contact_location_obj.cls_code + " - " + contact_location_obj.description;
											}

											strHtml += '<tr id="rowPersonalLoanProfile_' + i + '">';
											strHtml += '<td class="action">';

											if (listPersonalLoanProfile[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" disabled>';
											}

											if (listPersonalLoanProfile[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPersonalLoanProfile(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].data_date + '</td>';
											strHtml += '<td>' + employment_status + '</td>';
											strHtml += '<td>' + employment_characteristic + '</td>';
											strHtml += '<td>' + occupation + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].original_occupation + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].income_in_baht + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].other_debt_burden_in_baht + '</td>';
											strHtml += '<td>' + contact_location + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = strHtml;
										document.getElementById("dataTableEditPersonalLoanProfile").style.display = "";
									} else {
										document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = "";
										document.getElementById("dataTableEditPersonalLoanProfile").style.display = "";
									}
								}
							}, error: function(xhr, ajaxOptions, thrownError) {
								toastr.error("Get Data Error");
							}
						});

					} else {
						toastr.error('Failed delete data ! ' + res.msg);
					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error('Failed delete data ! Please inform the relevant person.');
				}
			});
		},

		////////////////////////////BusinessLoanProfile////////////////////

		addBusinessLoanProfile: function() {
			var data_date = $("#data_date").val() || '';
			if (data_type == 'Ordinary') {
				data_date = $("#ordinary_data_date").val() || '';
			}
			$("#businessloanprofile_data_date").val(data_date);
			$("#dataTableAddBusinessLoanProfile").css("display", "");
		},
		selectMainFactoryLocation: function(id) {


			var data = {};
			data.clsId = "P022";
			data.dataSet = "";
			var table = $('#tableMainFactoryLocation').DataTable();
			document.getElementById("dataTableMainFactoryLocation").innerHTML = '';
			table.clear().draw();
			table.destroy();
			$.ajax({
				url: '/rdt/classification/list',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					var option = res.list;
					var strHtml = '';
					option.forEach(option => {
						option.id = id;
						var obj = JSON.stringify(option);
						strHtml += "<tr ondblclick='management.selectRoleMainFactoryLocation(" + obj + ")'>";
						strHtml += '<td>' + option.cls_code + '</td>';
						strHtml += '<td>' + option.description + '</td>';

						strHtml += '</tr>'
					});
					document.getElementById("dataTableMainFactoryLocation").innerHTML = strHtml;
					setTimeout(function() {
						management.updateTableMainFactoryLocation();
						$("#modalMainFactoryLocation").modal({ backdrop: "static", keyboard: false, show: true });
					}, 300);
				}, error: function(xhr, ajaxOptions, thrownError) {
					page.updateTable();
					toastr.error("Search Data Error");
				}
			});


		},
		selectRoleMainFactoryLocation: function(obj) {
			document.getElementById(obj.id).value = obj.cls_code + " - " + obj.description;
			setTimeout(function() { $("#modalMainFactoryLocation").modal("hide"); }, 100);

		},


		updateTableMainFactoryLocation: function() {

			$("#tableMainFactoryLocation").DataTable();

		},

		confirmBusinessLoanProfile: function() {
			var counterparty_id = $("#ordinary_counterparty_id").val() || '';
			if (counterparty_id == '') { counterparty_id = $("#counterparty_id").val() || ''; }

			var data_date = $("#businessloanprofile_data_date").val() || '';
			var main_factory_country = $("#businessloanprofile_main_factory_country").val() || '';
			var main_factory_location_des = $("#businessloanprofile_main_factory_location").val() || '';
			var labor = $("#businessloanprofile_labor").val() || '';
			var domestic_income_in_baht = $("#businessloanprofile_domestic_income_in_baht").val() || '';
			var export_income_in_baht = $("#businessloanprofile_export_income_in_baht").val() || '';
			var standardized_firm_size = $("#businessloanprofile_standardized_firm_size").val() || '';
			var myArray = main_factory_location_des.split(" - ");
			var main_factory_location = myArray[0];
			var dept_code = $("#businessloanprofile_dept_code").val() || '';

			if (data_date == '') { $("#businessloanprofile_data_date").addClass("is-invalid"); } else { $("#businessloanprofile_data_date").removeClass("is-invalid"); }
			if (main_factory_country == '') { $("#form-group-businessloanprofile_main_factory_country .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-businessloanprofile_main_factory_country .select2-selection--single").removeClass("is-invalid"); }
			if (standardized_firm_size == '') { $("#form-group-businessloanprofile_standardized_firm_size .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-businessloanprofile_standardized_firm_size .select2-selection--single").removeClass("is-invalid"); }


			if (data_date != '' && main_factory_country != '' && standardized_firm_size != '') {

				var configData = {};
				configData.mode = 'add';
				configData.data = {
					"counterparty_id": counterparty_id,
					"data_date": data_date,
					"main_factory_country": main_factory_country,
					"main_factory_location": main_factory_location,
					"labor": labor,
					"domestic_income_in_baht": domestic_income_in_baht,
					"export_income_in_baht": export_income_in_baht,
					"standardized_firm_size": standardized_firm_size,
					"dept_code": dept_code,
					"OBJID": "",
					"tb": "MD_RDT_Business_Loan_Profile",
					"tbFinal": "MD_Final_Business_Loan_Profile",
				};

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelBusinessLoanProfile();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;

							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listBusinessLoanProfile = res.businessLoanProfile;
									if (listBusinessLoanProfile.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listBusinessLoanProfile.length; i++) {
											var main_factory_country = listBusinessLoanProfile[i].main_factory_country;
											var main_factory_country_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_country);
											if (main_factory_country_obj) {
												main_factory_country = main_factory_country_obj.cls_code + " - " + main_factory_country_obj.description;
											}

											var main_factory_location = listBusinessLoanProfile[i].main_factory_location;
											var main_factory_location_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_location);
											if (main_factory_location_obj) {
												main_factory_location = main_factory_location_obj.cls_code + " - " + main_factory_location_obj.description;
											}

											var standardized_firm_size = listBusinessLoanProfile[i].standardized_firm_size;
											var standardized_firm_size_obj = rdt056.find(eml => eml.cls_code == listBusinessLoanProfile[i].standardized_firm_size);
											if (standardized_firm_size_obj) {
												standardized_firm_size = standardized_firm_size_obj.cls_code + " - " + standardized_firm_size_obj.description;
											}

											strHtml += '<tr id="rowBusinessLoanProfile_' + i + '">';
											strHtml += '<td class="action">';

											if (listBusinessLoanProfile[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" disabled>';
											}

											if (listBusinessLoanProfile[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBusinessLoanProfile(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].data_date + '</td>';
											strHtml += '<td>' + main_factory_country + '</td>';
											strHtml += '<td>' + main_factory_location + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].labor + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].domestic_income_in_baht + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].export_income_in_baht + '</td>';
											strHtml += '<td>' + standardized_firm_size + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = strHtml;
										document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
									} else {
										document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = "";
										document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
									}
								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});
						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelBusinessLoanProfile: function() {

			$("#businessloanprofile_data_date").val('');
			$("#businessloanprofile_main_factory_country").val('').change();
			$("#businessloanprofile_main_factory_location").val('').change();
			$("#businessloanprofile_labor").val('');
			$("#businessloanprofile_domestic_income_in_baht").val('');
			$("#businessloanprofile_export_income_in_baht").val('');
			$("#businessloanprofile_standardized_firm_size").val('').change();


			$("#businessloanprofile_data_date").removeClass("is-invalid");
			$("#businessloanprofile_main_factory_country").removeClass("is-invalid");
			$("#businessloanprofile_main_factory_location").removeClass("is-invalid");
			$("#businessloanprofile_standardized_firm_size").removeClass("is-invalid");

			$("#dataTableAddBusinessLoanProfile").css("display", "none");

		},
		editBusinessLoanProfile: function(index) {

			var strHtml = '';
			strHtml += '<td class="action">';
			strHtml += '<i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditBusinessLoanProfile(' + index + ')"></i>';
			strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditBusinessLoanProfile(' + index + ')"></i>';
			strHtml += '</td>';
			strHtml += '<td><div class="form-group"><div class="input-group date" id="reservationdatecancelBusinessLoanProfile_' + index + '" name="reservationdatecancelBusinessLoanProfile_' + index + '" data-target-input="nearest">';
			strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdatecancelBusinessLoanProfile_' + index + '" id="businessloanprofile_data_date_' + index + '" name = "businessloanprofile_data_date_' + index + '"/>';
			strHtml += '<div class="input-group-append" data-target="#reservationdatecancelBusinessLoanProfile_' + index + '" data-toggle="datetimepicker">';
			strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div></div></div></div></td>';
			strHtml += '<td><div class="form-group" id="form-group-businessloanprofile_main_factory_country_' + index + '"><select id="businessloanprofile_main_factory_country_' + index + '" name="businessloanprofile_main_factory_country_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';

			var idBusinessloanprofile_main_factory_location = 'businessloanprofile_main_factory_location_' + index;
			strHtml += '<td><div class="form-group"><input id="businessloanprofile_main_factory_location_' + index + '" name="businessloanprofile_main_factory_location_' + index + '" class="form-control  form-control-sm"  onclick="management.selectMainFactoryLocation(\'' + idBusinessloanprofile_main_factory_location + '\')" /></div></td>';
			strHtml += '<td><div class="form-group"><input type="text" id="businessloanprofile_labor_' + index + '" name="businessloanprofile_labor_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group"><input type="number" id="businessloanprofile_domestic_income_in_baht_' + index + '" name="businessloanprofile_domestic_income_in_baht_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group"><input type="number" id="businessloanprofile_export_income_in_baht_' + index + '" name="businessloanprofile_export_income_in_baht_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group" id="form-group-businessloanprofile_standardized_firm_size_' + index + '"><select id="businessloanprofile_standardized_firm_size_' + index + '" name="businessloanprofile_standardized_firm_size_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';
			strHtml += '<td><div class="form-group" id="form-group_businessloanprofile_dept_code_' + index + '"><select id="businessloanprofile_dept_code_' + index + '" name="businessloanprofile_dept_code_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';

			document.getElementById("rowBusinessLoanProfile_" + index).innerHTML = strHtml;

			document.getElementById("businessloanprofile_main_factory_country_" + index).innerHTML = str015;
			document.getElementById("businessloanprofile_main_factory_location_" + index).innerHTML = strP022;
			document.getElementById("businessloanprofile_standardized_firm_size_" + index).innerHTML = str056;
			document.getElementById("businessloanprofile_dept_code_" + index).innerHTML = strHtmlDeptCodeBLP;

			$('#reservationdatecancelBusinessLoanProfile_' + index).datetimepicker({ format: 'DD/MM/YYYY', });

			var objBusinessLoanProfile = listBusinessLoanProfile[index];

			$("#businessloanprofile_data_date_" + index).val(objBusinessLoanProfile.data_date);
			$("#businessloanprofile_main_factory_country_" + index).val(objBusinessLoanProfile.main_factory_country).change();

			/*	$("#businessloanprofile_main_factory_location_"+index).val(objBusinessLoanProfile.main_factory_location).change();*/
			var main_factory_location = objBusinessLoanProfile.main_factory_location;
			var main_factory_location_obj = rdtP022.find(eml => eml.cls_code == objBusinessLoanProfile.main_factory_location);
			if (main_factory_location_obj) {
				main_factory_location = main_factory_location_obj.cls_code + " - " + main_factory_location_obj.description;
			}
			$("#businessloanprofile_main_factory_location_" + index).val(main_factory_location);

			$("#businessloanprofile_labor_" + index).val(objBusinessLoanProfile.labor);
			$("#businessloanprofile_domestic_income_in_baht_" + index).val(objBusinessLoanProfile.domestic_income_in_baht);
			$("#businessloanprofile_export_income_in_baht_" + index).val(objBusinessLoanProfile.export_income_in_baht);
			$("#businessloanprofile_standardized_firm_size_" + index).val(objBusinessLoanProfile.standardized_firm_size).change();
			$("#businessloanprofile_dept_code_" + index).val(objBusinessLoanProfile.dept_code).change();
			$('.select2').select2({ dropdownParent: $('body') });

		},
		confirmEditBusinessLoanProfile: function(index) {

			var data_date = $("#businessloanprofile_data_date_" + index).val() || '';
			var main_factory_country = $("#businessloanprofile_main_factory_country_" + index).val() || '';
			var main_factory_location_des = $("#businessloanprofile_main_factory_location_" + index).val() || '';
			var labor = $("#businessloanprofile_labor_" + index).val() || '';
			var domestic_income_in_baht = $("#businessloanprofile_domestic_income_in_baht_" + index).val() || '';
			var export_income_in_baht = $("#businessloanprofile_export_income_in_baht_" + index).val() || '';
			var standardized_firm_size = $("#businessloanprofile_standardized_firm_size_" + index).val() || '';
			var myArray = main_factory_location_des.split(" - ");
			var main_factory_location = myArray[0];
			var dept_code = $("#businessloanprofile_dept_code_" + index).val() || '';

			if (data_date == '') { $("#businessloanprofile_data_date_" + index).addClass("is-invalid"); } else { $("#businessloanprofile_data_date_" + index).removeClass("is-invalid"); }
			if (main_factory_country == '') { $("#form-group-businessloanprofile_main_factory_country_" + index + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-businessloanprofile_main_factory_country_" + index + " .select2-selection--single").removeClass("is-invalid"); }
			if (standardized_firm_size == '') { $("#form-group-businessloanprofile_standardized_firm_size_" + index + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-businessloanprofile_standardized_firm_size_" + index + " .select2-selection--single").removeClass("is-invalid"); }


			if (data_date != '' && main_factory_country != '' && standardized_firm_size != '') {

				var objBusinessLoanProfile = listBusinessLoanProfile[index];
				objBusinessLoanProfile.data_date = data_date;
				objBusinessLoanProfile.main_factory_country = main_factory_country;
				objBusinessLoanProfile.main_factory_location = main_factory_location;
				objBusinessLoanProfile.labor = labor;
				objBusinessLoanProfile.domestic_income_in_baht = domestic_income_in_baht;
				objBusinessLoanProfile.export_income_in_baht = export_income_in_baht;
				objBusinessLoanProfile.standardized_firm_size = standardized_firm_size;
				objBusinessLoanProfile.dept_code = dept_code;
				objBusinessLoanProfile.tb = "MD_RDT_Business_Loan_Profile";
				objBusinessLoanProfile.tbFinal = "MD_Final_Business_Loan_Profile";

				var configData = {};
				configData.mode = 'edit';
				configData.data = objBusinessLoanProfile
				//listBusinessLoanProfile[index] = objBusinessLoanProfile;

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelBusinessLoanProfile();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;

							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listBusinessLoanProfile = res.businessLoanProfile;
									if (listBusinessLoanProfile.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listBusinessLoanProfile.length; i++) {
											var main_factory_country = listBusinessLoanProfile[i].main_factory_country;
											var main_factory_country_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_country);
											if (main_factory_country_obj) {
												main_factory_country = main_factory_country_obj.cls_code + " - " + main_factory_country_obj.description;
											}

											var main_factory_location = listBusinessLoanProfile[i].main_factory_location;
											var main_factory_location_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_location);
											if (main_factory_location_obj) {
												main_factory_location = main_factory_location_obj.cls_code + " - " + main_factory_location_obj.description;
											}

											var standardized_firm_size = listBusinessLoanProfile[i].standardized_firm_size;
											var standardized_firm_size_obj = rdt056.find(eml => eml.cls_code == listBusinessLoanProfile[i].standardized_firm_size);
											if (standardized_firm_size_obj) {
												standardized_firm_size = standardized_firm_size_obj.cls_code + " - " + standardized_firm_size_obj.description;
											}

											strHtml += '<tr id="rowBusinessLoanProfile_' + i + '">';
											strHtml += '<td class="action">';

											if (listBusinessLoanProfile[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" disabled>';
											}

											if (listBusinessLoanProfile[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBusinessLoanProfile(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].data_date + '</td>';
											strHtml += '<td>' + main_factory_country + '</td>';
											strHtml += '<td>' + main_factory_location + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].labor + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].domestic_income_in_baht + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].export_income_in_baht + '</td>';
											strHtml += '<td>' + standardized_firm_size + '</td>';
											strHtml += '<td>' + listBusinessLoanProfile[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = strHtml;
										document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
									} else {
										document.getElementById("dataTableEditBusinessLoanProfile").innerHTML = "";
										document.getElementById("dataTableEditBusinessLoanProfile").style.display = "";
									}
								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});
						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelEditBusinessLoanProfile: function(i) {

			var objBusinessLoanProfile = listBusinessLoanProfile[i];


			listBusinessLoanProfile[i] = objBusinessLoanProfile;

			var main_factory_country = listBusinessLoanProfile[i].main_factory_country;
			var main_factory_country_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_country);
			if (main_factory_country_obj) {
				main_factory_country = main_factory_country_obj.cls_code + " - " + main_factory_country_obj.description;
			}

			var main_factory_location = listBusinessLoanProfile[i].main_factory_location;
			var main_factory_location_obj = rdtP022.find(eml => eml.cls_code == listBusinessLoanProfile[i].main_factory_location);
			if (main_factory_location_obj) {
				main_factory_location = main_factory_location_obj.cls_code + " - " + main_factory_location_obj.description;
			}

			var standardized_firm_size = listBusinessLoanProfile[i].standardized_firm_size;
			var standardized_firm_size_obj = rdt056.find(eml => eml.cls_code == listBusinessLoanProfile[i].standardized_firm_size);
			if (standardized_firm_size_obj) {
				standardized_firm_size = standardized_firm_size_obj.cls_code + " - " + standardized_firm_size_obj.description;
			}
			var strHtml = "";
			strHtml += '<tr id="rowBusinessLoanProfile_' + i + '">';
			strHtml += '<td class="action">';
			/*strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '">';
			strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBusinessLoanProfile(' + i + ')"></i>';
	*/
			if (listBusinessLoanProfile[i].paramD == true) {
				strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" >';
			} else {
				strHtml += '<input type="checkbox" name="selectBusinessLoanProfile" value="' + listBusinessLoanProfile[i].OBJID + '" disabled>';
			}

			if (listBusinessLoanProfile[i].paramU == true) {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBusinessLoanProfile(' + i + ')"></i>';
			} else {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
			}

			strHtml += '</td>';
			strHtml += '<td>' + listBusinessLoanProfile[i].data_date + '</td>';
			strHtml += '<td>' + main_factory_country + '</td>';
			strHtml += '<td>' + main_factory_location + '</td>';
			strHtml += '<td>' + listBusinessLoanProfile[i].labor + '</td>';
			strHtml += '<td>' + listBusinessLoanProfile[i].domestic_income_in_baht + '</td>';
			strHtml += '<td>' + listBusinessLoanProfile[i].export_income_in_baht + '</td>';
			strHtml += '<td>' + standardized_firm_size + '</td>';
			strHtml += '<td>' + listBusinessLoanProfile[i].dept_code + '</td>';

			strHtml += "</tr>";

			document.getElementById("rowBusinessLoanProfile_" + i).innerHTML = strHtml;


		},

		deleteBusinessLoanProfile: function(index) {
			deleteRow = [];
			deleteTbChild = 'MD_RDT_Business_Loan_Profile'
			$('input[name="selectBusinessLoanProfile"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			fcnCodeDelete = 'COUNTERPARTY_BLP';
			document.getElementById('modal_delete_dataTbChild').innerHTML = '' + deleteRow.length;
			$("#modal-deleteTbChild").modal({ backdrop: "static", keyboard: false, show: true });


		},

		////////////////////////////CounterpartyEntity////////////////////
		addCounterpartyEntity: function() {
			var data_date = $("#data_date").val() || '';
			if (data_type == 'Ordinary') {
				data_date = $("#ordinary_data_date").val() || '';
			}
			$("#counterpartyentity_data_date").val(data_date);
			$("#dataTableAddCounterpartyEntity").css("display", "");
		},

		confirmCounterpartyEntity: function() {
			var counterparty_id = $("#ordinary_counterparty_id").val() || '';
			if (counterparty_id == '') { counterparty_id = $("#counterparty_id").val() || ''; }

			var data_date = $("#counterpartyentity_data_date").val() || '';
			var entity_id = $("#counterpartyentity_entity_id").val() || '';
			var dept_code = $("#counterpartyentity_dept_code").val() || '';

			if (data_date == '') { $("#counterpartyentity_data_date").addClass("is-invalid"); } else { $("#counterpartyentity_data_date").removeClass("is-invalid"); }
			if (entity_id == '') { $("#counterpartyentity_entity_id").addClass("is-invalid"); } else { $("#counterpartyentity_entity_id").removeClass("is-invalid"); }


			if (data_date != '' && entity_id != '') {

				var configData = {};
				configData.mode = 'add';
				configData.data = {
					"counterparty_id": counterparty_id,
					"data_date": data_date,
					"entity_id": entity_id,
					"dept_code": dept_code,
					"OBJID": "",
					"tb": "MD_RDT_Counterparty_Entity",
					"tbFinal": "MD_Final_Counterparty_Entity",
				};

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelCounterpartyEntity();
							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listCounterpartyEntity = res.counterpartyEntity;
									if (listCounterpartyEntity.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listCounterpartyEntity.length; i++) {
											strHtml += '<tr id="rowCounterpartyEntity_' + i + '">';
											strHtml += '<td class="action">';
											if (listCounterpartyEntity[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" disabled>';
											}

											if (listCounterpartyEntity[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyEntity(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].data_date + '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].entity_id + '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditCounterpartyEntity").innerHTML = strHtml;
										document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
									} else {
										document.getElementById("dataTableEditCounterpartyEntity").innerHTML = "";
										document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
									}

								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelCounterpartyEntity: function() {

			$("#counterpartyentity_data_date").val('');
			$("#counterpartyentity_entity_id").val('');

			$("#counterpartyentity_data_date").removeClass("is-invalid");
			$("#counterpartyentity_entity_id").removeClass("is-invalid");

			$("#dataTableAddCounterpartyEntity").css("display", "none");

		},
		editCounterpartyEntity: function(index) {

			var strHtml = '';
			strHtml += '<td class="action">';
			strHtml += '<i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditCounterpartyEntity(' + index + ')"></i>';
			strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditCounterpartyEntity(' + index + ')"></i>';
			strHtml += '</td>';
			strHtml += '<td><div class="form-group">';
			strHtml += '<div class="input-group date" id="reservationdatecounterpartyentity_' + index + '" name="reservationdatecounterpartyentity_' + index + '" data-target-input="nearest">';
			strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdatecounterpartyentity_' + index + '" id="counterpartyentity_data_date_' + index + '" name = "counterpartyentity_data_date_' + index + '"/>';
			strHtml += '<div class="input-group-append" data-target="#reservationdatecounterpartyentity_' + index + '" data-toggle="datetimepicker">';
			strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div>';
			strHtml += '</div></div></div></td>';
			strHtml += '<td><div class="form-group"><input type="text" id="counterpartyentity_entity_id_' + index + '" name="counterpartyentity_entity_id_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group" id="form-group_counterpartyentity_dept_code_' + index + '"><select id="counterpartyentity_dept_code_' + index + '" name="counterpartyentity_dept_code_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';

			document.getElementById("rowCounterpartyEntity_" + index).innerHTML = strHtml;
			document.getElementById("counterpartyentity_dept_code_" + index).innerHTML = strHtmlDeptCodeCPEN;
			$('#reservationdatecounterpartyentity_' + index).datetimepicker({ format: 'DD/MM/YYYY', });

			var objCounterpartyEntity = listCounterpartyEntity[index];

			$("#counterpartyentity_data_date_" + index).val(objCounterpartyEntity.data_date);
			$("#counterpartyentity_entity_id_" + index).val(objCounterpartyEntity.entity_id);
			$("#counterpartyentity_dept_code_" + index).val(objCounterpartyEntity.dept_code).change();

		},
		confirmEditCounterpartyEntity: function(index) {
			var data_date = $("#counterpartyentity_data_date_" + index).val() || '';
			var entity_id = $("#counterpartyentity_entity_id_" + index).val() || '';
			var dept_code = $("#counterpartyentity_dept_code_" + index).val() || '';

			if (data_date == '') { $("#counterpartyentity_data_date_" + index).addClass("is-invalid"); } else { $("#counterpartyentity_data_date_" + index).removeClass("is-invalid"); }
			if (entity_id == '') { $("#counterpartyentity_entity_id_" + index).addClass("is-invalid"); } else { $("#counterpartyentity_entity_id_" + index).removeClass("is-invalid"); }


			if (data_date != '' && entity_id != '') {

				var objCounterpartyEntity = listCounterpartyEntity[index];
				objCounterpartyEntity.data_date = data_date;
				objCounterpartyEntity.entity_id = entity_id;
				objCounterpartyEntity.dept_code = dept_code;
				objCounterpartyEntity.tb = "MD_RDT_Counterparty_Entity";
				objCounterpartyEntity.tbFinal = "MD_Final_Counterparty_Entity";

				var configData = {};
				configData.mode = 'edit';
				configData.data = objCounterpartyEntity

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelCounterpartyEntity();
							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listCounterpartyEntity = res.counterpartyEntity;
									if (listCounterpartyEntity.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listCounterpartyEntity.length; i++) {
											strHtml += '<tr id="rowCounterpartyEntity_' + i + '">';
											strHtml += '<td class="action">';
											if (listCounterpartyEntity[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" disabled>';
											}

											if (listCounterpartyEntity[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyEntity(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].data_date + '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].entity_id + '</td>';
											strHtml += '<td>' + listCounterpartyEntity[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditCounterpartyEntity").innerHTML = strHtml;
										document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
									} else {
										document.getElementById("dataTableEditCounterpartyEntity").innerHTML = "";
										document.getElementById("dataTableEditCounterpartyEntity").style.display = "";
									}

								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}
		},
		cancelEditCounterpartyEntity: function(i) {

			var objCounterpartyXId = listCounterpartyXId[i];


			listCounterpartyXId[i] = objCounterpartyXId;
			var strHtml = '';
			strHtml += '<tr id="rowCounterpartyEntity_' + i + '">';
			strHtml += '<td class="action">';
			/*strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '">';
			strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyEntity(' + i + ')"></i>';*/
			if (listCounterpartyEntity[i].paramD == true) {
				strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" >';
			} else {
				strHtml += '<input type="checkbox" name="selectCounterpartyEntity" value="' + listCounterpartyEntity[i].OBJID + '" disabled>';
			}

			if (listCounterpartyEntity[i].paramU == true) {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCounterpartyEntity(' + i + ')"></i>';
			} else {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
			}

			strHtml += '</td>';
			strHtml += '<td>' + listCounterpartyEntity[i].data_date + '</td>';
			strHtml += '<td>' + listCounterpartyEntity[i].entity_id + '</td>';
			strHtml += '<td>' + listCounterpartyEntity[i].dept_code + '</td>';

			strHtml += "</tr>";

			document.getElementById("rowCounterpartyEntity_" + i).innerHTML = strHtml;
		},

		deleteCounterpartyEntity: function(index) {
			deleteRow = [];
			deleteTbChild = 'MD_RDT_Counterparty_Entity'
			$('input[name="selectCounterpartyEntity"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			fcnCodeDelete = 'COUNTERPARTY_CPEN';
			document.getElementById('modal_delete_dataTbChild').innerHTML = '' + deleteRow.length;
			$("#modal-deleteTbChild").modal({ backdrop: "static", keyboard: false, show: true });
		},


		////////////////////////////RelationshipToReporter////////////////////
		addRelationshipToReporter: function() {
			var data_date = $("#data_date").val() || '';
			if (data_type == 'Ordinary') {
				data_date = $("#ordinary_data_date").val() || '';
			}
			$("#relationshipToReporter_data_date").val(data_date);
			$("#dataTableAddRelationshipToReporter").css("display", "");
		},

		confirmRelationshipToReporter: function() {
			var counterparty_id = $("#ordinary_counterparty_id").val() || '';
			if (counterparty_id == '') { counterparty_id = $("#counterparty_id").val() || ''; }

			var data_date = $("#relationshipToReporter_data_date").val() || '';
			var relationship_to_reporter_type = $("#relationship_to_reporter_type").val() || '';
			var dept_code = $("#relationshipToReporter_dept_code").val() || '';

			if (data_date == '') { $("#relationshipToReporter_data_date").addClass("is-invalid"); } else { $("#relationshipToReporter_data_date").removeClass("is-invalid"); }
			if (relationship_to_reporter_type == '') { $("#form-group-relationship_to_reporter_type .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-relationship_to_reporter_type .select2-selection--single").removeClass("is-invalid"); }


			if (data_date != '' && relationship_to_reporter_type != '') {

				var configData = {};
				configData.mode = 'add';
				configData.data = {
					"counterparty_id": counterparty_id,
					"data_date": data_date,
					"relationship_to_reporter_type": relationship_to_reporter_type,
					"dept_code": dept_code,
					"OBJID": "",
					"tb": "MD_RDT_Relationship_To_Reporter",
					"tbFinal": "MD_Final_Relationship_To_Reporter",
				};
				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelRelationshipToReporter();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listRelationshipToReporter = res.relationshipToReporter;
									if (listRelationshipToReporter.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listRelationshipToReporter.length; i++) {

											var relationship_to_reporter_type = listRelationshipToReporter[i].relationship_to_reporter_type;
											var relationship_to_reporter_type_obj = rdt052.find(eml => eml.cls_code == listRelationshipToReporter[i].relationship_to_reporter_type);
											if (relationship_to_reporter_type_obj) {
												relationship_to_reporter_type = relationship_to_reporter_type_obj.cls_code + " - " + relationship_to_reporter_type_obj.description;
											}

											strHtml += '<tr id="rowRelationshipToReporter_' + i + '">';
											strHtml += '<td class="action">';
											if (listRelationshipToReporter[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" disabled>';
											}

											if (listRelationshipToReporter[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelationshipToReporter(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listRelationshipToReporter[i].data_date + '</td>';
											strHtml += '<td>' + relationship_to_reporter_type + '</td>';
											strHtml += '<td>' + listRelationshipToReporter[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										console.log('strHtml :', strHtml);
										document.getElementById("dataTableEditRelationshipToReporter").innerHTML = strHtml;
										document.getElementById("dataTableEditRelationshipToReporter").style.display = "";
									} else {
										document.getElementById("dataTableEditRelationshipToReporter").innerHTML = "";
										document.getElementById("dataTableEditRelationshipToReporter").style.display = "";
									}

								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelRelationshipToReporter: function() {

			$("#relationshipToReporter_data_date").val('');
			$("#relationship_to_reporter_type").val('').change();

			$("#relationshipToReporter_data_date").removeClass("is-invalid");
			$("#relationship_to_reporter_type").removeClass("is-invalid");

			$("#dataTableAddRelationshipToReporter").css("display", "none");

		},
		editRelationshipToReporter: function(index) {

			var strHtml = '';
			strHtml += '<td class="action">';
			strHtml += '<i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditRelationshipToReporter(' + index + ')"></i>';
			strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditRelationshipToReporter(' + index + ')"></i>';
			strHtml += '</td>';
			strHtml += '<td><div class="form-group">';
			strHtml += '<div class="input-group date" id="reservationdateRelationshipToReporter_' + index + '" name="reservationdateRelationshipToReporter_' + index + '" data-target-input="nearest">';
			strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateRelationshipToReporter_' + index + '" id="relationshipToReporter_data_date_' + index + '" name = "relationshipToReporter_data_date_' + index + '"/>';
			strHtml += '<div class="input-group-append" data-target="#reservationdateRelationshipToReporter_' + index + '" data-toggle="datetimepicker">';
			strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div>';
			strHtml += '</div></div></div></td>';
			strHtml += '<td><div class="form-group" id="form-group-relationship_to_reporter_type_' + index + '"><select id="relationshipToReporter_relationship_to_reporter_type_' + index + '" name="relationshipToReporter_relationship_to_reporter_type_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';
			strHtml += '<td><div class="form-group" id="form-group_relationshipToReporter_dept_code_' + index + '"><select id="relationshipToReporter_dept_code_' + index + '" name="relationshipToReporter_dept_code_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';

			document.getElementById("rowRelationshipToReporter_" + index).innerHTML = strHtml;
			document.getElementById("relationshipToReporter_relationship_to_reporter_type_" + index).innerHTML = str052;
			document.getElementById("relationshipToReporter_dept_code_" + index).innerHTML = strHtmlDeptCodeRTR;
			$('#reservationdateRelationshipToReporter_' + index).datetimepicker({ format: 'DD/MM/YYYY', });

			var objRelationshipToReporter = listRelationshipToReporter[index];

			$("#relationshipToReporter_data_date_" + index).val(objRelationshipToReporter.data_date);
			$("#relationshipToReporter_relationship_to_reporter_type_" + index).val(objRelationshipToReporter.relationship_to_reporter_type);
			$("#relationshipToReporter_dept_code_" + index).val(objRelationshipToReporter.dept_code).change();

			$('.select2').select2({ dropdownParent: $('body') });

		},
		confirmEditRelationshipToReporter: function(index) {
			var data_date = $("#relationshipToReporter_data_date_" + index).val() || '';
			var relationship_to_reporter_type = $("#relationshipToReporter_relationship_to_reporter_type_" + index).val() || '';
			var dept_code = $("#relationshipToReporter_dept_code_" + index).val() || '';

			if (data_date == '') { $("#relationshipToReporter_data_date_" + index).addClass("is-invalid"); } else { $("#relationshipToReporter_data_date_").removeClass("is-invalid"); }
			if (relationship_to_reporter_type == '') { $("#form-group-relationship_to_reporter_type_" + index + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-relationship_to_reporter_type_" + index + " .select2-selection--single").removeClass("is-invalid"); }


			if (data_date != '' && relationship_to_reporter_type != '') {

				var objRelationshipToReporter = listRelationshipToReporter[index];
				objRelationshipToReporter.data_date = data_date;
				objRelationshipToReporter.relationship_to_reporter_type = relationship_to_reporter_type;
				objRelationshipToReporter.dept_code = dept_code;
				objRelationshipToReporter.tb = "MD_RDT_Relationship_To_Reporter";
				objRelationshipToReporter.tbFinal = "MD_Final_Relationship_To_Reporter";


				var configData = {};
				configData.mode = 'edit';
				configData.data = objRelationshipToReporter


				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelRelationshipToReporter();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listRelationshipToReporter = res.relationshipToReporter;
									if (listRelationshipToReporter.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listRelationshipToReporter.length; i++) {

											var relationship_to_reporter_type = listRelationshipToReporter[i].relationship_to_reporter_type;
											var relationship_to_reporter_type_obj = rdt052.find(eml => eml.cls_code == listRelationshipToReporter[i].relationship_to_reporter_type);
											if (relationship_to_reporter_type_obj) {
												relationship_to_reporter_type = relationship_to_reporter_type_obj.cls_code + " - " + relationship_to_reporter_type_obj.description;
											}

											strHtml += '<tr id="rowRelationshipToReporter_' + i + '">';
											strHtml += '<td class="action">';
											if (listRelationshipToReporter[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" disabled>';
											}

											if (listRelationshipToReporter[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelationshipToReporter(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}
											strHtml += '</td>';
											strHtml += '<td>' + listRelationshipToReporter[i].data_date + '</td>';
											strHtml += '<td>' + relationship_to_reporter_type + '</td>';
											strHtml += '<td>' + listRelationshipToReporter[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										console.log('strHtml :', strHtml);
										document.getElementById("dataTableEditRelationshipToReporter").innerHTML = strHtml;
										document.getElementById("dataTableEditRelationshipToReporter").style.display = "";
									} else {
										document.getElementById("dataTableEditRelationshipToReporter").innerHTML = "";
										document.getElementById("dataTableEditRelationshipToReporter").style.display = "";
									}

								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelEditRelationshipToReporter: function(index) {
			var objRelationshipToReporter = listRelationshipToReporter[i];
			listRelationshipToReporter[i] = objRelationshipToReporter;

			var relationship_to_reporter_type = listRelationshipToReporter[i].relationship_to_reporter_type;
			var relationship_to_reporter_type_obj = rdt052.find(eml => eml.cls_code == listRelationshipToReporter[i].relationship_to_reporter_type);
			if (relationship_to_reporter_type_obj) {
				relationship_to_reporter_type = relationship_to_reporter_type_obj.cls_code + " - " + relationship_to_reporter_type_obj.description;
			}
			var strHtml = '';
			strHtml += '<tr id="rowRelationshipToReporter_' + i + '">';
			strHtml += '<td class="action">';
			/*strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '">';
			strHtml += '<i class="fa fa-edit" aria-hidden="true" onclick="management.editRelationshipToReporter(' + i + ')"></i>';*/

			if (listRelationshipToReporter[i].paramD == true) {
				strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" >';
			} else {
				strHtml += '<input type="checkbox" name="selectRelationshipToReporter" value="' + listRelationshipToReporter[i].OBJID + '" disabled>';
			}

			if (listRelationshipToReporter[i].paramU == true) {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editRelationshipToReporter(' + i + ')"></i>';
			} else {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
			}
			strHtml += '</td>';
			strHtml += '<td>' + listRelationshipToReporter[i].data_date + '</td>';
			strHtml += '<td>' + relationship_to_reporter_type + '</td>';
			strHtml += '<td>' + listRelationshipToReporter[i].dept_code + '</td>';
			strHtml += "</tr>";
			document.getElementById("rowRelationshipToReporter_" + index).innerHTML = strHtml;



		},
		deleteRelationshipToReporter: function(index) {
			deleteRow = [];
			deleteTbChild = 'MD_RDT_Relationship_To_Reporter'
			$('input[name="selectRelationshipToReporter"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			fcnCodeDelete = 'COUNTERPARTY_RTR';
			document.getElementById('modal_delete_dataTbChild').innerHTML = '' + deleteRow.length;
			$("#modal-deleteTbChild").modal({ backdrop: "static", keyboard: false, show: true });
		},
		////////////////////////////PersonalLoanProfile////////////////////
		addPersonalLoanProfile: function() {
			var data_date = $("#data_date").val() || '';
			if (data_type == 'Ordinary') {
				data_date = $("#ordinary_data_date").val() || '';
			}
			$("#personalloanprofile_data_date").val(data_date);
			$("#dataTableAddPersonalLoanProfile").css("display", "");
		},

		confirmPersonalLoanProfile: function() {
			var counterparty_id = $("#ordinary_counterparty_id").val() || '';
			if (counterparty_id == '') { counterparty_id = $("#counterparty_id").val() || ''; }

			var data_date = $("#personalloanprofile_data_date").val() || '';
			var employment_status = $("#personalloanprofile_employment_status").val() || '';
			var employment_characteristic = $("#personalloanprofile_employment_characteristic").val() || '';
			var occupation = $("#personalloanprofile_occupation").val() || '';
			var original_occupation = $("#personalloanprofile_original_occupation").val() || '';
			var income_in_baht = $("#personalloanprofile_income_in_baht").val() || '';
			var other_debt_burden_in_baht = $("#personalloanprofile_other_debt_burden_in_baht").val() || '';
			var contact_location_des = $("#personalloanprofile_contact_location").val() || '';
			var myArray = contact_location_des.split(" - ");
			var contact_location = myArray[0];
			var dept_code = $("#personalloanprofile_dept_code").val() || '';

			if (data_date == '') { $("#personalloanprofile_data_date").addClass("is-invalid"); } else { $("#personalloanprofile_data_date").removeClass("is-invalid"); }
			if (employment_status == '') { $("#form-group-personalloanprofile_employment_status .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-personalloanprofile_employment_status .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && employment_status != '') {

				var configData = {};
				configData.mode = 'add';
				configData.data = {
					"counterparty_id": counterparty_id,
					"data_date": data_date,
					"employment_status": employment_status,
					"employment_characteristic": employment_characteristic,
					"occupation": occupation,
					"original_occupation": original_occupation,
					"income_in_baht": income_in_baht,
					"other_debt_burden_in_baht": other_debt_burden_in_baht,
					"contact_location": contact_location,
					"dept_code": dept_code,
					"OBJID": "",
					"tb": "MD_RDT_Personal_Loan_Profile",
					"tbFinal": "MD_Final_Personal_Loan_Profile",
				};

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelPersonalLoanProfile();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listPersonalLoanProfile = res.personalLoanProfile;
									console.log(listPersonalLoanProfile);
									if (listPersonalLoanProfile.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listPersonalLoanProfile.length; i++) {

											var employment_status = listPersonalLoanProfile[i].employment_status;
											var employment_status_obj = rdt028.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_status);
											if (employment_status_obj) {
												employment_status = employment_status_obj.cls_code + " - " + employment_status_obj.description;
											}

											var employment_characteristic = listPersonalLoanProfile[i].employment_characteristic;
											var employment_characteristic_obj = rdt027.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_characteristic);
											if (employment_characteristic_obj) {
												employment_characteristic = employment_characteristic_obj.cls_code + " - " + employment_characteristic_obj.description;
											}

											var occupation = listPersonalLoanProfile[i].occupation;
											var occupation_obj = rdt043.find(eml => eml.cls_code == listPersonalLoanProfile[i].occupation);
											if (occupation_obj) {
												occupation = occupation_obj.cls_code + " - " + occupation_obj.description;
											}


											var contact_location = listPersonalLoanProfile[i].contact_location;
											var contact_location_obj = rdtP022.find(eml => eml.cls_code == listPersonalLoanProfile[i].contact_location);
											if (contact_location_obj) {
												contact_location = contact_location_obj.cls_code + " - " + contact_location_obj.description;
											}

											strHtml += '<tr id="rowPersonalLoanProfile_' + i + '">';
											strHtml += '<td class="action">';

											if (listPersonalLoanProfile[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" disabled>';
											}

											if (listPersonalLoanProfile[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPersonalLoanProfile(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].data_date + '</td>';
											strHtml += '<td>' + employment_status + '</td>';
											strHtml += '<td>' + employment_characteristic + '</td>';
											strHtml += '<td>' + occupation + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].original_occupation + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].income_in_baht + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].other_debt_burden_in_baht + '</td>';
											strHtml += '<td>' + contact_location + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = strHtml;
										document.getElementById("dataTableEditPersonalLoanProfile").style.display = "";
									} else {
										document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = "";
										document.getElementById("dataTableEditPersonalLoanProfile").style.display = "";
									}

								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelPersonalLoanProfile: function() {



			$("#personalloanprofile_data_date").val('');
			$("#personalloanprofile_employment_status").val('').change();
			$("#personalloanprofile_employment_characteristic").val('').change();
			$("#personalloanprofile_occupation").val('').change();
			$("#personalloanprofile_original_occupation").val('');
			$("#personalloanprofile_income_in_baht").val('');
			$("#personalloanprofile_other_debt_burden_in_baht").val('');
			$("#personalloanprofile_contact_location").val('');


			$("#personalloanprofile_data_date").removeClass("is-invalid");
			$("#personalloanprofile_employment_status").removeClass("is-invalid");


			$("#dataTableAddPersonalLoanProfile").css("display", "none");

		},
		editPersonalLoanProfile: function(index) {

			var strHtml = '';
			strHtml += '<td class="action">';
			strHtml += '<i class="fas fa-check" aria-hidden="true" onclick="management.confirmEditPersonalLoanProfile(' + index + ')"></i>';
			strHtml += '<i class="fas fa-times" aria-hidden="true" onclick="management.cancelEditPersonalLoanProfile(' + index + ')"></i>';
			strHtml += '</td>';
			strHtml += '<td><div class="form-group"><div class="input-group date" id="reservationdatecancelPersonalLoanProfile_' + index + '" name="reservationdatecancelPersonalLoanProfile_' + index + '" data-target-input="nearest">';
			strHtml += '<input type="text" class="form-control datetimepicker-input form-control-sm" data-target="#reservationdatecancelPersonalLoanProfile_' + index + '" id="personalloanprofile_data_date_' + index + '" name = "personalloanprofile_data_date_' + index + '"/>';
			strHtml += '<div class="input-group-append" data-target="#reservationdatecancelPersonalLoanProfile_' + index + '" data-toggle="datetimepicker">';
			strHtml += '<div class="input-group-text"><i class="fa fa-calendar"></i></div></div></div></div></td>';


			strHtml += '<td><div class="form-group" id="form-group-personalloanprofile_employment_status_' + index + '"><select id="personalloanprofile_employment_status_' + index + '" name="personalloanprofile_employment_status_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';
			strHtml += '<td><div class="form-group" id="form-group-personalloanprofile_employment_characteristic_' + index + '"><select id="personalloanprofile_employment_characteristic_' + index + '" name="personalloanprofile_employment_characteristic_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';
			strHtml += '<td><div class="form-group" id="form-group-personalloanprofile_occupation_' + index + '"><select id="personalloanprofile_occupation_' + index + '" name="personalloanprofile_occupation_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';

			strHtml += '<td><div class="form-group"><input type="text" id="personalloanprofile_original_occupation_' + index + '" name="personalloanprofile_original_occupation_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group"><input type="number" id="personalloanprofile_income_in_baht_' + index + '" name="personalloanprofile_income_in_baht_' + index + '" class="form-control  form-control-sm"></div></td>';
			strHtml += '<td><div class="form-group"><input type="number" id="personalloanprofile_other_debt_burden_in_baht_' + index + '" name="personalloanprofile_other_debt_burden_in_baht_' + index + '" class="form-control  form-control-sm"></div></td>';

			var idPersonalloanprofile_contact_location = 'personalloanprofile_contact_location_' + index;
			strHtml += '<td><div class="form-group"><input id="personalloanprofile_contact_location_' + index + '" name="personalloanprofile_contact_location_' + index + '" class="form-control  form-control-sm"  onclick="management.selectMainFactoryLocation(\'' + idPersonalloanprofile_contact_location + '\')" /></div></td>';
			strHtml += '<td><div class="form-group" id="form-group_personalloanprofile_dept_code_' + index + '"><select id="personalloanprofile_dept_code_' + index + '" name="personalloanprofile_dept_code_' + index + '" class="form-control select2  form-control-sm" style="width: 100%;"></select></div></td>';


			document.getElementById("rowPersonalLoanProfile_" + index).innerHTML = strHtml;

			document.getElementById("personalloanprofile_employment_status_" + index).innerHTML = str028;
			document.getElementById("personalloanprofile_employment_characteristic_" + index).innerHTML = str027;
			document.getElementById("personalloanprofile_occupation_" + index).innerHTML = str043;
			document.getElementById("personalloanprofile_dept_code_" + index).innerHTML = strHtmlDeptCodePLP;
			$('#reservationdatecancelPersonalLoanProfile_' + index).datetimepicker({ format: 'DD/MM/YYYY', });

			var objPersonalLoanProfile = listPersonalLoanProfile[index];

			$("#personalloanprofile_data_date_" + index).val(objPersonalLoanProfile.data_date);
			$("#personalloanprofile_employment_status_" + index).val(objPersonalLoanProfile.employment_status).change();
			$("#personalloanprofile_employment_characteristic_" + index).val(objPersonalLoanProfile.employment_characteristic).change();
			$("#personalloanprofile_occupation_" + index).val(objPersonalLoanProfile.occupation).change();

			console.log('cc : ', objPersonalLoanProfile);
			$("#personalloanprofile_original_occupation_" + index).val(objPersonalLoanProfile.original_occupation);
			$("#personalloanprofile_income_in_baht_" + index).val(objPersonalLoanProfile.income_in_baht);
			$("#personalloanprofile_other_debt_burden_in_baht_" + index).val(objPersonalLoanProfile.other_debt_burden_in_baht);

			var contact_location = objPersonalLoanProfile.contact_location;
			var contact_location_obj = rdtP022.find(eml => eml.cls_code == objPersonalLoanProfile.contact_location_obj);
			if (contact_location_obj) {
				contact_location = contact_location_obj.cls_code + " - " + contact_location_obj.description;
			}
			$("#personalloanprofile_contact_location_" + index).val(contact_location);
			$("#personalloanprofile_dept_code_" + index).val(objPersonalLoanProfile.dept_code).change();

			$('.select2').select2({ dropdownParent: $('body') });

		},
		confirmEditPersonalLoanProfile: function(index) {

			var data_date = $("#personalloanprofile_data_date_" + index).val() || '';
			var employment_status = $("#personalloanprofile_employment_status_" + index).val() || '';
			var employment_characteristic = $("#personalloanprofile_employment_characteristic_" + index).val() || '';
			var occupation = $("#personalloanprofile_occupation_" + index).val() || '';
			var original_occupation = $("#personalloanprofile_original_occupation_" + index).val() || '';
			var income_in_baht = $("#personalloanprofile_income_in_baht_" + index).val() || '';
			var other_debt_burden_in_baht = $("#personalloanprofile_other_debt_burden_in_baht_" + index).val() || '';
			var contact_location_des = $("#personalloanprofile_contact_location_" + index).val() || '';
			var myArray = contact_location_des.split(" - ");
			var contact_location = myArray[0];
			var dept_code = $("#personalloanprofile_dept_code_" + index).val() || '';

			if (data_date == '') { $("#personalloanprofile_data_date_" + index).addClass("is-invalid"); } else { $("#personalloanprofile_data_date_" + index).removeClass("is-invalid"); }
			if (employment_status == '') { $("#form-group-personalloanprofile_employment_status_" + index + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-personalloanprofile_employment_status_" + index + " .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && employment_status != '') {
				var objPersonalLoanProfile = listPersonalLoanProfile[index];

				objPersonalLoanProfile.data_date = data_date;
				objPersonalLoanProfile.employment_status = employment_status;
				objPersonalLoanProfile.employment_characteristic = employment_characteristic;
				objPersonalLoanProfile.occupation = occupation;
				objPersonalLoanProfile.original_occupation = original_occupation;
				objPersonalLoanProfile.income_in_baht = income_in_baht;
				objPersonalLoanProfile.other_debt_burden_in_baht = other_debt_burden_in_baht;
				objPersonalLoanProfile.contact_location = contact_location;
				objPersonalLoanProfile.dept_code = dept_code;
				objPersonalLoanProfile.tb = "MD_RDT_Personal_Loan_Profile";
				objPersonalLoanProfile.tbFinal = "MD_Final_Personal_Loan_Profile";

				var configData = {};
				configData.mode = 'edit';
				configData.data = objPersonalLoanProfile

				$.ajax({
					url: '/rdt/maintenance/ctp/jcp/processing2',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							management.cancelPersonalLoanProfile();

							juristicCounterparty.tbFinal = tbFinal;
							var data = juristicCounterparty;
							if (data_type == "Ordinary") {
								ordinaryCounterparty.tbFinal = tbFinal;
								data = ordinaryCounterparty;
							}
							data.data_type = data_type;


							$.ajax({
								url: '/rdt/maintenance/ctp/jcp/detail',
								type: "POST",
								data: JSON.stringify(data), // look here!
								contentType: 'application/json; charset=utf-8',
								dataType: "json",
								crossDomain: true,
								success: function(res) {
									console.log(res);
									listPersonalLoanProfiled = res.personalLoanProfile;
									if (listPersonalLoanProfile.length > 0) {
										var strHtml = '';
										for (var i = 0; i < listPersonalLoanProfile.length; i++) {

											var employment_status = listPersonalLoanProfile[i].employment_status;
											var employment_status_obj = rdt028.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_status);
											if (employment_status_obj) {
												employment_status = employment_status_obj.cls_code + " - " + employment_status_obj.description;
											}

											var employment_characteristic = listPersonalLoanProfile[i].employment_characteristic;
											var employment_characteristic_obj = rdt027.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_characteristic);
											if (employment_characteristic_obj) {
												employment_characteristic = employment_characteristic_obj.cls_code + " - " + employment_characteristic_obj.description;
											}

											var occupation = listPersonalLoanProfile[i].occupation;
											var occupation_obj = rdt043.find(eml => eml.cls_code == listPersonalLoanProfile[i].occupation);
											if (occupation_obj) {
												occupation = occupation_obj.cls_code + " - " + occupation_obj.description;
											}


											var contact_location = listPersonalLoanProfile[i].contact_location;
											var contact_location_obj = rdtP022.find(eml => eml.cls_code == listPersonalLoanProfile[i].contact_location);
											if (contact_location_obj) {
												contact_location = contact_location_obj.cls_code + " - " + contact_location_obj.description;
											}

											strHtml += '<tr id="rowPersonalLoanProfile_' + i + '">';
											strHtml += '<td class="action">';

											if (listPersonalLoanProfile[i].paramD == true) {
												strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" >';
											} else {
												strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" disabled>';
											}

											if (listPersonalLoanProfile[i].paramU == true) {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPersonalLoanProfile(' + i + ')"></i>';
											} else {
												strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
											}

											strHtml += '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].data_date + '</td>';
											strHtml += '<td>' + employment_status + '</td>';
											strHtml += '<td>' + employment_characteristic + '</td>';
											strHtml += '<td>' + occupation + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].original_occupation + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].income_in_baht + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].other_debt_burden_in_baht + '</td>';
											strHtml += '<td>' + contact_location + '</td>';
											strHtml += '<td>' + listPersonalLoanProfile[i].dept_code + '</td>';
											strHtml += "</tr>";
										}
										document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = strHtml;
										document.getElementById("dataTableEditPersonalLoanProfile").style.display = "";
									} else {
										document.getElementById("dataTableEditPersonalLoanProfile").innerHTML = "";
										document.getElementById("dataTableEditPersonalLoanProfile").style.display = "";
									}

								}, error: function(xhr, ajaxOptions, thrownError) {
									toastr.error("Get Data Error");
								}
							});

						} else {
							toastr.error('Failed save data ! ' + res.msg);
						}

					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed save data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelEditPersonalLoanProfile: function(i) {
			var objPersonalLoanProfile = listPersonalLoanProfile[i];


			listPersonalLoanProfile[i] = objPersonalLoanProfile;

			var employment_status = listPersonalLoanProfile[i].employment_status;
			var employment_status_obj = rdt028.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_status);
			if (employment_status_obj) {
				employment_status = employment_status_obj.cls_code + " - " + employment_status_obj.description;
			}

			var employment_characteristic = listPersonalLoanProfile[i].employment_characteristic;
			var employment_characteristic_obj = rdt027.find(eml => eml.cls_code == listPersonalLoanProfile[i].employment_characteristic);
			if (employment_characteristic_obj) {
				employment_characteristic = employment_characteristic_obj.cls_code + " - " + employment_characteristic_obj.description;
			}

			var occupation = listPersonalLoanProfile[i].occupation;
			var occupation_obj = rdt043.find(eml => eml.cls_code == listPersonalLoanProfile[i].occupation);
			if (occupation_obj) {
				occupation = occupation_obj.cls_code + " - " + occupation_obj.description;
			}


			var contact_location = listPersonalLoanProfile[i].contact_location;
			var contact_location_obj = rdtP022.find(eml => eml.cls_code == listPersonalLoanProfile[i].contact_location);
			if (contact_location_obj) {
				contact_location = contact_location_obj.cls_code + " - " + contact_location_obj.description;
			}
			var strHtml = '';
			strHtml += '<tr id="rowPersonalLoanProfile_' + i + '">';
			strHtml += '<td class="action">';
			/*strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '">';
			strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPersonalLoanProfile(' + i + ')"></i>';*/
			if (listPersonalLoanProfile[i].paramD == true) {
				strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" >';
			} else {
				strHtml += '<input type="checkbox" name="selectPersonalLoanProfile" value="' + listPersonalLoanProfile[i].OBJID + '" disabled>';
			}

			if (listPersonalLoanProfile[i].paramU == true) {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPersonalLoanProfile(' + i + ')"></i>';
			} else {
				strHtml += '<i class="fas fa-edit" aria-hidden="true" style="color: #CCC !important;"></i>';
			}
			strHtml += '</td>';
			strHtml += '<td>' + listPersonalLoanProfile[i].data_date + '</td>';
			strHtml += '<td>' + employment_status + '</td>';
			strHtml += '<td>' + employment_characteristic + '</td>';
			strHtml += '<td>' + occupation + '</td>';
			strHtml += '<td>' + listPersonalLoanProfile[i].original_occupation + '</td>';
			strHtml += '<td>' + listPersonalLoanProfile[i].income_in_baht + '</td>';
			strHtml += '<td>' + listPersonalLoanProfile[i].other_debt_burden_in_baht + '</td>';
			strHtml += '<td>' + contact_location + '</td>';
			strHtml += '<td>' + listPersonalLoanProfile[i].dept_code + '</td>';
			strHtml += "</tr>";

			document.getElementById("rowPersonalLoanProfile_" + i).innerHTML = strHtml;


		},

		deletePersonalLoanProfile: function(index) {
			deleteRow = [];
			deleteTbChild = 'MD_RDT_Personal_Loan_Profile'
			$('input[name="selectPersonalLoanProfile"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			fcnCodeDelete = 'COUNTERPARTY_PLP';
			document.getElementById('modal_delete_dataTbChild').innerHTML = '' + deleteRow.length;
			$("#modal-deleteTbChild").modal({ backdrop: "static", keyboard: false, show: true });
		},

		showData: function(id) {
			console.log("ID : ", id);
			var element = document.querySelector('#' + id);
			var display = element.style.display;
			console.log("display : ", display);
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
			$("input[name='selectJuristicCounterparty']:checked").each(function(i) {
				type[i] = $(this).val();
			});

			if (type.length > 0) {
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;" + type.length + "&nbsp; Rows";
			} else {
				document.getElementById("txtSelectRowDelete").innerHTML = "";
			}
		},

		removeJuristic: function() {
			selectRemoveJuristic = [];
			$("input[name='selectJuristicCounterparty']:checked").each(function(i) {
				selectRemoveJuristic[i] = $(this).val();
			});

			if (selectRemoveJuristic.length > 0) {
				document.getElementById('modal_delete_data').innerHTML = '' + selectRemoveJuristic.length;
				$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
			}

		},
		confirmRemoveJuristic: function() {
			console.log('selectRemoveJuristic : ', selectRemoveJuristic);
			$("#modal-delete").modal("hide");
			_showLoading();

			var data = {};

			data.objIds = selectRemoveJuristic.toString();
			console.log('data : ', data);
			var res = $.ajax({
				url: '/rdt/maintenance/ctp/jcp/remove',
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

						if (res.msg == 'Not success. This data set is called.') {
							setTimeout(function() {
								toastr.warning(res.msg);
								_hideLoading();
							}, 500);
							page.search(numPage);
						} else {
							setTimeout(function() {
								toastr.error(res.msg);
								_hideLoading();
							}, 500);

						}




					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						_hideLoading();
					}, 500)

				}
			});

		}

	};

}();
jQuery(document).ready(function() {
	$.ajax({
		url: "/rdt/maintenance/ctp/jcp/getList?ds=",
		type: "GET",
		contentType: 'application/json',
		dataType: "json",
		crossDomain: true,
		success: function(res) {

			classification = res;
			permRunGraph = res.permRunGraph;
			console.log(res);
			if (res.permAdd == true) {
				document.getElementById("btn_addJuristic").disabled = false;
			} else {
				document.getElementById("btn_addJuristic").disabled = true;
			}

			if (res.permAddCPID == true) {
				document.getElementById("btnAddCounterpartyXId").disabled = false;
			} else {
				document.getElementById("btnAddCounterpartyXId").disabled = true;
			}
			if (res.permAddBLP == true) {
				document.getElementById("btnAddBusinessLoanProfile").disabled = false;
			} else {
				document.getElementById("btnAddBusinessLoanProfile").disabled = true;
			}
			if (res.permAddPLP == true) {
				document.getElementById("btnAddPersonalLoanProfile").disabled = false;
			} else {
				document.getElementById("btnAddPersonalLoanProfile").disabled = true;
			}
			if (res.permAddRTR == true) {
				document.getElementById("btnAddRelationshipToReporter").disabled = false;
			} else {
				document.getElementById("btnAddRelationshipToReporter").disabled = true;
			}
			if (res.permAddCPEN == true) {
				document.getElementById("btnAddCounterpartyEntity").disabled = false;
			} else {
				document.getElementById("btnAddCounterpartyEntity").disabled = true;
			}




			strHtml = '';
			var permGrp = res.permGrp;
			if (permGrp != '' && permGrp != null) {
				var permGrpArray = permGrp.split(",");
				for (var i = 0; i < permGrpArray.length; i++) { strHtml += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>'; }
			}
			document.getElementById("dept_code").innerHTML = strHtml;
			document.getElementById("ordinary_dept_code").innerHTML = strHtml;

			strHtmlDeptCodeCPID = '';
			var permGrp = res.permGrpCPID;
			if (permGrp != '' && permGrp != null) {
				var permGrpArray = permGrp.split(",");
				for (var i = 0; i < permGrpArray.length; i++) { strHtmlDeptCodeCPID += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>'; }
			}
			document.getElementById("counterpartyxid_dept_code").innerHTML = strHtmlDeptCodeCPID;

			strHtmlDeptCodePLP = '';
			var permGrp = res.permGrpPLP;
			if (permGrp != '' && permGrp != null) {
				var permGrpArray = permGrp.split(",");
				for (var i = 0; i < permGrpArray.length; i++) { strHtmlDeptCodePLP += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>'; }
			}
			document.getElementById("personalloanprofile_dept_code").innerHTML = strHtmlDeptCodePLP;

			strHtmlDeptCodeBLP = '';
			var permGrp = res.permGrpBLP;
			if (permGrp != '' && permGrp != null) {
				var permGrpArray = permGrp.split(",");
				for (var i = 0; i < permGrpArray.length; i++) { strHtmlDeptCodeBLP += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>'; }
			}
			document.getElementById("businessloanprofile_dept_code").innerHTML = strHtmlDeptCodeBLP;

			strHtmlDeptCodeRTR = '';
			var permGrp = res.permGrpRTR;
			if (permGrp != '' && permGrp != null) {
				var permGrpArray = permGrp.split(",");
				for (var i = 0; i < permGrpArray.length; i++) { strHtmlDeptCodeRTR += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>'; }
			}
			document.getElementById("relationshipToReporter_dept_code").innerHTML = strHtmlDeptCodeRTR;

			strHtmlDeptCodeCPEN = '';
			var permGrp = res.permGrpCPEN;
			if (permGrp != '' && permGrp != null) {
				var permGrpArray = permGrp.split(",");
				for (var i = 0; i < permGrpArray.length; i++) { strHtmlDeptCodeCPEN += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>'; }
			}
			document.getElementById("counterpartyentity_dept_code").innerHTML = strHtmlDeptCodeCPEN;


			$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();

			$('#dept_code').select2();
			$('#ordinary_dept_code').select2();
			$('#search_counterparty_type').select2();
			_hideLoading();

		}, error: function(xhr, ajaxOptions, thrownError) {
			toastr.error(xhr);
			_hideLoading();
		}
	});

});