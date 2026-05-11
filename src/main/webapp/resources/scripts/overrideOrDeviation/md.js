var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str045 = '';var rdt045 = {};
var rdt = [];
var permRunGraph = [];
var numPage = 1;

var OverrideOrDeviation = {};
var finalOverrideOrDeviation = {};

var PrgMode = 'MANAGEMENT';
var objDetail = null;
var page = function(){
	return {
		init: function(){
			var table = $("#table").DataTable({
				"autoWidth" : true,
				"columnDefs":[{ "width" : "70px","targets" : 0,"className" : 'dt-body-center'}],"pageLength": paginationMax
			});
			table.clear().draw();
			table.destroy();
		
	
			
			page.loadContent();
			
		},
		loadContent : function(){
			$("#loadingMoal").modal({ backdrop : "static", keyboard : false, show : true});
			
			$.ajax({
				url: "../crd/overrideordeviation/getList?ds=",
				type: "GET",
				contentType: 'overrideordeviation/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log("Detail : ",res);
					
					if(res.permAdd == true){
						document.getElementById("btn_add").disabled = false;
					}else{
						document.getElementById("btn_add").disabled = true;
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
				
				    rdt045 = classification.rdt045;

					str045 = '<option value="">--Select Option--</option>';
			        rdt045.forEach(obj045 => {str045 += '<option value="'+obj045.cls_code+'">'+obj045.cls_code+' - '+obj045.description+'</option>';});
			        document.getElementById("search_override_and_deviation_type").innerHTML= str045;
					
					$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
					$('#search_credit_line_id').text();
					$('#search_override_and_deviation_type').select2();					
					$('#search_dept_code').select2();	
										
										
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);	
					
				}, error : function(xhr, ajaxOptions,thrownError){
					toastr.error(xhr);
					setTimeout(function(){
					$("#loadingModal").modal("hide"); }, 1000);
					}
			
			});
		},
		search : function(p){
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = '';
			
			//var data_date = $("#search_data_date").val() || '';
			
				/*if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
					toastr.error('Required Data');
				return
				}*/
					
			//var product_program_id = $("#search_product_program_id").val() || '';
			
			$("#loadingModal").modal({ backdrop : "static", keyboard : false, show: true});
			$("#search_date_date").removeClass("is-invalid");
			
			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();
			
			rdt045 = classification.rdt045;
				
			numPage = p;
			configData.page = numPage;
			
			configData.data_date = $("#search_data_date").val() || '';
			configData.credit_line_id = $("#search_credit_line_id").val() || '';
			configData.override_and_deviation_type = $("#search_override_and_deviation_type").val() || '';							
			configData.dept_code = $("#search_dept_code").val() || '';
			
			$.ajax({
				url: '/rdt/maintenance/crd/overrideordeviation/search',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'overrideordeviation/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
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
							var obj = JSON.stringify(data[i]);
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
					
								strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								if(data[i].permAdd == "true"){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								}else{
									strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
								}
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
								strHtml += '<td>' + data[i].credit_line_id + '</td>';									
								var override_and_deviation_type = data[i].override_and_deviation_type;
								var override_and_deviation_type_obj = rdt045.find(eml => eml.cls_code == data[i].override_and_deviation_type);
								if(override_and_deviation_type_obj){override_and_deviation_type = override_and_deviation_type_obj.cls_code + " - " + override_and_deviation_type_obj.description;}
								strHtml += '<td>' + override_and_deviation_type + '</td>';
								strHtml += '<td>' + data[i].reason + '</td>';																																
								strHtml += '<td>' + data[i].dept_code + '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTable").innerHTML = strHtml;
							page.updateTable();
				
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
				"order": [[ 1, "desc" ]],
				"columnDefs" : [
					{ width: 40, targets: 0 },
		            { width: 70, targets: 1 }
		        ],"pageLength": paginationMax
			});
			$(document).ready(function () {
				$("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});
			});
			setTimeout(function() { 
				$("#loadingModal").modal("hide"); 
				if(mode == "edit"){
					page.view(objDetail);
				}
			}, 1000);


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
			objDetail = obj;
			//InterestReference = obj;
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt037 = classification.rdt037;
			rdt059 = classification.rdt059;
			
			OverrideOrDeviation = {};
			finalOverrideOrDeviation = {};
					
			var data = {};
			data.credit_line_id = obj.credit_line_id;
			data.OBJID = obj.OBJID;			
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			
			$.ajax({
					url: '/rdt/maintenance/crd/overrideordeviation/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'overrideordeviation/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail : ",res);
						OverrideOrDeviation = res.OverrideOrDeviation;
						finalOverrideOrDeviation = res.finalOverrideOrDeviation;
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
						
						if(res.permUpdate == true){							
							document.getElementById("btn_edit").disabled = false;					
						}else{						
							document.getElementById("btn_edit").disabled = true;
						}						
					
					rdt045 = classification.rdt045;
					
					document.getElementById("txt_cre_dte_tme").innerHTML = OverrideOrDeviation.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = OverrideOrDeviation.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = OverrideOrDeviation.user_id;
					document.getElementById("txt_dept_code").innerHTML = OverrideOrDeviation.dept_code;
					document.getElementById("txt_sys_id").innerHTML = OverrideOrDeviation.sys_id;
					
					//document.getElementById("data-title").innerHTML = 'Reference Rate ID : '+ InterestReference.reference_rate_id ;/*+' ' + obj.real_group_name;*/ 
		
					document.getElementById("txt_data_date").innerHTML = OverrideOrDeviation.data_date;
					document.getElementById("txt_credit_line_id").innerHTML = OverrideOrDeviation.credit_line_id;
					
					var override_and_deviation_type_obj = rdt045.find(eml => eml.cls_code == OverrideOrDeviation.override_and_deviation_type);
						if (override_and_deviation_type_obj) {
							document.getElementById("txt_override_and_deviation_type").innerHTML = override_and_deviation_type_obj.cls_code + " - " + override_and_deviation_type_obj.description;
						} else {
							document.getElementById("txt_override_and_deviation_type").innerHTML = OverrideOrDeviation.override_and_deviation_type;
						}	
											
					document.getElementById("txt_reason").innerHTML = OverrideOrDeviation.reason;
					document.getElementById("txt_reason_code").innerHTML = OverrideOrDeviation.reason_code;			
								
					$("span").tooltip({container:'body'});
						/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
						document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
						document.getElementById("detail").style.display = 'block';
						document.getElementById("data-title").innerHTML = 'Credit Line Id : '+ OverrideOrDeviation.credit_line_id;
					
					
					
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					}
				});
			


			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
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
		

	};

}();
jQuery(document).ready(function() {
	page.init();

});