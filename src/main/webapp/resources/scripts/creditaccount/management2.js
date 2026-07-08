var selectRemove = [];
var indexInterestPlan = null;
var management = function() {

	var objSelected = {};

	return {
		getList: function() {

			$.ajax({
				url: "/rdt/maintenance/crd/creditaccount/getList?ds="+$("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ',res)
					classification = res;

					rdt001 = classification.rdt001;
					rdt002 = classification.rdt002;
					rdt005 = classification.rdt005;
					rdt010 = classification.rdt010;
					rdt015 = classification.rdt015;
					rdt016 = classification.rdt016;
					rdt020 = classification.rdt020;
					rdt022 = classification.rdt022;
					rdt029 = classification.rdt029;
					rdt033 = classification.rdt033;
					rdt036 = classification.rdt036;
					rdt040 = classification.rdt040;
					rdt047 = classification.rdt047;
					rdt048 = classification.rdt048;
					rdt055 = classification.rdt055;
					rdt057 = classification.rdt057;
					rdt058 = classification.rdt058;
					rdtCACD11 = classification.rdtCACD11;
					rdtCACD12 = classification.rdtCACD12;
					rdtCACD13 = classification.rdtCACD13;
					rdtCACD14 = classification.rdtCACD14;
					rdtCACD15 = classification.rdtCACD15;
					rdtCACD16 = classification.rdtCACD16;
					rdtCACD17 = classification.rdtCACD17;
					rdtCAC17 = classification.rdtCAC17;
					rdtCAC26 = classification.rdtCAC26;
					rdtCAC27 = classification.rdtCAC27;
					rdtMGL07 = classification.rdtMGL07;
					rdtFXL09 = classification.rdtFXL09;
					rdtFXL10 = classification.rdtFXL10;
					rdtSHM05 = classification.rdtSHM05;
					rdtGRPD08 = classification.rdtGRPD08;
					rdtINTP11 = classification.rdtINTP11;
					rdtINTP14 = classification.rdtINTP14;
					rdtINTP15 = classification.rdtINTP15;

					str001 = '<option value="">--Select Option--</option>';
					rdt001.forEach(obj => { str001 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str002 = '<option value="">--Select Option--</option>';
					rdt002.forEach(obj => { str002 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str005 = '<option value="">--Select Option--</option>';
					rdt005.forEach(obj => { str005 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str010 = '<option value="">--Select Option--</option>';
					rdt010.forEach(obj => { str010 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str015 = '<option value="">--Select Option--</option>';
					rdt015.forEach(obj => { str015 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str016 = '<option value="">--Select Option--</option>';
					rdt016.forEach(obj => { str016 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str020 = '<option value="">--Select Option--</option>';
					rdt020.forEach(obj => { str020 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str022 = '<option value="">--Select Option--</option>';
					rdt022.forEach(obj => { str022 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str029 = '<option value="">--Select Option--</option>';
					rdt029.forEach(obj => { str029 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str033 = '<option value="">--Select Option--</option>';
					rdt033.forEach(obj => { str033 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str036 = '<option value="">--Select Option--</option>';
					rdt036.forEach(obj => { str036 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str040 = '<option value="">--Select Option--</option>';
					rdt040.forEach(obj => { str040 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str047 = '<option value="">--Select Option--</option>';
					rdt047.forEach(obj => { str047 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str048 = '<option value="">--Select Option--</option>';
					rdt048.forEach(obj => { str048 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str055 = '<option value="">--Select Option--</option>';
					rdt055.forEach(obj => { str055 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str057 = '<option value="">--Select Option--</option>';
					rdt057.forEach(obj => { str057 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str058 = '<option value="">--Select Option--</option>';
					rdt058.forEach(obj => { str058 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCACD11 = '<option value="">--Select Option--</option>';
					rdtCACD11.forEach(obj => { strCACD11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCACD12 = '<option value="">--Select Option--</option>';
					rdtCACD12.forEach(obj => { strCACD12 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCACD13 = '<option value="">--Select Option--</option>';
					rdtCACD13.forEach(obj => { strCACD13 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCACD14 = '<option value="">--Select Option--</option>';
					rdtCACD14.forEach(obj => { strCACD14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCACD15 = '<option value="">--Select Option--</option>';
					rdtCACD15.forEach(obj => { strCACD15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCACD16 = '<option value="">--Select Option--</option>';
					rdtCACD16.forEach(obj => { strCACD16 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCACD17 = '<option value="">--Select Option--</option>';
					rdtCACD17.forEach(obj => { strCACD17 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCAC17 = '<option value="">--Select Option--</option>';
					rdtCAC17.forEach(obj => { strCAC17 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCAC26 = '<option value="">--Select Option--</option>';
					rdtCAC26.forEach(obj => { strCAC26 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strCAC27 = '<option value="">--Select Option--</option>';
					rdtCAC27.forEach(obj => { strCAC27 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strMGL07 = '<option value="">--Select Option--</option>';
					rdtMGL07.forEach(obj => { strMGL07 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strFXL09 = '<option value="">--Select Option--</option>';
					rdtFXL09.forEach(obj => { strFXL09 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strFXL10 = '<option value="">--Select Option--</option>';
					rdtFXL10.forEach(obj => { strFXL10 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strSHM05 = '<option value="">--Select Option--</option>';
					rdtSHM05.forEach(obj => { strSHM05 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strGRPD08 = '<option value="">--Select Option--</option>';
					rdtGRPD08.forEach(obj => { strGRPD08 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strINTP11 = '<option value="">--Select Option--</option>';
					rdtINTP11.forEach(obj => { strINTP11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strINTP14 = '<option value="">--Select Option--</option>';
					rdtINTP14.forEach(obj => { strINTP14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strINTP15 = '<option value="">--Select Option--</option>';
					rdtINTP15.forEach(obj => { strINTP15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					document.getElementById("loan_and_contingent_type").innerHTML = str040; $('#loan_and_contingent_type').select2();
					document.getElementById("share_lending_type").innerHTML = str055; $('#share_lending_type').select2();
					document.getElementById("account_term_type").innerHTML = str057; $('#account_term_type').select2();
					document.getElementById("currency").innerHTML = str020; $('#currency').select2();
					document.getElementById("credit_line_assignment_flag").innerHTML = strCAC17; $('#credit_line_assignment_flag').select2();
					document.getElementById("principal_payment_frequency_unit").innerHTML = str058; $('#principal_payment_frequency_unit').select2();
					document.getElementById("interest_payment_frequency_unit").innerHTML = str058; $('#interest_payment_frequency_unit').select2();
					document.getElementById("interbank_flag").innerHTML = strCAC26; $('#interbank_flag').select2();
					document.getElementById("been_extended_flag").innerHTML = strCAC27; $('#been_extended_flag').select2();


					document.getElementById("credit_account_detail_account_purpose").innerHTML = str005; $('#credit_account_detail_account_purpose').select2();
					document.getElementById("credit_account_detail_lending_business_type").innerHTML = str010; $('#credit_account_detail_lending_business_type').select2();
					document.getElementById("credit_account_detail_revolving_flag").innerHTML = strCACD11; $('#credit_account_detail_revolving_flag').select2();
					document.getElementById("credit_account_detail_digital_loan_flag").innerHTML = strCACD12; $('#credit_account_detail_digital_loan_flag').select2();
					document.getElementById("credit_account_detail_bridge_loan_flag").innerHTML = strCACD13; $('#credit_account_detail_bridge_loan_flag').select2();
					document.getElementById("credit_account_detail_refinance_flag").innerHTML = strCACD14; $('#credit_account_detail_refinance_flag').select2();
					//document.getElementById("credit_account_detail_interbank_flag").innerHTML= strCACD15; $('#credit_account_detail_interbank_flag').select2();
					document.getElementById("credit_account_detail_employee_loan_flag").innerHTML = strCACD15; $('#credit_account_detail_employee_loan_flag').select2();
					document.getElementById("credit_account_detail_related_lending_flag").innerHTML = strCACD16; $('#credit_account_detail_related_lending_flag').select2();
					document.getElementById("credit_account_detail_product_loan_type_under_regulate").innerHTML = str048; $('#credit_account_detail_product_loan_type_under_regulate').select2();
					document.getElementById("credit_account_detail_factor_for_consideration").innerHTML = str029; $('#credit_account_detail_factor_for_consideration').select2();
					document.getElementById("credit_account_detail_country_to_invest").innerHTML = str015; $('#credit_account_detail_country_to_invest').select2();
					document.getElementById("credit_card_credit_card_type").innerHTML = str016; $('#credit_card_credit_card_type').select2();
					document.getElementById("mortgage_loan_burden_free_flag").innerHTML = strMGL07; $('#mortgage_loan_burden_free_flag').select2();
					document.getElementById("project_finance_project_country").innerHTML = str015; $('#project_finance_project_country').select2();
					document.getElementById("project_finance_project_location").innerHTML = str022; $('#project_finance_project_location').select2();
					document.getElementById("fx_loan_accd_scheme").innerHTML = str001; $('#fx_loan_accd_scheme').select2();
					document.getElementById("fx_loan_put_option_whole_or_partial_flag").innerHTML = strFXL09; $('#fx_loan_put_option_whole_or_partial_flag').select2();
					document.getElementById("fx_loan_call_option_whole_or_partial_flag").innerHTML = strFXL10; $('#fx_loan_call_option_whole_or_partial_flag').select2();
					

					
					LKFieldsConfig = res.lkFieldsConfig;
					LKFieldsConfigCACD = res.lkFieldsConfigCACD;
					
					if (LKFieldsConfig.length > 0) {
											var strHtml = "";
											for (var i = 0; i < LKFieldsConfig.length; i++) {
												strHtml += '<div class="col-md-6">';
												strHtml += '<div class="position-relative row form-group">';
												strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
												strHtml += '<div class="col-sm-7 col-form-label">';
												strHtml += '<span id="">' + creditAccount[LKFieldsConfig[i].fields_name] + '</span>';
												strHtml += '</div>';
												strHtml += '</div>';
												strHtml += '</div>';
											}
											document.getElementById("viewLKFieldsConfig").innerHTML = strHtml;

											strHtml = "";
											for (var i = 0; i < LKFieldsConfig.length; i++) {
												if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
													strHtml += '<div class="col-md-6">';
													strHtml += '<div class="position-relative row form-group">';
													strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
													strHtml += ' <div class="col-sm-7 col-form-label">';
													strHtml += ' <div class="input-group date" id="reservationdate_' + LKFieldsConfig[i].fields_name + '"';
													strHtml += ' data-target-input="nearest">';
													strHtml += ' <input type="text"';
													strHtml += ' class="form-control datetimepicker-input form-control-sm"';
													strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '" id="' + LKFieldsConfig[i].fields_name + '"';
													strHtml += ' name="data_date" />';
													strHtml += ' <div class="input-group-append"';
													strHtml += ' data-target="#reservationdate_' + LKFieldsConfig[i].fields_name + '"';
													strHtml += ' data-toggle="datetimepicker">';
													strHtml += ' <div class="input-group-text">';
													strHtml += ' <i class="fa fa-calendar"></i>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += '</div>';
													//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
													//$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

													
												}else{
												
												
													strHtml += '<div class="col-md-6">';
													strHtml += '<div class="position-relative row form-group">';
													strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfig[i].display_name + ' : </label>';
													strHtml += '<div class="col-sm-7 col-form-label">';
													strHtml += '<input type="text" class="form-control  form-control-sm" id="' + LKFieldsConfig[i].fields_name + '">';
													strHtml += '</div>';
													strHtml += '</div>';
													strHtml += '</div>';
													//document.getElementById("editLKFieldsConfig").innerHTML = strHtml;

												}
												
											}
											document.getElementById("editLKFieldsConfig").innerHTML = strHtml;
												for (var i = 0; i < LKFieldsConfig.length; i++) {
													if(LKFieldsConfig[i].display_name_type.toUpperCase() == 'DATE'){
														$('#reservationdate_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
													}
												}

												// FIX #2: set ค่ากลับให้ edit fields จาก window.creditAccount
												for (var __si = 0; __si < LKFieldsConfig.length; __si++) {
													var __sfn = LKFieldsConfig[__si].fields_name;
													if (window.creditAccount && window.creditAccount[__sfn] !== undefined && window.creditAccount[__sfn] !== null && window.creditAccount[__sfn] !== '') {
														$("#" + __sfn).val(window.creditAccount[__sfn]);
													}
												}

										}else{
											document.getElementById("viewLKFieldsConfig").innerHTML = "";
											document.getElementById("editLKFieldsConfig").innerHTML = "";
										}
										
										if (LKFieldsConfigCACD.length > 0) {
											var strHtml = "";
											for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
												strHtml += '<div class="col-md-6">';
												strHtml += '<div class="position-relative row form-group">';
												strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
												strHtml += '<div class="col-sm-7 col-form-label">';
												if(creditAccountDetail[LKFieldsConfigCACD[i].fields_name] != null && creditAccountDetail[LKFieldsConfigCACD[i].fields_name] != ''){
													strHtml += '<span id="">' + creditAccountDetail[LKFieldsConfigCACD[i].fields_name] + '</span>';

												}
												strHtml += '</div>';
												strHtml += '</div>';
												strHtml += '</div>';
											}
											document.getElementById("viewLKFieldsConfigCACD").innerHTML = strHtml;

											strHtml = "";
											for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
												
												if(LKFieldsConfigCACD[i].display_name_type.toUpperCase() == 'DATE'){
													strHtml += '<div class="col-md-6">';
													strHtml += '<div class="position-relative row form-group">';
													strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
													strHtml += ' <div class="col-sm-7 col-form-label">';
													strHtml += ' <div class="input-group date" id="reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
													strHtml += ' data-target-input="nearest">';
													strHtml += ' <input type="text"';
													strHtml += ' class="form-control datetimepicker-input form-control-sm"';
													strHtml += ' data-target="#reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '" id="credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
													strHtml += ' name="data_date" />';
													strHtml += ' <div class="input-group-append"';
													strHtml += ' data-target="#reservationdate_credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '"';
													strHtml += ' data-toggle="datetimepicker">';
													strHtml += ' <div class="input-group-text">';
													strHtml += ' <i class="fa fa-calendar"></i>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += ' </div>';
													strHtml += '</div>';
													//document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;
													//$('#reservationdate_credit_account_detail_'+ LKFieldsConfigCACD[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });

													
												}else{
													strHtml += '<div class="col-md-6">';
													strHtml += '<div class="position-relative row form-group">';
													strHtml += '<label class="col-sm-5 col-form-label textRight">' + LKFieldsConfigCACD[i].display_name + ' : </label>';
													strHtml += '<div class="col-sm-7 col-form-label">';
													strHtml += '<input type="text" class="form-control  form-control-sm" id="credit_account_detail_' + LKFieldsConfigCACD[i].fields_name + '">';
													strHtml += '</div>';
													strHtml += '</div>';
													strHtml += '</div>';
													//document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;

												}
												
												
												
											}
											document.getElementById("editLKFieldsConfigCACD").innerHTML = strHtml;
												for (var i = 0; i < LKFieldsConfigCACD.length; i++) {
													if(LKFieldsConfigCACD[i].display_name_type.toUpperCase() == 'DATE'){
															$('#reservationdate_credit_account_detail_'+ LKFieldsConfig[i].fields_name).datetimepicker({ format: 'DD/MM/YYYY', });
													}
												}

												// FIX #2: set ค่ากลับให้ edit fields จาก window.creditAccountDetail
												for (var __sdi = 0; __sdi < LKFieldsConfigCACD.length; __sdi++) {
													var __sdfn = LKFieldsConfigCACD[__sdi].fields_name;
													if (window.creditAccountDetail && window.creditAccountDetail[__sdfn] !== undefined && window.creditAccountDetail[__sdfn] !== null && window.creditAccountDetail[__sdfn] !== '') {
														$("#credit_account_detail_" + __sdfn).val(window.creditAccountDetail[__sdfn]);
													}
												}

										}else{
											document.getElementById("viewLKFieldsConfigCACD").innerHTML = "";
											document.getElementById("editLKFieldsConfigCACD").innerHTML = "";
										}
					
					

				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});
		},
		add: function() {
			creditAccount = {};
			creditAccountDetail = {};
			creditCard = {};
			mortgageLoan = {};
			projectFinance = {};
			fXLoan = {};
			listShareLendingMember = [];
			listAccountxAccount = [];
			listPolicyAdoption = [];
			listGracePeriod = [];
			listInterestPlan = [];

			configData = {};
			configData.mode = "add"
			mode = 'add';

			document.getElementById("dataTableEditShareLendingMember").innerHTML = '';
			document.getElementById("dataTableEditAccountxAccount").innerHTML = '';
			document.getElementById("dataTableEditPolicyAdoption").innerHTML = '';
			document.getElementById("dataTableEditGracePeriod").innerHTML = '';
			//document.getElementById("dataTableEditInterestPlan").innerHTML = '';
			$("#dataTableAddShareLendingMember").css("display", "none");
			$("#dataTableAddAccountxAccount").css("display", "none");
			$("#dataTableAddPolicyAdoption").css("display", "none");
			$("#dataTableAddGracePeriod").css("display", "none");
			//$("#dataTableAddInterestPlan").css("display", "none");


			document.getElementById("modaltitle").innerHTML = 'Add New Credit Account';

			rdt001 = classification.rdt001;
			rdt002 = classification.rdt002;
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt015 = classification.rdt015;
			rdt016 = classification.rdt016;
			rdt020 = classification.rdt020;
			rdt022 = classification.rdt022;
			rdt029 = classification.rdt029;
			rdt033 = classification.rdt033;
			rdt036 = classification.rdt036;
			rdt040 = classification.rdt040;
			rdt047 = classification.rdt047;
			rdt048 = classification.rdt048;
			rdt055 = classification.rdt055;
			rdt057 = classification.rdt057;
			rdt058 = classification.rdt058;
			rdtCACD11 = classification.rdtCACD11;
			rdtCACD12 = classification.rdtCACD12;
			rdtCACD13 = classification.rdtCACD13;
			rdtCACD14 = classification.rdtCACD14;
			rdtCACD15 = classification.rdtCACD15;
			rdtCACD16 = classification.rdtCACD16;
			rdtCACD17 = classification.rdtCACD17;
			rdtCAC17 = classification.rdtCAC17;
			rdtCAC26 = classification.rdtCAC26;
			rdtCAC27 = classification.rdtCAC27;
			rdtMGL07 = classification.rdtMGL07;
			rdtFXL09 = classification.rdtFXL09;
			rdtFXL10 = classification.rdtFXL10;
			rdtSHM05 = classification.rdtSHM05;
			rdtGRPD08 = classification.rdtGRPD08;
			rdtINTP11 = classification.rdtINTP11;
			rdtINTP14 = classification.rdtINTP14;
			rdtINTP15 = classification.rdtINTP15;

			str001 = '<option value="">--Select Option--</option>';
			rdt001.forEach(obj => { str001 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str002 = '<option value="">--Select Option--</option>';
			rdt002.forEach(obj => { str002 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str005 = '<option value="">--Select Option--</option>';
			rdt005.forEach(obj => { str005 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str010 = '<option value="">--Select Option--</option>';
			rdt010.forEach(obj => { str010 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => { str015 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str016 = '<option value="">--Select Option--</option>';
			rdt016.forEach(obj => { str016 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => { str020 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => { str022 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str029 = '<option value="">--Select Option--</option>';
			rdt029.forEach(obj => { str029 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str033 = '<option value="">--Select Option--</option>';
			rdt033.forEach(obj => { str033 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str036 = '<option value="">--Select Option--</option>';
			rdt036.forEach(obj => { str036 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str040 = '<option value="">--Select Option--</option>';
			rdt040.forEach(obj => { str040 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str047 = '<option value="">--Select Option--</option>';
			rdt047.forEach(obj => { str047 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str048 = '<option value="">--Select Option--</option>';
			rdt048.forEach(obj => { str048 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str055 = '<option value="">--Select Option--</option>';
			rdt055.forEach(obj => { str055 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str057 = '<option value="">--Select Option--</option>';
			rdt057.forEach(obj => { str057 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str058 = '<option value="">--Select Option--</option>';
			rdt058.forEach(obj => { str058 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD11 = '<option value="">--Select Option--</option>';
			rdtCACD11.forEach(obj => { strCACD11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD12 = '<option value="">--Select Option--</option>';
			rdtCACD12.forEach(obj => { strCACD12 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD13 = '<option value="">--Select Option--</option>';
			rdtCACD13.forEach(obj => { strCACD13 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD14 = '<option value="">--Select Option--</option>';
			rdtCACD14.forEach(obj => { strCACD14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD15 = '<option value="">--Select Option--</option>';
			rdtCACD15.forEach(obj => { strCACD15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD16 = '<option value="">--Select Option--</option>';
			rdtCACD16.forEach(obj => { strCACD16 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD17 = '<option value="">--Select Option--</option>';
			rdtCACD17.forEach(obj => { strCACD17 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCAC17 = '<option value="">--Select Option--</option>';
			rdtCAC17.forEach(obj => { strCAC17 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCAC26 = '<option value="">--Select Option--</option>';
			rdtCAC26.forEach(obj => { strCAC26 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCAC27 = '<option value="">--Select Option--</option>';
			rdtCAC27.forEach(obj => { strCAC27 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strMGL07 = '<option value="">--Select Option--</option>';
			rdtMGL07.forEach(obj => { strMGL07 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strFXL09 = '<option value="">--Select Option--</option>';
			rdtFXL09.forEach(obj => { strFXL09 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strFXL10 = '<option value="">--Select Option--</option>';
			rdtFXL10.forEach(obj => { strFXL10 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strSHM05 = '<option value="">--Select Option--</option>';
			rdtSHM05.forEach(obj => { strSHM05 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strGRPD08 = '<option value="">--Select Option--</option>';
			rdtGRPD08.forEach(obj => { strGRPD08 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strINTP11 = '<option value="">--Select Option--</option>';
			rdtINTP11.forEach(obj => { strINTP11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strINTP14 = '<option value="">--Select Option--</option>';
			rdtINTP14.forEach(obj => { strINTP14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strINTP15 = '<option value="">--Select Option--</option>';
			rdtINTP15.forEach(obj => { strINTP15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });


			document.getElementById("loan_and_contingent_type").innerHTML = str040; $('#loan_and_contingent_type').select2();
			document.getElementById("share_lending_type").innerHTML = str055; $('#share_lending_type').select2();
			document.getElementById("account_term_type").innerHTML = str057; $('#account_term_type').select2();
			document.getElementById("currency").innerHTML = str020; $('#currency').select2();
			document.getElementById("credit_line_assignment_flag").innerHTML = strCAC17; $('#credit_line_assignment_flag').select2();
			document.getElementById("principal_payment_frequency_unit").innerHTML = str058; $('#principal_payment_frequency_unit').select2();
			document.getElementById("interest_payment_frequency_unit").innerHTML = str058; $('#interest_payment_frequency_unit').select2();
			document.getElementById("interbank_flag").innerHTML = strCAC26; $('#interbank_flag').select2();
			document.getElementById("been_extended_flag").innerHTML = strCAC27; $('#been_extended_flag').select2();


			document.getElementById("credit_account_detail_account_purpose").innerHTML = str005; $('#credit_account_detail_account_purpose').select2();
			document.getElementById("credit_account_detail_lending_business_type").innerHTML = str010; $('#credit_account_detail_lending_business_type').select2();
			document.getElementById("credit_account_detail_revolving_flag").innerHTML = strCACD11; $('#credit_account_detail_revolving_flag').select2();
			document.getElementById("credit_account_detail_digital_loan_flag").innerHTML = strCACD12; $('#credit_account_detail_digital_loan_flag').select2();
			document.getElementById("credit_account_detail_bridge_loan_flag").innerHTML = strCACD13; $('#credit_account_detail_bridge_loan_flag').select2();
			document.getElementById("credit_account_detail_refinance_flag").innerHTML = strCACD14; $('#credit_account_detail_refinance_flag').select2();
			//document.getElementById("credit_account_detail_interbank_flag").innerHTML= strCACD15; $('#credit_account_detail_interbank_flag').select2();
			document.getElementById("credit_account_detail_employee_loan_flag").innerHTML = strCACD15; $('#credit_account_detail_employee_loan_flag').select2();
			document.getElementById("credit_account_detail_related_lending_flag").innerHTML = strCACD16; $('#credit_account_detail_related_lending_flag').select2();
			document.getElementById("credit_account_detail_product_loan_type_under_regulate").innerHTML = str048; $('#credit_account_detail_product_loan_type_under_regulate').select2();
			document.getElementById("credit_account_detail_factor_for_consideration").innerHTML = str029; $('#credit_account_detail_factor_for_consideration').select2();
			document.getElementById("credit_account_detail_country_to_invest").innerHTML = str015; $('#credit_account_detail_country_to_invest').select2();
			document.getElementById("credit_card_credit_card_type").innerHTML = str016; $('#credit_card_credit_card_type').select2();
			document.getElementById("mortgage_loan_burden_free_flag").innerHTML = strMGL07; $('#mortgage_loan_burden_free_flag').select2();
			document.getElementById("project_finance_project_country").innerHTML = str015; $('#project_finance_project_country').select2();
			document.getElementById("project_finance_project_location").innerHTML = str022; $('#project_finance_project_location').select2();
			document.getElementById("fx_loan_accd_scheme").innerHTML = str001; $('#fx_loan_accd_scheme').select2();
			document.getElementById("fx_loan_put_option_whole_or_partial_flag").innerHTML = strFXL09; $('#fx_loan_put_option_whole_or_partial_flag').select2();
			document.getElementById("fx_loan_call_option_whole_or_partial_flag").innerHTML = strFXL10; $('#fx_loan_call_option_whole_or_partial_flag').select2();


			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_contract_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_maturity_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_credit_account_detail_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_credit_account_detail_account_open_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_credit_card_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_mortgage_loan_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_mortgage_loan_date_of_sale_and_purchase_agreement').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_project_finance_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_loan_put_option_exercise_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_loan_call_option_exercise_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_first_disbursement_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_first_payment_date').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#account_id").val(''); $("#account_id").removeClass("is-invalid");
			$("#entity_id").val(''); $("#entity_id").removeClass("is-invalid");
			$("#original_contract_number").val(''); $("#original_contract_number").removeClass("is-invalid");
			$("#original_account_number").val(''); $("#original_account_number").removeClass("is-invalid");
			$("#branch_number").val(''); $("#branch_number").removeClass("is-invalid");
			$("#contract_date").val(''); $("#contract_date").removeClass("is-invalid");
			$("#effective_date").val(''); $("#effective_date").removeClass("is-invalid");
			$("#maturity_date").val('');
			$("#loan_and_contingent_type").val('').change(); $("#loan_and_contingent_type").removeClass("is-invalid");
			$("#original_loan_and_contingent_type").val(''); $("#original_loan_and_contingent_type").removeClass("is-invalid");
			$("#share_lending_type").val('').change(); $("#share_lending_type").removeClass("is-invalid");
			$("#share_lending_total_contract_amount_in_baht").val('');
			$("#account_term_type").val('').change();
			$("#currency").val('').change(); $("#currency").removeClass("is-invalid");
			$("#credit_line_assignment_flag").val('').change(); $("#credit_line_assignment_flag").removeClass("is-invalid");
			$("#contract_amount_in_original_currency").val(''); $("#contract_amount_in_original_currency").removeClass("is-invalid");
			$("#number_of_principal_payment").val('');
			$("#principal_payment_frequency").val('');
			$("#principal_payment_frequency_unit").val('').change();
			$("#number_of_interest_payment").val('');
			$("#interest_payment_frequency").val('');
			$("#interest_payment_frequency_unit").val('').change();
			$("#payment_frequency_condition").val('');
			$("#interbank_flag").val('').change();
			$("#been_extended_flag").val(''); $("#been_extended_flag").removeClass("is-invalid");
			/*$("#dept_code").val('').change();*/


			$("#credit_account_detail_data_date").val(''); $("#credit_account_detail_data_date").removeClass("is-invalid");
			$("#credit_account_detail_credit_line_id").val('');
			$("#credit_account_detail_account_open_date").val(''); $("#credit_account_detail_account_open_date").removeClass("is-invalid");
			$("#credit_account_detail_notional_contingent_amount_in_original_currency").val('');
			$("#credit_account_detail_notional_contingent_amount_in_baht").val('');
			$("#credit_account_detail_first_payment_amount_in_original_currency").val('');
			$("#credit_account_detail_account_purpose").val('').change(); $("#credit_account_detail_account_purpose").removeClass("is-invalid");
			$("#credit_account_detail_lending_business_type").val('').change();
			$("#credit_account_detail_revolving_flag").val('').change();
			$("#credit_account_detail_digital_loan_flag").val('').change();
			$("#credit_account_detail_bridge_loan_flag").val('').change();
			$("#credit_account_detail_refinance_flag").val('').change();
			//$("#credit_account_detail_interbank_flag").val('').change();
			$("#credit_account_detail_employee_loan_flag").val('').change();
			$("#credit_account_detail_related_lending_flag").val('').change();
			$("#credit_account_detail_product_loan_type_under_regulate").val('').change();
			$("#credit_account_detail_original_effective_interest_rate").val('');
			$("#credit_account_detail_total_interest_and_fee_rate").val('');
			$("#credit_account_detail_factor_for_consideration").val('').change();
			$("#credit_account_detail_country_to_invest").val('').change();
			$("#credit_account_detail_portfolio_id").val(''); $("#credit_account_detail_portfolio_id").removeClass("is-invalid");
			$("#credit_account_detail_product_program_id").val('');

			$("#credit_card_data_date").val(''); $("#credit_card_data_date").removeClass("is-invalid");
			$("#credit_card_credit_card_type").val('').change(); $("#credit_card_credit_card_type").removeClass("is-invalid");
			$("#credit_card_parent_account_id").val('');
			$("#credit_card_card_holder_counterparty_id").val(''); $("#credit_card_card_holder_counterparty_id").removeClass("is-invalid");

			$("#mortgage_loan_data_date").val(''); $("#mortgage_loan_data_date").removeClass("is-invalid");
			$("#mortgage_loan_order_of_housing_loan_contracts").val('');
			$("#mortgage_loan_ltv_ratio").val('');
			$("#mortgage_loan_date_of_sale_and_purchase_agreement").val('');
			$("#mortgage_loan_burden_free_flag").val('').change();

			$("#project_finance_data_date").val(''); $("#project_finance_data_date").removeClass("is-invalid");
			$("#project_finance_project_name").val(''); $("#project_finance_project_name").removeClass("is-invalid");
			$("#project_finance_project_country").val('').change(); $("#project_finance_project_country").removeClass("is-invalid");
			$("#project_finance_project_location").val('').change();
			$("#project_finance_estimated_project_value_in_baht").val(''); $("#project_finance_estimated_project_value_in_baht").removeClass("is-invalid");


			$("#fx_loan_data_date").val(''); $("#fx_loan_data_date").removeClass("is-invalid");
			$("#fx_loan_accd_scheme").val('');
			$("#fx_loan_loan_put_option_exercise_date").val('');
			$("#fx_loan_loan_put_option_amount_in_original_currency").val('');
			$("#fx_loan_loan_call_option_exercise_date").val('');
			$("#fx_loan_loan_call_option_amount_in_original_currency").val('');
			$("#fx_loan_put_option_whole_or_partial_flag").val('');
			$("#fx_loan_call_option_whole_or_partial_flag").val('');
			$("#fx_loan_number_of_disbursement").val('');
			$("#fx_loan_first_disbursement_date").val('');
			$("#fx_loan_first_payment_date").val('');
			$("#fx_loan_primary_counterparty_id").val('');

			if (typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig) {
				LKFieldsConfig.forEach(config => {
					const fieldID = config.fields_name;
					if (fieldID && $("#" + fieldID).length) {
						$("#" + fieldID).val('');
					} else {
						console.warn(`Invalid fieldID: ${fieldID}`);
					}
				});
			}
			if (typeof LKFieldsConfigCACD !== 'undefined' && LKFieldsConfigCACD) {

				LKFieldsConfigCACD.forEach(config => {
					const fieldID = config.fields_name;
					if (fieldID && $("#credit_account_detail_" + fieldID).length) {
						$("#credit_account_detail_" + fieldID).val('');
					} else {
						console.warn(`Invalid fieldID: ${fieldID}`);
					}
				});
			}

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Credit Account';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Credit Account';
			}

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#account_id ").val(''); $("#account_id").removeClass("is-invalid");
			/*$("#currency").val('').change();*/
			$("#entity_id ").val(''); $("#entity_id").removeClass("is-invalid");
			$("#original_contract_number ").val(''); $("#original_contract_number").removeClass("is-invalid");
			$("#original_account_number ").val(''); $("#original_account_number").removeClass("is-invalid");
			$("#branch_number ").val(''); $("#branch_number").removeClass("is-invalid");
			$("#contract_date ").val(''); $("#contract_date").removeClass("is-invalid");
			$("#effective_date ").val(''); $("#effective_date").removeClass("is-invalid");
			$("#maturity_date ").val('');
			$("#loan_and_contingent_type ").val('').change(); $(".form-group_loan_and_contingent_type .select2-selection--single").removeClass("is-invalid");
			$("#original_loan_and_contingent_type ").val(''); $("#original_loan_and_contingent_type").removeClass("is-invalid");
			$("#share_lending_type ").val('').change(); $(".form-group_share_lending_type .select2-selection--single").removeClass("is-invalid");
			$("#share_lending_total_contract_amount_in_baht ").val('');
			$("#account_term_type ").val('').change();
			$("#currency ").val('').change(); $(".form-group_currency .select2-selection--single").removeClass("is-invalid");
			$("#credit_line_assignment_flag ").val('').change(); $(".form-group_credit_line_assignment_flag .select2-selection--single").removeClass("is-invalid");
			$("#contract_amount_in_original_currency ").val('');
			$("#number_of_principal_payment ").val('');
			$("#principal_payment_frequency ").val('');
			$("#principal_payment_frequency_unit ").val('').change();
			$("#number_of_interest_payment ").val('');
			$("#interest_payment_frequency ").val('');
			$("#interest_payment_frequency_unit ").val('').change();
			$("#payment_frequency_condition ").val('');
			$("#been_extended_flag ").val('').change(); $(".form-group_been_extended_flag .select2-selection--single").removeClass("is-invalid");
			$("#interbank_flag ").val('').change();
			/*$("#dept_code").val('').change();*/

			$("#credit_account_detail_data_date ").val(''); $("#credit_account_detail_data_date").removeClass("is-invalid");
			$("#credit_account_detail_credit_line_id ").val('');
			$("#credit_account_detail_account_open_date ").val(''); $("#credit_account_detail_account_open_date").removeClass("is-invalid");
			$("#credit_account_detail_notional_contingent_amount_in_original_currency ").val('');
			$("#credit_account_detail_notional_contingent_amount_in_baht ").val('');
			$("#credit_account_detail_first_payment_amount_in_original_currency ").val('');
			$("#credit_account_detail_account_purpose ").val('').change(); $(".form-group_credit_account_detail_account_purpose .select2-selection--single").removeClass("is-invalid");
			$("#credit_account_detail_lending_business_type ").val('').change();
			$("#credit_account_detail_revolving_flag ").val('').change();
			$("#credit_account_detail_digital_loan_flag ").val('').change();
			$("#credit_account_detail_bridge_loan_flag ").val('').change();
			$("#credit_account_detail_refinance_flag ").val('').change();
			//$("#credit_account_detail_interbank_flag ").val('').change();
			$("#credit_account_detail_employee_loan_flag ").val('').change();
			$("#credit_account_detail_related_lending_flag ").val('').change();
			$("#credit_account_detail_product_loan_type_under_regulate ").val('').change();
			$("#credit_account_detail_original_effective_interest_rate ").val('');
			$("#credit_account_detail_total_interest_and_fee_rate ").val('');
			$("#credit_account_detail_factor_for_consideration ").val('').change();
			$("#credit_account_detail_country_to_invest ").val('').change();
			$("#credit_account_detail_portfolio_id ").val(''); $("#credit_account_detail_portfolio_id").removeClass("is-invalid");
			$("#credit_account_detail_product_program_id ").val('');

			$("#credit_card_data_date ").val(''); $("#credit_card_data_date").removeClass("is-invalid");
			$("#credit_card_credit_card_type ").val('').change(); $(".form-group_credit_card_credit_card_type .select2-selection--single").removeClass("is-invalid");
			$("#credit_card_parent_account_id ").val('');
			$("#credit_card_card_holder_counterparty_id ").val(''); $("#credit_card_card_holder_counterparty_id").removeClass("is-invalid");

			$("#mortgage_loan_data_date ").val(''); $("#mortgage_loan_data_date").removeClass("is-invalid");
			$("#mortgage_loan_order_of_housing_loan_contracts ").val('');
			$("#mortgage_loan_ltv_ratio ").val('');
			$("#mortgage_loan_date_of_sale_and_purchase_agreement ").val('');
			$("#mortgage_loan_burden_free_flag ").val('').change();

			$("#project_finance_data_date ").val(''); $("#project_finance_data_date").removeClass("is-invalid");
			$("#project_finance_project_name ").val(''); $("#project_finance_project_name").removeClass("is-invalid");
			$("#project_finance_project_country ").val('').change(); $(".form-group_project_finance_project_country .select2-selection--single").removeClass("is-invalid");
			$("#project_finance_project_location ").val('').change();
			$("#project_finance_estimated_project_value_in_baht ").val(''); $("#project_finance_estimated_project_value_in_baht").removeClass("is-invalid");

			$("#fx_loan_data_date ").val(''); $("#fx_loan_data_date").removeClass("is-invalid");
			$("#fx_loan_accd_scheme ").val('').change();
			$("#fx_loan_loan_put_option_exercise_date ").val('');
			$("#fx_loan_loan_put_option_amount_in_original_currency ").val('');
			$("#fx_loan_loan_call_option_exercise_date ").val('');
			$("#fx_loan_loan_call_option_amount_in_original_currency ").val('');
			$("#fx_loan_put_option_whole_or_partial_flag ").val('').change();
			$("#fx_loan_call_option_whole_or_partial_flag ").val('').change();
			$("#fx_loan_number_of_disbursement ").val('')
			$("#fx_loan_first_disbursement_date ").val('');
			$("#fx_loan_first_payment_date ").val('');
			$("#fx_loan_primary_counterparty_id ").val('');

			document.getElementById("dataTableEditShareLendingMember").innerHTML = '';
			document.getElementById("dataTableEditAccountxAccount").innerHTML = '';
			document.getElementById("dataTableEditPolicyAdoption").innerHTML = '';
			document.getElementById("dataTableEditGracePeriod").innerHTML = '';
			//	document.getElementById("dataTableEditInterestPlan").innerHTML = '';

			rdt001 = classification.rdt001;
			rdt002 = classification.rdt002;
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt015 = classification.rdt015;
			rdt016 = classification.rdt016;
			rdt020 = classification.rdt020;
			rdt022 = classification.rdt022;
			rdt029 = classification.rdt029;
			rdt033 = classification.rdt033;
			rdt036 = classification.rdt036;
			rdt040 = classification.rdt040;
			rdt047 = classification.rdt047;
			rdt048 = classification.rdt048;
			rdt055 = classification.rdt055;
			rdt057 = classification.rdt057;
			rdt058 = classification.rdt058;
			rdtCACD11 = classification.rdtCACD11;
			rdtCACD12 = classification.rdtCACD12;
			rdtCACD13 = classification.rdtCACD13;
			rdtCACD14 = classification.rdtCACD14;
			rdtCACD15 = classification.rdtCACD15;
			rdtCACD16 = classification.rdtCACD16;
			rdtCACD17 = classification.rdtCACD17;
			rdtCAC26 = classification.rdtCAC26;
			rdtCAC27 = classification.rdtCAC27;
			rdtMGL07 = classification.rdtMGL07;
			rdtFXL09 = classification.rdtFXL09;
			rdtFXL10 = classification.rdtFXL10;
			rdtSHM05 = classification.rdtSHM05;
			rdtGRPD08 = classification.rdtGRPD08;
			rdtINTP11 = classification.rdtINTP11;
			rdtINTP14 = classification.rdtINTP14;
			rdtINTP15 = classification.rdtINTP15;

			str001 = '<option value="">--Select Option--</option>';
			rdt001.forEach(obj => { str001 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str002 = '<option value="">--Select Option--</option>';
			rdt002.forEach(obj => { str002 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str005 = '<option value="">--Select Option--</option>';
			rdt005.forEach(obj => { str005 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str010 = '<option value="">--Select Option--</option>';
			rdt010.forEach(obj => { str010 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => { str015 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str016 = '<option value="">--Select Option--</option>';
			rdt016.forEach(obj => { str016 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => { str020 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => { str022 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str029 = '<option value="">--Select Option--</option>';
			rdt029.forEach(obj => { str029 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str033 = '<option value="">--Select Option--</option>';
			rdt033.forEach(obj => { str033 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str036 = '<option value="">--Select Option--</option>';
			rdt036.forEach(obj => { str036 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str040 = '<option value="">--Select Option--</option>';
			rdt040.forEach(obj => { str040 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str047 = '<option value="">--Select Option--</option>';
			rdt047.forEach(obj => { str047 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str048 = '<option value="">--Select Option--</option>';
			rdt048.forEach(obj => { str048 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str055 = '<option value="">--Select Option--</option>';
			rdt055.forEach(obj => { str055 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str057 = '<option value="">--Select Option--</option>';
			rdt057.forEach(obj => { str057 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str058 = '<option value="">--Select Option--</option>';
			rdt058.forEach(obj => { str058 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD11 = '<option value="">--Select Option--</option>';
			rdtCACD11.forEach(obj => { strCACD11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD12 = '<option value="">--Select Option--</option>';
			rdtCACD12.forEach(obj => { strCACD12 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD13 = '<option value="">--Select Option--</option>';
			rdtCACD13.forEach(obj => { strCACD13 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD14 = '<option value="">--Select Option--</option>';
			rdtCACD14.forEach(obj => { strCACD14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD15 = '<option value="">--Select Option--</option>';
			rdtCACD15.forEach(obj => { strCACD15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD16 = '<option value="">--Select Option--</option>';
			rdtCACD16.forEach(obj => { strCACD16 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCACD17 = '<option value="">--Select Option--</option>';
			rdtCACD17.forEach(obj => { strCACD17 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCAC17 = '<option value="">--Select Option--</option>';
			rdtCAC17.forEach(obj => { strCAC17 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCAC26 = '<option value="">--Select Option--</option>';
			rdtCAC26.forEach(obj => { strCAC26 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strCAC27 = '<option value="">--Select Option--</option>';
			rdtCAC27.forEach(obj => { strCAC27 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strMGL07 = '<option value="">--Select Option--</option>';
			rdtMGL07.forEach(obj => { strMGL07 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strFXL09 = '<option value="">--Select Option--</option>';
			rdtFXL09.forEach(obj => { strFXL09 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strFXL10 = '<option value="">--Select Option--</option>';
			rdtFXL10.forEach(obj => { strFXL10 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strSHM05 = '<option value="">--Select Option--</option>';
			rdtSHM05.forEach(obj => { strSHM05 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strGRPD08 = '<option value="">--Select Option--</option>';
			rdtGRPD08.forEach(obj => { strGRPD08 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strINTP11 = '<option value="">--Select Option--</option>';
			rdtINTP11.forEach(obj => { strINTP11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strINTP14 = '<option value="">--Select Option--</option>';
			rdtINTP14.forEach(obj => { strINTP14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			strINTP15 = '<option value="">--Select Option--</option>';
			rdtINTP15.forEach(obj => { strINTP15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });


			document.getElementById("loan_and_contingent_type").innerHTML = str040; $('#loan_and_contingent_type').select2();
			document.getElementById("share_lending_type").innerHTML = str055; $('#share_lending_type').select2();
			document.getElementById("account_term_type").innerHTML = str057; $('#account_term_type').select2();
			document.getElementById("currency").innerHTML = str020; $('#currency').select2();
			document.getElementById("credit_line_assignment_flag").innerHTML = strCAC17; $('#credit_line_assignment_flag').select2();
			document.getElementById("principal_payment_frequency_unit").innerHTML = str058; $('#principal_payment_frequency_unit').select2();
			document.getElementById("interest_payment_frequency_unit").innerHTML = str058; $('#interest_payment_frequency_unit').select2();
			document.getElementById("been_extended_flag").innerHTML = strCAC27; $('#been_extended_flag').select2();
			document.getElementById("interbank_flag").innerHTML = strCAC26; $('#interbank_flag').select2();
			document.getElementById("credit_account_detail_account_purpose").innerHTML = str005; $('#credit_account_detail_account_purpose').select2();
			document.getElementById("credit_account_detail_lending_business_type").innerHTML = str010; $('#credit_account_detail_lending_business_type').select2();
			document.getElementById("credit_account_detail_revolving_flag").innerHTML = strCACD11; $('#credit_account_detail_revolving_flag').select2();
			document.getElementById("credit_account_detail_digital_loan_flag").innerHTML = strCACD12; $('#credit_account_detail_digital_loan_flag').select2();
			document.getElementById("credit_account_detail_bridge_loan_flag").innerHTML = strCACD13; $('#credit_account_detail_bridge_loan_flag').select2();
			document.getElementById("credit_account_detail_refinance_flag").innerHTML = strCACD14; $('#credit_account_detail_refinance_flag').select2();
			//document.getElementById("credit_account_detail_interbank_flag").innerHTML= strCACD15; $('#credit_account_detail_interbank_flag').select2();
			document.getElementById("credit_account_detail_employee_loan_flag").innerHTML = strCACD15; $('#credit_account_detail_employee_loan_flag').select2();
			document.getElementById("credit_account_detail_related_lending_flag").innerHTML = strCACD16; $('#credit_account_detail_related_lending_flag').select2();
			document.getElementById("credit_account_detail_product_loan_type_under_regulate").innerHTML = str048; $('#credit_account_detail_product_loan_type_under_regulate').select2();
			document.getElementById("credit_account_detail_factor_for_consideration").innerHTML = str029; $('#credit_account_detail_factor_for_consideration').select2();
			document.getElementById("credit_account_detail_country_to_invest").innerHTML = str015; $('#credit_account_detail_country_to_invest').select2();
			document.getElementById("credit_card_credit_card_type").innerHTML = str016; $('#credit_card_credit_card_type').select2();
			document.getElementById("mortgage_loan_burden_free_flag").innerHTML = strMGL07; $('#mortgage_loan_burden_free_flag').select2();
			document.getElementById("project_finance_project_country").innerHTML = str015; $('#project_finance_project_country').select2();
			document.getElementById("project_finance_project_location").innerHTML = str022; $('#project_finance_project_location').select2();
			document.getElementById("fx_loan_accd_scheme").innerHTML = str001; $('#fx_loan_accd_scheme').select2();
			document.getElementById("fx_loan_put_option_whole_or_partial_flag").innerHTML = strFXL09; $('#fx_loan_put_option_whole_or_partial_flag').select2();
			document.getElementById("fx_loan_call_option_whole_or_partial_flag").innerHTML = strFXL10; $('#fx_loan_call_option_whole_or_partial_flag').select2();


			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_contract_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_maturity_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_credit_account_detail_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_credit_account_detail_account_open_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_credit_card_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_mortgage_loan_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_mortgage_loan_date_of_sale_and_purchase_agreement').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_project_finance_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_loan_put_option_exercise_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_loan_call_option_exercise_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_first_disbursement_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_fx_loan_first_payment_date').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(creditAccount);
			$.ajax({
				url: '/rdt/maintenance/crd/creditaccount/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					creditAccount = res.creditAccount;
					creditAccountDetail = res.creditAccountDetail;
					creditCard = res.creditCard;
					mortgageLoan = res.mortgageLoan;
					projectFinance = res.projectFinance;
					fXLoan = res.fXLoan;



					console.log('creditAccount : ', creditAccount);

					$("#data_date").val(creditAccount.data_date);
					$("#account_id").val(creditAccount.account_id);
					$("#entity_id").val(creditAccount.entity_id);
					$("#original_contract_number").val(creditAccount.original_contract_number);
					$("#original_account_number").val(creditAccount.original_account_number);
					$("#branch_number").val(creditAccount.branch_number);
					$("#contract_date").val(creditAccount.contract_date);
					$("#effective_date").val(creditAccount.effective_date);
					$("#maturity_date").val(creditAccount.maturity_date);
					$("#loan_and_contingent_type").val(creditAccount.loan_and_contingent_type).change();
					$("#original_loan_and_contingent_type").val(creditAccount.original_loan_and_contingent_type);
					$("#share_lending_type").val(creditAccount.share_lending_type).change();
					$("#share_lending_total_contract_amount_in_baht").val(creditAccount.share_lending_total_contract_amount_in_baht);
					$("#account_term_type").val(creditAccount.account_term_type).change();
					$("#currency").val(creditAccount.currency).change();
					$("#credit_line_assignment_flag").val(creditAccount.credit_line_assignment_flag).change();
					$("#contract_amount_in_original_currency").val(creditAccount.contract_amount_in_original_currency);
					$("#number_of_principal_payment").val(creditAccount.number_of_principal_payment);
					$("#principal_payment_frequency").val(creditAccount.principal_payment_frequency);
					$("#principal_payment_frequency_unit").val(creditAccount.principal_payment_frequency_unit).change();
					$("#number_of_interest_payment").val(creditAccount.number_of_interest_payment);
					$("#interest_payment_frequency").val(creditAccount.interest_payment_frequency);
					$("#interest_payment_frequency_unit").val(creditAccount.interest_payment_frequency_unit).change();
					$("#payment_frequency_condition").val(creditAccount.payment_frequency_condition);
					$("#been_extended_flag").val(creditAccount.been_extended_flag).change();
					$("#interbank_flag ").val(creditAccount.interbank_flag).change();
					//	$("#dept_code").val(creditAccount.dept_code).change();
					/*					$("#credit_account_detail_data_date ").val('');  $( "#credit_account_detail_data_date" ).removeClass("is-invalid");
					*/

					if (creditAccountDetail.account_id != null) {
						$("#credit_account_detail_data_date ").val(creditAccountDetail.data_date);
						$("#credit_account_detail_credit_line_id ").val(creditAccountDetail.credit_line_id);
						$("#credit_account_detail_account_open_date ").val(creditAccountDetail.account_open_date);
						$("#credit_account_detail_notional_contingent_amount_in_original_currency ").val(creditAccountDetail.notional_contingent_amount_in_original_currency);
						$("#credit_account_detail_notional_contingent_amount_in_baht ").val(creditAccountDetail.notional_contingent_amount_in_baht);
						$("#credit_account_detail_first_payment_amount_in_original_currency ").val(creditAccountDetail.first_payment_amount_in_original_currency);
						$("#credit_account_detail_account_purpose ").val(creditAccountDetail.account_purpose).change();
						$("#credit_account_detail_lending_business_type ").val(creditAccountDetail.lending_business_type).change();
						$("#credit_account_detail_revolving_flag ").val(creditAccountDetail.revolving_flag).change();
						$("#credit_account_detail_digital_loan_flag ").val(creditAccountDetail.digital_loan_flag).change();
						$("#credit_account_detail_bridge_loan_flag ").val(creditAccountDetail.bridge_loan_flag).change();
						$("#credit_account_detail_refinance_flag ").val(creditAccountDetail.refinance_flag).change();
						//$("#credit_account_detail_interbank_flag ").val(creditAccountDetail.interbank_flag).change();
						$("#credit_account_detail_employee_loan_flag ").val(creditAccountDetail.employee_loan_flag).change();
						$("#credit_account_detail_related_lending_flag ").val(creditAccountDetail.related_lending_flag).change();
						$("#credit_account_detail_product_loan_type_under_regulate ").val(creditAccountDetail.product_loan_type_under_regulate).change();
						$("#credit_account_detail_original_effective_interest_rate ").val(creditAccountDetail.original_effective_interest_rate);
						$("#credit_account_detail_total_interest_and_fee_rate ").val(creditAccountDetail.total_interest_and_fee_rate);
						$("#credit_account_detail_factor_for_consideration ").val(creditAccountDetail.actor_for_consideration).change();
						$("#credit_account_detail_country_to_invest ").val(creditAccountDetail.country_to_invest).change();
						$("#credit_account_detail_portfolio_id ").val(creditAccountDetail.portfolio_id);
						$("#credit_account_detail_product_program_id ").val(creditAccountDetail.product_program_id);
					}
					if (creditCard.account_id != null) {
						$("#credit_card_data_date ").val(creditCard.data_date);
						$("#credit_card_credit_card_type ").val(creditCard.credit_card_type).change();
						$("#credit_card_parent_account_id ").val(creditCard.parent_account_id);
						$("#credit_card_card_holder_counterparty_id ").val(creditCard.card_holder_counterparty_id);
					}
					if (mortgageLoan.account_id != null) {
						$("#mortgage_loan_data_date ").val(mortgageLoan.data_date);
						$("#mortgage_loan_order_of_housing_loan_contracts ").val(mortgageLoan.order_of_housing_loan_contracts);
						$("#mortgage_loan_ltv_ratio ").val(mortgageLoan.ltv_ratio);
						$("#mortgage_loan_date_of_sale_and_purchase_agreement ").val(mortgageLoan.date_of_sale_and_purchase_agreement);
						$("#mortgage_loan_burden_free_flag ").val(mortgageLoan.burden_free_flag).change();
					}
					if (projectFinance.account_id != null) {
						$("#project_finance_data_date ").val(projectFinance.data_date);
						$("#project_finance_project_name ").val(projectFinance.project_name);
						$("#project_finance_project_country ").val(projectFinance.project_country).change();
						$("#project_finance_project_location ").val(projectFinance.project_location).change();
						$("#project_finance_estimated_project_value_in_baht ").val(projectFinance.estimated_project_value_in_baht);
					}
					if (fXLoan.account_id != null) {
						$("#fx_loan_data_date ").val(fXLoan.data_date);
						$("#fx_loan_accd_scheme ").val(fXLoan.accd_scheme).change();
						$("#fx_loan_loan_put_option_exercise_date ").val(fXLoan.loan_put_option_exercise_date);
						$("#fx_loan_loan_put_option_amount_in_original_currency ").val(fXLoan.loan_put_option_amount_in_original_currency);
						$("#fx_loan_loan_call_option_exercise_date ").val(fXLoan.loan_call_option_exercise_date);
						$("#fx_loan_loan_call_option_amount_in_original_currency ").val(fXLoan.loan_call_option_amount_in_original_currency);
						$("#fx_loan_put_option_whole_or_partial_flag ").val(fXLoan.put_option_whole_or_partial_flag).change();
						$("#fx_loan_call_option_whole_or_partial_flag ").val(fXLoan.call_option_whole_or_partial_flag).change();
						$("#fx_loan_number_of_disbursement ").val(fXLoan.number_of_disbursement)
						$("#fx_loan_first_disbursement_date ").val(fXLoan.first_disbursement_date);
						$("#fx_loan_first_payment_date ").val(fXLoan.first_payment_date);
						$("#fx_loan_primary_counterparty_id ").val(fXLoan.primary_counterparty_id);
					}
					if (mode != 'copy') {
						listShareLendingMember = res.listShareLendingMember;
						listAccountxAccount = res.listAccountxAccount;
						listPolicyAdoption = res.listPolicyAdoption;
						listGracePeriod = res.listGracePeriod;
						//	listInterestPlan = res.listInterestPlan;

						if (listShareLendingMember.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listShareLendingMember.length; i++) {

								var application_purpose = listShareLendingMember[i].lead_manager_flag;
								var lead_manager_flag_obj = rdtSHM05.find(eml => eml.cls_code == listShareLendingMember[i].lead_manager_flag);
								if (lead_manager_flag_obj) {
									lead_manager_flag = lead_manager_flag_obj.cls_code + " - " + lead_manager_flag_obj.description;
								}
								strHtml += '<tr id="rowShareLendingMember_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectShareLendingMember" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editShareLendingMember(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listShareLendingMember[i].data_date + '</td>';
								strHtml += '<td>' + listShareLendingMember[i].share_lender_counterparty_id + '</td>';
								strHtml += '<td>' + lead_manager_flag + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditShareLendingMember").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditShareLendingMember").innerHTML = "";
							document.getElementById("dataTableEditShareLendingMember").style.display = "";
						}

						if (listAccountxAccount.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listAccountxAccount.length; i++) {

								var account_relationship_type = listAccountxAccount[i].account_relationship_type;
								var aaccount_relationship_type_obj = rdt002.find(eml => eml.cls_code == listAccountxAccount[i].account_relationship_type);
								if (aaccount_relationship_type_obj) {
									account_relationship_type = aaccount_relationship_type_obj.cls_code + " - " + aaccount_relationship_type_obj.description;
								}
								strHtml += '<tr id="rowAccountxAccount_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectAccountxAccount" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editAccountxAccount(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listAccountxAccount[i].data_date + '</td>';
								strHtml += '<td>' + listAccountxAccount[i].previous_account_id + '</td>';
								strHtml += '<td>' + account_relationship_type + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditAccountxAccount").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditAccountxAccount").innerHTML = "";
							document.getElementById("dataTableEditAccountxAccount").style.display = "";
						}

						if (listPolicyAdoption.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listPolicyAdoption.length; i++) {

								var policy = listPolicyAdoption[i].policy;
								var policy_obj = rdt047.find(eml => eml.cls_code == listPolicyAdoption[i].policy);
								if (policy_obj) {
									policy = policy_obj.cls_code + " - " + policy_obj.description;
								}
								strHtml += '<tr id="rowPolicyAdoption_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectPolicyAdoption" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPolicyAdoption(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].data_date + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].effective_date + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].end_date + '</td>';
								strHtml += '<td>' + policy + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].other_policy_description + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditPolicyAdoption").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditPolicyAdoption").innerHTML = "";
							document.getElementById("dataTableEditPolicyAdoption").style.display = "";
						}

						if (listGracePeriod.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listGracePeriod.length; i++) {

								var grace_period_type = listGracePeriod[i].grace_period_type;
								var grace_period_type_obj = rdt033.find(eml => eml.cls_code == listGracePeriod[i].grace_period_type);
								if (grace_period_type_obj) {
									grace_period_type = grace_period_type_obj.cls_code + " - " + grace_period_type_obj.description;
								}
								var interest_charge_flag = listGracePeriod[i].interest_charge_flag;
								var interest_charge_flag_obj = rdtGRPD08.find(eml => eml.cls_code == listGracePeriod[i].interest_charge_flag);
								if (interest_charge_flag_obj) {
									interest_charge_flag = interest_charge_flag_obj.cls_code + " - " + interest_charge_flag_obj.description;
								}


								strHtml += '<tr id="rowGracePeriod_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectGracePeriod" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editGracePeriod(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listGracePeriod[i].data_date + '</td>';
								strHtml += '<td>' + listGracePeriod[i].effective_date + '</td>';
								strHtml += '<td>' + listGracePeriod[i].end_date + '</td>';;
								strHtml += '<td>' + grace_period_type + '</td>';
								strHtml += '<td>' + listGracePeriod[i].other_grace_period_type_description + '</td>';
								strHtml += '<td>' + interest_charge_flag + '</td>'
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditGracePeriod").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditGracePeriod").innerHTML = "";
							document.getElementById("dataTableEditGracePeriod").style.display = "";
						}

						/*if (listInterestPlan.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listInterestPlan.length; i++) {
								
								var interest_calculation = listInterestPlan[i].interest_calculation;
								var interest_calculation_obj = rdt036.find(eml => eml.cls_code == listInterestPlan[i].interest_calculation);
								if (interest_calculation_obj) {
									interest_calculation = interest_calculation_obj.cls_code + " - " + interest_calculation_obj.description;
								} 
								
								var whole_amount_interest_calculation_flag = listInterestPlan[i].whole_amount_interest_calculation_flag;
								var whole_amount_interest_calculation_flag_obj = rdtINTP11.find(eml => eml.cls_code == listInterestPlan[i].whole_amount_interest_calculation_flag);
								if (whole_amount_interest_calculation_flag_obj) {
									whole_amount_interest_calculation_flag = whole_amount_interest_calculation_flag_obj.cls_code + " - " + whole_amount_interest_calculation_flag_obj.description;
								} 
								
								var flat_rate_flag = listInterestPlan[i].flat_rate_flag;
								var flat_rate_flag_obj = rdtINTP14.find(eml => eml.cls_code == listInterestPlan[i].flat_rate_flag);
								if (flat_rate_flag_obj) {
									flat_rate_flag = flat_rate_flag_obj.cls_code + " - " + flat_rate_flag_obj.description;
								} 
								
								var billing_interest_flag = listInterestPlan[i].billing_interest_flag;
								var billing_interest_flag_obj = rdtINTP15.find(eml => eml.cls_code == listInterestPlan[i].billing_interest_flag);
								if (billing_interest_flag_obj) {
									billing_interest_flag = billing_interest_flag_obj.cls_code + " - " + billing_interest_flag_obj.description;
								} 
								
								strHtml += '<tr id="rowInterestPlan_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectInterestPlan" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editInterestPlan('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listInterestPlan[i].data_date + '</td>';
								strHtml += '<td>' + listInterestPlan[i].interest_rate_effective_date + '</td>';
								strHtml += '<td>' + listInterestPlan[i].interest_rate_end_date + '</td>';
								strHtml += '<td>' + listInterestPlan[i].tier_by_balance_threshold + '</td>';
								strHtml += '<td>' + listInterestPlan[i].reference_rate_id + '</td>';
								strHtml += '<td>' + interest_calculation + '</td>';
								strHtml += '<td>' + listInterestPlan[i].other_interest_calculation_description + '</td>';
								strHtml += '<td>' + listInterestPlan[i].margin_or_interest_rate + '</td>';
								strHtml += '<td>' + whole_amount_interest_calculation_flag + '</td>';
								strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_id + '</td>';
								strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_margin + '</td>';
								strHtml += '<td>' + flat_rate_flag + '</td>';
								strHtml += '<td>' + billing_interest_flag + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditInterestPlan").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditInterestPlan").innerHTML = "";
							document.getElementById("dataTableEditInterestPlan").style.display = "";
						}*/

					} else {
						delete creditAccount['OBJID'];
						delete creditAccount["GRPHID"];
						delete creditAccountDetail['OBJID'];
						delete creditAccountDetail["GRPHID"];
						delete creditCard['OBJID'];
						delete creditCard["GRPHID"];
						delete mortgageLoan['OBJID'];
						delete mortgageLoan["GRPHID"];
						delete projectFinance['OBJID'];
						delete projectFinance["GRPHID"];
						delete fXLoan['OBJID'];
						delete fXLoan["GRPHID"];

						/*	$("#account_id").val('');*/
					}
					if (typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig) {


						LKFieldsConfig.forEach(config => {
							const fieldID = config.fields_name;
							if (fieldID && $("#" + fieldID).length) {
								$("#" + fieldID).val((creditAccount[fieldID]));
								if (config.display_name_type.toUpperCase() == 'DATE') {
									var data = creditAccount[fieldID] || "";
									if (data != "") {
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
					if (typeof LKFieldsConfigCACD !== 'undefined' && LKFieldsConfigCACD) {
						LKFieldsConfigCACD.forEach(config => {
							const fieldID = config.fields_name;
							if (fieldID && $("#credit_account_detail_" + fieldID).length) {
								$("#credit_account_detail_" + fieldID).val((creditAccountDetail[fieldID]));
								if (config.display_name_type.toUpperCase() == 'DATE') {
									var data = creditAccountDetail[fieldID] || "";
									if (data != "") {
										var parts = data.split("-");
										var formattedDate = parts[2] + "/" + parts[1] + "/" + parts[0];
										$("#credit_account_detail_" + fieldID).val(formattedDate);

									}

								}
							} else {
								console.warn(`Invalid fieldID: ${fieldID}`);
							}
						});
					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			creditAccount = obj;
			delete creditAccount["GRPHID"];
			listShareLendingMember = [];
			listAccountxAccount = [];
			listPolicyAdoption = [];
			listGracePeriod = [];
			//	listInterestPlan = [];



			management.edit('copy');

		},
		submit: function() {
			configData = {};
			configData.data = {}
			configData.mode = mode;
			configData.data = creditAccount;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.account_id = $("#account_id").val() || '';
			configData.data.entity_id = $("#entity_id").val() || '';
			configData.data.original_contract_number = $("#original_contract_number").val() || '';
			configData.data.original_account_number = $("#original_account_number").val() || '';
			configData.data.branch_number = $("#branch_number").val() || '';
			configData.data.contract_date = $("#contract_date").val() || '';
			configData.data.effective_date = $("#effective_date").val() || '';
			configData.data.maturity_date = $("#maturity_date").val() || '';
			configData.data.loan_and_contingent_type = $("#loan_and_contingent_type").val() || '';
			configData.data.original_loan_and_contingent_type = $("#original_loan_and_contingent_type").val() || '';
			configData.data.share_lending_type = $("#share_lending_type").val() || '';
			configData.data.share_lending_total_contract_amount_in_baht = $("#share_lending_total_contract_amount_in_baht").val() || '';
			configData.data.account_term_type = $("#account_term_type").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.credit_line_assignment_flag = $("#credit_line_assignment_flag").val() || '';
			configData.data.contract_amount_in_original_currency = $("#contract_amount_in_original_currency").val() || '';
			configData.data.number_of_principal_payment = $("#number_of_principal_payment").val() || '';
			configData.data.principal_payment_frequency = $("#principal_payment_frequency").val() || '';
			configData.data.principal_payment_frequency_unit = $("#principal_payment_frequency_unit").val() || '';
			configData.data.number_of_interest_payment = $("#number_of_interest_payment").val() || '';
			configData.data.interest_payment_frequency = $("#interest_payment_frequency").val() || '';
			configData.data.interest_payment_frequency_unit = $("#interest_payment_frequency_unit").val() || '';
			configData.data.payment_frequency_condition = $("#payment_frequency_condition").val() || '';
			configData.data.interbank_flag = $("#interbank_flag").val() || '';
			configData.data.been_extended_flag = $("#been_extended_flag").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';

			console.log('Pong configData', configData);
			console.log('Png mode :', configData.mode);


			console.log('creditAccountDetail :', creditAccountDetail);
			cacreditAccountDetailData = {};
			cacreditAccountDetailData = creditAccountDetail;
			console.log('cacreditAccountDetailData :', cacreditAccountDetailData);
			cacreditAccountDetailData.data_date = $("#credit_account_detail_data_date").val() || '';
			cacreditAccountDetailData.account_id = configData.data.account_id;
			/*	applicationCustomerData.dept_code = configData.data.dept_code;*/
			cacreditAccountDetailData.credit_line_id = $("#credit_account_detail_credit_line_id").val() || '';
			cacreditAccountDetailData.account_open_date = $("#credit_account_detail_account_open_date").val() || '';
			cacreditAccountDetailData.notional_contingent_amount_in_original_currency = $("#credit_account_detail_notional_contingent_amount_in_original_currency").val() || '';
			cacreditAccountDetailData.notional_contingent_amount_in_baht = $("#credit_account_detail_notional_contingent_amount_in_baht").val() || '';
			cacreditAccountDetailData.first_payment_amount_in_original_currency = $("#credit_account_detail_first_payment_amount_in_original_currency").val() || '';
			cacreditAccountDetailData.account_purpose = $("#credit_account_detail_account_purpose").val() || '';
			cacreditAccountDetailData.lending_business_type = $("#credit_account_detail_lending_business_type").val() || '';
			cacreditAccountDetailData.revolving_flag = $("#credit_account_detail_revolving_flag").val() || '';
			cacreditAccountDetailData.digital_loan_flag = $("#credit_account_detail_digital_loan_flag").val() || '';
			cacreditAccountDetailData.bridge_loan_flag = $("#credit_account_detail_bridge_loan_flag").val() || '';
			cacreditAccountDetailData.refinance_flag = $("#credit_account_detail_refinance_flag").val() || '';
			//cacreditAccountDetailData.interbank_flag = $("#credit_account_detail_interbank_flag").val() || '';
			cacreditAccountDetailData.employee_loan_flag = $("#credit_account_detail_employee_loan_flag").val() || '';
			cacreditAccountDetailData.related_lending_flag = $("#credit_account_detail_related_lending_flag").val() || '';
			cacreditAccountDetailData.product_loan_type_under_regulate = $("#credit_account_detail_product_loan_type_under_regulate").val() || '';
			cacreditAccountDetailData.original_effective_interest_rate = $("#credit_account_detail_original_effective_interest_rate").val() || '';
			cacreditAccountDetailData.total_interest_and_fee_rate = $("#credit_account_detail_total_interest_and_fee_rate").val() || '';
			cacreditAccountDetailData.factor_for_consideration = $("#credit_account_detail_factor_for_consideration").val() || '';
			cacreditAccountDetailData.country_to_invest = $("#credit_account_detail_country_to_invest").val() || '';
			cacreditAccountDetailData.portfolio_id = $("#credit_account_detail_portfolio_id").val() || '';
			cacreditAccountDetailData.product_program_id = $("#credit_account_detail_product_program_id").val() || '';
			cacreditAccountDetailData.dept_code = configData.data.dept_code;





			creditCardData = {};
			creditCardData = creditCard;
			creditCardData.data_date = $("#credit_card_data_date").val() || '';
			creditCardData.account_id = configData.data.account_id;
			creditCardData.credit_card_type = $("#credit_card_credit_card_type").val() || '';
			creditCardData.parent_account_id = $("#credit_card_parent_account_id").val() || '';
			creditCardData.card_holder_counterparty_id = $("#credit_card_card_holder_counterparty_id").val() || '';
			creditCardData.dept_code = configData.data.dept_code;

			mortgageLoanData = {};
			mortgageLoanData = mortgageLoan;
			mortgageLoanData.data_date = $("#mortgage_loan_data_date").val() || '';
			mortgageLoanData.account_id = configData.data.account_id;
			mortgageLoanData.order_of_housing_loan_contracts = $("#mortgage_loan_order_of_housing_loan_contracts").val() || '';
			mortgageLoanData.ltv_ratio = $("#mortgage_loan_ltv_ratio").val() || '';
			mortgageLoanData.date_of_sale_and_purchase_agreement = $("#mortgage_loan_date_of_sale_and_purchase_agreement").val() || '';
			mortgageLoanData.burden_free_flag = $("#mortgage_loan_burden_free_flag").val() || '';
			mortgageLoanData.dept_code = configData.data.dept_code;

			projectFinanceData = {};
			projectFinanceData = projectFinance;
			projectFinanceData.data_date = $("#project_finance_data_date").val() || '';
			projectFinanceData.account_id = configData.data.account_id;
			projectFinanceData.project_name = $("#project_finance_project_name").val() || '';
			projectFinanceData.project_country = $("#project_finance_project_country").val() || '';
			projectFinanceData.project_location = $("#project_finance_project_location").val() || '';
			projectFinanceData.estimated_project_value_in_baht = $("#project_finance_estimated_project_value_in_baht").val() || '';
			projectFinanceData.dept_code = configData.data.dept_code;

			fXLoanData = {};
			fXLoanData = fXLoan;
			fXLoanData.data_date = $("#fx_loan_data_date").val() || '';
			fXLoanData.account_id = configData.data.account_id;
			fXLoanData.accd_scheme = $("#fx_loan_accd_scheme").val() || '';
			fXLoanData.loan_put_option_exercise_date = $("#fx_loan_loan_put_option_exercise_date").val() || '';
			fXLoanData.loan_put_option_amount_in_original_currency = $("#fx_loan_loan_put_option_amount_in_original_currency").val() || '';
			fXLoanData.loan_call_option_exercise_date = $("#fx_loan_loan_call_option_exercise_date").val() || '';
			fXLoanData.loan_call_option_amount_in_original_currency = $("#fx_loan_loan_call_option_amount_in_original_currency").val() || '';
			fXLoanData.put_option_whole_or_partial_flag = $("#fx_loan_put_option_whole_or_partial_flag").val() || '';
			fXLoanData.call_option_whole_or_partial_flag = $("#fx_loan_call_option_whole_or_partial_flag").val() || '';
			fXLoanData.number_of_disbursement = $("#fx_loan_number_of_disbursement").val() || '';
			fXLoanData.first_disbursement_date = $("#fx_loan_first_disbursement_date").val() || '';
			fXLoanData.first_payment_date = $("#fx_loan_first_payment_date").val() || '';
			fXLoanData.primary_counterparty_id = $("#fx_loan_primary_counterparty_id").val() || '';
			fXLoanData.dept_code = configData.data.dept_code;

			for (var obj in listShareLendingMember) {
				obj.account_id = configData.data.account_id;
				obj.dept_code = configData.data.dept_code;
			}
			for (var obj in listAccountxAccount) {
				obj.account_id = configData.data.account_id;
				obj.dept_code = configData.data.dept_code;
			}
			for (var obj in listPolicyAdoption) {
				obj.account_id = configData.data.account_id;
				obj.dept_code = configData.data.dept_code;
			}
			for (var obj in listGracePeriod) {
				obj.account_id = configData.data.account_id;
				obj.dept_code = configData.data.dept_code;
			}
			/*for(var obj in listInterestPlan) {
				obj.account_id = configData.data.account_id;
				obj.dept_code = configData.data.dept_code;
			}*/


			configData.creditAccountDetail = cacreditAccountDetailData;
			configData.creditCard = creditCardData;
			configData.mortgageLoan = mortgageLoanData;
			configData.projectFinance = projectFinanceData;
			configData.fXLoan = fXLoanData;
			configData.listShareLendingMember = listShareLendingMember;
			configData.listAccountxAccount = listAccountxAccount;
			configData.listPolicyAdoption = listPolicyAdoption;
			configData.listGracePeriod = listGracePeriod;
			//configData.listInterestPlan = listInterestPlan;
			console.log("configData.creditAccountDetail : ", configData.creditAccountDetail)

			if (typeof LKFieldsConfig !== 'undefined' && LKFieldsConfig) {


				LKFieldsConfig.forEach(config => {
					const fieldID = config.fields_name;
					if (fieldID && $("#" + fieldID).length) {
						configData.data[fieldID] = $("#" + fieldID).val() || "";

						if (config.display_name_type.toUpperCase() == 'DATE') {
							var data = $("#" + fieldID).val() || "";
							if (data != "") {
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
			if (typeof LKFieldsConfigCACD !== 'undefined' && LKFieldsConfigCACD) {

				LKFieldsConfigCACD.forEach(config => {
					const fieldID = config.fields_name;
					if (fieldID && $("#credit_account_detail_" + fieldID).length) {
						configData.creditAccountDetail[fieldID] = $("#credit_account_detail_" + fieldID).val() || "";
						if (config.display_name_type.toUpperCase() == 'DATE') {
							var data = $("#credit_account_detail_" + fieldID).val() || "";
							if (data != "") {
								var parts = data.split("/");
								var formattedDate = parts[2] + "-" + parts[1] + "-" + parts[0];
								configData.creditAccountDetail[fieldID] = formattedDate;
							}
						}


					} else {
						console.warn(`Invalid fieldID: ${fieldID}`);
					}
				});

			}
			var stausCheckValidateCreditAccountDetail = false;
			var stausValidateCreditAccountDetail = true;

			var stausCheckValidateCreditCard = false;
			var stausValidateCreditCard = true;

			var stausCheckValidateMortgageLoan = false;
			var stausValidatetMortgageLoan = true;

			var stausCheckValidateProjectFinance = false;
			var stausValidateProjectFinance = true;

			var stausCheckValidateFXLoan = false;
			var stausValidateFXLoan = true;


			console.log("++++++++++++++++++++++++++++++");
			console.log("stausValidateCreditCard : ", stausValidateCreditCard);
			console.log("stausValidatetMortgageLoan : ", stausValidatetMortgageLoan);
			console.log("stausValidateProjectFinance : ", stausValidateProjectFinance);
			console.log("stausValidateFXLoan : ", stausValidateFXLoan);

			console.log("stausCheckValidateCreditAccountDetail : ", stausCheckValidateCreditAccountDetail);

			var keys = Object.keys(configData.creditAccountDetail);
			for (let i = 0; i < keys.length; i++) {
				var key = keys[i];
				if (key != 'GRPHID' && key != 'entity_id' && key != 'account_id' && key != 'upd_dte_tme' && key != 'cre_dte_tme'
					&& key != 'pcs_dte' && key != 'start_dte' && key != 'end_dte' && key != 'OBJID'
					&& key != 'user_id' && key != 'dept_code' && key != 'sys_id' && key != 'flagAdd') {
					if (configData.creditAccountDetail[key] != '') {
						console.log("key : ", key);
						console.log("configData.creditAccountDetail[key] : ", configData.creditAccountDetail[key]);

						stausCheckValidateCreditAccountDetail = true; break;
					}
				}
			}
			console.log("stausCheckValidateCreditAccountDetail : ", stausCheckValidateCreditAccountDetail);


			var keys = Object.keys(configData.creditCard);
			for (let i = 0; i < keys.length; i++) {
				var key = keys[i];
				console.log(key + ' : ' + configData.creditCard[key]);
				if (key != 'GRPHID' && key != 'entity_id' && key != 'account_id' && key != 'upd_dte_tme' && key != 'cre_dte_tme'
					&& key != 'pcs_dte' && key != 'start_dte' && key != 'end_dte' && key != 'OBJID'
					&& key != 'user_id' && key != 'dept_code' && key != 'sys_id' && key != 'flagAdd') {
					if (configData.creditCard[key] != '') { stausCheckValidateCreditCard = true; break; }
				}
			}

			var keys = Object.keys(configData.mortgageLoan);
			for (let i = 0; i < keys.length; i++) {
				var key = keys[i];
				if (key != 'GRPHID' && key != 'entity_id' && key != 'account_id' && key != 'upd_dte_tme' && key != 'cre_dte_tme'
					&& key != 'pcs_dte' && key != 'start_dte' && key != 'end_dte' && key != 'OBJID'
					&& key != 'user_id' && key != 'dept_code' && key != 'sys_id' && key != 'flagAdd') {
					if (configData.mortgageLoan[key] != '') { stausCheckValidateMortgageLoan = true; break; }
				}
			}

			var keys = Object.keys(configData.projectFinance);
			for (let i = 0; i < keys.length; i++) {
				var key = keys[i];
				if (key != 'GRPHID' && key != 'entity_id' && key != 'account_id' && key != 'upd_dte_tme' && key != 'cre_dte_tme'
					&& key != 'pcs_dte' && key != 'start_dte' && key != 'end_dte' && key != 'OBJID'
					&& key != 'user_id' && key != 'dept_code' && key != 'sys_id' && key != 'flagAdd') {
					if (configData.projectFinance[key] != '') { stausCheckValidateProjectFinance = true; break; }
				}
			}

			var keys = Object.keys(configData.fXLoan);
			for (let i = 0; i < keys.length; i++) {
				var key = keys[i];
				if (key != 'GRPHID' && key != 'entity_id' && key != 'account_id' && key != 'upd_dte_tme' && key != 'cre_dte_tme'
					&& key != 'pcs_dte' && key != 'start_dte' && key != 'end_dte' && key != 'OBJID'
					&& key != 'user_id' && key != 'dept_code' && key != 'sys_id' && key != 'flagAdd') {
					if (configData.fXLoan[key] != '') { stausCheckValidateFXLoan = true; break; }
				}

			}

			console.log(configData);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.account_id == '') { $("#account_id").addClass("is-invalid"); } else { $("#account_id").removeClass("is-invalid"); }
			if (configData.data.entity_id == '') { $("#entity_id").addClass("is-invalid"); } else { $("#entity_id").removeClass("is-invalid"); }
			if (configData.data.original_contract_number == '') { $("#original_contract_number").addClass("is-invalid"); } else { $("#original_contract_number").removeClass("is-invalid"); }
			if (configData.data.original_account_number == '') { $("#original_account_number").addClass("is-invalid"); } else { $("#original_account_number").removeClass("is-invalid"); }
			if (configData.data.branch_number == '') { $("#branch_number").addClass("is-invalid"); } else { $("#branch_number").removeClass("is-invalid"); }
			if (configData.data.contract_date == '') { $("#contract_date").addClass("is-invalid"); } else { $("#contract_date").removeClass("is-invalid"); }
			if (configData.data.effective_date == '') { $("#effective_date").addClass("is-invalid"); } else { $("#effective_date").removeClass("is-invalid"); }
			if (configData.data.original_loan_and_contingent_type == '') { $("#original_loan_and_contingent_type").addClass("is-invalid"); } else { $("#original_loan_and_contingent_type").removeClass("is-invalid"); }

			if (configData.data.loan_and_contingent_type == '') {
				$(".form-group_loan_and_contingent_type .select2-selection--single").addClass("is-invalid");
			} else {
				$(".form-group_loan_and_contingent_type .select2-selection--single").removeClass("is-invalid");
			}
			if (configData.data.share_lending_type == '') { $(".form-group_share_lending_type .select2-selection--single").addClass("is-invalid"); } else { $(".form-group_share_lending_type .select2-selection--single").removeClass("is-invalid"); }
			if (configData.data.currency == '') { $(".form-group_currency .select2-selection--single").addClass("is-invalid"); } else { $(".form-group_currency .select2-selection--single").removeClass("is-invalid"); }
			if (configData.data.credit_line_assignment_flag == '') { $(".form-group_credit_line_assignment_flag .select2-selection--single").addClass("is-invalid"); } else { $(".form-group_credit_line_assignment_flag .select2-selection--single").removeClass("is-invalid"); }
			//if(configData.data.been_extended_flag == ''){$( ".form-group_been_extended_flag .select2-selection--single" ).addClass("is-invalid"); }else{$( ".form-group_been_extended_flag .select2-selection--single" ).removeClass("is-invalid");}
			if (configData.data.contract_amount_in_original_currency == '') { $("#contract_amount_in_original_currency").addClass("is-invalid"); } else { $("#contract_amount_in_original_currency").removeClass("is-invalid"); }



			if (stausCheckValidateCreditAccountDetail == true) {
				if (configData.creditAccountDetail.data_date == '') {
					$("#credit_account_detail_data_date").addClass("is-invalid");
					stausValidateCreditAccountDetail = false;
				} else {
					$("#credit_account_detail_data_date").removeClass("is-invalid");
				}
				if (configData.creditAccountDetail.account_open_date == '') {
					$("#credit_account_detail_account_open_date").addClass("is-invalid");
					stausValidateCreditAccountDetail = false;
				} else {
					$("#credit_account_detail_account_open_date").removeClass("is-invalid");

				}
				if (configData.creditAccountDetail.portfolio_id == '') {
					$("#credit_account_detail_portfolio_id").addClass("is-invalid");
					stausValidateCreditAccountDetail = false;
				} else {
					$("#credit_account_detail_portfolio_id").removeClass("is-invalid");

				}
				if (configData.creditAccountDetail.account_purpose == '') {
					$(".form-group_credit_account_detail_account_purpose .select2-selection--single").addClass("is-invalid");
					stausValidateCreditAccountDetail = false;
				} else {
					$(".form-group_credit_account_detail_account_purpose .select2-selection--single").removeClass("is-invalid");
				}

				configData.creditAccountDetail.flagAdd = "Y";

			} else {
				$("#credit_account_detail_data_date").removeClass("is-invalid");
				$("#credit_account_detail_account_open_date").removeClass("is-invalid");
				$(".form-group_credit_account_detail_account_purpose .select2-selection--single").removeClass("is-invalid");
				$("#credit_account_detail_portfolio_id").removeClass("is-invalid");
				$("#credit_account_detail_product_program_id ").val('');

				//configData.creditAccountDetail = null;
				configData.creditAccountDetail.flagAdd = "N";
			}

			if (stausCheckValidateCreditCard == true) {
				if (configData.creditCard.data_date == '') {
					$("#credit_card_data_date").addClass("is-invalid");
					stausValidateCreditCard = false;
				} else {
					$("#credit_card_data_date").removeClass("is-invalid");
				}
				if (configData.creditCard.card_holder_counterparty_id == '') {
					$("#credit_card_card_holder_counterparty_id").addClass("is-invalid");
					stausValidateCreditCard = false;
				} else {
					$("#credit_card_card_holder_counterparty_id").removeClass("is-invalid");
				}
				if (configData.creditCard.credit_card_type == '') {
					$(".form-group_credit_card_credit_card_type .select2-selection--single").addClass("is-invalid");
					stausValidateCreditCard = false;
				} else {
					$(".form-group_credit_card_credit_card_type .select2-selection--single").removeClass("is-invalid");

				}
				configData.creditCard.flagAdd = "Y";
			} else {
				$("#credit_card_data_date").removeClass("is-invalid");
				$("#credit_card_card_holder_counterparty_id").removeClass("is-invalid");
				$(".form-group_credit_card_credit_card_type .select2-selection--single").removeClass("is-invalid");
				//configData.creditCard = null;
				configData.creditCard.flagAdd = "N";
			}

			if (stausCheckValidateMortgageLoan == true) {
				if (configData.mortgageLoan.data_date == '') {
					$("#mortgage_loan_data_date").addClass("is-invalid");
					stausValidateMortgageLoan = false;
				} else {
					$("#mortgage_loan_data_date").removeClass("is-invalid");

				}
				configData.mortgageLoan.flagAdd = "Y";
			} else {
				$("#mortgage_loan_data_date").removeClass("is-invalid");
				//configData.mortgageLoan = null
				configData.mortgageLoan.flagAdd = "N";
			}

			if (stausCheckValidateProjectFinance == true) {
				if (configData.projectFinance.data_date == '') {
					$("#project_finance_data_date").addClass("is-invalid");
					stausValidateProjectFinance = false;
				} else {
					$("#project_finance_data_date").removeClass("is-invalid");

				}
				if (configData.projectFinance.project_name == '') {
					$("#project_finance_project_name").addClass("is-invalid");
					stausValidateProjectFinance = false;
				} else {
					$("#project_finance_project_name").removeClass("is-invalid");

				}
				if (configData.projectFinance.estimated_project_value_in_baht == '') {
					$("#project_finance_estimated_project_value_in_baht").addClass("is-invalid");
					stausValidateProjectFinance = false;
				} else {
					$("#project_finance_estimated_project_value_in_baht").removeClass("is-invalid");

				}
				if (configData.projectFinance.project_country == '') {
					$(".form-group_project_finance_project_country .select2-selection--single").addClass("is-invalid");
					stausValidateProjectFinance = false;
				} else {
					$(".form-group_project_finance_project_country .select2-selection--single").removeClass("is-invalid");

				}
				configData.projectFinance.flagAdd = "Y";
			} else {
				$("#project_finance_data_date").removeClass("is-invalid");
				$("#project_finance_project_name").removeClass("is-invalid");
				$("#project_finance_estimated_project_value_in_baht").removeClass("is-invalid");
				$(".form-group_project_finance_project_country .select2-selection--single").removeClass("is-invalid");
				//configData.projectFinance = null;
				configData.projectFinance.flagAdd = "N";
			}

			if (stausCheckValidateFXLoan == true) {
				if (configData.fXLoan.data_date == '') {
					$("#fx_loan_data_date").addClass("is-invalid");
					stausValidateFXLoan = false;
				} else {
					$("#fx_loan_data_date").removeClass("is-invalid");

				}
				if (configData.fXLoan.primary_counterparty_id == '') {
					$("#fx_loan_primary_counterparty_id").addClass("is-invalid");
					stausValidateFXLoan = false;
				} else {
					$("#fx_loan_primary_counterparty_id").removeClass("is-invalid");

				}
				configData.fXLoan.flagAdd = "Y";

			} else {
				$("#fx_loan_data_date").removeClass("is-invalid");
				//configData.fXLoan = null;
				configData.fXLoan.flagAdd = "N";
			}

			console.log("stausValidateCreditAccountDetail : ", stausValidateCreditAccountDetail);
			console.log("stausValidateCreditCard : ", stausValidateCreditCard);
			console.log("stausValidatetMortgageLoan : ", stausValidatetMortgageLoan);
			console.log("stausValidateProjectFinance : ", stausValidateProjectFinance);
			console.log("stausValidateFXLoan : ", stausValidateFXLoan);

			if (configData.data.data_date != '' && configData.data.account_id != '' && configData.data.entity_id != '' && configData.data.original_contract_number != '' &&
				configData.data.original_account_number != '' && configData.data.branch_number != '' && configData.data.contract_date != '' &&
				configData.data.effective_date != '' && configData.data.original_loan_and_contingent_type != ''
				&& configData.data.loan_and_contingent_type != '' &&
				configData.data.share_lending_type != '' && configData.data.currency != ''
				&& configData.data.credit_line_assignment_flag != '' &&
				configData.data.contract_amount_in_original_currency != '' &&
				//configData.data.been_extended_flag != '' && 

				/*configData.creditAccountDetail.data_date != '' && configData.creditAccountDetail.account_open_date != '' && 
				configData.creditAccountDetail.portfolio_id != '' && configData.creditAccountDetail.account_purpose != '' && 
				
				configData.creditCard.data_date != '' && configData.creditCard.card_holder_counterparty_id != '' && 
				configData.creditCard.credit_card_type != '' && 
				
				configData.mortgageLoan.data_date != '' &&
				
				configData.projectFinance.data_date != '' && configData.projectFinance.project_name != '' && 
				configData.projectFinance.estimated_project_value_in_baht != '' && configData.projectFinance.project_country != '' && 
				
				configData.fXLoan.data_date != '' */
				stausValidateCreditAccountDetail == true &&
				stausValidateCreditCard == true &&
				stausValidatetMortgageLoan == true &&
				stausValidateProjectFinance == true &&
				stausValidateFXLoan == true

			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing',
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
							//if(mode != 'add'){
							page.search(numPage);
							//};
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



		addShareLendingMember: function() {
			document.getElementById("ShareLendingMember_lead_manager_flag").innerHTML = strSHM05; $('#ShareLendingMember_lead_manager_flag').select2();

			var data_date = $("#data_date").val() || '';

			$('#reservationdateShareLendingMember').datetimepicker({ format: 'DD/MM/YYYY', });
			$("#ShareLendingMember_data_date").val(data_date);
			$("#ShareLendingMember_share_lender_counterparty_id").val('');
			$("#ShareLendingMember_lead_manager_flag").val('').change();


			$("#ShareLendingMember_data_date").removeClass("is-invalid");
			$("#ShareLendingMember_share_lender_counterparty_id").removeClass("is-invalid");
			$(".form-group_ShareLendingMember_application_purpos  .select2-selection--single").removeClass("is-invalid");
			$("#dataTableAddShareLendingMember").css("display", "");
		},
		confirmShareLendingMember: function() {
			var data_date = $("#ShareLendingMember_data_date").val() || '';
			var share_lender_counterparty_id = $("#ShareLendingMember_share_lender_counterparty_id").val() || '';
			var lead_manager_flag = $("#ShareLendingMember_lead_manager_flag").val() || '';

			if (data_date == '') { $("#ShareLendingMember_data_date").addClass("is-invalid"); } else { $("#ShareLendingMember_data_date").removeClass("is-invalid"); }
			if (share_lender_counterparty_id == '') { $("#ShareLendingMember_share_lender_counterparty_id").addClass("is-invalid"); } else { $("#ShareLendingMember_share_lender_counterparty_id").removeClass("is-invalid"); }
			if (lead_manager_flag == '') { $(".form-group_ShareLendingMember_lead_manager_flag .select2-selection--single").addClass("is-invalid"); } else { $(".form-group_ShareLendingMember_lead_manager_flag  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && share_lender_counterparty_id != '' && lead_manager_flag != '') {

				var configData = {
					data_date: data_date,
					share_lender_counterparty_id: share_lender_counterparty_id,
					lead_manager_flag: lead_manager_flag,
					table: "MD_RDT_Share_Lending_Member",
					account_id: $("#account_id").val() || '',
					dept_code: $("#dept_code").val() || ''

				}

				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing-datas',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');

							var obj = {
								"data_date": data_date,
								"share_lender_counterparty_id": share_lender_counterparty_id,
								"lead_manager_flag": configData.lead_manager_flag
							};

							console.log("lead_manager_flag obj: ", obj);


							var dataValue = res.dataValue || null;
							if (dataValue != null) {
								listShareLendingMember.push(dataValue);
							}

							if (listShareLendingMember.length > 0) {
								var strHtml = '';
								for (var i = 0; i < listShareLendingMember.length; i++) {

									var lead_manager_flag = listShareLendingMember[i].lead_manager_flag;
									console.log("lead_manager_flag : ", lead_manager_flag);
									console.log("rdtSHM05 : ", rdtSHM05);

									var lead_manager_flag_obj = rdtSHM05.find(eml => eml.cls_code == listShareLendingMember[i].lead_manager_flag);
									if (lead_manager_flag_obj) {
										lead_manager_flag = lead_manager_flag_obj.cls_code + " - " + lead_manager_flag_obj.description;
									}
									strHtml += '<tr id="rowShareLendingMember_' + i + '">';
									strHtml += '<td class="action">';
									strHtml += '<input type="checkbox" name="selectShareLendingMember" value="' + i + '">';
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editShareLendingMember(' + i + ')"></i>';
									strHtml += '</td>';
									strHtml += '<td>' + listShareLendingMember[i].data_date + '</td>';
									strHtml += '<td>' + listShareLendingMember[i].share_lender_counterparty_id + '</td>';
									strHtml += '<td>' + lead_manager_flag + '</td>';
									strHtml += "</tr>";
								}
								document.getElementById("dataTableEditShareLendingMember").innerHTML = strHtml;
							}
							management.cancelShareLendingMember();

						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});


			}

		},
		cancelShareLendingMember: function() {

			$("#ShareLendingMember_data_date").val('');
			$("#ShareLendingMember_share_lender_counterparty_id").val('');
			$("#ShareLendingMember_lead_manager_flag").val('').change();

			$("#ShareLendingMember_data_date").removeClass("is-invalid");
			$("#ShareLendingMember_share_lender_counterparty_id").removeClass("is-invalid");
			$(".form-group_ShareLendingMember_application_purpos  .select2-selection--single").removeClass("is-invalid");

			$("#dataTableAddShareLendingMember").css("display", "none");
		},
		editShareLendingMember: function(i) {


			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditShareLendingMember(' + i + ')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" onclick="management.confirmEditShareLendingMember(' + i + ')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" id="reservationdateShareLendingMember_' + i + '" ';
			strHtml += 'name="reservationdateShareLendingMember_' + i + '" data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateShareLendingMember_' + i + '" ';
			strHtml += 'id="ShareLendingMember_data_date_' + i + '" name="ShareLendingMember_data_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateShareLendingMember_' + i + '" ';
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
			strHtml += '<input type="text" ';
			strHtml += 'id="ShareLendingMember_share_lender_counterparty_id_' + i + '" ';
			strHtml += 'name="ShareLendingMember_share_lender_counterparty_id_' + i + '" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group_ShareLendingMember_lead_manager_flag_' + i + '"> ';
			strHtml += '<select id="ShareLendingMember_lead_manager_flag_' + i + '" ';
			strHtml += 'name="ShareLendingMember_lead_manager_flag_' + i + '" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '</tr> ';

			document.getElementById("rowShareLendingMember_" + i).innerHTML = strHtml;
			$('#reservationdateShareLendingMember_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			document.getElementById("ShareLendingMember_lead_manager_flag_" + i).innerHTML = strSHM05;

			var objShareLendingMember = listShareLendingMember[i];
			console.log("objShareLendingMember : ", objShareLendingMember);
			$("#ShareLendingMember_data_date_" + i).val(objShareLendingMember.data_date);
			$("#ShareLendingMember_share_lender_counterparty_id_" + i).val(objShareLendingMember.share_lender_counterparty_id);
			$("#ShareLendingMember_lead_manager_flag_" + i).val(objShareLendingMember.lead_manager_flag);

			$('.select2').select2({ dropdownParent: $('body') });
		},
		confirmEditShareLendingMember: function(i) {
			var data_date = $("#ShareLendingMember_data_date_" + i).val() || '';
			var share_lender_counterparty_id = $("#ShareLendingMember_share_lender_counterparty_id_" + i).val() || '';
			var lead_manager_flag = $("#ShareLendingMember_lead_manager_flag_" + i).val() || '';

			if (data_date == '') { $("#ShareLendingMember_data_date_" + i).addClass("is-invalid"); } else { $("#ShareLendingMember_data_date_" + i).removeClass("is-invalid"); }
			if (share_lender_counterparty_id == '') { $("#ShareLendingMember_share_lender_counterparty_id_" + i).addClass("is-invalid"); } else { $("#ShareLendingMember_share_lender_counterparty_id_" + i).removeClass("is-invalid"); }
			if (lead_manager_flag == '') { $("#form-ShareLendingMember_lead_manager_flag_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-ShareLendingMember_lead_manager_flag_" + i + "  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && share_lender_counterparty_id != '' && lead_manager_flag != '') {


				var obj = listShareLendingMember[i];
				obj.data_date = data_date,
					obj.share_lender_counterparty_id = share_lender_counterparty_id,
					obj.lead_manager_flag = lead_manager_flag,

					obj.table = "MD_RDT_Share_Lending_Member",

					$.ajax({
						url: '/rdt/maintenance/crd/creditaccount/processing-datas',
						type: "POST",
						data: JSON.stringify(obj), // look here!
						contentType: 'application/json; charset=utf-8',
						dataType: "json",
						crossDomain: true,
						success: function(res) {
							console.log(res);

							if (res.status == "SUCCESS") {
								toastr.success('Save Data Successfully');

								listShareLendingMember[i] = obj;

								var strHtml = '';
								var lead_manager_flag = listShareLendingMember[i].lead_manager_flag;
								var lead_manager_flag_obj = rdtSHM05.find(eml => eml.cls_code == listShareLendingMember[i].lead_manager_flag);
								if (lead_manager_flag_obj) {
									lead_manager_flag = lead_manager_flag_obj.cls_code + " - " + lead_manager_flag_obj.description;
								}
								strHtml += '<tr id="rowShareLendingMember_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectShareLendingMember" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editShareLendingMember(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listShareLendingMember[i].data_date + '</td>';
								strHtml += '<td>' + listShareLendingMember[i].share_lender_counterparty_id + '</td>';
								strHtml += '<td>' + lead_manager_flag + '</td>';
								strHtml += "</tr>";
								document.getElementById("rowShareLendingMember_" + i).innerHTML = strHtml;


							} else {
								toastr.error('Failed added data ! ' + res.msg);
							}
						}, error: function(xhr, ajaxOptions, thrownError) {
							toastr.error('Failed added data ! Please inform the relevant person.');
						}
					});






			}

		},
		deleteShareLendingMember: function() {
			var deleteRow = [];
			$('input[name="selectShareLendingMember"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();

			var selectRemove = []
			deleteRow.forEach(function(toRemoveIndex) {
				selectRemove.push(listShareLendingMember[toRemoveIndex].OBJID);
			});
			var configData = {
				table: "MD_RDT_Share_Lending_Member",
				objIds: selectRemove.toString()

			}

			$.ajax({
				url: '/rdt/maintenance/crd/creditaccount/remove-datas',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == "SUCCESS") {
						toastr.success('Delete Data Successfully');

						deleteRow.forEach(function(toRemoveIndex) {
							listShareLendingMember.splice(toRemoveIndex, 1);
						});

						if (listShareLendingMember.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listShareLendingMember.length; i++) {
								var lead_manager_flag = listShareLendingMember[i].lead_manager_flag;
								var lead_manager_flag_obj = rdtSHM05.find(eml => eml.cls_code == listShareLendingMember[i].lead_manager_flag);
								if (lead_manager_flag_obj) {
									lead_manager_flag = lead_manager_flag_obj.cls_code + " - " + lead_manager_flag_obj.description;
								}
								strHtml += '<tr id="rowShareLendingMember_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectShareLendingMember" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editShareLendingMember(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listShareLendingMember[i].data_date + '</td>';
								strHtml += '<td>' + listShareLendingMember[i].share_lender_counterparty_id + '</td>';
								strHtml += '<td>' + lead_manager_flag + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditShareLendingMember").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditShareLendingMember").innerHTML = '';
						}


					} else {
						toastr.error('Failed Delete data ! ' + res.msg);
					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error('Failed Delete data ! Please inform the relevant person.');
				}
			});

		},


		addAccountxAccount: function() {
			document.getElementById("AccountxAccount_account_relationship_type").innerHTML = str002; $('#AccountxAccount_account_relationship_type').select2();

			var data_date = $("#data_date").val() || '';
			$('#reservationdateAccountxAccount').datetimepicker({ format: 'DD/MM/YYYY', });
			$("#AccountxAccount_data_date").val(data_date);
			$("#AccountxAccount_previous_account_id").val('');
			$("#AccountxAccount_account_relationship_type").val('').change();

			$("#AccountxAccount_data_date").removeClass("is-invalid");
			$("#AccountxAccount_previous_account_id").removeClass("is-invalid");
			$("#form-group-AccountxAccount_account_relationship_type  .select2-selection--single").removeClass("is-invalid");

			$("#dataTableAddAccountxAccount").css("display", "");
		},
		confirmAccountxAccount: function() {
			var data_date = $("#AccountxAccount_data_date").val() || '';
			var previous_account_id = $("#AccountxAccount_previous_account_id").val() || '';
			var account_relationship_type = $("#AccountxAccount_account_relationship_type").val() || '';

			if (data_date == '') { $("#AccountxAccount_data_date").addClass("is-invalid"); } else { $("#AccountxAccount_data_date").removeClass("is-invalid"); }
			if (previous_account_id == '') { $("#AccountxAccount_previous_account_id").addClass("is-invalid"); } else { $("#AccountxAccount_previous_account_id").removeClass("is-invalid"); }
			if (account_relationship_type == '') { $("#form-group-AccountxAccount_account_relationship_type .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-AccountxAccount_account_relationship_type  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && previous_account_id != '' && account_relationship_type != '') {


				var configData = {
					data_date: data_date,
					previous_account_id: previous_account_id,
					account_relationship_type: account_relationship_type,

					table: "MD_RDT_Account_x_Account",
					account_id: $("#account_id").val() || '',
					dept_code: $("#dept_code").val() || ''

				}


				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing-datas',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');

							var obj = {
								"data_date": configData.data_date,
								"previous_account_id": configData.previous_account_id,
								"account_relationship_type": configData.account_relationship_type
							};


							var dataValue = res.dataValue || null;
							if (dataValue != null) {
								listAccountxAccount.push(dataValue);
							}
							if (listAccountxAccount.length > 0) {
								var strHtml = '';
								for (var i = 0; i < listAccountxAccount.length; i++) {

									var account_relationship_type = listAccountxAccount[i].account_relationship_type;
									var aaccount_relationship_type_obj = rdt002.find(eml => eml.cls_code == listAccountxAccount[i].account_relationship_type);
									if (aaccount_relationship_type_obj) {
										account_relationship_type = aaccount_relationship_type_obj.cls_code + " - " + aaccount_relationship_type_obj.description;
									}
									strHtml += '<tr id="rowAccountxAccount_' + i + '">';
									strHtml += '<td class="action">';
									strHtml += '<input type="checkbox" name="selectAccountxAccount" value="' + i + '">';
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editAccountxAccount(' + i + ')"></i>';
									strHtml += '</td>';
									strHtml += '<td>' + listAccountxAccount[i].data_date + '</td>';
									strHtml += '<td>' + listAccountxAccount[i].previous_account_id + '</td>';
									strHtml += '<td>' + account_relationship_type + '</td>';
									strHtml += "</tr>";
								}
								document.getElementById("dataTableEditAccountxAccount").innerHTML = strHtml;
							}
							management.cancelAccountxAccount();


						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});

			}

		},
		cancelAccountxAccount: function() {
			$("#AccountxAccount_data_date").val('');
			$("#AccountxAccount_previous_account_id").val('');
			$("#AccountxAccount_account_relationship_type").val('').change();

			$("#AccountxAccount_data_date").removeClass("is-invalid");
			$("#AccountxAccount_previous_account_id").removeClass("is-invalid");
			$("#form-group-AccountxAccount_account_relationship_type  .select2-selection--single").removeClass("is-invalid");

			$("#dataTableAddAccountxAccount").css("display", "none");
		},
		editAccountxAccount: function(i) {

			var strHtml = '';
			strHtml += '<tr> ';
			strHtml += '<td class="action"><i class="fas fa-check" ';
			strHtml += 'aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditAccountxAccount(' + i + ')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditAccountxAccount(' + i + ')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateAccountxAccount_' + i + '" ';
			strHtml += 'name="reservationdateAccountxAccount_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateAccountxAccount_' + i + '" ';
			strHtml += 'id="AccountxAccount_data_date_' + i + '" ';
			strHtml += 'name="AccountxAccount_data_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateAccountxAccount_' + i + '" ';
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
			strHtml += '<input type="text" id="AccountxAccount_previous_account_id_' + i + '" ';
			strHtml += 'name="AccountxAccount_previous_account_id_' + i + '" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td>  ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-AccountxAccount_account_relationship_type_' + i + '"> ';
			strHtml += '<select id="AccountxAccount_account_relationship_type_' + i + '" ';
			strHtml += 'name="AccountxAccount_account_relationship_type_' + i + '" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '</tr> ';


			document.getElementById("rowAccountxAccount_" + i).innerHTML = strHtml;
			$('#reservationdateAccountxAccount_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			document.getElementById("AccountxAccount_account_relationship_type_" + i).innerHTML = str002;

			var objAccountxAccount = listAccountxAccount[i];

			$("#AccountxAccount_data_date_" + i).val(objAccountxAccount.data_date);
			$("#AccountxAccount_previous_account_id_" + i).val(objAccountxAccount.previous_account_id);
			$("#AccountxAccount_account_relationship_type_" + i).val(objAccountxAccount.account_relationship_type);

			$('.select2').select2({ dropdownParent: $('body') });
		},
		confirmEditAccountxAccount: function(i) {
			var data_date = $("#AccountxAccount_data_date_" + i).val() || '';
			var previous_account_id = $("#AccountxAccount_previous_account_id_" + i).val() || '';
			var account_relationship_type = $("#AccountxAccount_account_relationship_type_" + i).val() || '';

			if (data_date == '') { $("#AccountxAccount_data_date_" + i).addClass("is-invalid"); } else { $("#AccountxAccount_data_date_" + i).removeClass("is-invalid"); }
			if (account_relationship_type == '') { $(".form-group_AccountxAccount_account_relationship_type_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $(".form-group_AccountxAccount_account_relationship_type_" + i + "  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && previous_account_id != '' && account_relationship_type != '') {
				var obj = listAccountxAccount[i];

				obj.data_date = data_date;
				obj.previous_account_id = previous_account_id;
				obj.account_relationship_type = account_relationship_type;
				obj.table = "MD_RDT_Account_x_Account";

				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing-datas',
					type: "POST",
					data: JSON.stringify(obj), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');

							listAccountxAccount[i] = obj;

							var strHtml = '';
							var account_relationship_type = listAccountxAccount[i].account_relationship_type;
							var account_relationship_type_obj = rdt002.find(eml => eml.cls_code == listAccountxAccount[i].account_relationship_type);
							if (account_relationship_type_obj) {
								account_relationship_type = account_relationship_type_obj.cls_code + " - " + account_relationship_type_obj.description;
							}
							strHtml += '<tr id="rowAccountxAccount_' + i + '">';
							strHtml += '<td class="action">';
							strHtml += '<input type="checkbox" name="selectAccountxAccount" value="' + i + '">';
							strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editAccountxAccount(' + i + ')"></i>';
							strHtml += '</td>';
							strHtml += '<td>' + listAccountxAccount[i].data_date + '</td>';
							strHtml += '<td>' + listAccountxAccount[i].previous_account_id + '</td>';
							strHtml += '<td>' + account_relationship_type + '</td>';
							strHtml += "</tr>";
							document.getElementById("rowAccountxAccount_" + i).innerHTML = strHtml;

						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
			}

		},
		deleteAccountxAccount: function(index) {
			var deleteRow = [];
			$('input[name="selectAccountxAccount"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();

			var selectRemove = []
			deleteRow.forEach(function(toRemoveIndex) {
				selectRemove.push(listAccountxAccount[toRemoveIndex].OBJID);
			});
			var configData = {
				table: "MD_RDT_Account_x_Account",
				objIds: selectRemove.toString()

			}

			$.ajax({
				url: '/rdt/maintenance/crd/creditaccount/remove-datas',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == "SUCCESS") {
						toastr.success('Delete Data Successfully');

						deleteRow.forEach(function(toRemoveIndex) {
							listAccountxAccount.splice(toRemoveIndex, 1);
						});

						if (listAccountxAccount.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listAccountxAccount.length; i++) {
								var account_relationship_type = listAccountxAccount[i].account_relationship_type;
								var account_relationship_type_obj = rdt002.find(eml => eml.cls_code == listAccountxAccount[i].account_relationship_type);
								if (account_relationship_type_obj) {
									account_relationship_type = account_relationship_type_obj.cls_code + " - " + account_relationship_type_obj.description;
								}
								strHtml += '<tr id="rowAccountxAccount_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectAccountxAccount" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editAccountxAccount(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listAccountxAccount[i].data_date + '</td>';
								strHtml += '<td>' + listAccountxAccount[i].previous_account_id + '</td>';
								strHtml += '<td>' + account_relationship_type + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditAccountxAccount").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditAccountxAccount").innerHTML = '';
						}


					} else {
						toastr.error('Failed Delete data ! ' + res.msg);
					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error('Failed Delete data ! Please inform the relevant person.');
				}
			});



		},

		////////////////////////////PolicyAdoption/////////////////////////////
		addPolicyAdoption: function() {
			document.getElementById("PolicyAdoption_policy").innerHTML = str047; $('#PolicyAdoption_policy').select2();

			var data_date = $("#data_date").val() || '';
			$('#reservationdatePolicyAdoption').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatePolicyAdoption_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatePolicyAdoption_end_date').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#PolicyAdoption_data_date").val(data_date);
			$("#PolicyAdoption_effective_date").val('');
			$("#PolicyAdoption_end_date").val('');
			$("#PolicyAdoption_policy").val('').change();
			$("#PolicyAdoption_other_policy_description").val('');

			$("#PolicyAdoption_data_date").removeClass("is-invalid");
			$("#PolicyAdoption_effective_date").removeClass("is-invalid");
			$("#PolicyAdoption_end_date").removeClass("is-invalid");
			$("#form-group-PolicyAdoption_policy  .select2-selection--single").removeClass("is-invalid");


			$("#dataTableAddPolicyAdoption").css("display", "");
		},
		confirmPolicyAdoption: function() {

			var data_date = $("#PolicyAdoption_data_date").val() || '';
			var effective_date = $("#PolicyAdoption_effective_date").val() || '';
			var end_date = $("#PolicyAdoption_end_date").val() || '';
			var policy = $("#PolicyAdoption_policy").val() || '';
			var other_policy_description = $("#PolicyAdoption_other_policy_description").val() || '';

			if (data_date == '') { $("#PolicyAdoption_data_date").addClass("is-invalid"); } else { $("#PolicyAdoption_data_date").removeClass("is-invalid"); }
			if (effective_date == '') { $("#PolicyAdoption_effective_date").addClass("is-invalid"); } else { $("#PolicyAdoption_effective_date").removeClass("is-invalid"); }
			if (end_date == '') { $("#PolicyAdoption_end_date").addClass("is-invalid"); } else { $("#PolicyAdoption_end_date").removeClass("is-invalid"); }
			if (policy == '') { $("#form-group-PolicyAdoption_policy .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-PolicyAdoption_policy  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && effective_date != '' && end_date != '' && policy != '') {


				var configData = {
					data_date: data_date,
					effective_date: effective_date,
					end_date: end_date,
					policy: policy,
					other_policy_description: other_policy_description,

					table: "MD_RDT_Policy_Adoption",
					account_id: $("#account_id").val() || '',
					dept_code: $("#dept_code").val() || ''

				}


				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing-datas',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');

							var obj = {
								"data_date": configData.data_date,
								"effective_date": configData.effective_date,
								"end_date": configData.end_date,
								"policy": configData.policy,
								"other_policy_description": configData.other_policy_description,
							};
							var dataValue = res.dataValue || null;
							if (dataValue != null) {
								listPolicyAdoption.push(dataValue);
							}
							if (listPolicyAdoption.length > 0) {
								var strHtml = '';
								for (var i = 0; i < listPolicyAdoption.length; i++) {

									var policy = listPolicyAdoption[i].policy;
									var policy_obj = rdt047.find(eml => eml.cls_code == listPolicyAdoption[i].policy);
									if (policy_obj) {
										policy = policy_obj.cls_code + " - " + policy_obj.description;
									}
									strHtml += '<tr id="rowPolicyAdoption_' + i + '">';
									strHtml += '<td class="action">';
									strHtml += '<input type="checkbox" name="selectPolicyAdoption" value="' + i + '">';
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPolicyAdoption(' + i + ')"></i>';
									strHtml += '</td>';
									strHtml += '<td>' + listPolicyAdoption[i].data_date + '</td>';
									strHtml += '<td>' + listPolicyAdoption[i].effective_date + '</td>';
									strHtml += '<td>' + listPolicyAdoption[i].end_date + '</td>';
									strHtml += '<td>' + policy + '</td>';
									strHtml += '<td>' + listPolicyAdoption[i].other_policy_description + '</td>';
									strHtml += "</tr>";
								}
								document.getElementById("dataTableEditPolicyAdoption").innerHTML = strHtml;
							}
							management.cancelPolicyAdoption();

						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});




			}

		},
		cancelPolicyAdoption: function() {
			$("#PolicyAdoption_data_date").val('');
			$("#PolicyAdoption_effective_date").val('');
			$("#PolicyAdoption_end_date").val('');
			$("#PolicyAdoption_policy").val('').change();
			$("#PolicyAdoption_other_policy_description").val('');

			$("#ApplicationLendingBusines_data_date").removeClass("is-invalid");
			$("#PolicyAdoption_effective_date").removeClass("is-invalid");
			$("#PolicyAdoption_end_date").removeClass("is-invalid");
			$("#form-group-PolicyAdoption_policy  .select2-selection--single").removeClass("is-invalid");


			$("#dataTableAddPolicyAdoption").css("display", "none");
		},
		editPolicyAdoption: function(i) {

			var strHtml = '';
			strHtml += '<tr> ';
			strHtml += '<td class="action"><i class="fas fa-check" ';
			strHtml += 'aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditPolicyAdoption(' + i + ')"></i> ';
			strHtml += '<i class="fas fa-times" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditPolicyAdoption(' + i + ')"></i> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdatePolicyAdoption_' + i + '" ';
			strHtml += 'name="reservationdatePolicyAdoption_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdatePolicyAdoption_' + i + '" ';
			strHtml += 'id="PolicyAdoption_data_date_' + i + '" ';
			strHtml += 'name="PolicyAdoption_data_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdatePolicyAdoption_' + i + '" ';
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
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdatePolicyAdoption_effective_date_' + i + '" ';
			strHtml += 'name="reservationdatePolicyAdoption_effective_date_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdatePolicyAdoption_effective_date_' + i + '" ';
			strHtml += 'id="PolicyAdoption_effective_date_' + i + '" ';
			strHtml += 'name="PolicyAdoption_effective_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdatePolicyAdoption_effective_date_' + i + '" ';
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
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdatePolicyAdoption_end_date_' + i + '" ';
			strHtml += 'name="reservationdatePolicyAdoption_end_date_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdatePolicyAdoption_end_date_' + i + '" ';
			strHtml += 'id="PolicyAdoption_end_date_' + i + '" ';
			strHtml += 'name="PolicyAdoption_end_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdatePolicyAdoption_end_date_' + i + '" ';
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
			strHtml += 'id="form-group-PolicyAdoption_policy_' + i + '"> ';
			strHtml += '<select id="PolicyAdoption_policy_' + i + '" ';
			strHtml += 'name="PolicyAdoption_policy" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" id="PolicyAdoption_other_policy_description_' + i + '" ';
			strHtml += 'name="PolicyAdoption_other_policy_description' + i + '" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '</tr> ';

			document.getElementById("rowPolicyAdoption_" + i).innerHTML = strHtml;
			$('#reservationdatePolicyAdoption_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatePolicyAdoption_effective_date_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdatePolicyAdoption_end_date_' + i).datetimepicker({ format: 'DD/MM/YYYY', });

			document.getElementById("PolicyAdoption_policy_" + i).innerHTML = str047;

			var objPolicyAdoption = listPolicyAdoption[i];
			console.log("objPolicyAdoption : ", objPolicyAdoption);
			$("#PolicyAdoption_data_date_" + i).val(objPolicyAdoption.data_date);
			$("#PolicyAdoption_effective_date_" + i).val(objPolicyAdoption.effective_date);
			$("#PolicyAdoption_end_date_" + i).val(objPolicyAdoption.end_date);
			$("#PolicyAdoption_policy_" + i).val(objPolicyAdoption.policy).change();
			$("#PolicyAdoption_other_policy_description_" + i).val(objPolicyAdoption.other_policy_description);
			$('.select2').select2({ dropdownParent: $('body') });
		},
		confirmEditPolicyAdoption: function(i) {
			var data_date = $("#PolicyAdoption_data_date_" + i).val() || '';
			var effective_date = $("#PolicyAdoption_effective_date_" + i).val() || '';
			var end_date = $("#PolicyAdoption_end_date_" + i).val() || '';
			var policy = $("#PolicyAdoption_policy_" + i).val() || '';
			var other_policy_description = $("#PolicyAdoption_other_policy_description_" + i).val() || '';

			if (data_date == '') { $("#PolicyAdoption_data_date_" + i).addClass("is-invalid"); } else { $("#PolicyAdoption_data_date_" + i).removeClass("is-invalid"); }
			if (effective_date == '') { $("#PolicyAdoption_effective_date_" + i).addClass("is-invalid"); } else { $("#PolicyAdoption_effective_date_" + i).removeClass("is-invalid"); }
			if (end_date == '') { $("#PolicyAdoption_end_date_" + i).addClass("is-invalid"); } else { $("#PolicyAdoption_end_date_" + i).removeClass("is-invalid"); }
			if (policy == '') { $("#form-group-PolicyAdoption_policy_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-PolicyAdoption_policy_" + i + "  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && effective_date != '' && end_date != '' && policy != '') {

				var obj = listPolicyAdoption[i];

				obj.data_date = data_date;
				obj.effective_date = effective_date;
				obj.end_date = end_date;
				obj.policy = policy;
				obj.other_policy_description = other_policy_description;
				obj.table = "MD_RDT_Policy_Adoption";

				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing-datas',
					type: "POST",
					data: JSON.stringify(obj), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');

							listPolicyAdoption[i] = obj;

							var strHtml = ''
							var policy = listPolicyAdoption[i].policy;
							var policy_obj = rdt047.find(eml => eml.cls_code == listPolicyAdoption[i].policy);
							if (policy_obj) {
								policy = policy_obj.cls_code + " - " + policy_obj.description;
							}
							strHtml += '<tr id="rowPolicyAdoption_' + i + '">';
							strHtml += '<td class="action">';
							strHtml += '<input type="checkbox" name="selectPolicyAdoption" value="' + i + '">';
							strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPolicyAdoption(' + i + ')"></i>';
							strHtml += '</td>';
							strHtml += '<td>' + listPolicyAdoption[i].data_date + '</td>';
							strHtml += '<td>' + listPolicyAdoption[i].effective_date + '</td>';
							strHtml += '<td>' + listPolicyAdoption[i].end_date + '</td>';
							strHtml += '<td>' + policy + '</td>';
							strHtml += '<td>' + listPolicyAdoption[i].other_policy_description + '</td>';
							strHtml += "</tr>";

							document.getElementById("rowPolicyAdoption_" + i).innerHTML = strHtml;


						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
			}

		},
		deletePolicyAdoption: function() {
			var deleteRow = [];

			$('input[name="selectPolicyAdoption"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();

			var selectRemove = []
			deleteRow.forEach(function(toRemoveIndex) {
				selectRemove.push(listPolicyAdoption[toRemoveIndex].OBJID);
			});
			var configData = {
				table: "MD_RDT_Policy_Adoption",
				objIds: selectRemove.toString()

			}
			$.ajax({
				url: '/rdt/maintenance/crd/creditaccount/remove-datas',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == "SUCCESS") {
						toastr.success('Delete Data Successfully');

						deleteRow.forEach(function(toRemoveIndex) {
							listPolicyAdoption.splice(toRemoveIndex, 1);
						});

						if (listPolicyAdoption.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listPolicyAdoption.length; i++) {

								var policy = listPolicyAdoption[i].policy;
								var policy_obj = rdt047.find(eml => eml.cls_code == listPolicyAdoption[i].policy);
								if (policy_obj) {
									policy = policy_obj.cls_code + " - " + policy_obj.description;
								}
								strHtml += '<tr id="rowPolicyAdoption_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectPolicyAdoption" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editPolicyAdoption(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].data_date + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].effective_date + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].end_date + '</td>';
								strHtml += '<td>' + policy + '</td>';
								strHtml += '<td>' + listPolicyAdoption[i].other_policy_description + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditPolicyAdoption").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditPolicyAdoption").innerHTML = '';
						}


					} else {
						toastr.error('Failed Delete data ! ' + res.msg);
					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error('Failed Delete data ! Please inform the relevant person.');
				}
			});

		},
		//////////////////////////////GracePeriod/////////////////////////
		addGracePeriod: function() {
			document.getElementById("GracePeriod_grace_period_type").innerHTML = str033; $('#GracePeriod_grace_period_type').select2();
			document.getElementById("GracePeriod_interest_charge_flag").innerHTML = strGRPD08; $('#GracePeriod_interest_charge_flag').select2();
			var data_date = $("#data_date").val() || '';
			$('#reservationdateGracePeriod').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateGracePeriod_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateGracePeriod_end_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$("#GracePeriod_data_date").val(data_date);
			$("#GracePeriod_effective_date").val('');
			$("#GracePeriod_end_date").val('');
			$("#GracePeriod_grace_period_type").val('').change();
			$("#GracePeriod_other_grace_period_type_description").val('');
			$("#GracePeriod_interest_charge_flag").val('').change();

			$("#GracePeriod_data_date").removeClass("is-invalid");
			$("#GracePeriod_effective_date").removeClass("is-invalid");
			$("#GracePeriod_end_date").removeClass("is-invalid");
			$("#form-group-GracePeriod_grace_period_type  .select2-selection--single").removeClass("is-invalid");
			$("#form-group-GracePeriod_interest_charge_flag  .select2-selection--single").removeClass("is-invalid");


			$("#dataTableAddGracePeriod").css("display", "");
		},
		confirmGracePeriod: function() {
			var data_date = $("#GracePeriod_data_date").val() || '';
			var effective_date = $("#GracePeriod_effective_date").val() || '';
			var end_date = $("#GracePeriod_end_date").val() || '';
			var grace_period_type = $("#GracePeriod_grace_period_type").val() || '';
			var other_grace_period_type_description = $("#GracePeriod_other_grace_period_type_description").val() || '';
			var interest_charge_flag = $("#GracePeriod_interest_charge_flag").val() || '';

			if (data_date == '') { $("#GracePeriod_data_date").addClass("is-invalid"); } else { $("#GracePeriod_data_date").removeClass("is-invalid"); }
			if (effective_date == '') { $("#GracePeriod_effective_date").addClass("is-invalid"); } else { $("#GracePeriod_effective_date").removeClass("is-invalid"); }
			if (end_date == '') { $("#GracePeriod_end_date").addClass("is-invalid"); } else { $("#GracePeriod_end_date").removeClass("is-invalid"); }

			if (grace_period_type == '') { $("#form-group-GracePeriod_grace_period_type .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-GracePeriod_grace_period_type  .select2-selection--single").removeClass("is-invalid"); }
			if (interest_charge_flag == '') { $("#form-group-GracePeriod_interest_charge_flag .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-GracePeriod_interest_charge_flag  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && effective_date != '' && end_date != '' && grace_period_type != '' && interest_charge_flag != '') {



				var configData = {
					data_date: data_date,
					effective_date: effective_date,
					end_date: end_date,
					grace_period_type: grace_period_type,
					interest_charge_flag: interest_charge_flag,
					other_grace_period_type_description: other_grace_period_type_description,


					table: "MD_RDT_Grace_Period",
					account_id: $("#account_id").val() || '',
					dept_code: $("#dept_code").val() || ''

				}


				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing-datas',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');

							var obj = {
								"data_date": configData.data_date,
								"effective_date": configData.effective_date,
								"end_date": configData.end_date,
								"grace_period_type": configData.grace_period_type,
								"other_grace_period_type_description": configData.other_grace_period_type_description,
								"interest_charge_flag": configData.interest_charge_flag,
							};
							var dataValue = res.dataValue || null;
							if (dataValue != null) {
								listGracePeriod.push(dataValue);
							}
							if (listGracePeriod.length > 0) {
								var strHtml = '';
								for (var i = 0; i < listGracePeriod.length; i++) {

									var grace_period_type = listGracePeriod[i].grace_period_type;
									var grace_period_type_obj = rdt033.find(eml => eml.cls_code == listGracePeriod[i].grace_period_type);
									if (grace_period_type_obj) {
										grace_period_type = grace_period_type_obj.cls_code + " - " + grace_period_type_obj.description;
									}
									var interest_charge_flag = listGracePeriod[i].interest_charge_flag;
									var interest_charge_flag_obj = rdtGRPD08.find(eml => eml.cls_code == listGracePeriod[i].interest_charge_flag);
									if (interest_charge_flag_obj) {
										interest_charge_flag = interest_charge_flag_obj.cls_code + " - " + interest_charge_flag_obj.description;
									}


									strHtml += '<tr id="rowGracePeriod_' + i + '">';
									strHtml += '<td class="action">';
									strHtml += '<input type="checkbox" name="selectGracePeriod" value="' + i + '">';
									strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editGracePeriod(' + i + ')"></i>';
									strHtml += '</td>';
									strHtml += '<td>' + listGracePeriod[i].data_date + '</td>';
									strHtml += '<td>' + listGracePeriod[i].effective_date + '</td>';
									strHtml += '<td>' + listGracePeriod[i].end_date + '</td>';;
									strHtml += '<td>' + grace_period_type + '</td>';
									strHtml += '<td>' + listGracePeriod[i].other_grace_period_type_description + '</td>';
									strHtml += '<td>' + interest_charge_flag + '</td>'
									strHtml += "</tr>";
								}
								document.getElementById("dataTableEditGracePeriod").innerHTML = strHtml;
							}
							management.cancelGracePeriod();


						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});





			}

		},
		cancelGracePeriod: function() {
			$("#GracePeriod_data_date").val(data_date);
			$("#GracePeriod_effective_date").val(data_date);
			$("#GracePeriod_end_date").val(data_date);
			$("#GracePeriod_grace_period_type").val('').change();
			$("#GracePeriod_other_grace_period_type_description").val('');
			$("#GracePeriod_interest_charge_flag").val('').change();

			$("#GracePeriod_data_date").removeClass("is-invalid");
			$("#GracePeriod_effective_date").removeClass("is-invalid");
			$("#GracePeriod_end_date").removeClass("is-invalid");
			$("#form-group-GracePeriod_grace_period_type  .select2-selection--single").removeClass("is-invalid");
			$("#form-group-GracePeriod_interest_charge_flag  .select2-selection--single").removeClass("is-invalid");

			$("#dataTableAddGracePeriod").css("display", "none");
		},
		editGracePeriod: function(i) {

			var strHtml = '';
			strHtml += '<tr> ';
			strHtml += '<td class="action"><i class="fas fa-check" ';
			strHtml += 'aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditGracePeriod(' + i + ')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditGracePeriod(' + i + ')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateGracePeriod_' + i + '" ';
			strHtml += 'name="reservationdateGracePeriod_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateGracePeriod_' + i + '" ';
			strHtml += 'id="GracePeriod_data_date_' + i + '" ';
			strHtml += 'name="GracePeriod_data_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateGracePeriod_' + i + '" ';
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
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateGracePeriod_effective_date_' + i + '" ';
			strHtml += 'name="reservationdateGracePeriod_effective_date_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateGracePeriod_effective_date_' + i + '" ';
			strHtml += 'id="GracePeriod_effective_date_' + i + '" ';
			strHtml += 'name="GracePeriod_effective_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateGracePeriod_effective_date_' + i + '" ';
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
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateGracePeriod_end_date_' + i + '" ';
			strHtml += 'name="reservationdateGracePeriod_end_date_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateGracePeriod_end_date_' + i + '" ';
			strHtml += 'id="GracePeriod_end_date_' + i + '" ';
			strHtml += 'name="GracePeriod_end_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateGracePeriod_end_date_' + i + '" ';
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
			strHtml += 'id="form-group-GracePeriod_application_status_' + i + '"> ';
			strHtml += '<select id="GracePeriod_grace_period_type_' + i + '" ';
			strHtml += 'name="GracePeriod_grace_period_type_' + i + '" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';

			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="GracePeriod_other_grace_period_type_description_' + i + '" ';
			strHtml += 'name="GracePeriod_other_grace_period_type_description_' + i + '" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-GracePeriod_interest_charge_flag_' + i + '"> ';
			strHtml += '<select id="GracePeriod_interest_charge_flag_' + i + '" ';
			strHtml += 'name="GracePeriod_interest_charge_flag_' + i + '" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '</tr> ';

			document.getElementById("rowGracePeriod_" + i).innerHTML = strHtml;
			$('#reservationdateGracePeriod_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateGracePeriod_effective_date_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateGracePeriod_end_date_' + i).datetimepicker({ format: 'DD/MM/YYYY', });

			document.getElementById("GracePeriod_grace_period_type_" + i).innerHTML = str033;
			document.getElementById("GracePeriod_interest_charge_flag_" + i).innerHTML = strGRPD08;

			var objGracePeriod = listGracePeriod[i];

			$("#GracePeriod_data_date_" + i).val(objGracePeriod.data_date);
			$("#GracePeriod_effective_date_" + i).val(objGracePeriod.effective_date);
			$("#GracePeriod_end_date_" + i).val(objGracePeriod.end_date);
			$("#GracePeriod_grace_period_type_" + i).val(objGracePeriod.grace_period_type);
			$("#GracePeriod_other_grace_period_type_description_" + i).val(objGracePeriod.other_grace_period_type_description);
			$("#GracePeriod_interest_charge_flag_" + i).val(objGracePeriod.interest_charge_flag);

			$('.select2').select2({ dropdownParent: $('body') });
		},
		confirmEditGracePeriod: function(i) {
			var data_date = $("#GracePeriod_data_date_" + i).val() || '';
			var effective_date = $("#GracePeriod_effective_date_" + i).val() || '';
			var end_date = $("#GracePeriod_end_date_" + i).val() || '';
			var grace_period_type = $("#GracePeriod_grace_period_type_" + i).val() || '';
			var other_grace_period_type_description = $("#GracePeriod_other_grace_period_type_description_" + i).val() || '';
			var interest_charge_flag = $("#GracePeriod_interest_charge_flag_" + i).val() || '';

			if (data_date == '') { $("#GracePeriod_data_date_" + i).addClass("is-invalid"); } else { $("#GracePeriod_data_date_" + i).removeClass("is-invalid"); }
			if (effective_date == '') { $("#GracePeriod_effective_date_" + i).addClass("is-invalid"); } else { $("#GracePeriod_effective_date_" + i).removeClass("is-invalid"); }
			if (end_date == '') { $("#GracePeriod_end_date_" + i).addClass("is-invalid"); } else { $("#GracePeriod_end_date_" + i).removeClass("is-invalid"); }
			if (grace_period_type == '') { $("#form-group-GracePeriod_grace_period_type_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-GracePeriod_grace_period_type_" + i + "  .select2-selection--single").removeClass("is-invalid"); }
			if (interest_charge_flag == '') { $("#form-group-GracePeriod_interest_charge_flag_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-GracePeriod_interest_charge_flag_" + i + "  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && effective_date != '' && end_date != '' && grace_period_type != '' && interest_charge_flag != '') {

				var obj = listGracePeriod[i];

				obj.data_date = data_date,
					obj.effective_date = effective_date;
				obj.end_date = end_date;
				obj.grace_period_type = grace_period_type;
				obj.other_grace_period_type_description = other_grace_period_type_description;
				obj.interest_charge_flag = interest_charge_flag;

				obj.table = "MD_RDT_Grace_Period";

				$.ajax({
					url: '/rdt/maintenance/crd/creditaccount/processing-datas',
					type: "POST",
					data: JSON.stringify(obj), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							listGracePeriod[i] = obj;

							var strHtml = '';

							var grace_period_type = listGracePeriod[i].grace_period_type;
							var grace_period_type_obj = rdt033.find(eml => eml.cls_code == listGracePeriod[i].grace_period_type);
							if (grace_period_type_obj) {
								grace_period_type = grace_period_type_obj.cls_code + " - " + grace_period_type_obj.description;
							}
							var interest_charge_flag = listGracePeriod[i].interest_charge_flag;
							var interest_charge_flag_obj = rdtGRPD08.find(eml => eml.cls_code == listGracePeriod[i].interest_charge_flag);
							if (interest_charge_flag_obj) {
								interest_charge_flag = interest_charge_flag_obj.cls_code + " - " + interest_charge_flag_obj.description;
							}


							strHtml += '<tr id="rowGracePeriod_' + i + '">';
							strHtml += '<td class="action">';
							strHtml += '<input type="checkbox" name="selectGracePeriod" value="' + i + '">';
							strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editGracePeriod(' + i + ')"></i>';
							strHtml += '</td>';
							strHtml += '<td>' + listGracePeriod[i].data_date + '</td>';
							strHtml += '<td>' + listGracePeriod[i].effective_date + '</td>';
							strHtml += '<td>' + listGracePeriod[i].end_date + '</td>';
							strHtml += '<td>' + grace_period_type + '</td>';
							strHtml += '<td>' + listGracePeriod[i].other_grace_period_type_description + '</td>';
							strHtml += '<td>' + interest_charge_flag + '</td>'
							strHtml += "</tr>";

							document.getElementById("rowGracePeriod_" + i).innerHTML = strHtml;


						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});


			}

		},
		deleteGracePeriod: function(index) {
			var deleteRow = [];
			var selectRemove = []
			$('input[name="selectGracePeriod"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();


			deleteRow.forEach(function(toRemoveIndex) {
				selectRemove.push(listGracePeriod[toRemoveIndex].OBJID);
			});
			var configData = {
				table: "MD_RDT_Grace_Period",
				objIds: selectRemove.toString()

			}
			$.ajax({
				url: '/rdt/maintenance/crd/creditaccount/remove-datas',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == "SUCCESS") {
						toastr.success('Delete Data Successfully');
						deleteRow.forEach(function(toRemoveIndex) {
							listGracePeriod.splice(toRemoveIndex, 1);
						});

						if (listGracePeriod.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listGracePeriod.length; i++) {

								var grace_period_type = listGracePeriod[i].grace_period_type;
								var grace_period_type_obj = rdt033.find(eml => eml.cls_code == listGracePeriod[i].grace_period_type);
								if (grace_period_type_obj) {
									grace_period_type = grace_period_type_obj.cls_code + " - " + grace_period_type_obj.description;
								}
								var interest_charge_flag = listGracePeriod[i].interest_charge_flag;
								var interest_charge_flag_obj = rdtGRPD08.find(eml => eml.cls_code == listGracePeriod[i].interest_charge_flag);
								if (interest_charge_flag_obj) {
									interest_charge_flag = interest_charge_flag_obj.cls_code + " - " + interest_charge_flag_obj.description;
								}

								strHtml += '<tr id="rowGracePeriod_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectGracePeriod" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editGracePeriod(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listGracePeriod[i].data_date + '</td>';
								strHtml += '<td>' + listGracePeriod[i].effective_date + '</td>';
								strHtml += '<td>' + listGracePeriod[i].end_date + '</td>';
								strHtml += '<td>' + grace_period_type + '</td>';
								strHtml += '<td>' + listGracePeriod[i].other_grace_period_type_description + '</td>';
								strHtml += '<td>' + interest_charge_flag + '</td>'
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditGracePeriod").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditGracePeriod").innerHTML = '';
						}



					} else {
						toastr.error('Failed Delete data ! ' + res.msg);
					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error('Failed Delete data ! Please inform the relevant person.');
				}
			});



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

		addInterestPlan: function() {
			indexInterestPlan = null;
			var data_date = $("#data_date").val() || '';
			$('#reservationdate_Interest_Plan_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_Interest_Plan_interest_rate_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_Interest_Plan_interest_rate_end_date').datetimepicker({ format: 'DD/MM/YYYY', });

			document.getElementById("Interest_Plan_interest_calculation").innerHTML = str036; $('#Interest_Plan_interest_calculation').select2();
			document.getElementById("Interest_Plan_whole_amount_interest_calculation_flag").innerHTML = strINTP11; $('#Interest_Plan_whole_amount_interest_calculation_flag').select2();
			document.getElementById("Interest_Plan_flat_rate_flag").innerHTML = strINTP14; $('#Interest_Plan_flat_rate_flag').select2();
			document.getElementById("Interest_Plan_billing_interest_flag").innerHTML = strINTP15; $('#Interest_Plan_billing_interest_flag').select2();

			document.getElementById("Interest_Plan_modaltitle").innerHTML = 'Add New Interest Plan';

			$("#Interest_Plan_editModal").modal({ backdrop: "static", keyboard: false, show: true });


		},
		confirmInterestPlan: function() {
			var data_date = $("#Interest_Plan_data_date").val() || '';
			var interest_rate_effective_date = $("#Interest_Plan_interest_rate_effective_date").val() || '';
			var interest_rate_end_date = $("#Interest_Plan_interest_rate_end_date").val() || '';
			var tier_by_balance_threshold = $("#Interest_Plan_tier_by_balance_threshold").val() || '';
			var reference_rate_id = $("#Interest_Plan_reference_rate_id").val() || '';
			var interest_calculation = $("#Interest_Plan_interest_calculation").val() || '';
			var other_interest_calculation_description = $("#Interest_Plan_other_interest_calculation_description").val() || '';
			var margin_or_interest_rate = $("#Interest_Plan_margin_or_interest_rate").val() || '';
			var whole_amount_interest_calculation_flag = $("#Interest_Plan_whole_amount_interest_calculation_flag").val() || '';
			var fixed_rate_quoted_from_reference_rate_id = $("#Interest_Plan_fixed_rate_quoted_from_reference_rate_id").val() || '';
			var fixed_rate_quoted_from_reference_rate_margin = $("#Interest_Plan_fixed_rate_quoted_from_reference_rate_margin").val() || '';
			var flat_rate_flag = $("#Interest_Plan_flat_rate_flag").val() || '';
			var billing_interest_flag = $("#Interest_Plan_billing_interest_flag").val() || '';

			if (data_date == '') { $("#Interest_Plan_data_date").addClass("is-invalid"); } else { $("#Interest_Plan_data_date").removeClass("is-invalid"); }
			if (interest_rate_effective_date == '') { $("#Interest_Plan_interest_rate_effective_date").addClass("is-invalid"); } else { $("#Interest_Plan_interest_rate_effective_date").removeClass("is-invalid"); }
			if (tier_by_balance_threshold == '') { $("#Interest_Plan_tier_by_balance_threshold").addClass("is-invalid"); } else { $("#Interest_Plan_tier_by_balance_threshold").removeClass("is-invalid"); }
			if (reference_rate_id == '') { $("#Interest_Plan_reference_rate_id").addClass("is-invalid"); } else { $("#Interest_Plan_reference_rate_id").removeClass("is-invalid"); }
			if (margin_or_interest_rate == '') { $("#Interest_Plan_margin_or_interest_rate").addClass("is-invalid"); } else { $("#Interest_Plan_margin_or_interest_rate").removeClass("is-invalid"); }
			if (whole_amount_interest_calculation_flag == '') { $("#Interest_Plan_form-group_whole_amount_interest_calculation_flag .select2-selection--single").addClass("is-invalid"); } else { $("#Interest_Plan_form-group_whole_amount_interest_calculation_flag  .select2-selection--single").removeClass("is-invalid"); }
			if (flat_rate_flag == '') { $("#Interest_Plan_form-group_flat_rate_flag .select2-selection--single").addClass("is-invalid"); } else { $("#Interest_Plan_form-group_flat_rate_flag  .select2-selection--single").removeClass("is-invalid"); }
			if (billing_interest_flag == '') { $("#Interest_Plan_form-group_billing_interest_flag .select2-selection--single").addClass("is-invalid"); } else { $("#Interest_Plan_form-group_billing_interest_flag  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && interest_rate_effective_date != '' && tier_by_balance_threshold != ''
				&& reference_rate_id != '' && margin_or_interest_rate != '' && whole_amount_interest_calculation_flag != ''
				&& flat_rate_flag != '' && billing_interest_flag != '') {
				if (indexInterestPlan == null) {
					var obj = {
						"data_date": data_date,
						"interest_rate_effective_date": interest_rate_effective_date,
						"interest_rate_end_date": interest_rate_end_date,
						"tier_by_balance_threshold": tier_by_balance_threshold,
						"reference_rate_id": reference_rate_id,
						"interest_calculation": interest_calculation,
						"other_interest_calculation_description": other_interest_calculation_description,
						"margin_or_interest_rate": margin_or_interest_rate,
						"whole_amount_interest_calculation_flag": whole_amount_interest_calculation_flag,
						"fixed_rate_quoted_from_reference_rate_id": fixed_rate_quoted_from_reference_rate_id,
						"fixed_rate_quoted_from_reference_rate_margin": fixed_rate_quoted_from_reference_rate_margin,
						"flat_rate_flag": flat_rate_flag,
						"billing_interest_flag": billing_interest_flag

					};
					listInterestPlan.push(obj);
				} else {
					var obj = listInterestPlan[indexInterestPlan];


					obj.data_date = data_date;
					obj.interest_rate_effective_date = interest_rate_effective_date;
					obj.interest_rate_end_date = interest_rate_end_date;
					obj.tier_by_balance_threshold = tier_by_balance_threshold;
					obj.reference_rate_id = reference_rate_id;
					obj.interest_calculation = interest_calculation;
					obj.other_interest_calculation_description = other_interest_calculation_description;
					obj.margin_or_interest_rate = margin_or_interest_rate;
					obj.whole_amount_interest_calculation_flag = whole_amount_interest_calculation_flag;
					obj.fixed_rate_quoted_from_reference_rate_id = fixed_rate_quoted_from_reference_rate_id;
					obj.fixed_rate_quoted_from_reference_rate_margin = fixed_rate_quoted_from_reference_rate_margin;
					obj.flat_rate_flag = flat_rate_flag;

					listInterestPlan[indexInterestPlan] = obj;
				}


				if (listInterestPlan.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listInterestPlan.length; i++) {

						var interest_calculation = listInterestPlan[i].interest_calculation;
						var interest_calculation_obj = rdt036.find(eml => eml.cls_code == listInterestPlan[i].interest_calculation);
						if (interest_calculation_obj) {
							interest_calculation = interest_calculation_obj.cls_code + " - " + interest_calculation_obj.description;
						}

						var whole_amount_interest_calculation_flag = listInterestPlan[i].whole_amount_interest_calculation_flag;
						var whole_amount_interest_calculation_flag_obj = rdtINTP11.find(eml => eml.cls_code == listInterestPlan[i].whole_amount_interest_calculation_flag);
						if (whole_amount_interest_calculation_flag_obj) {
							whole_amount_interest_calculation_flag = whole_amount_interest_calculation_flag_obj.cls_code + " - " + whole_amount_interest_calculation_flag_obj.description;
						}

						var flat_rate_flag = listInterestPlan[i].flat_rate_flag;
						var flat_rate_flag_obj = rdtINTP14.find(eml => eml.cls_code == listInterestPlan[i].flat_rate_flag);
						if (flat_rate_flag_obj) {
							flat_rate_flag = flat_rate_flag_obj.cls_code + " - " + flat_rate_flag_obj.description;
						}

						var billing_interest_flag = listInterestPlan[i].billing_interest_flag;
						var billing_interest_flag_obj = rdtINTP15.find(eml => eml.cls_code == listInterestPlan[i].billing_interest_flag);
						if (billing_interest_flag_obj) {
							billing_interest_flag = billing_interest_flag_obj.cls_code + " - " + billing_interest_flag_obj.description;
						}
						strHtml += '<tr id="rowInterestPlan_' + i + '">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectInterestPlan" value="' + i + '">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editInterestPlan(' + i + ')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listInterestPlan[i].data_date + '</td>';
						strHtml += '<td>' + listInterestPlan[i].interest_rate_effective_date + '</td>';
						strHtml += '<td>' + listInterestPlan[i].interest_rate_end_date + '</td>';
						strHtml += '<td>' + listInterestPlan[i].tier_by_balance_threshold + '</td>';
						strHtml += '<td>' + listInterestPlan[i].reference_rate_id + '</td>';
						strHtml += '<td>' + interest_calculation + '</td>';
						strHtml += '<td>' + listInterestPlan[i].other_interest_calculation_description + '</td>';
						strHtml += '<td>' + listInterestPlan[i].margin_or_interest_rate + '</td>';
						strHtml += '<td>' + whole_amount_interest_calculation_flag + '</td>';
						strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_id + '</td>';
						strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_margin + '</td>';
						strHtml += '<td>' + flat_rate_flag + '</td>';
						strHtml += '<td>' + billing_interest_flag + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditInterestPlan").innerHTML = strHtml;
				}
				management.cancelInterestPlan();
				$("#Interest_Plan_editModal").modal("hide");
			}
		},
		cancelInterestPlan: function() {
			$("#Interest_Plan_data_date").val('');
			$("#Interest_Plan_interest_rate_effective_date").val('');
			$("#Interest_Plan_interest_rate_end_date").val('');
			$("#Interest_Plan_tier_by_balance_threshold").val('');
			$("#Interest_Plan_reference_rate_id").val('');
			$("#Interest_Plan_interest_calculation").val('').change();
			$("#Interest_Plan_other_interest_calculation_description").val('');
			$("#Interest_Plan_margin_or_interest_rate").val('');
			$("#Interest_Plan_whole_amount_interest_calculation_flag").val('').change();
			$("#Interest_Plan_fixed_rate_quoted_from_reference_rate_id").val('');
			$("#Interest_Plan_fixed_rate_quoted_from_reference_rate_margin").val('');
			$("#Interest_Plan_flat_rate_flag").val('').change();
			$("#Interest_Plan_billing_interest_flag").val('').change();


			$("#Interest_Plan_data_date").removeClass("is-invalid");
			$("#Interest_Plan_interest_rate_effective_date").removeClass("is-invalid");
			$("#Interest_Plan_tier_by_balance_threshold").removeClass("is-invalid");
			$("#Interest_Plan_reference_rate_id").removeClass("is-invalid");
			$("#Interest_Plan_margin_or_interest_rate").removeClass("is-invalid");
			$("#Interest_Plan_form-group_whole_amount_interest_calculation_flag  .select2-selection--single").removeClass("is-invalid");
			$("#Interest_Plan_form-group_flat_rate_flag  .select2-selection--single").removeClass("is-invalid");
			$("#Interest_Plan_form-group_billing_interest_flag  .select2-selection--single").removeClass("is-invalid");


		},
		editInterestPlan: function(i) {
			indexInterestPlan = i;
			management.cancelInterestPlan();

			document.getElementById("Interest_Plan_modaltitle").innerHTML = 'Edit New Interest Plan';

			var data_date = $("#data_date").val() || '';
			$('#reservationdate_Interest_Plan_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_Interest_Plan_interest_rate_effective_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_Interest_Plan_interest_rate_end_date').datetimepicker({ format: 'DD/MM/YYYY', });

			document.getElementById("Interest_Plan_interest_calculation").innerHTML = str036; $('#Interest_Plan_interest_calculation').select2();
			document.getElementById("Interest_Plan_whole_amount_interest_calculation_flag").innerHTML = strINTP11; $('#Interest_Plan_whole_amount_interest_calculation_flag').select2();
			document.getElementById("Interest_Plan_flat_rate_flag").innerHTML = strINTP14; $('#Interest_Plan_flat_rate_flag').select2();
			document.getElementById("Interest_Plan_billing_interest_flag").innerHTML = strINTP15; $('#Interest_Plan_billing_interest_flag').select2();

			var objInterestPlan = listInterestPlan[i];
			$("#Interest_Plan_data_date").val(objInterestPlan.data_date);
			$("#Interest_Plan_interest_rate_effective_date").val(objInterestPlan.interest_rate_effective_date);
			$("#Interest_Plan_interest_rate_end_date").val(objInterestPlan.interest_rate_end_date);
			$("#Interest_Plan_tier_by_balance_threshold").val(objInterestPlan.tier_by_balance_threshold);
			$("#Interest_Plan_reference_rate_id").val(objInterestPlan.reference_rate_id);
			$("#Interest_Plan_interest_calculation").val(objInterestPlan.interest_calculation).change();
			$("#Interest_Plan_other_interest_calculation_description").val(objInterestPlan.other_interest_calculation_description);
			$("#Interest_Plan_margin_or_interest_rate").val(objInterestPlan.margin_or_interest_rate);
			$("#Interest_Plan_whole_amount_interest_calculation_flag").val(objInterestPlan.whole_amount_interest_calculation_flag).change();
			$("#Interest_Plan_fixed_rate_quoted_from_reference_rate_id").val(objInterestPlan.fixed_rate_quoted_from_reference_rate_id);
			$("#Interest_Plan_fixed_rate_quoted_from_reference_rate_margin").val(objInterestPlan.fixed_rate_quoted_from_reference_rate_margin);
			$("#Interest_Plan_flat_rate_flag").val(objInterestPlan.flat_rate_flag).change();
			$("#Interest_Plan_billing_interest_flag").val(objInterestPlan.billing_interest_flag).change();

			$("#Interest_Plan_editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		deleteInterestPlan: function() {
			var deleteRow = [];
			$('input[name="selectInterestPlan"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex) {
				listInterestPlan.splice(toRemoveIndex, 1);
			});
			if (listInterestPlan.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listInterestPlan.length; i++) {

					var interest_calculation = listInterestPlan[i].interest_calculation;
					var interest_calculation_obj = rdt036.find(eml => eml.cls_code == listInterestPlan[i].interest_calculation);
					if (interest_calculation_obj) {
						interest_calculation = interest_calculation_obj.cls_code + " - " + interest_calculation_obj.description;
					}

					var whole_amount_interest_calculation_flag = listInterestPlan[i].whole_amount_interest_calculation_flag;
					var whole_amount_interest_calculation_flag_obj = rdtINTP11.find(eml => eml.cls_code == listInterestPlan[i].whole_amount_interest_calculation_flag);
					if (whole_amount_interest_calculation_flag_obj) {
						whole_amount_interest_calculation_flag = whole_amount_interest_calculation_flag_obj.cls_code + " - " + whole_amount_interest_calculation_flag_obj.description;
					}

					var flat_rate_flag = listInterestPlan[i].flat_rate_flag;
					var flat_rate_flag_obj = rdtINTP14.find(eml => eml.cls_code == listInterestPlan[i].flat_rate_flag);
					if (flat_rate_flag_obj) {
						flat_rate_flag = flat_rate_flag_obj.cls_code + " - " + flat_rate_flag_obj.description;
					}

					var billing_interest_flag = listInterestPlan[i].billing_interest_flag;
					var billing_interest_flag_obj = rdtINTP15.find(eml => eml.cls_code == listInterestPlan[i].billing_interest_flag);
					if (billing_interest_flag_obj) {
						billing_interest_flag = billing_interest_flag_obj.cls_code + " - " + billing_interest_flag_obj.description;
					}
					strHtml += '<tr id="rowInterestPlan_' + i + '">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectInterestPlan" value="' + i + '">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editInterestPlan(' + i + ')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listInterestPlan[i].data_date + '</td>';
					strHtml += '<td>' + listInterestPlan[i].interest_rate_effective_date + '</td>';
					strHtml += '<td>' + listInterestPlan[i].interest_rate_end_date + '</td>';
					strHtml += '<td>' + listInterestPlan[i].tier_by_balance_threshold + '</td>';
					strHtml += '<td>' + listInterestPlan[i].reference_rate_id + '</td>';
					strHtml += '<td>' + interest_calculation + '</td>';
					strHtml += '<td>' + listInterestPlan[i].other_interest_calculation_description + '</td>';
					strHtml += '<td>' + listInterestPlan[i].margin_or_interest_rate + '</td>';
					strHtml += '<td>' + whole_amount_interest_calculation_flag + '</td>';
					strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_id + '</td>';
					strHtml += '<td>' + listInterestPlan[i].fixed_rate_quoted_from_reference_rate_margin + '</td>';
					strHtml += '<td>' + flat_rate_flag + '</td>';
					strHtml += '<td>' + billing_interest_flag + '</td>';

					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditInterestPlan").innerHTML = strHtml;
			} else {
				document.getElementById("dataTableEditInterestPlan").innerHTML = '';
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
				url: '/rdt/maintenance/crd/creditaccount/remove',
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
						setTimeout(function() {
							toastr.error(res.msg);
							_hideLoading();
						}, 500);


					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						_hideLoading();
					}, 500)

				}
			});

		},
		selectEntityId: function(id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_entity").val('');
			document.getElementById("dataTableEntityId").innerHTML = '';
			document.getElementById("btnSearchEntityId").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchEntityId").disabled = false;
			if (id == 'entity_id') {
				document.getElementById("modalEntityIdTitle").innerHTML = 'Select Entity Id ';
			} else if (id == 'fx_loan_primary_counterparty_id') {
				document.getElementById("modalEntityIdTitle").innerHTML = 'Select Fx Loan Primary Counterparty Id ';
			}

			var table = $("#tableEntityId").DataTable();
			$("#modalEntityId").modal({ backdrop: "static", keyboard: false, show: true });

		},
		searchEntityId: function() {
			console.log('searchEntityId');

			var search_select_entity = $("#search_select_entity").val() || '';
			if (search_select_entity != '') {
				document.getElementById("btnSearchEntityId").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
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
							strHtml += '<td>' + option.entity_id + '</td>';
							strHtml += '<td>' + option.counterparty_id + '</td>';
							strHtml += '<td>' + option.display_name + '</td>';
							strHtml += '</tr>'
						});
						document.getElementById("dataTableEntityId").innerHTML = strHtml;

						setTimeout(function() { management.updateTableEntityId(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableEntityId").innerHTML = '';
						setTimeout(function() { management.updateTableEntityId(); }, 300);
						toastr.error("Search Data Error");
					}
				});


			}

		},
		selectRoleEntityId: function(obj) {
			document.getElementById(obj.id).value = obj.entity_id;
			if (obj.id == 'fx_loan_primary_counterparty_id') { document.getElementById(obj.id).value = obj.counterparty_id; }
			setTimeout(function() { $("#modalEntityId").modal("hide"); }, 100);
		},


		updateTableEntityId: function() {
			$("#tableEntityId").DataTable();
			document.getElementById("btnSearchEntityId").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchEntityId").disabled = false;
		},

		/*######################################################*/
		selectCreditLine: function(id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_creditLine").val('');
			document.getElementById("dataTableCreditLine").innerHTML = '';
			document.getElementById("btnSearchCreditLine").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditLine").disabled = false;
			var table = $("#tableCreditLine").DataTable();
			$("#modalCreditLine").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchCreditLine: function() {
			var search_select_creditLine = $("#search_select_creditLine").val() || '';
			var credit_account_detail_data_date = $("#credit_account_detail_data_date").val() || '';
			if (search_select_creditLine != '') {
				document.getElementById("btnSearchCreditLine").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditLine").disabled = true;

				configData = {};
				configData.creditLine = search_select_creditLine;
				configData.dataDate = credit_account_detail_data_date;

				var table = $('#tableCreditLine').DataTable();
				document.getElementById("dataTableCreditLine").innerHTML = '';
				table.clear().draw();
				table.destroy();

				$.ajax({
					url: '/rdt/maintenance/crd/creditline/getdatalist2',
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
							strHtml += '<td>' + option.data_date + '</td>';
							strHtml += '<td>' + option.credit_line_id + '</td>';
							strHtml += '<td>' + option.parent_credit_line_id + '</td>';
							strHtml += '<td>' + option.root_credit_line_id + '</td>';
							strHtml += '<td>' + option.level_number + '</td>';
							strHtml += '<td>' + option.currency + '</td>';
							strHtml += '<td>' + toCurrency(option.credit_line_amount_in_original_currency) + '</td>';
							strHtml += '</tr>'
						});
						document.getElementById("dataTableCreditLine").innerHTML = strHtml;
						setTimeout(function() { management.updateTableCreditLine(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditLine").innerHTML = '';
						setTimeout(function() { management.updateTableCreditLine(); }, 300);
						toastr.error("Search Data Error");
					}
				});

			}

		},
		selectRoleCreditLine: function(obj) {
			document.getElementById(obj.id).value = obj.credit_line_id;
			setTimeout(function() { $("#modalCreditLine").modal("hide"); }, 100);
		},
		updateTableCreditLine: function() {
			$("#tableCreditLine").DataTable();
			document.getElementById("btnSearchCreditLine").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditLine").disabled = false;
		},

		/*######################################################*/
		selectPortfolio: function(id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_portfolio").val('');
			document.getElementById("dataTablePortfolio").innerHTML = '';
			document.getElementById("btnSearchPortfolio").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchPortfolio").disabled = false;
			var table = $("#tablePortfolio").DataTable();
			$("#modalPortfolio").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchPortfolio: function() {
			var search_select_portfolio = $("#search_select_portfolio").val() || '';
			if (search_select_portfolio != '') {
				document.getElementById("btnSearchPortfolio").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchPortfolio").disabled = true;
				configData = {};
				configData.data = search_select_portfolio;

				var table = $('#tablePortfolio').DataTable();
				document.getElementById("dataTablePortfolio").innerHTML = '';
				table.clear().draw();
				table.destroy();
				console.log(configData);

				$.ajax({
					url: '/rdt/maintenance/crd/portfolio/getdatalist',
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
							strHtml += "<tr ondblclick='management.selectRolePortfolio(" + obj + ")'>";
							strHtml += '<td>' + option.portfolio_id + '</td>';
							strHtml += '<td>' + option.portfolio_name + '</td>';

							strHtml += '</tr>'
						});
						document.getElementById("dataTablePortfolio").innerHTML = strHtml;
						setTimeout(function() { management.updateTablePortfolio(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTablePortfolio").innerHTML = '';
						setTimeout(function() { management.updateTablePortfolio(); }, 300);
						toastr.error("Search Data Error");
					}
				});
			}
		},
		selectRolePortfolio: function(obj) {
			document.getElementById(obj.id).value = obj.portfolio_id;
			setTimeout(function() { $("#modalPortfolio").modal("hide"); }, 100);
		},
		updateTablePortfolio: function() {
			$("#tablePortfolio").DataTable();
			document.getElementById("btnSearchPortfolio").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchPortfolio").disabled = false;
		},

		/*######################################################*/
		selectProductProgram: function(id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_productprogram").val('');
			document.getElementById("dataTableProductProgram").innerHTML = '';
			document.getElementById("btnSearchProductProgram").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchProductProgram").disabled = false;
			var table = $("#tableProductProgram").DataTable();
			$("#modalProductProgram").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchProductProgram: function() {
			var search_select_productprogram = $("#search_select_productprogram").val() || '';
			if (search_select_productprogram != '') {
				document.getElementById("btnSearchProductProgram").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchProductProgram").disabled = true;
				configData = {};
				configData.data = search_select_productprogram;

				var table = $('#tableProductProgram').DataTable();
				document.getElementById("dataTableProductProgram").innerHTML = '';
				table.clear().draw();
				table.destroy();

				$.ajax({
					url: '/rdt/maintenance/productprogram/getdatalist',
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
							strHtml += "<tr ondblclick='management.selectRoleProductProgram(" + obj + ")'>";
							strHtml += '<td>' + option.product_program_id + '</td>';
							strHtml += '<td>' + option.product_program_name + '</td>';

							strHtml += '</tr>'
						});
						document.getElementById("dataTableProductProgram").innerHTML = strHtml;
						setTimeout(function() { management.updateTableProductProgram(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableProductProgram").innerHTML = '';
						setTimeout(function() { management.updateTableProductProgram(); }, 300);
						toastr.error("Search Data Error");
					}
				});
			}
		},
		selectRoleProductProgram: function(obj) {
			document.getElementById(obj.id).value = obj.product_program_id;
			setTimeout(function() { $("#modalProductProgram").modal("hide"); }, 100);
		},
		updateTableProductProgram: function() {
			$("#tableProductProgram").DataTable();
			document.getElementById("btnSearchProductProgram").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchProductProgram").disabled = false;
		},

	};

}();
jQuery(document).ready(function() {


});