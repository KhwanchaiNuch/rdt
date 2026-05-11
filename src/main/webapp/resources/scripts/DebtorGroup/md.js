var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str023 = '';
var rdt023 = {};

var listCounterpartyDebtorGroup = [];
var debtorGroup = {};

var permRunGraph = [];
var numPage = 1;
/*var data_type = 'Juristic';*/
var page = function() {
	

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "40px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationdatecounterparty').datetimepicker({format: 'DD/MM/YYYY',});

			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "/rdt/maintenance/ctp/debtorgroup/dg/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addDebtor").disabled = false;
					}else{
						document.getElementById("btn_addDebtor").disabled = true;
					}
				
					
					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
					document.getElementById("search_dept_code").innerHTML = strHtml;
				
					
				
					/*strHtml = '<option value="">--Select Option--</option>';
					res.rdt014.forEach(obj014 => {strHtml += '<option value="'+obj014.cls_code+'">'+obj014.cls_code+' - '+obj014.description+'</option>';});
					document.getElementById("search_counterparty_type").innerHTML= strHtml;
					*/
					strHtml = '';
					var permGrp = res.permGrp;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {
							strHtml += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';
						}
					}
					
					document.getElementById("dept_code").innerHTML = strHtml;
					
					$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
					$('#search_dept_code').select2();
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

					
			
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$( "#search_data_date" ).removeClass("is-invalid");

				var table = $('#table').DataTable();
				document.getElementById("dataTable").innerHTML = '';
				table.clear().draw();
				table.destroy();
	
				rdt023 = classification.rdt023;
				
				numPage = p;
				configData.page = numPage;
				configData.management = management;
				configData.data_date = $("#search_data_date").val() || '';
				configData.debtor_group_id = $("#search_debtor_group_id").val() || '';
				configData.dept_code = $("#search_dept_code").val() || '';
				
				console.log(configData);
				$.ajax({
					url: '/rdt/maintenance/ctp/debtorgroup/dg/search',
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
								data[i].debtor_group_id_mask = textMask(data[i].debtor_group_id);
								var obj = JSON.stringify(data[i]);
								
								var validation = data[i].validation;
	
								strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
					
								strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								if(data[i].permAdd == "true"){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copyDebtor("+obj+")'></i></div>";
								}else{
									strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

								}
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
							
								strHtml += '<td><span>' + data[i].debtor_group_id + '</span></td>';
								strHtml += '<td>' + data[i].debtor_group_name + '</td>';
						
								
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
				"order": [[ 2, "asc" ],[ 3, "asc" ]],
				"columnDefs" : [
					{ width: 40, targets: 0 },
		            { width: 100, targets: 1 },
					{ width: 100, targets: 2 },
					{ width: 150, targets: 3 },
					{ width: 40, targets: 4 },
		        ],"fixedColumns": true,"pageLength": paginationMax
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
			
			data_type = obj.data_type;
			console.log("data_type : ",data_type);
			
			
			listCounterpartyDebtorGroup = [];

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt023 = classification.rdt023;
	
			console.log(obj);
			var data = {};
			data.debtor_group_id = obj.debtor_group_id;
			data.pcs_dte = obj.pcs_dte;
			data.dept_code = obj.dept_code;

				$.ajax({
					url: '/rdt/maintenance/ctp/debtorgroup/dg/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail : ",res);
						debtorGroup = res.debtorGroup;
						
							document.getElementById("data-title").innerHTML = 'Debtor Group ID : '+ debtorGroup.debtor_group_id;

					
							document.getElementById("txt_cre_dte_tme").innerHTML = debtorGroup.cre_dte_tme;
							document.getElementById("txt_upd_dte_tme").innerHTML = debtorGroup.upd_dte_tme;
							document.getElementById("txt_user_id").innerHTML = debtorGroup.user_id;
							document.getElementById("txt_dept_code").innerHTML = debtorGroup.dept_code;
							document.getElementById("txt_sys_id").innerHTML = debtorGroup.sys_id;
				
							document.getElementById("txt_data_date").innerHTML = debtorGroup.data_date;
							document.getElementById("txt_debtor_group_id").innerHTML = '<span>'+debtorGroup.debtor_group_id+'</span>';
							document.getElementById("txt_debtor_group_name").innerHTML = debtorGroup.debtor_group_name;
							$("span").tooltip({container:'body'});
						
						
						
						document.getElementById("detail").style.display = 'block';
						
						document.getElementById("dataTableCounterpartyDebtorGroup").innerHTML = '';
						
						listCounterpartyDebtorGroup = res.counterpartyDebtorGroup;

			/*			if(res.permUpdate == true){
							document.getElementById("btn_editJuristic").disabled = false;
						}else{
						
							document.getElementById("btn_editJuristic").disabled = true;
							
						}*/
						
						console.log("listCounterpartyDebtorGroup.length : ",listCounterpartyDebtorGroup.length);
						if (listCounterpartyDebtorGroup.length > 0) {
							var strHtml = '';
							for (var i = 0; i < listCounterpartyDebtorGroup.length; i++) {
								var debtor_group_reason = listCounterpartyDebtorGroup[i].debtor_group_reason;
								var debtor_group_reason_obj = rdt023.find(eml => eml.cls_code == listCounterpartyDebtorGroup[i].debtor_group_reason);
								if (debtor_group_reason_obj) {
									debtor_group_reason = debtor_group_reason_obj.cls_code + " - " + debtor_group_reason_obj.description;
								} 
								
				
								strHtml += "<tr>";
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].data_date + '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].debtor_group_id + '</td>';
								strHtml += '<td>' + listCounterpartyDebtorGroup[i].counterparty_id + '</td>';
								strHtml += '<td>' + debtor_group_reason + '</td>';
						
								strHtml += "</tr>";
							}
							document.getElementById("dataTableCounterpartyDebtorGroup").innerHTML = strHtml;
		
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
