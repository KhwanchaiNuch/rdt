var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str020 = '';
var rdt020 = '';
var listdigitalLoanDisbursementFlow = [];
var rdt = [];
var permRunGraph = [];
var numPage = 1;

var digitalLoanDisbursementFlow = {};
var finaldigitalLoanDisbursementFlow = {}; 

var mmode = '';
var PrgMode = 'MANAGEMENT'; 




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
			$("#loadingModal").modal({ backdrop : "static", keyboard : false, show: true});

			$.ajax({
				url: "/rdt/maintenance/crd/digitalloandisbursementflow/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if(res.permAdd == true){
						document.getElementById("btn_add").disabled = false;
					}else{
						document.getElementById("btn_add").disabled = true;
					}
					strHtml = '<option value="">--Select Option--</option>';
					res.rdt020.forEach(obj020 => {strHtml += '<option value="'+obj020.cls_code+'">'+obj020.cls_code+' - '+obj020.description+'</option>';});
					document.getElementById("search_currency").innerHTML= strHtml;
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
			
			rdt020 = classification.rdt020;
			
	
			numPage = p;
			configData.page = numPage;
			
			configData.data_date = $("#search_data_date").val() || '';
			configData.transaction_id = $("#search_transaction_id").val() || '';
			configData.account_id = $("#search_account_id").val() || '';					
			configData.currency = $("#search_currency").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			
			$.ajax({
				url: '/rdt/maintenance/crd/digitalloandisbursementflow/search',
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
								strHtml += '<td>';
					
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
								strHtml += '<td>' + data[i].transaction_date + '</td>';
								strHtml += '<td>' + data[i].transaction_id + '</td>';
								strHtml += '<td>' + data[i].account_id + '</td>';
								strHtml += '<td>' + data[i].scheduled_repayment_date + '</td>';
								var currency_obj = rdt020.find(obj => obj.cls_code == data[i].currency);
								if (currency_obj) {
									strHtml += '<td>' + currency_obj.cls_code + " - " + currency_obj.description + '</td>';
								} else {
									strHtml += '<td width="150">' + data[i].currency + '</td>';
								}
								strHtml += '<td>' + data[i].transaction_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';													
								strHtml += '<td>' + data[i].dept_code + '</td>';
								strHtml += '</tr>';
							}
							document.getElementById("dataTable").innerHTML = strHtml;
							page.updateTable();
				
					} else {
						page.updateTable();
					}

	
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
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
		view : function(obj){

		
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			rdt020 = classification.rdt020;
		

			var data = {};
			data.data_date = obj.data_date;
			data.transaction_id = obj.transaction_id; 
			data.account_id = obj.account_id; 
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID;
			data.pcs_dte = obj.pcs_dte;
			//console.log("detail data md.js:",data);
			$.ajax({
				url: '/rdt/maintenance/crd/digitalloandisbursementflow/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("Get datail");
					console.log(res);	
					digitalLoanDisbursementFlow = res.digitalLoanDisbursementFlow;
					finaldigitalLoanDisbursementFlow = res.finaldigitalLoanDisbursementFlow;
					console.log(res.digitalLoanDisbursementFlow);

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


					if(res.permUpdate == true){
							
					document.getElementById("btn_edit").disabled = false;
					document.getElementById("txt_cre_dte_tme").innerHTML = digitalLoanDisbursementFlow.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = digitalLoanDisbursementFlow.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = digitalLoanDisbursementFlow.user_id;
					document.getElementById("txt_dept_code").innerHTML = digitalLoanDisbursementFlow.dept_code;
					document.getElementById("txt_sys_id").innerHTML = digitalLoanDisbursementFlow.sys_id;

					document.getElementById("txt_data_date").innerHTML = digitalLoanDisbursementFlow.data_date;
					document.getElementById("txt_transaction_date").innerHTML = digitalLoanDisbursementFlow.transaction_date;
					document.getElementById("txt_transaction_id").innerHTML = digitalLoanDisbursementFlow.transaction_id;
					document.getElementById("txt_account_id").innerHTML = digitalLoanDisbursementFlow.account_id;
					document.getElementById("txt_scheduled_repayment_date").innerHTML = digitalLoanDisbursementFlow.scheduled_repayment_date;
					var currency_obj = rdt020.find(eml => eml.cls_code == digitalLoanDisbursementFlow.currency);
					if (currency_obj) {				
						document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
					} else {
						document.getElementById("txt_currency").innerHTML = digitalLoanDisbursementFlow.currency;
					}
                    //example ? example.toString() : '';
	                //var txt_or_cur01 = digitalLoanDisbursementFlow.transaction_amount_in_original_currency ? digitalLoanDisbursementFlow.transaction_amount_in_original_currency.toString() : '';
	                //var txt_or_cur02 = parseFloat(txt_or_cur01).toFixed(2);
	                //var txt_or_cur03 = txt_or_cur02.replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
					document.getElementById("txt_transaction_amount_in_original_currency").innerHTML = digitalLoanDisbursementFlow.transaction_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
					
					$("span").tooltip({container:'body'});
					document.getElementById("detail").style.display = 'block';
					document.getElementById("data-title").innerHTML = 'Transaction Id : '+ digitalLoanDisbursementFlow.transaction_id;
			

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
			data.id = obj.reference_id;
			data.pcs_dte = obj.pcs_dte;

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
		},
				refreshData : function(){
			var data_date = $("#search_data_date").val() || '';
			
			if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "/rdt/maintenance/crd/digitalloandisbursementflow/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {			
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph,"DLDF");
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
	