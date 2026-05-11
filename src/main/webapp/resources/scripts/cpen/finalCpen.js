var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var rdt014 = {};var rdt015 = {};var rdt035 = {};var rdt052 = {};var rdtJCP13 = {};var rdt010 = {};var rdt034 = {};var rdt022 = {};var rdt055 = {};var rdt056 = {};  
var rdt028 = {};var rdt027 = {};var rdt043 = {};

var str014 = '';var str015 = '';var str035 = '';var str052 = '';var strJCP13 = '';var str010 = '';var str034 = '';var str022 = '';var str055 = '';var str056 = '';    
var str028 = '';var str027 = '';var str043 = '';

var listCounterpartyXId = [];
var listBusinessLoanProfile = [];
var listjuristicCounterparty = [];
var listOrdinaryCounterparty = [];
var listRelationshipToReporter = [];
var listPersonalLoanProfile = [];
var listCounterpartyEntity = [];
var finalJuristicCounterparty  = {};
var finalBusinessLoanProfile  = {};
var juristicCounterparty = {};
var ordinaryCounterparty = {};

var permRunGraph = [];
var numPage = 1;
var data_type = 'Counterparty';
var tbFinal = 'MD_Final_Counterparty_Entity';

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
			$('#reservationdatecounterpartyEntity').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterpartyxid').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdatejuristiccounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateordinarycounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationjuristicdate').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdatecancelBusinessLoanProfile').datetimepicker({format: 'DD/MM/YYYY',});

			$('#ordinary_reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#ordinary_reservationbirthdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });	
			
						
			$.ajax({
				url: "../counterparty/cpen/getList?fq=D&ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(permRunGraph);
					
					rdt014 = classification.rdt014;	
					rdt015 = classification.rdt015;	
					rdt035 = classification.rdt035;	
					rdt052 = classification.rdt052;	
					rdtJCP13 = classification.rdtJCP13;
					rdt010 = classification.rdt010;
					rdt034 = classification.rdt034;	
					rdt022 = classification.rdt022;	
					rdt055 = classification.rdt055;	
					rdt056 = classification.rdt056;	
					rdt028 = classification.rdt028;
					rdt027 = classification.rdt027;
					rdt043 = classification.rdt043;
					
					if(res.permAdd == true){
							document.getElementById("btn_addJuristic").disabled = false;			
					}else{							
							document.getElementById("btn_addJuristic").disabled = true;							
					}	
					if(res.permAdd == true){
							document.getElementById("btn_addOrdinary").disabled = false;			
					}else{							
							document.getElementById("btn_addOrdinary").disabled = true;							
					}	
																					
					if(res.permRunGraph.length  > 0){
						document.getElementById("btn_refreshData").disabled = false;
					}else{
						document.getElementById("btn_refreshData").disabled = true;
					}
					
					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
					document.getElementById("search_dept_code").innerHTML = strHtml;
					
					strHtml = '';
					var permGrp = res.permGrp;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {
							strHtml += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';
						}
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
					
					/*strHtml = '';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
				    document.getElementById("dept_code").innerHTML = strHtml;*/
					
					
					//2022.02.23 				
					/*					
					str035 = '<option value="">--Select Option--</option>';
			        rdt035.forEach(obj035 => {str035 += '<option value="'+obj035.cls_code+'">'+obj035.cls_code+' - '+obj035.description+'</option>';});
			        document.getElementById("search_identification_type").innerHTML= str035;
					
			        $("#search_identification_type").val('').change();*/


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_customer_name').text(); 
			$('#search_counterparty_id').text(); 
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();
			$('#search_Frequency').select2();	
			
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
		
		},		
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			
			
			var data_date = $("#search_data_date").val() || '';
			
				if(data_date == ''){
					$( "#search_data_date" ).addClass("is-invalid");
					toastr.error('Required Data');
					return
				}
				var data_Frequency = $("#search_Frequency").val() || '';	

				$.ajax({
				url: "../counterparty/cpen/getList?" + "fq=" + data_Frequency + "&ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {	
					console.log('res : ',res);		
					permRunGraph = res.permRunGraph;
					
					if(res.permRunGraph.length  > 0){
						document.getElementById("btn_refreshData").disabled = false;
					}else{
						document.getElementById("btn_refreshData").disabled = true;
					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
					
			
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$( "#search_data_date" ).removeClass("is-invalid");

				var table = $('#table').DataTable();
				document.getElementById("dataTable").innerHTML = '';
				table.clear().draw();
				table.destroy();
	
				rdt014 = classification.rdt014;
				rdt015 = classification.rdt015;
				
				numPage = p;
				configData.page = numPage;
			
				
					configData.data_date = $("#search_data_date").val() || '';
					configData.customer_name = $("#search_customer_name").val() || '';
					configData.counterparty_id = $("#search_counterparty_id").val() || '';		
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				    configData.Frequency = $("#search_Frequency").val() || '';						
	
				$.ajax({
					url: '../counterparty/cpen/search',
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
								var obj = JSON.stringify(data[i]);
								
								var validation = data[i].validation;
	
								strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
							
							
								
								 	if (validation == '0') {
          							strHtml += '<div class="status status-validation validation-0" data-toggle="tooltip" data-placement="right" title="Success"><i class="fa fa-check"> </i></div>';
         							} else {
         							 	if(data[i].upd_dte_tme == '' || data[i].upd_dte_tme == null){
           								strHtml += "<div class='status status-validation validation-1' data-toggle='tooltip' data-placement='right' title='Error'><i class='fa fa-exclamation' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
          							}else{
           							strHtml += "<div class='status status-validation validation-2' data-toggle='tooltip' data-placement='right' title='Fixing'><i class='fa fa-tools' onclick='page.showValidationModal(" + obj + ");'> </i></div>";
          								}
         							}
								
	
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
								strHtml += '<td><span>' + data[i].entity_id + '</span></td>';
								strHtml += '<td><span>' + data[i].counterparty_id + '</span></td>';
								strHtml += '<td>' + data[i].display_name_rdt + '</td>';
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
				"order": [[ 3, "asc" ]],
				"columnDefs" : [
					{ width: 40, targets: 0 },
		            { width: 70, targets: 1 }
		        ],
				"fixedColumns": true,"pageLength": paginationMax
			});
			
			$(document).ready(function () {
			    $("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});

			});
	
		
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);


		},
		nextPage: function(action) {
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
			CounterpartyEntity = obj;
			juristicCounterparty = obj;
			ordinaryCounterparty = obj;
/*			finalJuristicCounterparty  = {};
			listCounterpartyXId = [];
			listBusinessLoanProfile = [];
			listCounterpartyEntity = [];
			listRelationshipToReporter = [];
			listPersonalLoanProfile = [];			
			listCounterpartyEntity = [];*/
	
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			data_type = CounterpartyEntity.data_type;
			console.log("data_type1 : ",data_type);

			/*rdt014 = classification.rdt014;
			rdt015 = classification.rdt015;
			rdt010 = classification.rdt010;
			rdt035 = classification.rdt035;
			rdt022 = classification.rdt022;
			rdt056 = classification.rdt056;
			rdtJCP13 = classification.rdtJCP13;
			rdt052 = classification.rdt052;
			rdt028 = classification.rdt028;
			rdt027 = classification.rdt027;
			rdt043 = classification.rdt043;*/
			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_entity_id").innerHTML = '<span>'+obj.entity_id+'</span>';
			document.getElementById("txt_counterparty_id").innerHTML = '<span>'+obj.counterparty_id+'</span>';			
	

			document.getElementById("detail").style.display = 'block';
			document.getElementById("data-title").innerHTML = 'Counterparty ID : '+ obj.counterparty_id + ' '+ obj.display_name_rdt;
			
				
				/*console.log("data22 : "+data);
				console.log("data_type : "+data_type);
				console.log("ordinaryCounterparty1 : ",ordinaryCounterparty);
				console.log("juristicCounterparty1 : ",juristicCounterparty);*/
			
				var data = JSON.stringify(juristicCounterparty);
				 if(data_type == "Ordinary"){
					data = JSON.stringify(ordinaryCounterparty);
				}	
				data.counterparty_id = obj.counterparty_id;
				data.pcs_dte = obj.pcs_dte;
				data.data_date = obj.data_date;
				data.dept_code = obj.dept_code;
													
				$.ajax({
					url: '../counterparty/cpen/detail',
					type: "POST",
					data: data,//JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {						
						console.log("Get datail");
						console.log(res);	
	
						if(res.permUpdate == true && data_type == 'Juristic'){
							document.getElementById("btn_editJuristic").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editJuristic").disabled = true;
							}else{
								document.getElementById("btn_editJuristic").disabled = false;
							}
							juristicCounterparty = obj;
						}else if(res.permUpdate == true && data_type == 'Ordinary'){							
							document.getElementById("btn_editJuristic").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editJuristic").disabled = true;
							}else{
								document.getElementById("btn_editJuristic").disabled = false;
							}
							ordinaryCounterparty = obj;				
						}else {
							document.getElementById("btn_editJuristic").disabled = true;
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
			document.getElementById("dataTableValidation").innerHTML = '';
			/*$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });*/
			var data = {};
			data.id = obj.entity_id+'|'+obj.counterparty_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Counterparty_Entity_"+$("#search_Frequency").val();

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
		},
		
		refreshData : function(){
			var data_date = $("#search_data_date").val() || '';
			var data_Frequency = $("#search_Frequency").val() || '';	
				
			if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			if(data_Frequency == ''){
				$( "#search_freq" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			
			$.ajax({
				url: "../counterparty/cpen/getList?" + "fq=" + data_Frequency + "&ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"CPEN");
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			
			
			
		}
		

	};

}();
jQuery(document).ready(function() {
	page.init();

});