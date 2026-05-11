
	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var str020 = '';var str040 = '';var str055 = '';var str057 = '';var str058 = '';var strAPP_08 = '';
	var str035 = '';var str015 = '';var str005 = '';var str010 = '';var str003 = '';var strAPPS09 = '';
	var strAPP08 = '';
	var listCreditAccount = [];
	var listCounterpartyEntity = [];
	var listCounterparty_WEB = [];
/*	var listBusinessLoanProfile = [];
	var listCounterpartyEntity = [];
	var juristicCounterparty = {};*/
	var permRunGraph = [];
	var numPage = 1;

var listApplicationPurpose = [];
var listApplicationLendingBusiness = [];
var listApplicationLoanType = [];
var listApplicationStatus = [];
var applicationCustomer = {};
var application = {};
var finalApplication = {};

var mmode = '';
var PrgMode = 'FINAL';    

var page = function() {


	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],
				"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateCreditAccount').datetimepicker({format: 'DD/MM/YYYY',});
			/*$('#reservationdatejuristiccounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateordinarycounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationjuristicdate').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdatecancelBusinessLoanProfile').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterpartyEntity').datetimepicker({format: 'DD/MM/YYYY',});*/
			
            $('#reservationapplicationdate').datetimepicker({format: 'DD/MM/YYYY',});
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../application/appc/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCreditAppCust").disabled = false;
					}else{
						document.getElementById("btn_addCreditAppCust").disabled = true;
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
					
					//2022.02.23 
					/*rdt035 = classification.rdt035;
										
					str035 = '<option value="">--Select Option--</option>';
			        rdt035.forEach(obj035 => {str035 += '<option value="'+obj035.cls_code+'">'+obj035.cls_code+' - '+obj035.description+'</option>';});
			        document.getElementById("search_identification_type").innerHTML= str035;*/
					
			        //$("#search_identification_type").val('').change();

			        rdt035 = classification.rdt035; 
					str035 = '<option value="">--Select Option--</option>';
			        rdt035.forEach(obj035 => {str035 += '<option value="'+obj035.cls_code+'">'+obj035.cls_code+' - '+obj035.description+'</option>';});
			        document.getElementById("search_customer_identification_type").innerHTML= str035;
					
			        $("#search_customer_identification_type").val('').change();



				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_application_id').text(); 
			
			
			setTimeout(function() { $('#search_customer_identification_type').select2();
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();
			$("#loadingModal").modal("hide"); }, 1000);
		
		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			
			
			var data_date = $("#search_data_date").val() || '';
			console.log('search_data_date:',data_date);
				if(data_date == ''){
					$( "#search_data_date" ).addClass("is-invalid");
					toastr.error('Required Data');
					return
				}
					
			
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$( "#search_data_date" ).removeClass("is-invalid");

				var table = $('#table').DataTable();
				document.getElementById("dataTable").innerHTML = '';
				table.clear().draw();
				table.destroy();
	
				rdt015 = classification.rdt015; 
				rdt035 = classification.rdt035;  
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.application_id = $("#search_application_id").val() || '';
					configData.customer_identification_type = $("#search_customer_identification_type").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../application/appc/search',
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
								data[i].customer_identification_number_mask = textMask(data[i].customer_identification_number_id);
								var obj = JSON.stringify(data[i]);
								
								var validation = data[i].validation;
								
	
								strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
							
								var stateDes = "Created";
/*								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
*/								
								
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
								strHtml += '<td><span>' + data[i].application_id + '</span></td>';
								var customer_identification_type_obj = rdt035.find(obj => obj.cls_code == data[i].customer_identification_type); 
								if (customer_identification_type_obj) {
                                  strHtml += '<td>' + customer_identification_type_obj.cls_code + " - " + customer_identification_type_obj.description + '</td>';
								} else{
                                  strHtml += '<td>' + data[i].customer_identification_type + '</td>';
								} 							
								//strHtml +=  '<td>' +  data[i].customer_identification_number + '</td>';
                                // 2022.04.26 strHtml += '<td>  <div data-toggle="tooltip" data-placement="right" title= "'+data[i].customer_identification_number+'">'+textMask(data[i].customer_identification_number)+'</div> </td>';
                                //--
		                        var customer_identification_number_masking = replaceAtMask(data[i].customer_identification_number);
								strHtml += '<td>';
								strHtml += '<span type="text" class="dataMask" id="customer_identification_number_'+i+'_masking" >' + customer_identification_number_masking + '</span>';
								strHtml += '<span type="text" class="dataDetail" id="customer_identification_number_'+i+'" style="display: none;" > ' +data[i].customer_identification_number + '</span>';
								strHtml += '</td>';                                

                                //--
								strHtml += '<td>' + data[i].display_name_rdt + '</td>'; 
								strHtml += '<td>' + data[i].dept_code + '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTable").innerHTML = strHtml;
							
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
				"order": [[ 2, "asc" ],[ 3, "asc" ],[ 4, "asc" ]],
				"columnDefs" : [
					{ width: 40, targets: 0 },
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
			CreditAccount = obj;
			//listCounterpartyXId = [];
			listCounterpartyEntity = [];
			listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			//-rdt015 = classification.rdt015;
			//-rdt035 = classification.rdt035;
			//rdt040 = classification.rdt040;			
			//rdt055 = classification.rdt055;
			//rdt057 = classification.rdt057;
			//rdt058 = classification.rdt058;
			//rdtAPP_08 = classification.rdtAPP_08;
			rdt020 = classification.rdt020;
			rdtAPP08 = classification.rdtAPP08;
			rdt035 = classification.rdt035;
			rdt015 = classification.rdt015;
			rdt005 = classification.rdt005;
			rdt010 = classification.rdt010;
			rdt040 = classification.rdt040;
			rdt003 = classification.rdt003;
			rdtAPPS09 = classification.rdtAPPS09;	
			
			listApplicationPurpose = [];
			listApplicationLendingBusiness = [];
			listApplicationLoanType = [];
			listApplicationStatus = [];
			
			var data = {};
			data.application_id = obj.application_id;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;


			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_application_id").innerHTML = '<span>'+obj.application_id+'</span>';

			var customer_identification_type_obj = rdt035.find(eml => eml.cls_code == obj.customer_identification_type);
			if (customer_identification_type_obj) {
				document.getElementById("txt_customer_identification_type").innerHTML = customer_identification_type_obj.cls_code + " - " + customer_identification_type_obj.description;
			} else {
				document.getElementById("txt_customer_identification_type").innerHTML = obj.customer_identification_type;
			}			

			var customer_identification_type_country_obj = rdt015.find(eml => eml.cls_code == obj.customer_identification_type_country);
			if (customer_identification_type_country_obj) {
				document.getElementById("txt_customer_identification_type_country").innerHTML = customer_identification_type_country_obj.cls_code + " - " + customer_identification_type_country_obj.description;
			} else {
				document.getElementById("txt_customer_identification_type_country").innerHTML = obj.customer_identification_type_country;
			}	
            //console.log('pong_mask:',obj); 
			//document.getElementById("txt_customer_identification_number_mask").innerHTML = '<span>'+ textMask(obj.customer_identification_number)+'</span>'; 
            //document.getElementById("txt_customer_identification_number").innerHTML = '<span>'+obj.customer_identification_number+'</span>'; 
            //2022.04.26 document.getElementById("txt_customer_identification_number").innerHTML = '<span> <div data-toggle="tooltip" data-placement="right" title= "'+obj.customer_identification_number+'">'+textMask(obj.customer_identification_number)+'</div> </span>'; 
			
			var customer_identification_number_masking = replaceAtMask(obj.customer_identification_number);
			document.getElementById("txt_customer_identification_number_masking").innerHTML = customer_identification_number_masking;
			document.getElementById("txt_customer_identification_number").innerHTML = obj.customer_identification_number;

			//$("span").tooltip({container:'body'}); 2022.04.12
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Application ID : '+ obj.application_id + ' '+ obj.display_name_rdt;
			

			
				//var data = {};
				//data.counterparty_id = obj.counterparty_id;
				//data.pcs_dte = obj.pcs_dte;
				//data.dept_code = obj.dept_code;
				
				data.freq = obj.freq;
				
				$.ajax({
					url: '../application/appc/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
					    application = res.application;
						applicationCustomer = res.applicationCustomer;
						finalApplication = res.finalApplication;
						
						listApplicationPurpose = res.listApplicationPurpose;
						listApplicationLendingBusiness = res.listApplicationLendingBusiness;
						listApplicationLoanType = res.listApplicationLoanType;
						listApplicationStatus = res.listApplicationStatus;
						if(res.permUpdate == true){
							document.getElementById("btn_editCreditAppCust").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_CreditAppCust").disabled = true;
							}else{
								document.getElementById("btn_CreditAppCust").disabled = false;
							}
			
						}else{
							
							document.getElementById("btn_CreditAppCust").disabled = true;
							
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
			data.id = obj.application_id+'|'+obj.customer_identification_type+'|'+obj.customer_identification_type_country+'|'+obj.customer_identification_number;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Application_Customer";

			$.ajax({
				url: '../../validation/getById',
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
			console.log('refreshdate',data_date);
			if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../application/appc/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"APPC");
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