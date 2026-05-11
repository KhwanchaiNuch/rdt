	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var management = true;	
	var str072 = ''; var str073 = '';
	var rdt072 = {}; var rdt073 = {};
	var vehicle = {};
	var rdt = [];

	var permRunGraph = [];
	var numPage = 1;
	
var page = function() {
	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdateVehicle').datetimepicker({format: 'DD/MM/YYYY',});

			
			page.bindSearchDate();
						page.loadContent();

		},
		bindSearchDate: function() {
					if ($("#datetimesearch_data_date").data("datetimepicker")) {
						$("#datetimesearch_data_date").datetimepicker("destroy");
					}

					$("#datetimesearch_data_date").datetimepicker({
						format: "DD/MM/YYYY"
					});

					$("#datetimesearch_data_date")
						.off("change.datetimepicker")
						.on("change.datetimepicker", function(e) {
							page.loadContent();
						});

					$("#search_data_date")
						.off("change")
						.on("change", function() {
							page.loadContent();
						});
				},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../collateral/veh/getList?ds=" + ($("#search_data_date").val() || ""),
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					
					if(res.permAdd == true){
						document.getElementById("btn_addVehicle").disabled = false;
					}else{
						document.getElementById("btn_addVehicle").disabled = true;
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
					
					rdt072 = (classification && classification.rdt072) ? classification.rdt072 : [];
					rdt073 = (classification && classification.rdt073) ? classification.rdt073 : [];

					var str072 = '<option value="">--Select Option--</option>';
					rdt072.forEach(function(obj) {
						str072 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
					});

					var str073 = '<option value="">--Select Option--</option>';
					rdt073.forEach(function(obj) {
						str073 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
					});

					$("#search_vehicle_brand").html(str072);
					$("#search_vehicle_type").html(str073);
					
					if ($("#search_vehicle_brand").hasClass("select2-hidden-accessible")) {
						$("#search_vehicle_brand").select2("destroy");
					}
					if ($("#search_vehicle_type").hasClass("select2-hidden-accessible")) {
						$("#search_vehicle_type").select2("destroy");
					}
					if ($("#search_dept_code").hasClass("select2-hidden-accessible")) {
						$("#search_dept_code").select2("destroy");
					}
					if ($("#dept_code").hasClass("select2-hidden-accessible")) {
						$("#dept_code").select2("destroy");
					}

					$("#search_vehicle_brand").select2();
					$("#search_vehicle_type").select2();


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_pledge_valuation_id').text(); 
			$('#search_valuation_group_id').text(); 			
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();
			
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
					
			
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$( "#search_data_date" ).removeClass("is-invalid");

				var table = $('#table').DataTable();
				document.getElementById("dataTable").innerHTML = '';
				table.clear().draw();
				table.destroy();
	
				//rdt004 = classification.rdt004;
	
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
							configData.collateral_id = $("#search_collateral_id").val() || '';
							configData.vehicle_brand = $("#search_vehicle_brand").val() || '';
							configData.vehicle_type = $("#search_vehicle_type").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../collateral/veh/search',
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
								data[i].valuation_group_id_mask = textMask(data[i].valuation_group_id);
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
															strHtml += '<td>' + data[i].collateral_id + '</td>';
															//	strHtml += '<td>' + data[i].vehicle_brand + '</td>';
															var vehicle_brand = data[i].vehicle_brand;
															var vehicle_brand_obj = rdt072.find(eml => eml.cls_code == data[i].vehicle_brand);
															if (vehicle_brand_obj) { vehicle_brand = vehicle_brand_obj.cls_code + " - " + vehicle_brand_obj.description; }
															strHtml += '<td>' + vehicle_brand + '</td>';

															//	strHtml += '<td>' + data[i].vehicle_type + '</td>';
															var vehicle_type = data[i].vehicle_type;
															var vehicle_type_obj = rdt073.find(eml => eml.cls_code == data[i].vehicle_type);
															if (vehicle_type_obj) { vehicle_type = vehicle_type_obj.cls_code + " - " + vehicle_type_obj.description; }
															strHtml += '<td>' + vehicle_type + '</td>';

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
					{ width: 10, targets: 0 },
		            { width: 40, targets: 1 },
		            { width: 200, targets: 2 },
		            { width: 200, targets: 3 },
		            { width: 20, targets: 4 },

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
			Vehicle = obj;
			listVehicle = [];
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			//rdtGE_06 = classification.rdtGE_06;


			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			
			document.getElementById("txt_collateral_id").innerHTML = obj.collateral_id;
								//document.getElementById("txt_vehicle_brand").innerHTML = obj.vehicle_brand;
								var vehicle_brand_obj = rdt072.find(eml => eml.cls_code == obj.vehicle_brand);
								if (vehicle_brand_obj) {
									document.getElementById("txt_vehicle_brand").innerHTML = vehicle_brand_obj.cls_code + " - " + vehicle_brand_obj.description;
								} else {
									document.getElementById("txt_vehicle_brand").innerHTML = obj.vehicle_brand;;
								}
								document.getElementById("txt_other_vehicle_brand_description").innerHTML = obj.other_vehicle_brand_description;
								//	document.getElementById("txt_vehicle_type").innerHTML = obj.vehicle_type;	
								var vehicle_type_obj = rdt073.find(eml => eml.cls_code == obj.vehicle_type);

								if (vehicle_type_obj) {
									document.getElementById("txt_vehicle_type").innerHTML = vehicle_type_obj.cls_code + " - " + vehicle_type_obj.description;
								} else {
									document.getElementById("txt_vehicle_type").innerHTML = obj.vehicle_type;;
								}			
											
			$("span").tooltip({container:'body'});
			/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';
			document.getElementById("data-title").innerHTML = 'Collateral Id : '+ obj.collateral_id;
			

			
				var data = {};
				data.id = obj.pledge_valuation_id;
				data.pledge_valuation_id = obj.pledge_valuation_id;
				data.valuation_group_id = obj.valuation_group_id;
				data.pcs_dte = obj.pcs_dte;
				data.data_date = obj.data_date;
				data.dept_code = obj.dept_code;
				data.freq = obj.freq;
				$.ajax({
					url: '../collateral/veh/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						
						vehicle = res.Vehicle;
						
						if(res.permUpdate == true){
							document.getElementById("btn_editVehicle").disabled = false;
							if(res.lockState == true){
								document.getElementById("btn_editVehicle").disabled = true;
							}else{
								document.getElementById("btn_editVehicle").disabled = false;
							}			
						}else{							
							document.getElementById("btn_editVehicle").disabled = true;							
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
			data.id = obj.pledge_valuation_id+'|'+obj.valuation_group_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Pledge_Valuation_Group";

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
				url: "../collateral/veh/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"veh");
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