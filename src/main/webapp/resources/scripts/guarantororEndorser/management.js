var selectRemove = [];
var management = function() {
	

	return {
		getList: function() {
			$.ajax({
				url: "../crd/guarantororendorser/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ',res);

					classification = res;
					rdtGE_06 = classification.rdtGE_06;
					
					strGE_06 = '<option value="">--Select Option--</option>';
					rdtGE_06.forEach(obj => {strGE_06 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
					 					 
					document.getElementById("tcg_scheme_flag").innerHTML= strGE_06; $('#tcg_scheme_flag').select2();

					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add: function() {
			
			guarantororEndorser = {};
			finalguarantororEndorser = {}; 
			//configData = {};
			configData.mode = "add"
			mode = 'add';
			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];
			
			//document.getElementById("dataTableEditRelatedLoanorInvestment").innerHTML = '';
			//document.getElementById("dataTableEditBOTReferenceDocument").innerHTML = '';
			//document.getElementById("dataTableEditRelatedDepositAccount").innerHTML = '';
			
			document.getElementById("modaltitle").innerHTML = 'Add New Guarantor or Endorser';
			
			
			//$("#dataTableAddRelatedLoanorInvestment").css("display", "none");
			//$("#dataTableAddBOTReferenceDocument").css("display", "none");
			//$("#dataTableAddRelatedDepositAccount").css("display", "none");

			rdtGE_06 = classification.rdtGE_06;

			//rdt006 = classification.rdt006;
			//rdt007 = classification.rdt007;
			//rdt019 = classification.rdt019;
			//rdt020 = classification.rdt020;
			//rdt042 = classification.rdt042;
			 

			strGE_06 = '<option value="">--Select Option--</option>';
			rdtGE_06.forEach(obj => {strGE_06 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			 
			 
			document.getElementById("tcg_scheme_flag").innerHTML= strGE_06; $('#tcg_scheme_flag').select2();
			 
			 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
            $("#guarantor_or_endorser_group_id").val(''); $( "#guarantor_or_endorser_group_id" ).removeClass("is-invalid");
			$("#guarantor_or_endorser_name").val('');
			$("#counterparty_id").val('');
			$("#tcg_scheme_flag").val('').change(); $("#tcg_scheme_flag").removeClass("is-invalid");
  
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			configData = {};
            configData.mode = "edit"
            mode = m; 
			document.getElementById("modaltitle").innerHTML = 'Edit Guarantor or Endorser';
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Guarantor or Endorser';
			}
			
			rdtGE_06 = classification.rdtGE_06;


			strGE_06 = '<option value="">--Select Option--</option>';
			rdtGE_06.forEach(obj => {strGE_06 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			  
			document.getElementById("tcg_scheme_flag").innerHTML= strGE_06; $('#tcg_scheme_flag').select2();	
 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});

			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
            $("#guarantor_or_endorser_group_id").val(''); $( "#guarantor_or_endorser_group_id" ).removeClass("is-invalid");
			$("#guarantor_or_endorser_name").val('');
			$("#counterparty_id").val('');
			$("#tcg_scheme_flag").val('').change(); $("#tcg_scheme_flag").removeClass("is-invalid");
 
			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(guarantororEndorser);
			console.log("data : ",data);
			
			$("#data_date").val(guarantororEndorser.data_date); $( "#data_date" ).removeClass("is-invalid"); 
            		$("#guarantor_or_endorser_group_id").val(guarantororEndorser.guarantor_or_endorser_group_id); $( "#guarantor_or_endorser_group_id" ).removeClass("is-invalid");
            		$("#guarantor_or_endorser_name").val(guarantororEndorser.guarantor_or_endorser_name);
            		$("#counterparty_id").val(guarantororEndorser.counterparty_id); 
					$("#tcg_scheme_flag").val(guarantororEndorser.tcg_scheme_flag).change(); 
					$("#dept_code").val(guarantororEndorser.dept_code); 
					if(mode == 'copy'){ 
						delete guarantororEndorser['OBJID'];
						delete guarantororEndorser['GRPHID'];
						}
			/*$.ajax({
				url: '/rdt/maintenance/crd/guarantororendorser/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
					guarantororEndorser = res.guarantororEndorser;
					finalguarantororEndorser = res.finalguarantororEndorser;
					
					$("#data_date").val(guarantororEndorser.data_date); $( "#data_date" ).removeClass("is-invalid"); 
            		$("#guarantor_or_endorser_group_id").val(guarantororEndorser.guarantor_or_endorser_group_id); $( "#guarantor_or_endorser_group_id" ).removeClass("is-invalid");
            		$("#guarantor_or_endorser_name").val(guarantororEndorser.guarantor_or_endorser_name);
            		$("#counterparty_id").val(guarantororEndorser.counterparty_id); 
					$("#tcg_scheme_flag").val(guarantororEndorser.tcg_scheme_flag).change(); 
					$("#dept_code").val(guarantororEndorser.dept_code); 
					if(mode == 'copy'){ 
						delete guarantororEndorser['OBJID'];
						delete guarantororEndorser['GRPHID'];
					}
	
			
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});*/
			
			
			
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			guarantororEndorser = obj;
			delete guarantororEndorser["GRPHID"];
			//listRelatedLoanorInvestment = [];
			//listBOTReferenceDocument = [];
			//listRelatedDepositAccount = [];
				
			management.edit('copy');
			
		},
		submit: function () {
			configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = guarantororEndorser;
			configData.data.data_date = $("#data_date").val() || ''; 
			configData.data.guarantor_or_endorser_group_id = $("#guarantor_or_endorser_group_id").val() || '';
			configData.data.guarantor_or_endorser_name = $("#guarantor_or_endorser_name").val() || '';
			configData.data.counterparty_id = $("#counterparty_id").val() || '';
			configData.data.tcg_scheme_flag = $("#tcg_scheme_flag").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
            configData.finalguarantororEndorser = finalguarantororEndorser;
 			//console.log('pong : guarantororEndorser',guarantororEndorser);
			console.log(configData);
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			 
			if(configData.data.guarantor_or_endorser_group_id == ''){$( "#guarantor_or_endorser_group_id" ).addClass("is-invalid"); }else{$( "#guarantor_or_endorser_group_id" ).removeClass("is-invalid");}
			 	    

			if(configData.data.tcg_scheme_flag == ''){
				$( "#form-group_tcg_scheme_flag .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_tcg_scheme_flag .select2-selection--single" ).removeClass("is-invalid");
			}
			 
			 		
			
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != ''  
			 	&& configData.data.guarantor_or_endorser_group_id != ''  
				&& configData.data.currency != '' 
				&& configData.data.tcg_scheme_flag != ''  
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/guarantororendorser/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);
				
						if (res.status == "SUCCESS") {
                            toastr.success('Successfully added data');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								objDetail = configData.data;
						   	   page.search(numPage);
							}
                        } else {
                            toastr.error('Failed added data ! ' + res.msg);
                        }
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});
				
			}else{
				toastr.error('Required Data ');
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
		remove: function(){
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });
			
			document.getElementById('modal_delete_data').innerHTML=''+selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
		},
		confirmRemove: function(){
			$("#modal-delete").modal("hide");
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/guarantororendorser/remove',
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
			document.getElementById("dataTableCreditAccount").innerHTML= '';
			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		
			
			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
		
		},
		searchCreditAccount : function () {
			console.log('searchCreditAccount');
			
			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';
			if(search_select_CreditAccount != ''){
				document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditAccount").disabled = true;
				
				configData = {};
				configData.data = search_select_CreditAccount;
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
		
		/*######################################################*/
		
	};

}();
jQuery(document).ready(function() {


});