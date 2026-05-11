var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str037 = '';var str059 = '';
var rdt037 = {};var rdt059 = {};
//var listInterestReference = [];
var rdt = [];
var permRunGraph = [];
var numPage = 1;

var InterestReference = {};
var finalInterestReference = {};
var InterestIntr = {};


var PrgMode = 'MANAGEMENT';
var objDetail = null;
var page = function(){
	return {
		init: function(){
			var table = $("#table").DataTable({
				"autoWidth" : true,
				"columnDefs":[{ "width" : "70px","targets" : 0,"className" : 'dt-body-center'}],"pageLength": paginationMax
			});

		
	
		
			page.loadContent();
			
		},
		loadContent : function(){
			$("#loadingMoal").modal({ backdrop : "static", keyboard : false, show : true});
			
			$.ajax({
				url: "../crd/interestreference/getList?ds=",
				type: "GET",
				contentType: 'interestReference/json',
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
				
				    rdt037 = classification.rdt037;
					str037 = '<option value="">--Select Option--</option>';
			        rdt037.forEach(obj037 => {str037 += '<option value="'+obj037.cls_code+'">'+obj037.cls_code+' - '+obj037.description+'</option>';});
			        document.getElementById("search_interest_rate_type").innerHTML= str037;
					
					$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
					$('#search_reference_rate_id').text();
					$('#search_interest_rate_type').select2();					
					$('#search_dept_code').select2();	
					$('#search_Frequency').select2();				
										
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);	
					
				}, error : function(xhr, ajaxOptions,thrownError){
					toastr.error(xhr);
					setTimeout(function(){
					$("#loadingModal").modal("hide"); }, 1000);
					}
			
			});
		},
		search : function(p){
			console.log("search");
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
			
			rdt037 = classification.rdt037;
				
			numPage = p;
			configData.page = numPage;
			
			configData.data_date = $("#search_data_date").val() || '';
			configData.reference_rate_id = $("#search_reference_rate_id").val() || '';
			configData.interest_rate_type = $("#search_interest_rate_type").val() || '';							
			configData.dept_code = $("#search_dept_code").val() || '';
			configData.Frequency = $("#search_Frequency").val() || '';
			
			$.ajax({
				url: '/rdt/maintenance/crd/interestreference/search',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'interestReference/json; charset=utf-8',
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
								strHtml += '<td>' + data[i].reference_rate_id + '</td>';									
								var interest_rate_type = data[i].interest_rate_type;
								var interest_rate_type_obj = rdt037.find(eml => eml.cls_code == data[i].interest_rate_type);
								if(interest_rate_type_obj){interest_rate_type = interest_rate_type_obj.cls_code + " - " + interest_rate_type_obj.description;}
								strHtml += '<td>' + interest_rate_type + '</td>';
								strHtml += '<td>' + data[i].interest_rate_type_description + '</td>';																																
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
			//var objReq = obj;
			//InterestReference = obj;
			objDetail = obj;
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt037 = classification.rdt037;
			rdt059 = classification.rdt059;
			
			InterestReference = {};
			finalInterestReference = {};
			InterestIntr = {};	
					
			var data = {};
			data.reference_rate_id = obj.reference_rate_id;
			data.OBJID = obj.OBJID;			
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			
			$.ajax({
					url: '/rdt/maintenance/crd/interestreference/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'interestReference/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail : ",res);
						InterestReference = res.InterestReference;
						finalInterestReference = res.finalInterestReference;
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
					
					rdt037 = classification.rdt037;
					rdt059 = classification.rdt059;
					
					document.getElementById("txt_cre_dte_tme").innerHTML = InterestReference.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = InterestReference.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = InterestReference.user_id;
					document.getElementById("txt_dept_code").innerHTML = InterestReference.dept_code;
					document.getElementById("txt_sys_id").innerHTML = InterestReference.sys_id;
					
					//document.getElementById("data-title").innerHTML = 'Reference Rate ID : '+ InterestReference.reference_rate_id ;/*+' ' + obj.real_group_name;*/ 
		
					document.getElementById("txt_data_date").innerHTML = InterestReference.data_date;
					document.getElementById("txt_reference_rate_id").innerHTML = InterestReference.reference_rate_id;
					
					var interest_rate_type_obj = rdt037.find(eml => eml.cls_code == InterestReference.interest_rate_type);
						if (interest_rate_type_obj) {
							document.getElementById("txt_interest_rate_type").innerHTML = interest_rate_type_obj.cls_code + " - " + interest_rate_type_obj.description;
						} else {
							document.getElementById("txt_interest_rate_type").innerHTML = InterestReference.interest_rate_type;
						}	
											
					document.getElementById("txt_interest_rate_type_description").innerHTML = InterestReference.interest_rate_type_description;
					document.getElementById("txt_tenor_of_reference_rate").innerHTML = InterestReference.tenor_of_reference_rate;			

					var tenor_of_reference_rate_term_unit_obj = rdt059.find(eml => eml.cls_code == InterestReference.tenor_of_reference_rate_term_unit);
						if (tenor_of_reference_rate_term_unit_obj) {
							document.getElementById("txt_tenor_of_reference_rate_term_unit").innerHTML = tenor_of_reference_rate_term_unit_obj.cls_code + " - " + tenor_of_reference_rate_term_unit_obj.description;
						} else {
							document.getElementById("txt_tenor_of_reference_rate_term_unit").innerHTML = InterestReference.tenor_of_reference_rate_term_unit;
						}	
						
						var freq = 'Daily';
						if(InterestReference.freq == 'M'){
							freq = 'Monthly';
						}
						document.getElementById("txt_freq").innerHTML = freq;

								
					$("span").tooltip({container:'body'});
						/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
						document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
						document.getElementById("detail").style.display = 'block';
						document.getElementById("data-title").innerHTML = 'Reference Rate Id : '+ InterestReference.reference_rate_id;
					
					
					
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