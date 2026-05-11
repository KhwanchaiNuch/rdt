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
			$('#reservationdateCollateral').datetimepicker({format: 'DD/MM/YYYY',});
			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../collateral/col/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addCollateral").disabled = false;
					}else{
						document.getElementById("btn_addCollateral").disabled = true;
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
					rdt013 = classification.rdt013;
					rdt012 = classification.rdt012;					
					str013 = '<option value="">--Select Option--</option>';
			        rdt013.forEach(obj013 => {str013 += '<option value="'+obj013.cls_code+'">'+obj013.cls_code+' - '+obj013.description+'</option>';});
			        document.getElementById("search_collateral_type").innerHTML= str013;
					
			        $("#search_collateral_type").val('').change();


					str012 = '<option value="">--Select Option--</option>';
					rdt012.forEach(obj => { str012 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					document.getElementById("search_collateral_status").innerHTML = str012; 
					$("#search_collateral_status").val('').change();
					$('#search_collateral_status').select2();



				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_collateral_id').text(); 
			
			
			setTimeout(function() { $('#search_collateral_type').select2(); 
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
	
				rdt013 = classification.rdt013;
				rdt012 = classification.rdt012;
				rdtCOL_05 = classification.rdtCOL_05;
				rdtCOL_06 = classification.rdtCOL_06;

				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.collateral_id = $("#search_collateral_id").val() || '';
					configData.collateral_type = $("#search_collateral_type").val() || '';
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.collateral_status = $("#search_collateral_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../collateral/col/search',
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
								
								var collateral_type_obj = rdt013.find(obj => obj.cls_code == data[i].collateral_type);
								if (collateral_type_obj) {
									strHtml += '<td>' + collateral_type_obj.cls_code + " - " + collateral_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].collateral_type + '</td>';
								}	

								var collateral_registration_flag_obj = rdtCOL_05.find(obj => obj.cls_code == data[i].collateral_registration_flag);
								if (collateral_registration_flag_obj) {
									strHtml += '<td>' + collateral_registration_flag_obj.cls_code + " - " + collateral_registration_flag_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].collateral_registration_flag + '</td>';
								}																								

								//strHtml += '<td align ="right">' + data[i].contract_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
								var collateral_status_obj = rdt012.find(eml => eml.cls_code == data[i].collateral_status);
								if (collateral_status_obj) {
									strHtml += '<td>' + collateral_status_obj.cls_code + " - " + collateral_status_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].collateral_status + '</td>';
								}

																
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
					{ width: 50, targets: 0 },
		            { width: 100, targets: 1 },
		            { width: 250, targets: 2 },
		            { width: 300, targets: 3 },
		            { width: 200, targets: 4 },
		            { width: 70, targets: 6 },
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
			//creditLine = obj;
			collateral = obj;
			//listCollateral = [];

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt013 = classification.rdt013;
			rdt012 = classification.rdt012;			
			rdtCOL_05 = classification.rdtCOL_05;
			rdtCOL_06 = classification.rdtCOL_06;



			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_collateral_id").innerHTML = '<span>'+obj.collateral_id+'</span>';
			
			var collateral_type_obj = rdt013.find(eml => eml.cls_code == obj.collateral_type);
			if (collateral_type_obj) {				
				document.getElementById("txt_collateral_type").innerHTML = collateral_type_obj.cls_code + " - " + collateral_type_obj.description;
			} else {
				document.getElementById("txt_collateral_type").innerHTML = obj.collateral_type;
			}	

	
			var collateral_registration_flag_obj = rdtCOL_05.find(eml => eml.cls_code == obj.collateral_registration_flag);
			if (collateral_registration_flag_obj) {
				document.getElementById("txt_collateral_registration_flag").innerHTML = collateral_registration_flag_obj.cls_code + " - " + collateral_registration_flag_obj.description;
			} else {
				document.getElementById("txt_collateral_registration_flag").innerHTML = obj.collateral_registration_flag;
			}

		
			var collateral_provision_flag_obj = rdtCOL_06.find(eml => eml.cls_code == obj.collateral_provision_flag);
			if (collateral_provision_flag_obj) {
				document.getElementById("txt_collateral_provision_flag").innerHTML = collateral_provision_flag_obj.cls_code + " - " + collateral_provision_flag_obj.description;
			} else {
				document.getElementById("txt_collateral_provision_flag").innerHTML = obj.collateral_provision_flag;
			}		
		
			var collateral_status_obj = rdt012.find(eml => eml.cls_code == obj.collateral_status);
			if (collateral_status_obj) {
				document.getElementById("txt_collateral_status").innerHTML = collateral_status_obj.cls_code + " - " + collateral_status_obj.description;
			} else {
				document.getElementById("txt_collateral_status").innerHTML = obj.collateral_status;
			}
								
			$("span").tooltip({container:'body'});
/*			document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';
			document.getElementById("data-title").innerHTML = 'Collateral ID : '+ obj.collateral_id //+ ' '+ obj.collateral_type;
			

/*			collateral = {};
			listCollateralxId = [];
			land= {};
			building = {};*/
			
			var data = {};
			data.collateral_id = obj.collateral_id;
			data.data_date = obj.data_date;
			data.pcs_dte = obj.pcs_dte
			data.dept_code = obj.dept_code;
			data.freq = obj.freq;
			
				$.ajax({
					url: '../collateral/col/detail',					
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						
						console.log("res : ",res);
						collateral = res.collateral;
/*						console.log("collateral : ",res.collateral);
						listCollateralxId = res.listCollateralxId;
						land = res.land;
						building = res.building;*/
						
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
			data.id = obj.collateral_id;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Collateral";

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
				url: "../collateral/col/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"COL");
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