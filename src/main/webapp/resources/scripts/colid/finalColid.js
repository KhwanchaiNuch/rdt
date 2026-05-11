	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var management = true;	
	var str013 = '';var str012 = '';var strCOL_05 = '';var strCOL_06 = '';
	var rdt013 = {};var rdt012 = {};var rdtCOL_05 = {};var rdtCOL_06 = {};	
	
	var strCOL05 = '';var strCOL06 = '';var str035 = '';var strCL10 = '';var strCL11 = '';var str018 = '';var str017 = '';var str020 = '';var str040 = '';var str034 = '';var strGE06 = '';var str045 = '';var str011 = '';
	var rdtCOL05 = {};var rdtCOL06 = {};var rdt035 = {};var rdtCL10 = {};var rdtCL11 = {};var rdt018 = {};var rdt017 = {};var rdt020 = {};var rdt040 = {};var rdt034 = {};var rdtGE06 = {};var rdt045 = {};var rdt011 = {};

	var str022 = '';var str021 = '';var strLND04 = '';var str015 = '';var str049 = '';var str024 = '';
	var rdt022 = {};var rdt021 = {};var rdtLND04 = {};var rdt015 = {};var rdt049 = {};var rdt024 = {};
	
	var CollateralxId = {};
	var collateral = {};
	var listCollateralxId = [];
	var land= {};
	var building = {};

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
			$('#reservationdateCollateralxId').datetimepicker({format: 'DD/MM/YYYY',});
			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../collateral/colid/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCollateralxId").disabled = false;
					}else{
						document.getElementById("btn_addCollateralxId").disabled = true;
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
					rdt011 = classification.rdt011;
										
					str011 = '<option value="">--Select Option--</option>';
			        rdt011.forEach(obj011 => {str011 += '<option value="'+obj011.cls_code+'">'+obj011.cls_code+' - '+obj011.description+'</option>';});
			        document.getElementById("search_collateral_reference_type").innerHTML= str011;
					
			        $("#search_collateral_reference_type").val('').change();


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_collateral_id').text(); 
			
			
			setTimeout(function() { $('#search_collateral_reference_type').select2(); 
			$('#search_validation_status').select2();
			$('#search_dept_code').select2();
			$("#loadingModal").modal("hide"); }, 1000);
		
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
	
				rdt011 = classification.rdt011;
				rdt022 = classification.rdt022;
				rdt021 = classification.rdt021;

				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.collateral_id = $("#search_collateral_id").val() || '';
					configData.collateral_reference_type = $("#search_collateral_reference_type").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../collateral/colid/search',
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
								data[i].collateral_id_mask = textMask(data[i].collateral_id);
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
								strHtml += '<td><span>' + data[i].collateral_id + '</span></td>';
								
								var collateral_reference_type_obj = rdt011.find(obj => obj.cls_code == data[i].collateral_reference_type);
								if (collateral_reference_type_obj) {
									strHtml += '<td>' + collateral_reference_type_obj.cls_code + " - " + collateral_reference_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].collateral_reference_type + '</td>';
								}	

								strHtml += '<td><span>' + data[i].collateral_reference + '</span></td>';																							

								//strHtml += '<td align ="right">' + data[i].contract_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
																						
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
		            { width: 100, targets: 2 },
		            { width: 200, targets: 3 },
		            { width: 200, targets: 4 },
		            { width: 20, targets: 5 },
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
			collateralxId = obj;
			
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt011 = classification.rdt011;
			rdt022 = classification.rdt022;			
			rdt021 = classification.rdt021;	


			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_collateral_id").innerHTML = '<span>'+obj.collateral_id+'</span>';
			
			var collateral_reference_type_obj = rdt011.find(eml => eml.cls_code == obj.collateral_reference_type);
			if (collateral_reference_type_obj) {				
				document.getElementById("txt_collateral_reference_type").innerHTML = collateral_reference_type_obj.cls_code + " - " + collateral_reference_type_obj.description;
			} else {
				document.getElementById("txt_collateral_reference_type").innerHTML = obj.collateral_reference_type;
			}	
			
			document.getElementById("txt_collateral_reference").innerHTML = '<span>'+obj.collateral_reference+'</span>';
	
			var dopa_location_obj = rdt022.find(eml => eml.cls_code == obj.dopa_location);
			if (dopa_location_obj) {
				document.getElementById("txt_dopa_location").innerHTML = dopa_location_obj.cls_code + " - " + dopa_location_obj.description;
			} else {
				document.getElementById("txt_dopa_location").innerHTML = obj.dopa_location;
			}

		
			var dol_location_obj = rdt021.find(eml => eml.cls_code == obj.dol_location);
			if (dol_location_obj) {
				document.getElementById("txt_dol_location").innerHTML = dol_location_obj.cls_code + " - " + dol_location_obj.description;
			} else {
				document.getElementById("txt_dol_location").innerHTML = obj.dol_location;
			}		
					
					
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Collateral ID : '+ obj.collateral_id //+ ' '+ obj.collateral_type;
			
			collateral = obj;
			listCollateralxId=[];
			var data = {};
			data.collateral_id = obj.collateral_id;
			data.data_date = obj.data_date;
			data.pcs_dte = obj.pcs_dte
			data.dept_code = obj.dept_code;
			data.freq = obj.freq;
			
				$.ajax({
					url: '../collateral/colid/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						collateral = res.collateral;
												
						if(res.permUpdate == true){
							document.getElementById("btn_editCollateral").disabled = false;		
							if(res.lockState == true){
								document.getElementById("btn_editCollateral").disabled = true;
							}else{
								document.getElementById("btn_editCollateral").disabled = false;
							}	
						}else{						
							document.getElementById("btn_editCollateral").disabled = true;							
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
			data.id = obj.collateral_id+'|'+obj.collateral_reference_type+'|'+obj.collateral_reference;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Collateral_x_Id";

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
				url: "../collateral/colid/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"COLID");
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