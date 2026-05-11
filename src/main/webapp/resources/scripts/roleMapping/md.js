var configData = {};
var validator;
var mode = 'add';
var classification = {};
var rdt = [];
var permRunGraph = [];
var numPage = 1;
var roleMapping = {};
var roleMappingList = [];
var page = function(){
	return {
		init: function(){
			var table = $("#table").DataTable({
				"autoWidth" : true,
				"columnDefs":[{ "width" : "70px","targets" : 0,"className" : 'dt-body-center'}],"pageLength": paginationMax
			});
			$('#datetimesearch_eff_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#datetimesearch_end_date').datetimepicker({ format: 'DD/MM/YYYY', });
			
			table.clear().draw();
			table.destroy();	
					
			page.loadContent();
			
		},
		loadContent : function(){
			$("#loadingModal").modal({ backdrop : "static", keyboard : false, show: true});
			
			$.ajax({
				url: "/rdt/utilities/rolemapping/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					document.getElementById("btn_add")
					roleMappingList = res.roleMappingList;
					//classification = res;
					//permRunGraph = res.permRunGraph;
					//console.log("Detail : ",res);
					/*if(res.permAdd == true){
						document.getElementById("btn_add").disabled = false;
					}else{
						document.getElementById("btn_add").disabled = true;
					}*/
					var strSeleteAf1RoleName = '';
					for(var i = 0;i < roleMappingList.length ; i++){
							var data = roleMappingList[i];
							strSeleteAf1RoleName += '<li><input class="af1RoleName" type="checkbox" name="af1RoleName[]" value="'+data.ROLE_ID+'"/> '+data.ROLE_ID+'</li>';
					}
					document.getElementById("seleteAf1RoleName").innerHTML = strSeleteAf1RoleName;
					
					/*var perm = res.perm;
					console.log("perm : " , perm);
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="'+permArray[i]+'">'+permArray[i]+'</option>';
					}
					document.getElementById("search_dept_code").innerHTML = strHtml;*/
					strHtml = '';
					/*var permGrp = res.permGrp;
					if(permGrp != '' && permGrp != null){
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {
							strHtml += '<option value="'+permGrpArray[i]+'">'+permGrpArray[i]+'</option>';
						}
					}
					document.getElementById("dept_code").innerHTML = strHtml;*/
					
					
					$('#search_eff_date').datetimepicker({format: 'DD/MM/YYYY',});					
					/*$('#search_dept_code').select2();
					$('#dept_code').select2();*/
					var checkList = document.getElementById('list1');
					checkList.getElementsByClassName('anchor')[0].onclick = function(evt) {
					  if (checkList.classList.contains('visible'))
					    checkList.classList.remove('visible');
					  else
					    checkList.classList.add('visible');
					}
					setTimeout(function() { 
						$("#loadingModal").modal("hide"); }, 1000);	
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
			
			$("#loadingModal").modal({ backdrop : "static", keyboard : false, show: true});
			$("#search_eff_date").removeClass("is-invalid");
			
			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();
	
			numPage = p;
			configData.page = numPage;
			
			
			configData.eff_date = $("#search_eff_date").val() || '';
			configData.role_user = $("#search_role_user").val() || '';	
			//configData.dept_code = $("#search_dept_code").val() || '';			
			
			$.ajax({
				url: '/rdt/utilities/rolemapping/search',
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
					console.log("DATA : "+data);
					if (data.length > 0) {
						
						
						for (var i = 0; i < data.length; i++) {
							var obj = JSON.stringify(data[i]);
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
								strHtml += '<td width="70px">';
					
								strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
								strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";

								/*if(data[i].permAdd == ""){
									strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								}*/
								//else{
									//strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";

								//}
							
								/*var stateDes = "Created";
								if(data[i].state == 'c'){stateDes = "Updated"}
								strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="'+stateDes +' : '+data[i].text+'"><span >' + data[i].state + '</span></div>';
								*/
								strHtml += '</td>';
								strHtml += '<td>' + data[i].role_user + '</td>';
								strHtml += '<td>' + data[i].eff_date + '</td>';
								strHtml += '<td>' + data[i].end_date + '</td>';
/*								strHtml += '<td>' + data[i].af1_role_name + '</td>';
*/								
strHtml += '<td>';
var roles = data[i].af1_role_name.split(','); // แยกค่าต่างๆ ด้วยเครื่องหมายจุลภาค

for (var j = 0; j < roles.length; j++) {
    // ถ้าจำนวนของค่าเต็มที่ 10 ให้ขึ้นบรรทัดใหม่
    if (j > 0 && j % 5 === 0) {
        strHtml += '<br>'; // ขึ้นบรรทัดใหม่
    }
    if(j == roles.length -1){
		    strHtml += roles[j] ;

	} else{
		strHtml += roles[j] + ',';
	}
}

strHtml += '</td>';
strHtml += '<td>' + data[i].remark + '</td>';
							
								/*var legal_operation_status_obj = rdt039.find(obj => obj.cls_code == data[i].legal_operation_status);
								if (legal_operation_status_obj) {
									strHtml += '<td>' + legal_operation_status_obj.cls_code + " - " + legal_operation_status_obj.description + '</td>';
								} else {
									strHtml += '<td>' + data[i].legal_operation_status + '</td>';
								}*/
																									
								//strHtml += '<td align ="right">' + data[i].valuation_price_in_baht.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
								//strHtml += '<td>' + data[i].dept_code + '</td>';
								strHtml += '</tr>';
							}
							
							document.getElementById("dataTable").innerHTML = strHtml;
							page.updateTable();
							//setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);	
				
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
				"pageLength": paginationMax
			});
				$(document).ready(function () {
			    $("div").tooltip({container:'body'});
				$("span").tooltip({container:'body'});

			});
			setTimeout(function() { 
				$("#loadingModal").modal("hide"); 
				console.log("mmode 2: ",mmode);
				
				if (mmode == "edit") {
					page.view(roleMapping);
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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

		
			//rdt004 = classification.rdt004;
			
			roleMapping = {};
			
						
			var data = {};
			data.OBJID = obj.OBJID;	
			data.role_user = obj.role_user;
			data.eff_date = obj.eff_date;
			//data.end_date = obj.end_date;
			//data.af1_role_name = obj.af1_role_name;
			
			console.log("DATA :" ,data);
			$.ajax({
				url: '/rdt/utilities/rolemapping/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("Get datail");
					console.log(res);	
					roleMapping = res.roleMapping;
						/*################history#####################*/
					var history = res.history;
					var strHtml = '';

					if (history.length > 0) {
						history.forEach(element => {
							var obj = JSON.stringify(element);
							strHtml += "<li class='nav-item'><a  class='av-link' onclick='pageHistory.showHistory(" + obj + ");'> <i class='nav-link-icon lnr-inbox'></i><span>&nbsp;version " + element.value + "</span></a></li>";
						});
						document.getElementById("listHistory").innerHTML = strHtml;
						document.getElementById("btn_history").disabled = false;
					} else {
						document.getElementById("listHistory").innerHTML = "";
						document.getElementById("btn_history").disabled = true;
					}

					
					document.getElementById("btn_edit")
					
					/*if(res.permUpdate == true)
					{
						document.getElementById("btn_edit").disabled = false;

					}else{	
						document.getElementById("btn_edit").disabled = true;			
					}*/
					
					/*document.getElementById("txt_cre_dte_tme").innerHTML = '';
					document.getElementById("txt_upd_dte_tme").innerHTML = '';
					document.getElementById("txt_user_id").innerHTML = '';
					document.getElementById("txt_dept_code").innerHTML = '';
					document.getElementById("txt_sys_id").innerHTML = '';*/
					
					document.getElementById("data-title").innerHTML = 'Role User : '+ roleMapping.role_user ;
					
					document.getElementById("txt_role_user").innerHTML = roleMapping.role_user;	
					document.getElementById("txt_eff_date").innerHTML = roleMapping.eff_date;	
					document.getElementById("txt_end_date").innerHTML = roleMapping.end_date;
					document.getElementById("txt_af1_role_name").innerHTML = roleMapping.af1_role_name;
					document.getElementById("txt_remark").innerHTML = roleMapping.remark;
				
					/*var legal_operation_status_obj = rdt039.find(eml => eml.cls_code == legalOperation.legal_operation_status);
					console.log(legal_operation_status_obj);
					if (legal_operation_status_obj) {				
						document.getElementById("txt_legal_operation_status").innerHTML = legal_operation_status_obj.cls_code + " - " + legal_operation_status_obj.description;
					} else {
						document.getElementById("txt_legal_operation_status").innerHTML = legalOperation.legal_operation_status;
					}*/				
					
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
	/*	showValidationModal: function(obj) {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById("dataTableValidation").innerHTML = "";
			//$("#validationModal").modal({backdrop: "static", keyboard: false, show: true });
			var data = {};
			data.id = obj.account_id;
			data.pcs_dte = obj.pcs_dte;

			$.ajax({
				url: '/rdt/maintenance/crd/legaloperation/getById',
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

		},*/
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
		/*refreshData : function(){
			var data_date = $("#search_data_date").val() || '';
			
			if(data_date == ''){
				$( "#search_data_date" ).addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "/rdt/maintenance/crd/legaloperation/getList?ds=",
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
		},*/
		
	}
	
}();
jQuery(document).ready(function() {
	page.init();

});
	
console.log("XXXXXXXXXXXXXXXXXXXX md XXXXXXXXXXXXXXXX");
	