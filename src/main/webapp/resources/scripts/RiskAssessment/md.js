var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str050 = '';var str054 = '';
var rdt050 = '';var rdt054 = '';
var permRunGraph = [];
var rdt = [];
var permRunGraph = [];
var numPage = 1;

var riskAssessment = {};
var finalRiskAssessment = {};
var objDetail = null;
var page = function(){
	return {
		init: function(){
			var table = $("#table").DataTable({
				"autoWidth" : true,
				"columnDefs":[{ "width" : "70px","targets" : 0,"className" : 'dt-body-center'}],"pageLength": paginationMax
			});
			
	
		
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationriskdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			page.loadContent();
			
		},
		loadContent : function(){
			$("#loadingModal").modal({ backdrop : "static", keyboard : false, show: true});
			
			$.ajax({
				url: "/rdt/maintenance/crd/riskassessment/getList?ds=",
				type: "GET",
				contentType: 'application/json',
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
					console.log("perm : " , perm);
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
					
					$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
					$('#search_dept_code').select2();
					$('#dept_code').select2();
					$('#datetimesearch_risk_assessment_date').datetimepicker({format: 'DD/MM/YYYY',});
					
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
			document.getElementById("txtSelectRowDelete").innerHTML = "";
		
/*			var data_date = $("#search_data_date").val() || '';
			
			if(data_date == ''){
					$( "#search_data_date" ).addClass("is-invalid");
					toastr.error('Required Data');
					return
				}*/
					
			var reference_id = $("#search_reference_id").val() || '';
			
			$("#loadingModal").modal({ backdrop : "static", keyboard : false, show: true});
			$("#search_date_date").removeClass("is-invalid");
			
			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();
			
			rdt050 = classification.rdt050;
			rdt054 = classification.rdt054;
	
			numPage = p;
			configData.page = numPage;
			
			configData.data_date = $("#search_data_date").val() || '';
			configData.risk_assessment_date = $("#search_risk_assessment_date").val() || '';
			configData.reference_id = $("#search_reference_id").val() || '';				
			configData.dept_code = $("#search_dept_code").val() || '';
			
			$.ajax({
				url: '/rdt/maintenance/crd/riskassessment/search',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
					console.log("Detail : ",res);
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
								strHtml += '<td width="70px">';
					
								strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								if(data[i].permAdd == "true"){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								}else{
									strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

								}
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
								strHtml += '<td>' + data[i].risk_assessment_date + '</td>';
								
							var reference_type_obj = rdt050.find(obj => obj.cls_code == data[i].reference_type);
								if (reference_type_obj) {
									strHtml += '<td>' + reference_type_obj.cls_code + " - " + reference_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].reference_type + '</td>';
								}
								strHtml += '<td>' + data[i].reference_id + '</td>';
							var risk_measurement_type_obj = rdt054.find(obj => obj.cls_code == data[i].risk_measurement);
								if (risk_measurement_type_obj) {
									strHtml += '<td>' + risk_measurement_type_obj.cls_code + " - " + risk_measurement_type_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].risk_measurement + '</td>';
								}										
								strHtml += '<td><span>' + data[i].risk_value.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span></td>';		
								strHtml += '<td><span>' + data[i].model_reference + '</span></td>';										
								//strHtml += '<td align ="right">' + data[i].valuation_price_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
								strHtml += '<td>' + data[i].dept_code + '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTable").innerHTML = strHtml;
							page.updateTable();
				
					} else {
						table.clear().draw();
						table.destroy();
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
				"pageLength": paginationMax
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
		view : function(obj){
			objDetail = obj;
			riskAssessment= {};
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			rdt050 = classification.rdt050;
			rdt054 = classification.rdt054;
	
			var data = {};
			data.reference_id = obj.reference_id;
			data.data_date = obj.data_date;
			data.OBJID = obj.OBJID;
			data.risk_assessment_date = obj.risk_assessment_date;
			data.reference_type = obj.reference_type;
			data.risk_measurement = obj.risk_measurement;
			data.dept_code = obj.dept_code;
			$.ajax({
				url: '/rdt/maintenance/crd/riskassessment/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("Get datail");
					console.log(res);	
					riskAssessment = res.riskAssessment;
					finalRiskAssessment = res.finalRiskAssessment;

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
						
					if(res.permUpdate == true)
					{
						document.getElementById("btn_edit").disabled = false;

					}else{	
						document.getElementById("btn_edit").disabled = true;			
					}
										document.getElementById("txt_cre_dte_tme").innerHTML = riskAssessment.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = riskAssessment.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = riskAssessment.user_id;
					document.getElementById("txt_dept_code").innerHTML = riskAssessment.dept_code;
					document.getElementById("txt_sys_id").innerHTML = riskAssessment.sys_id;

					document.getElementById("txt_data_date").innerHTML = riskAssessment.data_date;
					document.getElementById("txt_risk_assessment_date").innerHTML = riskAssessment.risk_assessment_date;		
					document.getElementById("txt_reference_id").innerHTML = riskAssessment.reference_id;
					document.getElementById("txt_risk_value").innerHTML = riskAssessment.risk_value.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
					document.getElementById("txt_model_reference").innerHTML = riskAssessment.model_reference;
					
					document.getElementById("data-title").innerHTML = 'Reference Id : '+ riskAssessment.reference_id ;
					var reference_type_obj = rdt050.find(eml => eml.cls_code == riskAssessment.reference_type);
					if (reference_type_obj) {				
						document.getElementById("txt_reference_type").innerHTML = reference_type_obj.cls_code + " - " + reference_type_obj.description;
					} else {
						document.getElementById("txt_reference_type").innerHTML = riskAssessment.reference_type;
					}				
					
					var risk_measurement_obj = rdt054.find(eml => eml.cls_code == riskAssessment.risk_measurement);
					if (risk_measurement_obj) {				
						document.getElementById("txt_risk_measurement").innerHTML = risk_measurement_obj.cls_code + " - " + risk_measurement_obj.description;
					} else {
						document.getElementById("txt_risk_measurement").innerHTML = riskAssessment.risk_measurement;
					}			
						/*document.getElementById("txt_market_price_in_baht").innerHTML = '<span>'+obj.market_price_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
						document.getElementById("txt_valuation_price_in_baht").innerHTML = '<span>'+obj.valuation_price_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
						*/									
					$("span").tooltip({container:'body'});
						/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
						document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/
			
						document.getElementById("detail").style.display = 'block';
					
			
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
			data.id = obj.reference_id;
			data.pcs_dte = obj.pcs_dte;

			$.ajax({
				url: '/rdt/maintenance/crd/riskassessment/getById',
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
				url: "/rdt/maintenance/crd/riskassessment/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"RSK");
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});
		},
		
	}
	
}();
jQuery(document).ready(function() {
	page.init();

});
	
console.log("XXXXXXXXXXXXXXXXXXXX md XXXXXXXXXXXXXXXX");
	