	var configData = {};
	var validator;
	var mode = 'add';
	var classification = {};
	var management = true;	
	var str050 = '';var strREV_06 = '';
	var rdt050 = '';var rdtREV_06 = '';
	var Review = {};
	var rdt = [];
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
			$('#reservationdateReview').datetimepicker({format: 'DD/MM/YYYY',});

			
			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../review/rev/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
		
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_addReview").disabled = false;
					}else{
						document.getElementById("btn_addReview").disabled = true;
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
					/*rdt049 = classification.rdt049;
										
					str049 = '<option value="">--Select Option--</option>';
			        rdt049.forEach(obj049 => {str049 += '<option value="'+obj049.cls_code+'">'+obj049.cls_code+' - '+obj049.description+'</option>';});
			        document.getElementById("search_property_type").innerHTML= str049;
					
			        $("#search_property_type").val('').change();*/


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
			$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#datetimesearch_review_date').datetimepicker({format: 'DD/MM/YYYY',});
			$('#search_reference_id').text(); 			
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
				rdtREV_06 = classification.rdtREV_06;
	
				
				numPage = p;
				configData.page = numPage;
			

				
					configData.data_date = $("#search_data_date").val() || '';
					configData.review_date = $("#search_review_date").val() || '';
					configData.reference_id = $("#search_reference_id").val() || '';				
					configData.validation_status = $("#search_validation_status").val() || '';
					configData.dept_code = $("#search_dept_code").val() || '';
				
	
				$.ajax({
					url: '../review/rev/search',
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
								strHtml += '<td>' + data[i].review_date + '</td>';
								var reference_type_obj = rdt050.find(obj => obj.cls_code == data[i].reference_type);
								if (reference_type_obj) {
									strHtml += '<td>' + reference_type_obj.cls_code + " - " + reference_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].reference_type + '</td>';
								}									
								strHtml += '<td><span>' + data[i].reference_id + '</span></td>';											
								var review_by_second_or_third_line_flag_obj = rdtREV_06.find(obj => obj.cls_code == data[i].review_by_second_or_third_line_flag);
								if (review_by_second_or_third_line_flag_obj) {
									strHtml += '<td>' + review_by_second_or_third_line_flag_obj.cls_code + " - " + review_by_second_or_third_line_flag_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].review_by_second_or_third_line_flag + '</td>';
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
					{ width: 10, targets: 0 },
		            { width: 80, targets: 1 },
		            { width: 100, targets: 2 },
		            { width: 200, targets: 3 },
		            { width: 100, targets: 4 },
		            { width: 40, targets: 6 },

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
			Review = obj;
			//listReview = [];

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt050 = classification.rdt050;
			rdtREV_06 = classification.rdtREV_06;

			
			document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
			document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
			document.getElementById("txt_user_id").innerHTML = obj.user_id;
			document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
			document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

			document.getElementById("txt_data_date").innerHTML = obj.data_date;
			document.getElementById("txt_review_date").innerHTML = obj.review_date;		
			
			var reference_type_obj = rdt050.find(eml => eml.cls_code == obj.reference_type);
			if (reference_type_obj) {				
				document.getElementById("txt_reference_type").innerHTML = reference_type_obj.cls_code + " - " + reference_type_obj.description;
			} else {
				document.getElementById("txt_reference_type").innerHTML = obj.reference_type;
			}				
			
			document.getElementById("txt_reference_id").innerHTML = '<span>'+obj.reference_id+'</span>';
			
			var review_by_second_or_third_line_flag_obj = rdtREV_06.find(eml => eml.cls_code == obj.review_by_second_or_third_line_flag);
			if (review_by_second_or_third_line_flag_obj) {				
				document.getElementById("txt_review_by_second_or_third_line_flag").innerHTML = review_by_second_or_third_line_flag_obj.cls_code + " - " + review_by_second_or_third_line_flag_obj.description;
			} else {
				document.getElementById("txt_review_by_second_or_third_line_flag").innerHTML = obj.review_by_second_or_third_line_flag;
			}			
			/*document.getElementById("txt_market_price_in_baht").innerHTML = '<span>'+obj.market_price_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
			document.getElementById("txt_valuation_price_in_baht").innerHTML = '<span>'+obj.valuation_price_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
			*/									
			$("span").tooltip({container:'body'});
			/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
			document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
			document.getElementById("detail").style.display = 'block';
			document.getElementById("data-title").innerHTML = 'Reference Id : '+ obj.reference_id;
			
	
				var data = {};
				data.reference_id = obj.reference_id;
				data.data_date = obj.data_date;
				data.reference_type = obj.reference_type;
				data.review_date = obj.review_date;
				data.pcs_dte = obj.pcs_dte;
				data.dept_code = obj.dept_code;
				data.freq = obj.freq;
				$.ajax({
					url: '../review/rev/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("Get datail");
						console.log(res);
						Review = res.Review;
						finalReview = res.finalReview;

						if(res.permUpdate == true){
							document.getElementById("btn_editReview").disabled = false;		
							if(res.lockState == true){
								document.getElementById("btn_editReview").disabled = true;
							}else{
								document.getElementById("btn_editReview").disabled = false;
							}	
						}else{							
							document.getElementById("btn_editReview").disabled = true;							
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
			
			var review_date = obj.review_date || '';
			var arr = review_date.split("/");
			if(arr.length >= 3){
				review_date = arr[2] +'-'+arr[1] +'-'+arr[0];
			}
			var reference_type = obj.reference_type || '';
			var reference_id = obj.reference_id || '';
			var review_by_second_or_third_line_flag = obj.review_by_second_or_third_line_flag || '';
			
			data.id = review_date+'|'+reference_type+'|'+reference_id+'|'+review_by_second_or_third_line_flag;
			data.pcs_dte = obj.pcs_dte;
			data.data_entity = "Review";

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
				url: "../review/rev/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"REV");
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