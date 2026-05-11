var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str010 = '';var str014 = '';var str015 = '';var str035 = '';var str022 = '';var str027 = '';
var str056 = '';var strJCP13 = '';var str028 = '';var str027 = '';var str043 = '';var str052 = '';
var strP022 = ''; var strADJUST = '';
var rdt014 = {};var rdt014 = {};var rdt015 = {};var rdt035 = {};var rdt022 = {};var rdt027 = {};
var rdt056 = {};var rdtJCP13 = {};var rdt028 = {};var rdt027 = {};var rdt043 = {};var rdt052 = {};
var rdtP022 = {};var rdtADJUST = {};
var listCounterpartyXId = [];
var listBusinessLoanProfile = [];
var listCounterpartyEntity = [];
var listRelationshipToReporter = [];
var listPersonalLoanProfile = [];
var juristicCounterparty = {};
var ordinaryCounterparty = {};
var finalJuristicCounterparty  = {};
var permRunGraph = [];
var numPage = 1;
var data_type = 'Juristic';
var tbFinal = '';
var strHtmlDeptCodeOCP = '';
var strHtmlDeptCodeJCP = '';
var strHtmlDeptCodeCPID = '';
var strHtmlDeptCodePLP = '';
var strHtmlDeptCodeBLP = '';
var strHtmlDeptCodeRTR = '';
var strHtmlDeptCodeCPEN = '';

var page = function() {
	

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationjuristicdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterpartyxid').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecancelBusinessLoanProfile').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterpartyEntity').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateRelationshipToReporter').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecancelPersonalLoanProfile').datetimepicker({format: 'DD/MM/YYYY',});
			
			$('#ordinary_reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#ordinary_reservationbirthdate').datetimepicker({format: 'DD/MM/YYYY',});
			


			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../ctp/jcp/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addJuristic").disabled = false;
					}else{
						document.getElementById("btn_addJuristic").disabled = true;
					}
					
					if(res.permAddOCP == true){
						document.getElementById("btn_addOrdinary").disabled = false;
					}else{
						document.getElementById("btn_addOrdinary").disabled = true;
					}
					
					if(res.permAddCPID == true){
						document.getElementById("btnAddCounterpartyXId").disabled = false;
					}else{
						document.getElementById("btnAddCounterpartyXId").disabled = true;
					}
					if(res.permAddBLP == true){
						document.getElementById("btnAddBusinessLoanProfile").disabled = false;
					}else{
						document.getElementById("btnAddBusinessLoanProfile").disabled = true;
					}
					if(res.permAddPLP == true){
						document.getElementById("btnAddPersonalLoanProfile").disabled = false;
					}else{
						document.getElementById("btnAddPersonalLoanProfile").disabled = true;
					}
					if(res.permAddRTR == true){
						document.getElementById("btnAddRelationshipToReporter").disabled = false;
					}else{
						document.getElementById("btnAddRelationshipToReporter").disabled = true;
					}
					if(res.permAddCPEN == true){
						document.getElementById("btnAddCounterpartyEntity").disabled = false;
					}else{
						document.getElementById("btnAddCounterpartyEntity").disabled = true;
					}
					
				
					
					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
					document.getElementById("search_dept_code").innerHTML = strHtml;
					
					
					strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';}
					strHtml = '<option value="">--Select Option--</option>';
					res.rdt014.forEach(obj014 => {strHtml += '<option value="'+obj014.cls_code+'">'+obj014.cls_code+' - '+obj014.description+'</option>';});
					document.getElementById("search_counterparty_type").innerHTML= strHtml;
					
					strHtml = '';
					var permGrp = res.permGrp;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtml += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("dept_code").innerHTML = strHtml;
					document.getElementById("ordinary_dept_code").innerHTML = strHtml;
					
					
					strHtmlDeptCodeOCP = '';
					var permGrp = res.permGrpOCP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeOCP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					//document.getElementById("counterpartyxid_dept_code").innerHTML = strHtmlDeptCodeOCP;

					strHtmlDeptCodeJCP = '';
					var permGrp = res.permGrpJCP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeJCP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					//document.getElementById("counterpartyxid_dept_code").innerHTML = strHtmlDeptCodeJCP;

					strHtmlDeptCodeCPID = '';
					var permGrp = res.permGrpCPID;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeCPID += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("counterpartyxid_dept_code").innerHTML = strHtmlDeptCodeCPID;
					
					strHtmlDeptCodePLP = '';
					var permGrp = res.permGrpPLP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodePLP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("personalloanprofile_dept_code").innerHTML = strHtmlDeptCodePLP;
					
					strHtmlDeptCodeBLP = '';
					var permGrp = res.permGrpBLP;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeBLP += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("businessloanprofile_dept_code").innerHTML = strHtmlDeptCodeBLP;
					
					strHtmlDeptCodeRTR = '';
					var permGrp = res.permGrpRTR;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeRTR += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("relationshipToReporter_dept_code").innerHTML = strHtmlDeptCodeRTR;
					
					strHtmlDeptCodeCPEN = '';
					var permGrp = res.permGrpCPEN;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {strHtmlDeptCodeCPEN += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';}
					}
					document.getElementById("counterpartyentity_dept_code").innerHTML = strHtmlDeptCodeCPEN;
					
					
					$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
					$('#search_validation_status').select2();
					$('#search_dept_code').select2();
					
					$('#dept_code').select2();
					$('#ordinary_dept_code').select2();
					$('#search_counterparty_type').select2();
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});
		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = "";
			
			var counterparty_id = $("#search_counterparty_id").val() || '';
	
				/*if(counterparty_id == ''){
					$( "#search_counterparty_id" ).addClass("is-invalid");
					toastr.error('Required Data');
					return
				}*/
					
			
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$( "#search_data_date" ).removeClass("is-invalid");

				var table = $('#table').DataTable();
				document.getElementById("dataTable").innerHTML = '';
				table.clear().draw();
				table.destroy();
	
				rdt014 = classification.rdt014;
				rdt015 = classification.rdt015;
				rdtADJUST = classification.rdtADJUST;
				numPage = p;
				configData.page = numPage;
				configData.management = management;
				configData.data_date = $("#search_data_date").val() || '';
				configData.counterparty_id = $("#search_counterparty_id").val() || '';
				configData.counterparty_type = $("#search_counterparty_type").val() || '';
				configData.customer_name = $("#search_customer_name").val() || '';
				configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../ctp/jcp/search',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);
						
						if(numPage == 1){ document.getElementById("actionPrevious").style.display="none";}
						else{document.getElementById("actionPrevious").style.display="";}
						
						var pageAmount = res.range.pageAmount;
						if(numPage == pageAmount){  document.getElementById("actionNext").style.display="none";}
						else{document.getElementById("actionNext").style.display="";}
						
						var strHtml = '';
						var data = res.data;
						if (data.length > 0) {
							for (var i = 0; i < data.length; i++) {
								data[i].counterparty_id_mask = textMask(data[i].counterparty_id);
								
								var datai = { ...data[i] };
								var display_name = datai.display_name;
								if(display_name != "" && display_name != null){
									display_name = display_name.replace("'", "-"); 
									datai.display_name = display_name;
								}
								
								var obj = JSON.stringify(datai);
								
								
								
								strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
					
								strHtml += '<input type="checkbox" name="selectJuristicCounterparty" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								if(data[i].permAdd == "true"){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copyJuristic("+obj+")'></i></div>";
								}else{
									strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

								}
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
							
								strHtml += '<td>' + data[i].display_name.replace("-", "'") + '</td>';
							
								strHtml += '<td><span>' + data[i].counterparty_id + '</span></td>';
	
								var counterparty_type_obj = rdt014.find(obj => obj.cls_code == data[i].counterparty_type);
								if (counterparty_type_obj) {
									strHtml += '<td>' + counterparty_type_obj.cls_code + " - " + counterparty_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].counterparty_type + '</td>';
								}
	
	
								var registered_country_obj = rdt015.find(obj => obj.cls_code == data[i].registered_country);
								if (registered_country_obj) {
									strHtml += '<td>' + registered_country_obj.cls_code + " - " + registered_country_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].registered_country + '</td>';
								}
								
							/*	var adjust_flag_obj = rdtADJUST.find(obj => obj.cls_code == data[i].adjust_flag);
								if (adjust_flag_obj) {
									strHtml += '<td>' + adjust_flag_obj.cls_code + " - " + adjust_flag_obj.description + '</td>';
								} else {*/
									strHtml += '<td>' + data[i].adjust_flag + '</td>';
								/*}*/
								

								strHtml += '<td>' + data[i].dept_code + '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTable").innerHTML = strHtml;
							page.updateTable()
					
						} else {
							page.updateTable();
						}
	
					}, error: function(xhr, ajaxOptions, thrownError) {
						page.updateTable();
						toastr.error("Search Data Error");
					}
				});
			
		},
		updateTable: function() {
			$.fn.dataTable.moment('DD/MM/YYYY');
			var table = $("#table").DataTable({
				"columnDefs" : [
					{ width: 60, targets: 0 },
		            { width: 70, targets: 1 }
		        ],"pageLength": paginationMax
			});
			
			$(document).ready(function () {
			    $("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});

			});
	
		
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);


		},
		nextPage: function(action) {
			mode = "add";
			if(action == 'Next'){
				numPage = numPage + 1;
			}else if(action == 'Previous'){
				numPage = numPage - 1;
			}else{
				numPage = 1;
			}
			page.search(numPage);
			
		},
		view: function(obj) {
			
			/*juristicCounterparty = obj;*/
			console.log("obj : ",obj);
			data_type = obj.data_type;
			console.log("data_type : ",data_type);
			
			
			listCounterpartyXId = [];
			listBusinessLoanProfile = [];
			listCounterpartyEntity = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt014 = classification.rdt014;
			rdt015 = classification.rdt015;
			rdt010 = classification.rdt010;
			rdt035 = classification.rdt035;
			rdt022 = classification.rdt022;
			rdt056 = classification.rdt056;
			rdtJCP13 = classification.rdtJCP13;
			rdt052 = classification.rdt052;
			rdt028 = classification.rdt028;
			rdt027 = classification.rdt027;
			rdt043 = classification.rdt043;
			rdtP022 = classification.rdtP022;
			
			
			

				var data = {};
				data.counterparty_id = obj.counterparty_id;
				data.OBJID = obj.OBJID;
				data.data_date = obj.data_date;
				data.dept_code = obj.dept_code;
				data.data_type = data_type;
				console.log('data : ',data);
				$.ajax({
					url: '../ctp/jcp/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail : ",res);
						juristicCounterparty = res.juristicCounterparty;
						ordinaryCounterparty = res.ordinaryCounterparty;
						/*################history#####################*/
						var history = res.history;
						var strHtml = '';
						
						if(history.length > 0){
							history.forEach(element => {
								var obj = JSON.stringify(element);
							    strHtml += "<li class='nav-item'><a  class='av-link' onclick='pageHistory.showHistory("+obj+");'> <i class='nav-link-icon lnr-inbox'></i><span>&nbsp;version "+element.value+"</span></a></li>";
							});
							document.getElementById("listHistory").innerHTML = strHtml;
							document.getElementById("btn_history").disabled = false;
						}else{
							document.getElementById("listHistory").innerHTML = "";
							document.getElementById("btn_history").disabled = true;
						}
						
						
						
						
						if(data_type == 'Juristic'){
							
							document.getElementById("txt_cre_dte_tme").innerHTML = juristicCounterparty.cre_dte_tme;
							document.getElementById("txt_upd_dte_tme").innerHTML = juristicCounterparty.upd_dte_tme;
							document.getElementById("txt_user_id").innerHTML = juristicCounterparty.user_id;
							document.getElementById("txt_dept_code").innerHTML = juristicCounterparty.dept_code;
							document.getElementById("txt_sys_id").innerHTML = juristicCounterparty.sys_id;
				
							document.getElementById("txt_data_date").innerHTML = juristicCounterparty.data_date;
							
					
							var counterparty_type_obj = rdt014.find(eml => eml.cls_code == juristicCounterparty.counterparty_type);
							if (counterparty_type_obj) {
								document.getElementById("txt_counterparty_type").innerHTML = counterparty_type_obj.cls_code + " - " + counterparty_type_obj.description;
							} else {
								document.getElementById("txt_counterparty_type").innerHTML = juristicCounterparty.counterparty_type;
							}
				
				
							document.getElementById("txt_counterparty_id").innerHTML = '<span>'+juristicCounterparty.counterparty_id+'</span>';
							$("span").tooltip({container:'body'});
							document.getElementById("txt_title_thai").innerHTML = juristicCounterparty.title_thai;
							document.getElementById("txt_registered_business_name_thai").innerHTML = juristicCounterparty.registered_business_name_thai;
							document.getElementById("txt_title_english").innerHTML = juristicCounterparty.title_english;
							document.getElementById("txt_registered_business_name_english").innerHTML = juristicCounterparty.registered_business_name_english;
							document.getElementById("txt_adjust_flag").innerHTML = juristicCounterparty.adjust_flag;

							var registered_country_obj = rdt015.find(eml => eml.cls_code == juristicCounterparty.registered_country);
							if (registered_country_obj) {
								document.getElementById("txt_registered_country").innerHTML = registered_country_obj.cls_code + " - " + registered_country_obj.description;
							} else {
								document.getElementById("txt_registered_country").innerHTML = juristicCounterparty.registered_country;
							}
				
							var nationality_of_headquarter_obj = rdt015.find(eml => eml.cls_code == juristicCounterparty.nationality_of_headquarter);
							if (nationality_of_headquarter_obj) {
								document.getElementById("txt_nationality_of_headquarter").innerHTML = nationality_of_headquarter_obj.cls_code + " - " + nationality_of_headquarter_obj.description;
							} else {
								document.getElementById("txt_nationality_of_headquarter").innerHTML = juristicCounterparty.nationality_of_headquarter;
				
							}
				
							document.getElementById("txt_juristic_date").innerHTML = juristicCounterparty.juristic_date;
				
							var primary_business_type_obj = rdt010.find(eml => eml.cls_code == juristicCounterparty.primary_business_type);
							if (primary_business_type_obj) {
								document.getElementById("txt_primary_business_type").innerHTML = primary_business_type_obj.cls_code + " - " + primary_business_type_obj.description;
							} else {
								document.getElementById("txt_primary_business_type").innerHTML = juristicCounterparty.primary_business_type;
				
							}
				
							console.log('obj.boi_flag : ',obj.boi_flag);
							var boi_flag_obj = rdtJCP13.find(eml => eml.cls_code == juristicCounterparty.boi_flag);
							if (boi_flag_obj) {
								document.getElementById("txt_boi_flag").innerHTML = boi_flag_obj.cls_code + " - " + boi_flag_obj.description;
							} else {
								document.getElementById("txt_boi_flag").innerHTML = juristicCounterparty.boi_flag;
				
							}
				
							document.getElementById("rowOrdinaryCounterparty").style.display = 'none';
							document.getElementById("rowJuristicCounterparty").style.display = 'block';
	
						
							document.getElementById("data-title").innerHTML = 'Counterparty ID : '+ juristicCounterparty.counterparty_id + ' '+ juristicCounterparty.display_name.replace("-", "'");
						
							document.getElementById("rowRelationshipToReporter").style.display = 'block';
							document.getElementById("rowPersonalLoanProfile").style.display = 'none';
						}else{
							
					
							
							document.getElementById("txt_cre_dte_tme").innerHTML = ordinaryCounterparty.cre_dte_tme;
							document.getElementById("txt_upd_dte_tme").innerHTML = ordinaryCounterparty.upd_dte_tme;
							document.getElementById("txt_user_id").innerHTML = ordinaryCounterparty.user_id;
							document.getElementById("txt_dept_code").innerHTML = ordinaryCounterparty.dept_code;
							document.getElementById("txt_sys_id").innerHTML = ordinaryCounterparty.sys_id;
							
							
							
							var counterparty_type = ordinaryCounterparty.counterparty_type;
							var counterparty_type_obj = rdt014.find(eml => eml.cls_code == ordinaryCounterparty.counterparty_type);
							if (counterparty_type_obj) {
								counterparty_type = counterparty_type_obj.cls_code + " - " + counterparty_type_obj.description;
							} 
							
							var country_of_residence = ordinaryCounterparty.country_of_residence;
							var country_of_residence_obj = rdt015.find(eml => eml.cls_code == ordinaryCounterparty.country_of_residence);
							if (country_of_residence_obj) {
								country_of_residence = country_of_residence_obj.cls_code + " - " + country_of_residence_obj.description;
							} 
							
							var nationality = ordinaryCounterparty.nationality;
							var nationality_obj = rdt015.find(eml => eml.cls_code == ordinaryCounterparty.nationality);
							if (nationality_obj) {
								nationality = nationality_obj.cls_code + " - " + nationality_obj.description;
							} 
							
							
							document.getElementById("ordinary_txt_data_date").innerHTML = ordinaryCounterparty.data_date;
							document.getElementById("ordinary_txt_counterparty_id").innerHTML = ordinaryCounterparty.counterparty_id;
							document.getElementById("ordinary_txt_counterparty_type").innerHTML = counterparty_type;
							document.getElementById("ordinary_txt_title_thai").innerHTML = ordinaryCounterparty.title_thai;
							document.getElementById("ordinary_txt_first_name_thai").innerHTML = ordinaryCounterparty.first_name_thai;
							document.getElementById("ordinary_txt_middle_name_thai").innerHTML = ordinaryCounterparty.middle_name_thai;
							document.getElementById("ordinary_txt_last_name_thai").innerHTML = ordinaryCounterparty.last_name_thai;
							document.getElementById("ordinary_txt_title_english").innerHTML = ordinaryCounterparty.title_english;
							document.getElementById("ordinary_txt_first_name_english").innerHTML = ordinaryCounterparty.first_name_english;
							document.getElementById("ordinary_txt_middle_name_english").innerHTML = ordinaryCounterparty.middle_name_english;
							document.getElementById("ordinary_txt_last_name_english").innerHTML = ordinaryCounterparty.last_name_english;
							document.getElementById("ordinary_txt_country_of_residence").innerHTML = country_of_residence;
							document.getElementById("ordinary_txt_nationality").innerHTML = nationality;
							document.getElementById("ordinary_txt_birthdate").innerHTML = ordinaryCounterparty.birthdate;
							document.getElementById("ordinary_txt_adjust_flag").innerHTML = ordinaryCounterparty.adjust_flag;
							
							
							document.getElementById("rowOrdinaryCounterparty").style.display = 'block';
							document.getElementById("rowJuristicCounterparty").style.display = 'none';
							
							document.getElementById("data-title").innerHTML = 'Counterparty ID : '+ ordinaryCounterparty.counterparty_id + ' '+ ordinaryCounterparty.display_name.replace("-", "'");
							
							document.getElementById("rowRelationshipToReporter").style.display = 'block';
							document.getElementById("rowPersonalLoanProfile").style.display = 'block';
						}
						
						document.getElementById("detail").style.display = 'block';
						
						document.getElementById("dataTableCounterpartyXId").innerHTML = '';
						document.getElementById("dataTableBusinessLoanProfile").innerHTML = '';
						document.getElementById("dataTableCounterpartyEntity").innerHTML = '';
						document.getElementById("dataTableRelationshipToReporter").innerHTML = '';
						document.getElementById("dataTablePersonalLoanProfile").innerHTML = '';
						listCounterpartyXId = res.counterpartyXId;
						listBusinessLoanProfile = res.businessLoanProfile;
						listCounterpartyEntity = res.counterpartyEntity;
						listRelationshipToReporter = res.relationshipToReporter;
						listPersonalLoanProfile = res.personalLoanProfile;
						
						/*if(res.permUpdate == true){
							document.getElementById("btn_editJuristic").disabled = false;
						}else{
						
							document.getElementById("btn_editJuristic").disabled = true;
							
						}*/
						document.getElementById("btn_editJuristic").disabled = false;

						
						console.log("listCounterpartyXId.length : ",listCounterpartyXId.length)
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
								} */
								
								strHtml += "<tr>";
								strHtml += '<td>' + listCounterpartyXId[i].data_date + '</td>';
								strHtml += '<td>' + identification_type + '</td>';
								strHtml += '<td>' + identification_type_country + '</td>';
								
								var identification_number_Masking = replaceAtMask(listCounterpartyXId[i].identification_number);
								
								/*strHtml += '<td><span  data-toggle="tooltip" data-placement="right" title="" data-original-title="'+listCounterpartyXId[i].identification_number+'">' + identification_number_Masking + '</span></td>';*/
								strHtml += '<td>';
								strHtml += '<span type="text" class="dataMask" id="txt_identification_number_'+i+'_masking" >' + identification_number_Masking + '</span>';
								strHtml += '<span type="text" class="dataDetail" id="txt_identification_number_'+i+'" style="display: none;" > ' +listCounterpartyXId[i].identification_number + '</span>';
								strHtml += '</td>';
								
								strHtml += '<td>' + listCounterpartyXId[i].branch_fi_code + '</td>';
								strHtml += '<td>' + adjust_flag + '</td>';
								strHtml += '<td>' + listCounterpartyXId[i].dept_code + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableCounterpartyXId").innerHTML = strHtml;
							/*$("span").tooltip({container:'body'});*/
							
							$(".dataMask").hover(function(){		
								var id_Mask = this.id
								var id = id_Mask.replace("_masking", "");
								$('#'+id).css("display", "inline-block");
								$('#'+id_Mask).css("display", "none");
							        
							});
							$(".dataDetail").hover(
							  function() {
								var id = this.id;
								var id_Mask = this.id + "_masking";
									
								  	$("#"+id).css("display", "inline-block");
									$("#"+id_Mask).css("display", "none");
							  }, function() {
								var id = this.id;
								var id_Mask = this.id + "_masking";
									$("#"+id).css("display", "none");
									$("#"+id_Mask).css("display", "inline-block");
							  }
							);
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
								
								
								strHtml += "<tr>";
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
							document.getElementById("dataTableBusinessLoanProfile").innerHTML = strHtml;
						}
						if (listCounterpartyEntity.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCounterpartyEntity.length; i++) {
								strHtml += "<tr>";
								strHtml += '<td>' + listCounterpartyEntity[i].data_date + '</td>';
								strHtml += '<td>' + listCounterpartyEntity[i].entity_id + '</td>';
								strHtml += '<td>' + listCounterpartyEntity[i].dept_code + '</td>';

								strHtml += "</tr>";
							}
							document.getElementById("dataTableCounterpartyEntity").innerHTML = strHtml;
						}
						
						if (listRelationshipToReporter.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listRelationshipToReporter.length; i++) {
								var relationship_to_reporter_type = listRelationshipToReporter[i].relationship_to_reporter_type;
								var relationship_to_reporter_type_obj = rdt052.find(eml => eml.cls_code == listRelationshipToReporter[i].relationship_to_reporter_type);
								if (relationship_to_reporter_type_obj) {
									relationship_to_reporter_type = relationship_to_reporter_type_obj.cls_code + " - " + relationship_to_reporter_type_obj.description;
								} 
								
								strHtml += "<tr>";
								strHtml += '<td>' + listRelationshipToReporter[i].data_date + '</td>';
								strHtml += '<td>' + relationship_to_reporter_type + '</td>';
								strHtml += '<td>' + listRelationshipToReporter[i].dept_code + '</td>';
								strHtml += "</tr>";
							}
							document.getElementById("dataTableRelationshipToReporter").innerHTML = strHtml;
						}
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
								
								strHtml += "<tr>";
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
							document.getElementById("dataTablePersonalLoanProfile").innerHTML = strHtml;
						}


					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					}
				});
			


			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
		},
		showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};
			data.id = obj.counterparty_id;
			data.pcs_dte = obj.pcs_dte;
/*			data.data_entity = "JURISTIC_COUNTERPARTY";*/

			$.ajax({
				url: '../validation/getById',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
					var strHtml = '';
					var data = res.data;
					if (data.length > 0) {
						for (var i = 0; i < data.length; i++) {
							strHtml += "<tr>";
							strHtml += '<td>' + data[i].rule_id + '</td>';
							strHtml += '<td>' + data[i].error_message_eng + '</td>';
							strHtml += "</tr>";
						}
					}
					document.getElementById("dataTableValidation").innerHTML = strHtml;

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			setTimeout(function() {
				$("#loadingModal").modal("hide");
				$("#validationModal").modal({ backdrop: "static", keyboard: false, show: true });
			}, 500);


		},
		
		
		showData : function(id){
			console.log("ID : ",id);
			var element = document.querySelector('#'+id);
			var display = element.style.display;
			console.log("display : ",display);
			if(display == 'none'){
				document.getElementById(id).style.display = "";
				document.getElementById(id+'-icon').innerHTML='<i class="fas fa-angle-up"></i>';
			}else{
				document.getElementById(id).style.display = "none";
				document.getElementById(id+'-icon').innerHTML='<i class="fas fa-angle-down"></i>';
			}
		}

	};

}();
jQuery(document).ready(function() {
	page.init();

});
	
		console.log("XXXXXXXXXXXXXXXXXXXX");
