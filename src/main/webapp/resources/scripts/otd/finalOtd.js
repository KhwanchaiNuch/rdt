	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var management = true;			
	var str050 = '';var str044 = '';
	var rdt050 = '';var rdt044 = '';
	var listOneTimeData = [];
	var rdt = [];
	var finalOneTimeData = {};
	var permRunGraph = [];
	var numPage = 1;
var PrgMode = 'FINAL'; 	
var page = function() {
	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});			
			$('#reservationdateOneTimeData').datetimepicker({format: 'DD/MM/YYYY',});

			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../onetimedata/otd/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addOneTimeData").disabled = false;
					}else{
						document.getElementById("btn_addOneTimeData").disabled = true;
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
					rdt050 = classification.rdt050;
										
					str050 = '<option value="">--Select Option--</option>';
			        rdt050.forEach(obj050 => {str050 += '<option value="'+obj050.cls_code+'">'+obj050.cls_code+' - '+obj050.description+'</option>';});
			        document.getElementById("search_reference_type").innerHTML= str050;
					
			        $("#search_reference_type").val('').change();


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_reference_id').text(); 
			$('#search_reference_type').select2();			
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
	
				rdt050 = classification.rdt050;
				rdt044 = classification.rdt044;
	
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.reference_id = $("#search_reference_id").val() || '';
					configData.reference_type = $("#search_reference_type").val() || '';									
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../onetimedata/otd/search',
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
								data[i].reference_id_mask = textMask(data[i].reference_id);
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
								var reference_type_obj = rdt050.find(obj => obj.cls_code == data[i].reference_type);
								if (reference_type_obj) {
									strHtml += '<td>' + reference_type_obj.cls_code + " - " + reference_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].reference_type + '</td>';
								}		
															
								strHtml += '<td><span>' + data[i].reference_id + '</span></td>';
											
								var one_time_data_element_obj = rdt044.find(obj => obj.cls_code == data[i].one_time_data_element);
								if (one_time_data_element_obj) {
									strHtml += '<td>' + one_time_data_element_obj.cls_code + " - " + one_time_data_element_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].one_time_data_element + '</td>';
								}																																						
								//strHtml += '<td align ="right">' + data[i].advance_insurance_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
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
					{ width: 20, targets: 0 },
		            { width: 40, targets: 1 },
		            { width: 150, targets: 2 },
		            { width: 100, targets: 3 },
		            { width: 150, targets: 4 },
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
			OneTimeData = obj;
			listOneTimeData = [];

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt050 = classification.rdt050;
			rdt044 = classification.rdt044;
			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;		
			
			var reference_type_obj = rdt050.find(eml => eml.cls_code == obj.reference_type);
			if (reference_type_obj) {				
				document.getElementById("txt_reference_type").innerHTML = reference_type_obj.cls_code + " - " + reference_type_obj.description;
			} else {
				document.getElementById("txt_reference_type").innerHTML = obj.reference_type;
			}				
			
			document.getElementById("txt_reference_id").innerHTML = '<span>'+obj.reference_id+'</span>';
			
			var one_time_data_element_obj = rdt044.find(eml => eml.cls_code == obj.one_time_data_element);
			if (one_time_data_element_obj) {				
				document.getElementById("txt_one_time_data_element").innerHTML = one_time_data_element_obj.cls_code + " - " + one_time_data_element_obj.description;
			} else {
				document.getElementById("txt_one_time_data_element").innerHTML = obj.one_time_data_element;
			}
			document.getElementById("txt_data_element_value").innerHTML = '<span>'+obj.data_element_value+'</span>';
						
			//document.getElementById("txt_advance_insurance_amount_in_baht").innerHTML = '<span>'+obj.advance_insurance_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
			//document.getElementById("txt_advance_other_asset_amount_in_baht").innerHTML = '<span>'+obj.advance_other_asset_amount_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
								
			$("span").tooltip({container:'body'});
			/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';


			document.getElementById("data-title").innerHTML = 'Reference Id : '+ obj.reference_id;
			

			
				var data = {};
				data.reference_id = obj.reference_id;
				data.reference_type = obj.reference_type;
				data.one_time_data_element = obj.one_time_data_element;				
				data.data_date = obj.data_date;
				data.OBJID = obj.OBJID;
				data.dept_code = obj.dept_code;
				data.freq = obj.freq;
				
				$.ajax({
					url: '../onetimedata/otd/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						oneTimeData = res.oneTimeData;
						
						if(res.permUpdate == true){
							document.getElementById("btn_editOneTimeData").disabled = false;	
							if(res.lockState == true){
								document.getElementById("btn_editOneTimeData").disabled = true;
							}else{
								document.getElementById("btn_editOneTimeData").disabled = false;
							}		
						}else{							
							document.getElementById("btn_editOneTimeData").disabled = true;							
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
			data.id = obj.reference_type+'|'+obj.reference_id+'|'+obj.one_time_data_element;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "One_Time_Data";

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
				url: "../onetimedata/otd/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"OTD");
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