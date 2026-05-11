var management = function(){
	return {
		getList: function() {
			$.ajax({
				url: "/rdt/maintenance/crd/aggregatedflow/getList?ds" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ',res);

					classification = res;
					rdt042 = classification.rdt042;
						
					str042 = '<option value="">--Select Option--</option>';
					rdt042.forEach(obj042 => {str042 += '<option value="'+obj042.cls_code+'">'+obj042.cls_code+' - '+obj042.description+'</option>';});
					document.getElementById("movement_type").innerHTML= str042; $('#movement_type').select2();

					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add : function(mode){
			aggregatedFlow = {};
			finalAggregatedFlow = {};
			configData = {};
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ",mode);				
						
			document.getElementById("modaltitle").innerHTML = 'Add New Aggregated Flow';		
			//console.log('classification : ',classification);
						
			rdt042 = classification.rdt042;
						
			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj042 => {str042 += '<option value="'+obj042.cls_code+'">'+obj042.cls_code+' - '+obj042.description+'</option>';});
			document.getElementById("movement_type").innerHTML= str042; $('#movement_type').select2();
		
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid");
			$("#movement_type").val('').change();
			$("#movement_amount_in_baht").val(''); $( "#movement_amount_in_baht" ).removeClass("is-invalid");

			/*if(mode){
				document.getElementById("modaltitle").innerHTML = 'Add New Aggregated Flow';	
				$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			}*/
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		
		},
			edit : function(m){
			configData = {};
            configData.mode = "edit"
            mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Aggregated Flow';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Aggregated Flow';
			}				
				
			/*if(mode != 'copy'){
			document.getElementById("modaltitle").innerHTML = 'Edit Aggregated Flow';
			}
			else{
			document.getElementById("modaltitle").innerHTML = 'Copy Aggregated Flow';	
			}*/
			rdt042 = classification.rdt042;
			console.log("rdt042 : ",rdt042);
					
			str042 = '<option value="">--Select Option--</option>';
			rdt042.forEach(obj042 => {str042 += '<option value="'+obj042.cls_code+'">'+obj042.cls_code+' - '+obj042.description+'</option>';});
			document.getElementById("movement_type").innerHTML = str042;  $('#movement_type').select2();
			
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#account_id").val(''); $( "#account_id" ).removeClass("is-invalid");
			$("#movement_type").val('').change();
			$("#movement_amount_in_baht").val(''); $( "#movement_amount_in_baht" ).removeClass("is-invalid");
		
		
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(aggregatedFlow);
			console.log("data : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/aggregatedflow/detail',
				type: "POST",
				data: data, // look data
				contentType : 'aggregatedflow/json; charset=utf-8',
				dataType: "json",	
				crossDomain: true,
				success: function(res){					
					console.log("res : ",res);
					aggregatedFlow = res.aggregatedFlow;
					finalAggregatedFlow = res.finalAggregatedFlow;

					$("#data_date").val(aggregatedFlow.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#account_id").val(aggregatedFlow.account_id); $( "#account_id" ).removeClass("is-invalid");
					$("#movement_type").val(aggregatedFlow.movement_type).change();
					$("#movement_amount_in_baht").val(aggregatedFlow.movement_amount_in_baht); $( "#movement_amount_in_baht" ).removeClass("is-invalid");					
					$("#dept_code").val(aggregatedFlow.dept_code);

					if(mode == 'copy'){ 
						delete aggregatedFlow['OBJID'];
						delete aggregatedFlow['GRPHID'];
					}
										
					/*if(mode != 'copy'){
						aggregatedFlow = res.aggregatedFlow;
						
					}else {
						delete aggregatedFlow['OBJID'];
					}*/
				}, 
				error : function(xhr, ajaxOption, throwError){
					toastr.error("Get Data Error");
				}
			});
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			aggregatedFlow = obj;
			delete aggregatedFlow["GRPHID"];	
			management.edit('copy');
		},
		submit : function(){
			//configData = {};
			configData.mode = mode; 
			configData.data = {}
			configData.data = aggregatedFlow;
			
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.account_id = $("#account_id").val() || '';
			configData.data.movement_type = $("#movement_type").val() || '';
			configData.data.movement_amount_in_baht = $("#movement_amount_in_baht").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalAggregatedFlow = finalAggregatedFlow;		

 			console.log("submit aggregatedFlow : ",aggregatedFlow);
			console.log("submit configData :",configData);
			console.log("submitmode :",configData.mode);	
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.account_id == ''){$( "#account_id" ).addClass("is-invalid"); }else{$( "#account_id" ).removeClass("is-invalid");}
			if(configData.data.movement_amount_in_baht == ''){$( "#movement_amount_in_baht" ).addClass("is-invalid"); }else{$( "#movement_amount_in_baht" ).removeClass("is-invalid");}			
			if(configData.data.movement_type == ''){
				$( "#form-group_movement_type .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_movement_type .select2-selection--single" ).removeClass("is-invalid");
			}
		
			//var search_data_date = $("#search_data_date").val()
			
			if(configData.data.data_date != ''   
			&& configData.data.movement_type != '' 
			&& configData.data.account_id != '' 
			&& configData.data.movement_amount_in_baht != '' 
			){
				console.log("Config Data : ",configData);
			$.ajax({
					url: '/rdt/maintenance/crd/aggregatedflow/processing',
					type: "POST",
					data: JSON.stringify(configData),
					contentType: 'aggregatedflow/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res){
						console.log("Detail : ",res);
						if(res.status == "SUCCESS"){
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							page.search(numPage);							
						}else{
							toastr.error('Failed added data ! ' + res.msg);
						}
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
			}
		},
		selectRowDelete : function(){
			var type = [];
			$("input[name='selectRow']:checked").each(function (i) {
                type[i] = $(this).val();
            });

			if(type.length > 0){
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;"+type.length+"&nbsp; Rows"; 
			}else{
				document.getElementById("txtSelectRowDelete").innerHTML = ""; 
			}
		},
		remove : function(){
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });
			console.log(selectRemove);
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
			document.getElementById('modal_delete_data').innerHTML=''+selectRemove.length;
		
		},
		confirmRemove : function(){
			$("#modal-delete").modal("hide");
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/aggregatedflow/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success(res.msg);
							$("#loadingModal").modal("hide");
						}, 500);
						document.getElementById("txtSelectRowDelete").innerHTML = ""; 
						page.search(numPage);
					}else{
						setTimeout(function() {
							toastr.error(res.msg);
							$("#loadingModal").modal("hide");
						}, 500);
				
						
					}
			
				}, error: function(xhr, ajaxOptions, thrownError) {					
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						$("#loadingModal").modal("hide");
					}, 500)
				
				}
			});
		},
		selectCreditAccount: function (id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_entity").val('');
			$("#search_select_CreditAccount").val('');
			document.getElementById("dataTableCreditAccount").innerHTML= '';
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		
			
			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
		
		},
		searchCreditAccount : function () {
			console.log('searchCreditAccount');
			
			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';
			var data_date = $("#data_date").val() || '';
			if(search_select_CreditAccount != ''){
				document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditAccount").disabled = true;
				
				configData = {};
				configData.data = search_select_CreditAccount;
				configData.data_date = data_date;
				var table = $('#tableCreditAccount').DataTable();
				document.getElementById("dataTableCreditAccount").innerHTML = '';
				table.clear().draw();
				table.destroy();
			
				$.ajax({
					url: '/rdt/credit/creditaccount/getdatalist',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {	
						console.log(res);
						var option = res.data;
						var strHtml = '';
						option.forEach(option => {
							option.id = objSelected.id;
							var obj = JSON.stringify(option);
							strHtml += "<tr ondblclick='management.selectRoleCreditAccount(" + obj + ")'>";
							strHtml += '<td>'+option.account_id+'</td>';
							strHtml += '<td>'+option.entity_id+'</td>';
							strHtml += '<td>'+option.original_contract_number+'</td>';
							strHtml += '</tr>'
						});
						document.getElementById("dataTableCreditAccount").innerHTML= strHtml;
						
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditAccount").innerHTML= '';
						setTimeout(function() { management.updateTableCreditAccount(); }, 300);
						toastr.error("Search Data Error");
					}
				});
				
				
			}
			
		},
		selectRoleCreditAccount : function (obj) {
			document.getElementById(obj.id).value = obj.account_id;

			setTimeout(function() { $("#modalCreditAccount").modal("hide"); }, 100);	
		},
		
		
		updateTableCreditAccount: function() {		
			$("#tableCreditAccount").DataTable();	
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;	
		},	
		
	}
	
}();
jQuery(document).ready(function() {


});