var selectRemove = [];
var management = function() {
	

	return {
		add: function() {
			configData.mode = "add"
			mmode = 'add';

			$("#data_date").val(''); 
			$("#application_id").val('');
			$("#currency").val('').change();
			$("#application_date").val('');
			$("#branch_number").val('');
			$("#application_amount_in_original_currency").val('');
			$("#online_flag").val('').change();

			
			$("#customer_identification_type").val('').change();
			$("#customer_identification_type_country").val('').change();
			$("#customer_identification_number").val('');
			$("#counterparty_name").val('');
			
			$( "#data_date" ).removeClass("is-invalid");
			$( "#application_id" ).removeClass("is-invalid");
			$( "#currency" ).removeClass("is-invalid");
			$( "#application_date" ).removeClass("is-invalid");
			$( "#branch_number" ).removeClass("is-invalid");
			$( "#application_amount_in_original_currency" ).removeClass("is-invalid");
			$( "#online_flag" ).removeClass("is-invalid");
			
			$( "#customer_identification_type" ).removeClass("is-invalid");
			$( "#customer_identification_type_country" ).removeClass("is-invalid");
			$( "#customer_identification_number" ).removeClass("is-invalid");
			$( "#counterparty_name" ).removeClass("is-invalid");
			document.getElementById("modaltitle").innerHTML = 'Add New Application';
			
			application = {};
			applicationCustomer = {};
			finalApplication = {};
			
			listApplicationPurpose = [];
			listApplicationLendingBusiness = [];
			listApplicationLoanType = [];
			listApplicationStatus = [];
			
			document.getElementById("dataTableEditApplicationPurpose").innerHTML = '';
			document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = '';
			document.getElementById("dataTableEditApplicationLoanType").innerHTML = '';
			document.getElementById("dataTableEditApplicationStatus").innerHTML = '';
			
			management.cancelApplicationPurpose();
			management.cancelApplicationLendingBusiness();
			management.cancelApplicationLoanType();
			management.cancelApplicationStatus();
			
			
			rdt020 = classification.rdt020;
			rdtAPP08 = classification.rdtAPP08;
			rdt035 = classification.rdt035;
			rdt015 = classification.rdt015;
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt040 = classification.rdt040;
			rdt003 = classification.rdt003;
			rdtAPPS09 = classification.rdtAPPS09;	
			
			str020 = '<option value="">--Select Option--</option>';
			rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("currency").innerHTML= str020;
			
			strAPP08 = '<option value="">--Select Option--</option>';
			rdtAPP08.forEach(obj => {strAPP08 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("online_flag").innerHTML= strAPP08;
			
			str035 = '<option value="">--Select Option--</option>';
			rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("customer_identification_type").innerHTML= str035;
			
			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => {str015 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("customer_identification_type_country").innerHTML= str015;
			
			str005 = '<option value="">--Select Option--</option>';
			rdt005.forEach(obj => {str005 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("ApplicationPurpose_application_purpose").innerHTML= str005;
			
			str010 = '<option value="">--Select Option--</option>';
			rdt010.forEach(obj => {str010 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("ApplicationLendingBusiness_lending_business_type").innerHTML= str010;
			
			str040 = '<option value="">--Select Option--</option>';
			rdt040.forEach(obj => {str040 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("ApplicationLoanType_loan_and_contingent_type").innerHTML= str040;
			document.getElementById("ApplicationStatus_loan_and_contingent_type").innerHTML= str040;
			
			str003 = '<option value="">--Select Option--</option>';
			rdt003.forEach(obj => {str003 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("ApplicationStatus_application_status").innerHTML= str003;
			
			strAPPS09 = '<option value="">--Select Option--</option>';
			rdtAPPS09.forEach(obj => {strAPPS09 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			document.getElementById("ApplicationStatus_group_approval_flag").innerHTML= strAPPS09;
			
			$('#currency').select2();
			$('#online_flag').select2();
			$('#customer_identification_type').select2();
			$('#customer_identification_type_country').select2();
			$('#ApplicationPurpose_application_purpose').select2();
			$('#ApplicationLendingBusiness_lending_business_type').select2();
			$('#ApplicationLoanType_loan_and_contingent_type').select2();
			$('#ApplicationStatus_loan_and_contingent_type').select2();
			$('#ApplicationStatus_application_status').select2();
			$('#ApplicationStatus_group_approval_flag').select2();
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (mode) {
			configData.mode = "edit"
            mmode = 'edit';

			$("#data_date").val(''); 
			$("#application_id").val('');
			$("#currency").val('').change();
			$("#application_date").val('');
			$("#branch_number").val('');
			$("#application_amount_in_original_currency").val('');
			$("#online_flag").val('').change();
			document.getElementById("modaltitle").innerHTML = 'Edit Application';
			if(mode == 'copy'){
				configData.mode = "copy"
				mmode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Application';
			}
		
			
			$("#customer_identification_type").val('').change();
			$("#customer_identification_type_country").val('').change();
			$("#customer_identification_number").val('');
			$("#counterparty_name").val('');
			
			$( "#data_date" ).removeClass("is-invalid");
			$( "#application_id" ).removeClass("is-invalid");
			$( "#currency" ).removeClass("is-invalid");
			$( "#application_date" ).removeClass("is-invalid");
			$( "#branch_number" ).removeClass("is-invalid");
			$( "#application_amount_in_original_currency" ).removeClass("is-invalid");
			$( "#online_flag" ).removeClass("is-invalid");
			
			$( "#customer_identification_type" ).removeClass("is-invalid");
			$( "#customer_identification_type_country" ).removeClass("is-invalid");
			$( "#customer_identification_number" ).removeClass("is-invalid");
			$( "#counterparty_name" ).removeClass("is-invalid");
			
			
			var data = JSON.stringify(application);
			
			$.ajax({
				url: '/rdt/maintenance/crd/application/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
					application = res.application;
					applicationCustomer = res.applicationCustomer;
					finalApplication = res.finalApplication;
					
					
					
					document.getElementById("dataTableEditApplicationPurpose").innerHTML = '';
					document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = '';
					document.getElementById("dataTableEditApplicationLoanType").innerHTML = '';
					document.getElementById("dataTableEditApplicationStatus").innerHTML = '';
					
					management.cancelApplicationPurpose();
					management.cancelApplicationLendingBusiness();
					management.cancelApplicationLoanType();
					management.cancelApplicationStatus();
					
					
					rdt020 = classification.rdt020;
					rdtAPP08 = classification.rdtAPP08;
					rdt035 = classification.rdt035;
					rdt015 = classification.rdt015;
					rdt005 = classification.rdt005;
					rdt010 = classification.rdt010;
					rdt040 = classification.rdt040;
					rdt003 = classification.rdt003;
					rdtAPPS09 = classification.rdtAPPS09;	
					
					str020 = '<option value="">--Select Option--</option>';
					rdt020.forEach(obj => {str020 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("currency").innerHTML= str020;
					
					strAPP08 = '<option value="">--Select Option--</option>';
					rdtAPP08.forEach(obj => {strAPP08 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("online_flag").innerHTML= strAPP08;
					
					str035 = '<option value="">--Select Option--</option>';
					rdt035.forEach(obj => {str035 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("customer_identification_type").innerHTML= str035;
					
					str015 = '<option value="">--Select Option--</option>';
					rdt015.forEach(obj => {str015 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("customer_identification_type_country").innerHTML= str015;
					
					str005 = '<option value="">--Select Option--</option>';
					rdt005.forEach(obj => {str005 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("ApplicationPurpose_application_purpose").innerHTML= str005;
					
					str010 = '<option value="">--Select Option--</option>';
					rdt010.forEach(obj => {str010 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("ApplicationLendingBusiness_lending_business_type").innerHTML= str010;
					
					str040 = '<option value="">--Select Option--</option>';
					rdt040.forEach(obj => {str040 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("ApplicationLoanType_loan_and_contingent_type").innerHTML= str040;
					document.getElementById("ApplicationStatus_loan_and_contingent_type").innerHTML= str040;
					
					str003 = '<option value="">--Select Option--</option>';
					rdt003.forEach(obj => {str003 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("ApplicationStatus_application_status").innerHTML= str003;
					
					strAPPS09 = '<option value="">--Select Option--</option>';
					rdtAPPS09.forEach(obj => {strAPPS09 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					document.getElementById("ApplicationStatus_group_approval_flag").innerHTML= strAPPS09;
					
					$('#currency').select2();
					$('#online_flag').select2();
					$('#customer_identification_type').select2();
					$('#customer_identification_type_country').select2();
					$('#ApplicationPurpose_application_purpose').select2();
					$('#ApplicationLendingBusiness_lending_business_type').select2();
					$('#ApplicationLoanType_loan_and_contingent_type').select2();
					$('#ApplicationStatus_loan_and_contingent_type').select2();
					$('#ApplicationStatus_application_status').select2();
					$('#ApplicationStatus_group_approval_flag').select2();
					
					
					$("#data_date").val(application.data_date); 
					$("#application_id").val(application.application_id);
					$("#currency").val(application.currency).change();
					$("#application_date").val(application.application_date);
					$("#branch_number").val(application.branch_number);
					$("#application_amount_in_original_currency").val(application.application_amount_in_original_currency);
					$("#online_flag").val(application.online_flag).change();
					$("#dept_code").val(application.dept_code).change();
					
					$("#customer_identification_type").val(applicationCustomer.customer_identification_type).change();
					$("#customer_identification_type_country").val(applicationCustomer.customer_identification_type_country).change();
					$("#customer_identification_number").val(applicationCustomer.customer_identification_number);
					$("#counterparty_name").val(applicationCustomer.counterparty_name);
					
					if(mode != 'copy'){
						listApplicationPurpose = res.listApplicationPurpose;
						listApplicationLendingBusiness = res.listApplicationLendingBusiness;
						listApplicationLoanType = res.listApplicationLoanType;
						listApplicationStatus = res.listApplicationStatus;
						
						if (listApplicationPurpose.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listApplicationPurpose.length; i++) {
								
								var application_purpose = listApplicationPurpose[i].application_purpose;
								var application_purpose_obj = rdt005.find(eml => eml.cls_code == listApplicationPurpose[i].application_purpose);
								if (application_purpose_obj) {
									application_purpose = application_purpose_obj.cls_code + " - " + application_purpose_obj.description;
								} 
								strHtml += '<tr id="rowApplicationPurpose_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectApplicationPurpose" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationPurpose('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listApplicationPurpose[i].data_date + '</td>';
								strHtml += '<td>' + application_purpose + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditApplicationPurpose").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditApplicationPurpose").innerHTML = "";
							document.getElementById("dataTableEditApplicationPurpose").style.display = "";
						}
						
						if (listApplicationLendingBusiness.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listApplicationLendingBusiness.length; i++) {
								
								var lending_business_type = listApplicationLendingBusiness[i].lending_business_type;
								var alending_business_type_obj = rdt010.find(eml => eml.cls_code == listApplicationLendingBusiness[i].lending_business_type);
								if (alending_business_type_obj) {
									lending_business_type = alending_business_type_obj.cls_code + " - " + alending_business_type_obj.description;
								} 
								strHtml += '<tr id="rowApplicationLendingBusiness_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectApplicationLendingBusiness" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLendingBusiness('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listApplicationLendingBusiness[i].data_date + '</td>';
								strHtml += '<td>' + lending_business_type + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = "";
							document.getElementById("dataTableEditApplicationLendingBusiness").style.display = "";
						}
						
						if (listApplicationLoanType.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listApplicationLoanType.length; i++) {
								
								var loan_and_contingent_type = listApplicationLoanType[i].loan_and_contingent_type;
								var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listApplicationLoanType[i].loan_and_contingent_type);
								if (loan_and_contingent_type_obj) {
									loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
								} 
								strHtml += '<tr id="rowApplicationLoanType_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectApplicationLoanType" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLoanType('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listApplicationLoanType[i].data_date + '</td>';
								strHtml += '<td>' + loan_and_contingent_type + '</td>';
								strHtml += '<td>' + listApplicationLoanType[i].original_loan_and_contingent_type + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditApplicationLoanType").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditApplicationLoanType").innerHTML = "";
							document.getElementById("dataTableEditApplicationLoanType").style.display = "";
						}
						
						if (listApplicationStatus.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listApplicationStatus.length; i++) {
								
								var loan_and_contingent_type = listApplicationStatus[i].loan_and_contingent_type;
								var loan_and_contingent_type_obj = rdt010.find(eml => eml.cls_code == listApplicationStatus[i].loan_and_contingent_type);
								if (loan_and_contingent_type_obj) {
									loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
								} 
								var application_status = listApplicationStatus[i].application_status;
								var application_status_obj = rdt003.find(eml => eml.cls_code == listApplicationStatus[i].application_status);
								if (application_status_obj) {
									application_status = application_status_obj.cls_code + " - " + application_status_obj.description;
								} 
								var group_approval_flag = listApplicationStatus[i].group_approval_flag;
								var group_approval_flag_obj = rdtAPPS09.find(eml => eml.cls_code == listApplicationStatus[i].group_approval_flag);
								if (group_approval_flag_obj) {
									group_approval_flag = group_approval_flag_obj.cls_code + " - " + group_approval_flag_obj.description;
								} 
								
								strHtml += '<tr id="rowApplicationStatus_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectApplicationStatus" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationStatus('+i+')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listApplicationStatus[i].data_date + '</td>';
								strHtml += '<td>' + loan_and_contingent_type + '</td>';
								strHtml += '<td>' + listApplicationStatus[i].original_loan_and_contingent_type + '</td>';
								strHtml += '<td>' + application_status + '</td>';
								strHtml += '<td>' + listApplicationStatus[i].approval_amount_in_original_currency + '</td>';
								strHtml += '<td>' + group_approval_flag + '</td>'
								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditApplicationStatus").innerHTML = strHtml;
						}else{
							document.getElementById("dataTableEditApplicationStatus").innerHTML = "";
							document.getElementById("dataTableEditApplicationStatus").style.display = "";
						}
						
						
					}else{
						delete application['OBJID'];
						delete application['GRPHID'];
					/*	delete application['application_id'];*/
						delete applicationCustomer['OBJID'];
						
						/*$("#application_id").val('');*/
					}
					
							
					$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
					
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			application = obj;
			delete application["GRPHID"];
			listApplicationPurpose = [];
			listApplicationLendingBusiness = [];
			listApplicationLoanType = [];
			listApplicationStatus = [];
		
	
						
			management.edit('copy');
			
		},
		submit: function () {
			
			configData = {};
			configData.data = {}
			configData.mode = mmode; 
			configData.data = application;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.application_id = $("#application_id").val() || '';
			configData.data.currency = $("#currency").val() || '';
			configData.data.application_date = $("#application_date").val() || '';
			configData.data.branch_number = $("#branch_number").val() || '';
			configData.data.application_amount_in_original_currency = $("#application_amount_in_original_currency").val() || '';
			configData.data.online_flag = $("#online_flag").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			
			applicationCustomerData = {};
			applicationCustomerData = applicationCustomer;
			applicationCustomerData.data_date = configData.data.data_date;
			applicationCustomerData.application_id = configData.data.application_id;
			applicationCustomerData.dept_code = configData.data.dept_code;
			applicationCustomerData.customer_identification_type = $("#customer_identification_type").val() || '';
			applicationCustomerData.customer_identification_type_country = $("#customer_identification_type_country").val() || '';
			applicationCustomerData.customer_identification_number = $("#customer_identification_number").val() || '';
			applicationCustomerData.counterparty_name = $("#counterparty_name").val() || '';		
			configData.applicationCustomer = applicationCustomerData;
			
			for(var obj in listApplicationPurpose) {
				obj.data_date = configData.data.data_date;
				obj.application_id = configData.data.application_id;
				obj.dept_code = configData.data.dept_code;
			}
			for(var obj in listApplicationLendingBusiness) {
				obj.data_date = configData.data.data_date;
				obj.application_id = configData.data.application_id;
				obj.dept_code = configData.data.dept_code;
			}
			for(var obj in listApplicationLoanType) {
				obj.data_date = configData.data.data_date;
				obj.application_id = configData.data.application_id;
				obj.dept_code = configData.data.dept_code;
			}
			for(var obj in listApplicationStatus) {
				obj.data_date = configData.data.data_date;
				obj.application_id = configData.data.application_id;
				obj.dept_code = configData.data.dept_code;
			}
			configData.listApplicationPurpose = listApplicationPurpose;
			configData.listApplicationLendingBusiness = listApplicationLendingBusiness;
			configData.listApplicationLoanType = listApplicationLoanType;
			configData.listApplicationStatus = listApplicationStatus;
			configData.finalApplication = finalApplication;
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.application_id == ''){$( "#application_id" ).addClass("is-invalid"); }else{$( "#application_id" ).removeClass("is-invalid");}
			if(configData.data.currency == ''){$( ".form-group-currency .select2-selection--single" ).addClass("is-invalid"); }else{$( ".form-group-currency .select2-selection--single" ).removeClass("is-invalid");}
			if(configData.data.application_date == ''){$( "#application_date" ).addClass("is-invalid"); }else{$( "#application_date" ).removeClass("is-invalid");}
			if(configData.data.branch_number == ''){$( "#branch_number" ).addClass("is-invalid"); }else{$( "#branch_number" ).removeClass("is-invalid");}
			if(configData.data.application_amount_in_original_currency == ''){$( "#application_amount_in_original_currency" ).addClass("is-invalid"); }else{$( "#application_amount_in_original_currency" ).removeClass("is-invalid");}
			if(configData.data.online_flag == ''){$( ".form-group-online_flag .select2-selection--single" ).addClass("is-invalid"); }else{$( ".form-group-online_flag .select2-selection--single" ).removeClass("is-invalid");}
			//if(configData.data.dept_code == ''){$( ".form-group-dept_code .select2-selection--single" ).addClass("is-invalid"); }else{$( ".form-group-dept_code .select2-selection--single" ).removeClass("is-invalid");}

			if(configData.applicationCustomer.customer_identification_type == ''){$( ".form-group-customer_identification_type .select2-selection--single" ).addClass("is-invalid"); }else{$( ".form-group-customer_identification_type .select2-selection--single" ).removeClass("is-invalid");}
			if(configData.applicationCustomer.customer_identification_type_country == ''){$( ".form-group-customer_identification_type_country .select2-selection--single" ).addClass("is-invalid"); }else{$( ".form-group-customer_identification_type_country .select2-selection--single" ).removeClass("is-invalid");}
			if(configData.applicationCustomer.customer_identification_number == ''){$( "#customer_identification_number" ).addClass("is-invalid"); }else{$( "#customer_identification_number" ).removeClass("is-invalid");}
			
			if(configData.data.data_date != '' && configData.data.application_id != '' && 
			configData.data.currency != '' && configData.data.application_date != '' && 
			configData.data.branch_number != '' && configData.data.application_amount_in_original_currency != '' && 
			configData.data.online_flag != '' && 
		//	configData.data.dept_code != '' && 
			configData.applicationCustomer.customer_identification_type != '' && configData.applicationCustomer.customer_identification_type_country != '' && 
			configData.applicationCustomer.customer_identification_number != '' ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/application/processing',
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
		
		
		
		addApplicationPurpose : function() {
			var data_date = $("#data_date").val() || '';
			
			$('#reservationdateApplicationPurpose').datetimepicker({format: 'DD/MM/YYYY',});
			$("#ApplicationPurpose_data_date").val(data_date);
			$("#ApplicationPurpose_application_purpose").val('').change();
			
			$( "#ApplicationPurpose_data_date" ).removeClass("is-invalid");
			$( "#form-group_ApplicationPurpose_application_purpose  .select2-selection--single" ).removeClass("is-invalid");
			$("#dataTableAddApplicationPurpose").css("display", "");
		},
		confirmApplicationPurpose: function () {
			var data_date = $("#ApplicationPurpose_data_date").val() || '';
			var application_purpose = $("#ApplicationPurpose_application_purpose").val() || '';
			
			if(data_date == ''){$( "#ApplicationPurpose_data_date" ).addClass("is-invalid"); }else{$( "#ApplicationPurpose_data_date" ).removeClass("is-invalid");}
			if(application_purpose == ''){$("#form-group_ApplicationPurpose_application_purpose .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_ApplicationPurpose_application_purpose  .select2-selection--single" ).removeClass("is-invalid");}

			if(data_date != '' && application_purpose != ''){
				var obj = {
					"data_date":data_date,
					"application_purpose":application_purpose
				};
				listApplicationPurpose.push(obj);
				if (listApplicationPurpose.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listApplicationPurpose.length; i++) {
						
						var application_purpose = listApplicationPurpose[i].application_purpose;
						var application_purpose_obj = rdt005.find(eml => eml.cls_code == listApplicationPurpose[i].application_purpose);
						if (application_purpose_obj) {
							application_purpose = application_purpose_obj.cls_code + " - " + application_purpose_obj.description;
						} 
						strHtml += '<tr id="rowApplicationPurpose_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectApplicationPurpose" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationPurpose('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listApplicationPurpose[i].data_date + '</td>';
						strHtml += '<td>' + application_purpose + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditApplicationPurpose").innerHTML = strHtml;
				}
				management.cancelApplicationPurpose();
			}
			
		},
		cancelApplicationPurpose: function () {
			$("#ApplicationPurpose_data_date").val('');
			$("#ApplicationPurpose_application_purpose").val('').change();
			
			$( "#ApplicationPurpose_data_date" ).removeClass("is-invalid");
			$( "#form-group_ApplicationPurpose_application_purpose  .select2-selection--single" ).removeClass("is-invalid");
			
			$("#dataTableAddApplicationPurpose").css("display", "none");		
		},	
		editApplicationPurpose: function (i) {

			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditApplicationPurpose('+i+')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" onclick="management.confirmEditApplicationPurpose('+i+')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" id="reservationdateApplicationPurpose_'+i+'" ';
			strHtml += 'name="reservationdateApplicationPurpose_'+i+'" data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateApplicationPurpose_'+i+'" ';
			strHtml += 'id="ApplicationPurpose_data_date_'+i+'" name="ApplicationPurpose_data_date_'+i+'" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateApplicationPurpose_'+i+'" ';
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
			strHtml += 'id="form-group_ApplicationPurpose_application_purpose_'+i+'"> ';
			strHtml += '<select id="ApplicationPurpose_application_purpose_'+i+'" ';
			strHtml += 'name="ApplicationPurpose_identification_type_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';								
			strHtml += '</tr> ';
			
			document.getElementById("rowApplicationPurpose_"+i).innerHTML = strHtml;
			$('#reservationdateApplicationPurpose_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			document.getElementById("ApplicationPurpose_application_purpose_"+i).innerHTML= str005;
			
			var objApplicationPurpose = listApplicationPurpose[i];
			console.log("objApplicationPurpose : ",objApplicationPurpose);
			$("#ApplicationPurpose_data_date_"+i).val(objApplicationPurpose.data_date);
			$("#ApplicationPurpose_application_purpose_"+i).val(objApplicationPurpose.application_purpose);
			
			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditApplicationPurpose: function (i) {
			var data_date = $("#ApplicationPurpose_data_date_"+i).val() || '';
			var application_purpose = $("#ApplicationPurpose_application_purpose_"+i).val() || '';
			
			if(data_date == ''){$( "#ApplicationPurpose_data_date_"+i ).addClass("is-invalid"); }else{$( "#ApplicationPurpose_data_date_"+i ).removeClass("is-invalid");}
			if(application_purpose == ''){$("#form-group_ApplicationPurpose_application_purpose_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_ApplicationPurpose_application_purpose_"+i+"  .select2-selection--single" ).removeClass("is-invalid");}

			if(data_date != '' && application_purpose != ''){
				var obj = listApplicationPurpose[i];
			
				obj.data_date = data_date,
				obj.application_purpose = application_purpose,
				listApplicationPurpose[i] = obj;

				var strHtml = '';
				var application_purpose = listApplicationPurpose[i].application_purpose;
				var application_purpose_obj = rdt005.find(eml => eml.cls_code == listApplicationPurpose[i].application_purpose);
				if (application_purpose_obj) {
					application_purpose = application_purpose_obj.cls_code + " - " + application_purpose_obj.description;
				} 
				strHtml += '<tr id="rowApplicationPurpose_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectApplicationPurpose" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationPurpose('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listApplicationPurpose[i].data_date + '</td>';
				strHtml += '<td>' + application_purpose + '</td>';
				strHtml += "</tr>";				
				document.getElementById("rowApplicationPurpose_"+i).innerHTML = strHtml;
			}
			
		},
		deleteApplicationPurpose: function () {
			var deleteRow = [];
			$('input[name="selectApplicationPurpose"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listApplicationPurpose.splice(toRemoveIndex,1);
			});
			if (listApplicationPurpose.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listApplicationPurpose.length; i++) {
					var application_purpose = listApplicationPurpose[i].application_purpose;
					var application_purpose_obj = rdt005.find(eml => eml.cls_code == listApplicationPurpose[i].application_purpose);
					if (application_purpose_obj) {
						application_purpose = application_purpose_obj.cls_code + " - " + application_purpose_obj.description;
					} 
					strHtml += '<tr id="rowApplicationPurpose_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectApplicationPurpose" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationPurpose('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listApplicationPurpose[i].data_date + '</td>';
					strHtml += '<td>' + application_purpose + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditApplicationPurpose").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditApplicationPurpose").innerHTML = '';
			}	
		},
		

		addApplicationLendingBusiness : function() {
			var data_date = $("#data_date").val() || '';
			$('#reservationdateApplicationLendingBusiness').datetimepicker({format: 'DD/MM/YYYY',});
			$("#ApplicationLendingBusiness_data_date").val(data_date);
			$("#ApplicationLendingBusiness_lending_business_type").val('').change();
			
			$( "#ApplicationLendingBusiness_data_date" ).removeClass("is-invalid");
			$( "#form-group-ApplicationLendingBusiness_lending_business_type  .select2-selection--single" ).removeClass("is-invalid");
			
			$("#dataTableAddApplicationLendingBusiness").css("display", "");
		},
		confirmApplicationLendingBusiness: function () {
			var data_date = $("#ApplicationLendingBusiness_data_date").val() || '';
			var lending_business_type = $("#ApplicationLendingBusiness_lending_business_type").val() || '';
			
			if(data_date == ''){$( "#ApplicationLendingBusiness_data_date" ).addClass("is-invalid"); }else{$( "#ApplicationLendingBusiness_data_date" ).removeClass("is-invalid");}
			if(lending_business_type == ''){$("#form-group-ApplicationLendingBusiness_lending_business_type .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-ApplicationLendingBusiness_lending_business_type  .select2-selection--single" ).removeClass("is-invalid");}

			if(data_date != '' && lending_business_type != ''){
				var obj = {
					"data_date":data_date,
					"lending_business_type":lending_business_type
				};
				listApplicationLendingBusiness.push(obj);
				if (listApplicationLendingBusiness.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listApplicationLendingBusiness.length; i++) {
						
						var lending_business_type = listApplicationLendingBusiness[i].lending_business_type;
						var alending_business_type_obj = rdt010.find(eml => eml.cls_code == listApplicationLendingBusiness[i].lending_business_type);
						if (alending_business_type_obj) {
							lending_business_type = alending_business_type_obj.cls_code + " - " + alending_business_type_obj.description;
						} 
						strHtml += '<tr id="rowApplicationLendingBusiness_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectApplicationLendingBusiness" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLendingBusiness('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listApplicationLendingBusiness[i].data_date + '</td>';
						strHtml += '<td>' + lending_business_type + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditApplicationLendingBusiness").innerHTML = strHtml;
				}
				management.cancelApplicationLendingBusiness();
				
			}
			
		},
		cancelApplicationLendingBusiness: function () {
			$("#ApplicationLendingBusiness_data_date").val('');
			$("#ApplicationLendingBusiness_lending_business_type").val('').change();
			
			$( "#ApplicationLendingBusiness_data_date" ).removeClass("is-invalid");
			$( "#form-group-ApplicationLendingBusiness_lending_business_type  .select2-selection--single" ).removeClass("is-invalid");
			
			$("#dataTableAddApplicationLendingBusiness").css("display", "none");		
		},
		editApplicationLendingBusiness: function (i) {

			var strHtml = '';
			strHtml += '<tr> '; 
			strHtml += '<td class="action"><i class="fas fa-check" '; 
			strHtml += 'aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditApplicationLendingBusiness('+i+')"></i> <i '; 
			strHtml += 'class="fas fa-times" aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditApplicationLendingBusiness('+i+')"></i></td> '; 
			strHtml += '<td> '; 
			strHtml += '<div class="form-group"> '; 
			strHtml += '<div class="input-group date" '; 
			strHtml += 'id="reservationdateApplicationLendingBusiness_'+i+'" '; 
			strHtml += 'name="reservationdateApplicationLendingBusiness_'+i+'" '; 
			strHtml += 'data-target-input="nearest"> '; 
			strHtml += '<input type="text" '; 
			strHtml += 'class="form-control datetimepicker-input form-control-sm" '; 
			strHtml += 'data-target="#reservationdateApplicationLendingBusiness_'+i+'" '; 
			strHtml += 'id="ApplicationLendingBusiness_data_date_'+i+'" '; 
			strHtml += 'name="ApplicationLendingBusiness_data_date_'+i+'" /> '; 
			strHtml += '<div class="input-group-append" '; 
			strHtml += 'data-target="#reservationdateApplicationLendingBusiness_'+i+'" '; 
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
			strHtml += 'id="form-group-ApplicationLendingBusiness_lending_business_type_'+i+'"> '; 
			strHtml += '<select id="ApplicationLendingBusiness_lending_business_type_'+i+'" '; 
			strHtml += 'name="ApplicationLendingBusiness_lending_business_type_'+i+'" '; 
			strHtml += 'class="form-control select2  form-control-sm" '; 
			strHtml += 'style="width: 100%;"></select> '; 
			strHtml += '</div> '; 
			strHtml += '</td> '; 				
			strHtml += '</tr> '; 
			
			
			document.getElementById("rowApplicationLendingBusiness_"+i).innerHTML = strHtml;
			$('#reservationdateApplicationLendingBusiness_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			document.getElementById("ApplicationLendingBusiness_lending_business_type_"+i).innerHTML= str010;
			
			var objApplicationLendingBusiness = listApplicationLendingBusiness[i];
		
			$("#ApplicationLendingBusiness_data_date_"+i).val(objApplicationLendingBusiness.data_date);
			$("#ApplicationLendingBusiness_lending_business_type_"+i).val(objApplicationLendingBusiness.lending_business_type);
			
			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditApplicationLendingBusiness: function (i) {
			var data_date = $("#ApplicationLendingBusiness_data_date_"+i).val() || '';
			var lending_business_type = $("#ApplicationLendingBusiness_lending_business_type_"+i).val() || '';
			
			if(data_date == ''){$( "#ApplicationLendingBusiness_data_date_"+i ).addClass("is-invalid"); }else{$( "#ApplicationLendingBusiness_data_date_"+i ).removeClass("is-invalid");}
			if(lending_business_type == ''){$("#form-group_ApplicationLendingBusiness_lending_business_type_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group_ApplicationLendingBusiness_lending_business_type_"+i+"  .select2-selection--single" ).removeClass("is-invalid");}

			if(data_date != '' && lending_business_type != ''){
				var obj = listApplicationLendingBusiness[i];
			
				obj.data_date = data_date,
				obj.lending_business_type = lending_business_type,
				listApplicationLendingBusiness[i] = obj;

				var strHtml = '';
				var lending_business_type = listApplicationLendingBusiness[i].lending_business_type;
				var lending_business_type_obj = rdt010.find(eml => eml.cls_code == listApplicationLendingBusiness[i].lending_business_type);
				if (lending_business_type_obj) {
					lending_business_type = lending_business_type_obj.cls_code + " - " + lending_business_type_obj.description;
				} 
				strHtml += '<tr id="rowApplicationLendingBusiness_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectApplicationPurpose" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationPurpose('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listApplicationLendingBusiness[i].data_date + '</td>';
				strHtml += '<td>' + lending_business_type + '</td>';
				strHtml += "</tr>";				
				document.getElementById("rowApplicationLendingBusiness_"+i).innerHTML = strHtml;
			}
			
		},
		deleteApplicationLendingBusiness: function (index) {
			var deleteRow = [];
			$('input[name="selectApplicationPurpose"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listApplicationLendingBusiness.splice(toRemoveIndex,1);
			});
			if (listApplicationLendingBusiness.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listApplicationLendingBusiness.length; i++) {
					var lending_business_type = listApplicationLendingBusiness[i].lending_business_type;
					var lending_business_type_obj = rdt010.find(eml => eml.cls_code == listApplicationLendingBusiness[i].lending_business_type);
					if (lending_business_type_obj) {
						lending_business_type = lending_business_type_obj.cls_code + " - " + lending_business_type_obj.description;
					} 
					strHtml += '<tr id="rowApplicationLendingBusines_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectApplicationLendingBusines" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLendingBusines('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listApplicationLendingBusiness[i].data_date + '</td>';
					strHtml += '<td>' + lending_business_type + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditApplicationLendingBusines").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditApplicationLendingBusines").innerHTML = '';
			}	
		},
		
		////////////////////////////ApplicationLoanType/////////////////////////////
		addApplicationLoanType  : function() {
			var data_date = $("#data_date").val() || '';
			$('#reservationdateApplicationLoanType').datetimepicker({format: 'DD/MM/YYYY',});
			$("#ApplicationLoanType_data_date").val(data_date);
			$("#ApplicationLoanType_loan_and_contingent_type").val('').change();
			$("#ApplicationLoanType_original_loan_and_contingent_type").val('');
			
			$( "#ApplicationLendingBusines_data_date" ).removeClass("is-invalid");
			$( "#form-group-ApplicationLoanType_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");
			$( "#ApplicationLoanType_original_loan_and_contingent_type" ).removeClass("is-invalid");
			
			$("#dataTableAddApplicationLoanType").css("display", "");
		},
		confirmApplicationLoanType: function () {
			
			var data_date = $("#ApplicationLoanType_data_date").val() || '';
			var loan_and_contingent_type = $("#ApplicationLoanType_loan_and_contingent_type").val() || '';
			var original_loan_and_contingent_type = $("#ApplicationLoanType_original_loan_and_contingent_type").val() || '';
			
			if(data_date == ''){$( "#ApplicationLoanType_data_date" ).addClass("is-invalid"); }else{$( "#ApplicationLoanType_data_date" ).removeClass("is-invalid");}
			if(loan_and_contingent_type == ''){$("#form-group-ApplicationLoanType_loan_and_contingent_type .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-ApplicationLoanType_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");}
			if(original_loan_and_contingent_type == ''){$( "#ApplicationLoanType_original_loan_and_contingent_type" ).addClass("is-invalid"); }else{$( "#ApplicationLoanType_original_loan_and_contingent_type" ).removeClass("is-invalid");}

			if(data_date != '' && loan_and_contingent_type != '' && original_loan_and_contingent_type != ''){
				var obj = {
					"data_date":data_date,
					"loan_and_contingent_type":loan_and_contingent_type,
					"original_loan_and_contingent_type":original_loan_and_contingent_type,
				};
				listApplicationLoanType.push(obj);
				if (listApplicationLoanType.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listApplicationLoanType.length; i++) {
						
						var loan_and_contingent_type = listApplicationLoanType[i].loan_and_contingent_type;
						var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listApplicationLoanType[i].loan_and_contingent_type);
						if (loan_and_contingent_type_obj) {
							loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
						} 
						strHtml += '<tr id="rowApplicationLoanType_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectApplicationLoanType" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLoanType('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listApplicationLoanType[i].data_date + '</td>';
						strHtml += '<td>' + loan_and_contingent_type + '</td>';
						strHtml += '<td>' + listApplicationLoanType[i].original_loan_and_contingent_type + '</td>';
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditApplicationLoanType").innerHTML = strHtml;
				}
				management.cancelApplicationLoanType();
				
			}
			
		},
		cancelApplicationLoanType: function () {
			$("#ApplicationLoanType_data_date").val('');
			$("#ApplicationLoanType_loan_and_contingent_type").val('').change();
			$("#ApplicationLoanType_original_loan_and_contingent_type").val('');
			
			$( "#ApplicationLendingBusines_data_date" ).removeClass("is-invalid");
			$( "#form-group-ApplicationLoanType_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");
			$( "#ApplicationLoanType_original_loan_and_contingent_type" ).removeClass("is-invalid");
			
			$("#dataTableAddApplicationLoanType").css("display", "none");		
		},
		editApplicationLoanType: function (i) {

			var strHtml = '';
			strHtml += '<tr> '; 	
			strHtml += '<td class="action"><i class="fas fa-check" '; 
			strHtml += 'aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditApplicationLoanType('+i+')"></i> '; 
			strHtml += '<i class="fas fa-times" aria-hidden="true" '; 
			strHtml += 'onclick="management.confirmEditApplicationLoanType('+i+')"></i> '; 
			strHtml += '</td> '; 
			strHtml += '<td> '; 
			strHtml += '<div class="form-group"> '; 
			strHtml += '<div class="input-group date" '; 
			strHtml += 'id="reservationdateApplicationLoanType_'+i+'" '; 
			strHtml += 'name="reservationdateApplicationLoanType_'+i+'" '; 
			strHtml += 'data-target-input="nearest"> '; 
			strHtml += '<input type="text" '; 
			strHtml += 'class="form-control datetimepicker-input form-control-sm" '; 
			strHtml += 'data-target="#reservationdateApplicationLoanType_'+i+'" '; 
			strHtml += 'id="ApplicationLoanType_data_date_'+i+'" '; 
			strHtml += 'name="ApplicationLoanType_data_date_'+i+'" /> '; 
			strHtml += '<div class="input-group-append" '; 
			strHtml += 'data-target="#reservationdateApplicationLoanType_'+i+'" '; 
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
			strHtml += 'id="form-group-ApplicationLoanType_loan_and_contingent_type_'+i+'"> '; 
			strHtml += '<select id="ApplicationLoanType_loan_and_contingent_type_'+i+'" '; 
			strHtml += 'name="ApplicationLoanType_loan_and_contingent_type" '; 
			strHtml += 'class="form-control select2  form-control-sm" '; 
			strHtml += 'style="width: 100%;"></select> '; 
			strHtml += '</div> '; 
			strHtml += '</td> '; 
			strHtml += '<td> '; 
			strHtml += '<div class="form-group"> '; 
			strHtml += '<input type="text" id="ApplicationLoanType_original_loan_and_contingent_type_'+i+'" '; 
			strHtml += 'name="ApplicationLoanType_original_loan_and_contingent_type_'+i+'" '; 
			strHtml += 'class="form-control  form-control-sm"> '; 
			strHtml += '</div> '; 
			strHtml += '</td> '; 
			strHtml += '</tr> '; 
			
			document.getElementById("rowApplicationLoanType_"+i).innerHTML = strHtml;
			$('#reservationdateApplicationLoanType_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			document.getElementById("ApplicationLoanType_loan_and_contingent_type_"+i).innerHTML= str040;
			
			var objApplicationLoanType = listApplicationLoanType[i];
			console.log("objApplicationLoanType : ",objApplicationLoanType);
			$("#ApplicationLoanType_data_date_"+i).val(objApplicationLoanType.data_date);
			$("#ApplicationLoanType_loan_and_contingent_type_"+i).val(objApplicationLoanType.loan_and_contingent_type).change();
			$("#ApplicationLoanType_original_loan_and_contingent_type_"+i).val(objApplicationLoanType.original_loan_and_contingent_type);
			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditApplicationLoanType: function (i) {
			
			var data_date = $("#ApplicationLoanType_data_date_"+i).val() || '';
			var loan_and_contingent_type = $("#ApplicationLoanType_loan_and_contingent_type_"+i).val() || '';
			var original_loan_and_contingent_type = $("#ApplicationLoanType_original_loan_and_contingent_type_"+i).val() || '';
			
			if(data_date == ''){$( "#ApplicationLoanType_data_date_"+i ).addClass("is-invalid"); }else{$( "#ApplicationLoanType_data_date_"+i ).removeClass("is-invalid");}
			if(loan_and_contingent_type == ''){$("#form-group-ApplicationLoanType_loan_and_contingent_type_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-ApplicationLoanType_loan_and_contingent_type_"+i+"  .select2-selection--single" ).removeClass("is-invalid");}
			if(original_loan_and_contingent_type == ''){$( "#ApplicationLoanType_original_loan_and_contingent_type_"+i ).addClass("is-invalid"); }else{$( "#ApplicationLoanType_original_loan_and_contingent_type_"+i ).removeClass("is-invalid");}

			if(data_date != '' && loan_and_contingent_type != '' && original_loan_and_contingent_type != ''){
				
				var obj = listApplicationLoanType[i];
			
				obj.data_date = data_date,
				obj.loan_and_contingent_type = loan_and_contingent_type,
				obj.original_loan_and_contingent_type = original_loan_and_contingent_type,
				listApplicationLoanType[i] = obj;

				var strHtml = ''		
				var loan_and_contingent_type = listApplicationLoanType[i].loan_and_contingent_type;
				var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listApplicationLoanType[i].loan_and_contingent_type);
				if (loan_and_contingent_type_obj) {
					loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
				} 
				strHtml += '<tr id="rowApplicationLoanType_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectApplicationLoanType" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLoanType('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listApplicationLoanType[i].data_date + '</td>';
				strHtml += '<td>' + loan_and_contingent_type + '</td>';
				strHtml += '<td>' + listApplicationLoanType[i].original_loan_and_contingent_type + '</td>';
				strHtml += "</tr>";
					
				document.getElementById("rowApplicationLoanType_"+i).innerHTML = strHtml;

				
			}
			
		},
		deleteApplicationLoanType: function () {
			var deleteRow = [];
			$('input[name="selectApplicationLoanType"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listApplicationLoanType.splice(toRemoveIndex,1);
			});
			if (listApplicationLoanType.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listApplicationLoanType.length; i++) {
					
					var loan_and_contingent_type = listApplicationLoanType[i].loan_and_contingent_type;
					var loan_and_contingent_type_obj = rdt040.find(eml => eml.cls_code == listApplicationLoanType[i].loan_and_contingent_type);
					if (loan_and_contingent_type_obj) {
						loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
					} 
					strHtml += '<tr id="rowApplicationLoanType_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectApplicationLoanType" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationLoanType('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listApplicationLoanType[i].data_date + '</td>';
					strHtml += '<td>' + loan_and_contingent_type + '</td>';
					strHtml += '<td>' + listApplicationLoanType[i].original_loan_and_contingent_type + '</td>';
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditApplicationLoanType").innerHTML = strHtml;
			}else{
				document.getElementById("dataTableEditApplicationLoanType").innerHTML = '';
			}	
		},
		//////////////////////////////ApplicationStatus/////////////////////////
	
		addApplicationStatus : function() {
			var data_date = $("#data_date").val() || '';
			$('#reservationdateApplicationStatus').datetimepicker({format: 'DD/MM/YYYY',});
			$("#ApplicationStatus_data_date").val(data_date);
			$("#ApplicationStatus_loan_and_contingent_type").val('').change();
			$("#ApplicationStatus_original_loan_and_contingent_type").val('');
			$("#ApplicationStatus_application_status").val('').change();
			$("#ApplicationStatus_approval_amount_in_original_currency").val('');
			$("#ApplicationStatus_group_approval_flag").val('').change();
			
			$( "#ApplicationStatus_data_date" ).removeClass("is-invalid");
			$( "#form-group-ApplicationStatus_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");
			$( "#ApplicationStatus_original_loan_and_contingent_type" ).removeClass("is-invalid");
			

			var index = listApplicationStatus.length;
			
			
			var applicationLoanType = listApplicationLoanType[index];
			if(applicationLoanType){ 
				$("#ApplicationStatus_data_date").val(applicationLoanType.data_date);
				$("#ApplicationStatus_loan_and_contingent_type").val(applicationLoanType.loan_and_contingent_type).change();
				$("#ApplicationStatus_original_loan_and_contingent_type").val(applicationLoanType.original_loan_and_contingent_type);
			}
			
			
			$("#dataTableAddApplicationStatus").css("display", "");
		}, 
		confirmApplicationStatus: function () {
			var data_date = $("#ApplicationStatus_data_date").val() || '';
			var loan_and_contingent_type = $("#ApplicationStatus_loan_and_contingent_type").val() || '';
			var original_loan_and_contingent_type = $("#ApplicationStatus_original_loan_and_contingent_type").val() || '';
			var application_status =	$("#ApplicationStatus_application_status").val() || '';
			var approval_amount_in_original_currency =	$("#ApplicationStatus_approval_amount_in_original_currency").val() || '';
			var group_approval_flag =	$("#ApplicationStatus_group_approval_flag").val() || '';
			
			if(data_date == ''){$( "#ApplicationStatus_data_date" ).addClass("is-invalid"); }else{$( "#ApplicationStatus_data_date" ).removeClass("is-invalid");}
			if(loan_and_contingent_type == ''){$("#form-group-ApplicationStatus_loan_and_contingent_type .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-ApplicationStatus_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");}
			if(original_loan_and_contingent_type == ''){$( "#ApplicationStatus_original_loan_and_contingent_type" ).addClass("is-invalid"); }else{$( "#ApplicationStatus_original_loan_and_contingent_type" ).removeClass("is-invalid");}

			if(data_date != '' && loan_and_contingent_type != '' && original_loan_and_contingent_type != ''){
				var obj = {
					"data_date":data_date,
					"loan_and_contingent_type":loan_and_contingent_type,
					"original_loan_and_contingent_type":original_loan_and_contingent_type,
					"application_status":application_status,
					"approval_amount_in_original_currency":approval_amount_in_original_currency,
					"group_approval_flag":group_approval_flag,
				};
				listApplicationStatus.push(obj);
				if (listApplicationStatus.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listApplicationStatus.length; i++) {
						
						var loan_and_contingent_type = listApplicationStatus[i].loan_and_contingent_type;
						var loan_and_contingent_type_obj = rdt010.find(eml => eml.cls_code == listApplicationStatus[i].loan_and_contingent_type);
						if (loan_and_contingent_type_obj) {
							loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
						} 
						var application_status = listApplicationStatus[i].application_status;
						var application_status_obj = rdt003.find(eml => eml.cls_code == listApplicationStatus[i].application_status);
						if (application_status_obj) {
							application_status = application_status_obj.cls_code + " - " + application_status_obj.description;
						} 
						var group_approval_flag = listApplicationStatus[i].group_approval_flag;
						var group_approval_flag_obj = rdtAPPS09.find(eml => eml.cls_code == listApplicationStatus[i].group_approval_flag);
						if (group_approval_flag_obj) {
							group_approval_flag = group_approval_flag_obj.cls_code + " - " + group_approval_flag_obj.description;
						} 
						
						strHtml += '<tr id="rowApplicationStatus_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectApplicationStatus" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationStatus('+i+')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listApplicationStatus[i].data_date + '</td>';
						strHtml += '<td>' + loan_and_contingent_type + '</td>';
						strHtml += '<td>' + listApplicationStatus[i].original_loan_and_contingent_type + '</td>';
						strHtml += '<td>' + application_status + '</td>';
						strHtml += '<td>' + listApplicationStatus[i].approval_amount_in_original_currency + '</td>';
						strHtml += '<td>' + group_approval_flag + '</td>'
						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditApplicationStatus").innerHTML = strHtml;
				}
				management.cancelApplicationStatus();
				
			}
			
		},
		cancelApplicationStatus: function () {
			$("#ApplicationStatus_data_date").val('');
			$("#ApplicationStatus_loan_and_contingent_type").val('').change();
			$("#ApplicationStatus_original_loan_and_contingent_type").val('');
			$("#ApplicationStatus_application_status").val('').change();
			$("#ApplicationStatus_approval_amount_in_original_currency").val('');
			$("#ApplicationStatus_group_approval_flag").val('').change();
			
			$( "#ApplicationStatus_data_date" ).removeClass("is-invalid");
			$( "#form-group-ApplicationStatus_loan_and_contingent_type  .select2-selection--single" ).removeClass("is-invalid");
			$( "#ApplicationStatus_original_loan_and_contingent_type" ).removeClass("is-invalid");
			
			$("#dataTableAddApplicationStatus").css("display", "none");		
		},
		editApplicationStatus: function (i) {

			var strHtml = '';
			strHtml += '<tr> '; 	
			strHtml += '<td class="action"><i class="fas fa-check" ';
			strHtml += 'aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditApplicationStatus('+i+')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditApplicationStatus('+i+')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateApplicationStatus_'+i+'" ';
			strHtml += 'name="reservationdateApplicationStatus_'+i+'" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateApplicationStatus_'+i+'" ';
			strHtml += 'id="ApplicationStatus_data_date_'+i+'" ';
			strHtml += 'name="ApplicationStatus_data_date_'+i+'" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateApplicationStatus_'+i+'" ';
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
			strHtml += 'id="form-group-ApplicationStatus_loan_and_contingent_type_'+i+'"> ';
			strHtml += '<select id="ApplicationStatus_loan_and_contingent_type_'+i+'" ';
			strHtml += 'name="ApplicationStatus_loan_and_contingent_type_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" id="ApplicationStatus_original_loan_and_contingent_type_'+i+'" ';
			strHtml += 'name="ApplicationStatus_original_loan_and_contingent_type_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-ApplicationStatus_application_status_'+i+'"> ';
			strHtml += '<select id="ApplicationStatus_application_status_'+i+'" ';
			strHtml += 'name="ApplicationStatus_application_status_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm_'+i+'" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" id="ApplicationStatus_approval_amount_in_original_currency_'+i+'" ';
			strHtml += 'name="ApplicationStatus_approval_amount_in_original_currency_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-ApplicationStatus_group_approval_flag_'+i+'"> ';
			strHtml += '<select id="ApplicationStatus_group_approval_flag_'+i+'" ';
			strHtml += 'name="ApplicationStatus_group_approval_flag_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '</tr> ';
			
			document.getElementById("rowApplicationStatus_"+i).innerHTML = strHtml;
			$('#reservationdateApplicationStatus_'+i).datetimepicker({format: 'DD/MM/YYYY',});
			document.getElementById("ApplicationStatus_loan_and_contingent_type_"+i).innerHTML= str040;
			document.getElementById("ApplicationStatus_application_status_"+i).innerHTML= str003;
			document.getElementById("ApplicationStatus_group_approval_flag_"+i).innerHTML= strAPPS09;
			
			var objApplicationStatus = listApplicationStatus[i];
		
			$("#ApplicationStatus_data_date_"+i).val(objApplicationStatus.data_date);
			$("#ApplicationStatus_loan_and_contingent_type_"+i).val(objApplicationStatus.loan_and_contingent_type);
			$("#ApplicationStatus_original_loan_and_contingent_type_"+i).val(objApplicationStatus.original_loan_and_contingent_type);
			$("#ApplicationStatus_application_status_"+i).val(objApplicationStatus.application_status);
			$("#ApplicationStatus_approval_amount_in_original_currency_"+i).val(objApplicationStatus.approval_amount_in_original_currency);
			$("#ApplicationStatus_group_approval_flag_"+i).val(objApplicationStatus.group_approval_flag);
			
			$('.select2').select2({ dropdownParent: $('body')});
		},
		confirmEditApplicationStatus: function (i) {
			var data_date = $("#ApplicationStatus_data_date_"+i).val() || '';
			var loan_and_contingent_type = $("#ApplicationStatus_loan_and_contingent_type_"+i).val() || '';
			var original_loan_and_contingent_type = $("#ApplicationStatus_original_loan_and_contingent_type_"+i).val() || '';
			var application_status =	$("#ApplicationStatus_application_status_"+i).val() || '';
			var approval_amount_in_original_currency =	$("#ApplicationStatus_approval_amount_in_original_currency_"+i).val() || '';
			var group_approval_flag =	$("#ApplicationStatus_group_approval_flag_"+i).val() || '';
			
			if(data_date == ''){$( "#ApplicationStatus_data_date_"+i ).addClass("is-invalid"); }else{$( "#ApplicationStatus_data_date_"+i ).removeClass("is-invalid");}
			if(loan_and_contingent_type == ''){$("#form-group-ApplicationStatus_loan_and_contingent_type_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-ApplicationStatus_loan_and_contingent_type_"+i+"  .select2-selection--single" ).removeClass("is-invalid");}
			if(original_loan_and_contingent_type == ''){$( "#ApplicationStatus_original_loan_and_contingent_type_"+i ).addClass("is-invalid"); }else{$( "#ApplicationStatus_original_loan_and_contingent_type_"+i ).removeClass("is-invalid");}

			if(data_date != '' && loan_and_contingent_type != '' && original_loan_and_contingent_type != ''){
				
				var obj = listApplicationStatus[i];
			
				obj.data_date = data_date,
				obj.loan_and_contingent_type = loan_and_contingent_type,
				obj.original_loan_and_contingent_type = original_loan_and_contingent_type,
				obj.application_status = application_status,
				obj.approval_amount_in_original_currency = approval_amount_in_original_currency,
				obj.group_approval_flag = group_approval_flag,
				listApplicationStatus[i] = obj;

				var strHtml = '';
					
				var loan_and_contingent_type = listApplicationStatus[i].loan_and_contingent_type;
				var loan_and_contingent_type_obj = rdt010.find(eml => eml.cls_code == listApplicationStatus[i].loan_and_contingent_type);
				if (loan_and_contingent_type_obj) {
					loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
				} 
				var application_status = listApplicationStatus[i].application_status;
				var application_status_obj = rdt003.find(eml => eml.cls_code == listApplicationStatus[i].application_status);
				if (application_status_obj) {
					application_status = application_status_obj.cls_code + " - " + application_status_obj.description;
				} 
				var group_approval_flag = listApplicationStatus[i].group_approval_flag;
				var group_approval_flag_obj = rdtAPPS09.find(eml => eml.cls_code == listApplicationStatus[i].group_approval_flag);
				if (group_approval_flag_obj) {
					group_approval_flag = group_approval_flag_obj.cls_code + " - " + group_approval_flag_obj.description;
				} 
				
				strHtml += '<tr id="rowApplicationStatus_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectApplicationStatus" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationStatus('+i+')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listApplicationStatus[i].data_date + '</td>';
				strHtml += '<td>' + loan_and_contingent_type + '</td>';
				strHtml += '<td>' + listApplicationStatus[i].original_loan_and_contingent_type + '</td>';
				strHtml += '<td>' + application_status + '</td>';
				strHtml += '<td>' + listApplicationStatus[i].approval_amount_in_original_currency + '</td>';
				strHtml += '<td>' + group_approval_flag + '</td>'
				strHtml += "</tr>";
				
				document.getElementById("rowApplicationStatus_"+i).innerHTML = strHtml;
				
			}
			
		},
		deleteApplicationStatus: function (index) {
			var deleteRow = [];
			$('input[name="selectApplicationStatus"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listApplicationStatus.splice(toRemoveIndex,1);
			});
			if (listApplicationStatus.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listApplicationStatus.length; i++) {
					
					var loan_and_contingent_type = listApplicationStatus[i].loan_and_contingent_type;
					var loan_and_contingent_type_obj = rdt010.find(eml => eml.cls_code == listApplicationStatus[i].loan_and_contingent_type);
					if (loan_and_contingent_type_obj) {
						loan_and_contingent_type = loan_and_contingent_type_obj.cls_code + " - " + loan_and_contingent_type_obj.description;
					} 
					var application_status = listApplicationStatus[i].application_status;
					var application_status_obj = rdt003.find(eml => eml.cls_code == listApplicationStatus[i].application_status);
					if (application_status_obj) {
						application_status = application_status_obj.cls_code + " - " + application_status_obj.description;
					} 
					var group_approval_flag = listApplicationStatus[i].group_approval_flag;
					var group_approval_flag_obj = rdtAPPS09.find(eml => eml.cls_code == listApplicationStatus[i].group_approval_flag);
					if (group_approval_flag_obj) {
						group_approval_flag = group_approval_flag_obj.cls_code + " - " + group_approval_flag_obj.description;
					} 
					
					strHtml += '<tr id="rowApplicationStatus_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectApplicationStatus" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editApplicationStatus('+i+')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listApplicationStatus[i].data_date + '</td>';
					strHtml += '<td>' + loan_and_contingent_type + '</td>';
					strHtml += '<td>' + listApplicationStatus[i].original_loan_and_contingent_type + '</td>';
					strHtml += '<td>' + application_status + '</td>';
					strHtml += '<td>' + listApplicationStatus[i].approval_amount_in_original_currency + '</td>';
					strHtml += '<td>' + group_approval_flag + '</td>'
					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditApplicationStatus").innerHTML = strHtml;
			}else{
				document.getElementById("dataTableEditApplicationStatus").innerHTML = '';
			}
		},
		selectRowDelete : function(){
			var type = [];
			$("input[name='selectRow']:checked").each(function (i) {
                type[i] = $(this).val();
            });

			if(type.length > 0){
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;"+type.length+"&nbsp; Rows"; 
			}else{
				document.getElementById("txtSelectRowDelete").innerHTML = ""; 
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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/application/remove',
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
							$("#loadingModal").modal("hide");
						}, 500);
						page.search(numPage);
					}else{
						setTimeout(function() {
							toastr.error(res.msg);
							$("#loadingModal").modal("hide");
						}, 500);
				
						
					}
			
				}, error: function(xhr, ajaxOptions, thrownError) {					
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						$("#loadingModal").modal("hide");
					}, 500)
				
				}
			});
	
		}
		
	};

}();
jQuery(document).ready(function() {


});