var configData = {};
var validator;
var mode = 'add';
var classification = {};
var str042 = '';var str060 = '';var str020 = '';var str032 = '';var str015 = '';var str051 = '';var str038 = '';
var str030 = '';var str057 = '';var str037 = '';var str041 = '';var str053 = '';var str009 = '';var str031 = '';

var rdt042 = {};var rdt060 = {};var rdt020 = {};var rdt032 = {};var rdt015 = {};var rdt051 = {};var rdt038 = {};
var rdt030 = {};var rdt057 = {};var rdt037 = {};var rdt041 = {};var rdt053 = {};var rdt009 = {};var rdt031 = {};

var rdt006 = {};var rdt007 = {};var rdt019 = {};
var permRunGraph = [];
var numPage = 1;


var ostdDaily = {};

//var listRelatedLoanorInvestment = [];
//var listBOTReferenceDocument = [];
//var listRelatedDepositAccount = [];
var finalOutstaningDaily = {};
var mmode = '';
var PrgMode = 'MANAGEMENT'; 
var objDetail = null;
var page = function() {
	

	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});
			
		
			page.loadContent();

		},loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
	
			$.ajax({
				url: "../crd/outstandingdaily/getList?ds=",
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

				    rdt020= classification.rdt020
					str020= '<option value="">--Select Option--</option>';
			        rdt020.forEach(obj020 => {str020 += '<option value="'+obj020.cls_code+'">'+obj020.cls_code+' - '+obj020.description+'</option>';});
			        document.getElementById("search_currency").innerHTML= str020;
					
			        $("#search_currency").val('').change();


					
					$('#datetimesearch_data_date').datetimepicker({format: 'DD/MM/YYYY',});
					$('#search_account_id').text(); 
					$("#search_currency").select2();
					$('#search_dept_code').select2();
					$('#dept_code').select2();
			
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

			 
			rdt020 = classification.rdt020;

			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || ''; 
			//configData.transaction_id = $("#search_transaction_id").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			configData.currency = $("#search_currency").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			

			$.ajax({
				url: '/rdt/maintenance/crd/outstandingdaily/search',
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
							var obj = JSON.stringify(data[i]);
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td>';
					
								strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								if(data[i].permAdd == "true"){
									//strHtml += "<div class='status circle circle-copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								}else{
									//strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
        							strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
								}
							
								var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								
								
								strHtml += '</td>';
								strHtml += '<td>' + data[i].data_date + '</td>';
								strHtml += '<td>' + data[i].account_id + '</td>'; 
								var currency = data[i].currency;
								var currency_obj = rdt020.find(eml => eml.cls_code == data[i].currency);
								if(currency_obj){currency = currency_obj.cls_code + " - " + currency_obj.description;}
								strHtml += '<td>' + currency + '</td>';
								strHtml += '<td style="text-align: right;">' + toCurrency(data[i].outstanding_amount_in_original_currency) + '</td>';
								strHtml += '<td>' + data[i].counterparty_name + '</td>';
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
				"columnDefs" : [
					{ width: 70, targets: 0 },
		            { width: 70, targets: 1 } 
		        ],"pageLength": paginationMax
		        //"order": [[ 1, "desc" ] ]
			});
			$(document).ready(function(){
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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			 
			rdt020 = classification.rdt020;
			  

			ostdDaily = {};
 
			
			var data = {};
			data.account_id = obj.account_id;
			data.currency  = obj.currency
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID; 
			
			$.ajax({
					url: '/rdt/maintenance/crd/outstandingdaily/detail',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("detail : ",res);
						ostdDaily = res.ostdDaily;
					    finalOutstaningDaily = res.finalOutstaningDaily;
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
						
						
						document.getElementById("txt_cre_dte_tme").innerHTML = ostdDaily.cre_dte_tme;
						document.getElementById("txt_upd_dte_tme").innerHTML = ostdDaily.upd_dte_tme;
						document.getElementById("txt_user_id").innerHTML = ostdDaily.user_id;
						document.getElementById("txt_dept_code").innerHTML = ostdDaily.dept_code;
						document.getElementById("txt_sys_id").innerHTML = ostdDaily.sys_id;
						
						document.getElementById("data-title").innerHTML = 'Account ID : '+ ostdDaily.account_id +' ' + objDetail.counterparty_name;

						document.getElementById("txt_data_date").innerHTML = ostdDaily.data_date; 
						document.getElementById("txt_account_id").innerHTML = ostdDaily.account_id;
						var currency_obj = rdt020.find(eml => eml.cls_code == ostdDaily.currency);
						if (currency_obj) {
							document.getElementById("txt_currency").innerHTML = currency_obj.cls_code + " - " + currency_obj.description;
						} else {
							document.getElementById("txt_currency").innerHTML = ostdDaily.currency;
						}
						document.getElementById("txt_outstanding_amount_in_original_currency").innerHTML = '<span>'+ostdDaily.outstanding_amount_in_original_currency.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")+'</span>';
            			  
						  

						
						document.getElementById("detail").style.display = 'block';
						
						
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