	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var listPortfolio = [];
	var permRunGraph = [];
	var numPage = 1;
    var finalPortfolio = {};

    var PrgMode = 'FINAL';    
    	var perm_CAC = "";
	var perm_CACD = "";
	var perm_CC = "";
	var perm_MGL = "";
	var perm_PJF = "";
	var perm_FXL = "";
	var perm_SHM = "";
	var perm_ACXAC = "";
	var perm_PLC = "";
	var perm_GRPD = "";	
	
var page = function() {
	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatePortfolio').datetimepicker({format: 'DD/MM/YYYY',});
			/*$('#reservationdatejuristiccounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdateordinarycounterparty').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationjuristicdate').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdatecancelBusinessLoanProfile').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterpartyEntity').datetimepicker({format: 'DD/MM/YYYY',});*/
			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../creditaccount/prt/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('res : ',res);
					classification = res;
					permRunGraph = res.permRunGraph;
					perm_CAC = res.perm_CAC;
					perm_CACD = res.perm_CACD;
					perm_CC = res.perm_CC;
					perm_MGL = res.perm_MGL;
					perm_PJF = res.perm_PJF;
					perm_FXL = res.perm_FXL;
					perm_SHM = res.perm_SHM;
					perm_ACXAC = res.perm_ACXAC;
					perm_PLC = res.perm_PLC;
					perm_GRPD = res.perm_GRPD;
					
					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					console.log("permArray : ",permArray);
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
					
					if(perm_CAC == 'F' || perm_CACD == 'F' || perm_CC == 'F' || perm_MGL == 'F' || perm_PJF == 'F' || 
					perm_FXL == 'F' ){
						document.getElementById("btn-save").disabled = false;

					}else{
						document.getElementById("btn-save").disabled = true;

					}
					
					if(perm_CAC != 'F'){
						var element = document.getElementById("perm_CAC");
						element.classList.add("click-disabled");
					}
					if(perm_CACD != 'F'){
						var element = document.getElementById("perm_CACD");
						element.classList.add("click-disabled");
					}
					if(perm_CC != 'F'){
						var element = document.getElementById("perm_CC");
						element.classList.add("click-disabled");
					}
					if(perm_MGL != 'F'){
						var element = document.getElementById("perm_MGL");
						element.classList.add("click-disabled");
					}
					if(perm_PJF != 'F'){
						var element = document.getElementById("perm_PJF");
						element.classList.add("click-disabled");
					}
					if(perm_FXL != 'F'){
						var element = document.getElementById("perm_FXL");
						element.classList.add("click-disabled");
					}
					if(perm_SHM != 'F'){
						var element = document.getElementById("perm_SHM");
						element.classList.add("click-disabled");
					}
					if(perm_ACXAC != 'F'){
						var element = document.getElementById("perm_ACXAC");
						element.classList.add("click-disabled");
					}
					if(perm_PLC != 'F'){
						var element = document.getElementById("perm_PLC");
						element.classList.add("click-disabled");
					}
					if(perm_GRPD != 'F'){
						var element = document.getElementById("perm_GRPD");
						element.classList.add("click-disabled");
					}
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addPortfolio").disabled = false;
					}else{
						document.getElementById("btn_addPortfolio").disabled = true;
					}
					if(res.permRunGraph.length  > 0){
						document.getElementById("btn_refreshData").disabled = false;
					}else{
						document.getElementById("btn_refreshData").disabled = true;
					}
					
					
								
					//2022.02.23 
					/*rdt033 = classification.rdt033;
										
					str033 = '<option value="">--Select Option--</option>';
			        rdt033.forEach(obj033 => {str033 += '<option value="'+obj033.cls_code+'">'+obj033.cls_code+' - '+obj033.description+'</option>';});
			        document.getElementById("search_grace_period_type").innerHTML= str033;
					
			        $("#search_grace_period_type").val('').change();*/


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_portfolio_id').text(); 
			$('#search_portfolio_name').text();
			//$('#search_validation_status').select2();
			
			
			setTimeout(function() { 
				$('#search_dept_code').select2();
				$("#loadingModal").modal("hide"); 
				
			}, 1000);
		
		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			
			
			var data_date = $("#search_data_date").val() || '';
			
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
	
				//rdt033 = classification.rdt033;


				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.portfolio_id = $("#search_portfolio_id").val() || '';
					configData.portfolio_name = $("#search_portfolio_name").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../creditaccount/prt/search',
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
								data[i].portfolio_id_mask = textMask(data[i].portfolio_id);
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
								strHtml += '<td>' + data[i].portfolio_id + '</td>';
								strHtml += '<td>' + data[i].portfolio_name + '</td>';

/*								var grace_period_type_obj = rdt033.find(obj => obj.cls_code == data[i].grace_period_type);
								if (grace_period_type_obj) {
									strHtml += '<td>' + grace_period_type_obj.cls_code + " - " + grace_period_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].grace_period_type + '</td>';
								}	
*/								
									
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
				"order": [[ 1, "asc" ],[ 2, "asc" ]],
				"columnDefs" : [
					{ width: 100, targets: 0 },
		            { width: 200, targets: 1 }
		        ],"fixedColumns": true,"pageLength": paginationMax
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
			portfolio = obj;
			//listCounterpartyXId = [];
			listCounterpartyWEB = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
/*			rdt033 = classification.rdt033;	
			rdtGRPD_08 = classification.rdtGRPD_08;	*/

	
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_portfolio_id").innerHTML = obj.portfolio_id;
			document.getElementById("txt_portfolio_name").innerHTML = obj.portfolio_name;
																		
			//$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Portfolio ID : '+ obj.portfolio_id + ' '+ obj.portfolio_name;
			

			
				var data = {};
				data.portfolio_id = obj.portfolio_id;
				data.pcs_dte = obj.pcs_dte;
				data.data_date = obj.data_date;
				data.dept_code = obj.dept_code;
				data.freq = obj.freq;
				$.ajax({
					url: '../creditaccount/prt/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						portfolio = res.portfolio;
						finalPortfolio = res.finalPortfolio;
 						
						if(res.permUpdate == true){
							document.getElementById("btn_editPortfolio").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editPortfolio").disabled = true;
							}else{
								document.getElementById("btn_editPortfolio").disabled = false;
							}			
						}else{							
							document.getElementById("btn_editPortfolio").disabled = true;							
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
			data.id = obj.account_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Portfolio";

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
			
			if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../creditaccount/prt/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"PRT");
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