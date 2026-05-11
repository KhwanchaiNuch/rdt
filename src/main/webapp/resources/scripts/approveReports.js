/**
 * 
 */
var pageApproveReports = function() {
	
	var listVld = [];
	var selectRow = [];
	var indexSelectRow = null;
	var selectRowEnable = false;
	return {
		
		initApproveReports: function() {
			var date = new Date();
			var newdate=  date.getDate().toString().padStart(2, '0') + '/' + (date.getMonth() + 1).toString().padStart(2, '0') + '/' + date.getFullYear();
			console.log("newdate : ",newdate);
			$('#data_date_approve').val(newdate); 
			$('#reservationdate1').datetimepicker({format: 'DD/MM/YYYY',});
			$('#data_entity_group').select2();
			var table = $("#tableApproveReports").DataTable({
				"pageLength": paginationMax
			});
			/*pageApproveReports.loadContent();*/
			
		},
		loadContent: function() {
			
	
		
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			var table = $('#tableApproveReports').DataTable();
			var configData = {};
			configData.data_date = $('#data_date_approve').val();
			configData.group = $('#data_entity_group').val();
			configData.frequency = $('#data_frequency').val();
		
			configData.status = 'TRUE';
			document.getElementById("dataTableApproveReports").innerHTML = '';
			table.clear().draw();
			table.destroy();
			$.ajax({
				url: '../confirmapprove/approve/list',
				type: "POST",
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				data: JSON.stringify(configData), // look here!
				crossDomain: true,
				success: function(res) {
					console.log(res);
					var strHtml = '';
					listVld = res.list;
					for (var i = 0; i < listVld.length; i++) {
						strHtml += '</tr>';
						if(listVld[i].Action == 'TRUE'){
							strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRow" value="'+i+'"></td>';
				
							/*if(res.status_check_approve == "Y"){

								console.log("waitingConfirm : ",waitingConfirm);
								if(waitingConfirm == ''){
									strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRow" value="'+i+'"></td>';
								}else{
									strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRowDisabled" value="'+i+'" disabled></td>';
	
								}
							}else{
								strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRow" value="'+i+'"></td>';
							}*/
							
						}else{

							strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRowDisabled" value="'+i+'" disabled></td>';
						}
						
						strHtml += '<td style="text-align: center;">' + listVld[i].seq_No + '</td>';
						strHtml += '<td style="text-align: center;">' + listVld[i].GROUP + '</td>';
						strHtml += '<td>' + listVld[i].ABBR + '</td>';
						strHtml += '<td>' + listVld[i].Entity_name + '</td>';
						strHtml += '<td style="text-align: center;">' + listVld[i].Frequency + '</td>';
						var Maker_confirmed =  listVld[i].Maker_confirmed || '';
						var Waiting_confirm =  listVld[i].Waiting_confirm || '';
						strHtml += '<td>' + Maker_confirmed.replaceAll(',','<br/>') + '</td>';
						strHtml += '<td>' + Waiting_confirm.replaceAll(',','<br/>') + '</td>';
						strHtml += '<td>' + listVld[i].Status + '</td>';
						
						if(listVld[i].Status.indexOf('6') >= 0){
							strHtml += '<td>' + listVld[i].approve_userid + '</td>';
							strHtml += '<td>' + listVld[i].approve_date + '</td>';
						}else{
							strHtml += '<td></td>';
							strHtml += '<td></td>';
						}
						
						
						strHtml += '</tr>';
					}
					document.getElementById("dataTableApproveReports").innerHTML = strHtml;
					
					setTimeout(function() {
						pageApproveReports.updateTable();  
						$("#loadingModal").modal("hide"); 
						
						}, 1000);
				}, error: function(xhr, ajaxOptions, thrownError) {
					
					toastr.error("Search Data Error");
					setTimeout(function() {  
						pageApproveReports.updateTable();
						$("#loadingModal").modal("hide"); 
						}, 1000);
				}
			});
			
			
			
		},
		updateTable: function() {
				$.fn.dataTable.moment('DD/MM/YYYY');
			var table = $("#tableApproveReports").DataTable({
				"order": [[1, 'asc']],
				"columnDefs" : [
					{ width: 15, targets: 0,orderable: false},
		            { width: 50, targets: 1},
					{ width: 50, targets: 2 },
					{ width: 50, targets: 3 },
		
					{ width: 70, targets: 5 },
					{ width: 120, targets: 6 },
					{ width: 120, targets: 7 },
					{ width: 130, targets: 8 },
					{ width: 100, targets: 9 },
					{ width: 100, targets: 10 },
			
					
		        ],"pageLength": paginationMax
		
			});
			
			$('input[name="selectRowEnable"]').attr("checked",false);
			selectRowEnable = false;
			document.getElementById("selectAll").checked = false;
			
		},
		selectAll : function() {
				
			$('#data_date_approve').val(); 
			pageApproveReports.loadContent();
			
		},
		confirm: function() {
			var selectConfirm = [];
			$('input[name="selectRow"]:checked').each(function() {
				selectConfirm.push(listVld[this.value]);
			});
			if(selectConfirm.length > 0){
				console.log("confirm");
				$('#data_remark').val('');
				selectRow = [];
				$("#confirmmodal").modal({ backdrop: "static", keyboard: false, show: true });
			}else{
				toastr.error("Select Data Approve!");
			}
		},
		confirmSubmit : function(mode,data) {
			console.log("confirmSubmit");
			$("#confirmmodal").modal("hide");
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			
			if(mode == 'new'){
				selectRow = [];
				$('input[name="selectRow"]:checked').each(function() {
					selectRow.push(listVld[this.value]);
				});
			}else{
				selectRow = data;
			}
			
		
			if(selectRow.length > 0){
				var configData = {};
				configData.remark =  $('#data_remark').val();
				configData.data_date = $('#data_date_approve').val();
				configData.dataList = selectRow;
				console.log("configData : ",configData);
				$.ajax({
					url: '../confirmapprove/approve/processing',
					type: "POST",
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					data: JSON.stringify(configData), // look here!
					crossDomain: true,
					success: function(res) {
						console.log(res);
						if(res.status == 'SUCCESS'){
							setTimeout(function() {
								pageApproveReports.loadContent();
								toastr.success('Successfully Approve Data');
								$("#loadingModal").modal("hide");
							}, 300);
						}else{
							var graphID = res.graphID ;
							if(graphID != null){document.getElementById("modal_approveError_title").innerHTML = "Run Graph ID : "+graphID;}
							indexSelectRow = res.index;
					
							document.getElementById("modal_approveError_detail").innerHTML = "<spen>"+res.msg+"</spen>";
							setTimeout(function() {
								$("#loadingModal").modal("hide");
								$("#modalApproveError").modal({ backdrop: "static", keyboard: false, show: true });
							}, 300);
						}
						
					}, error: function(xhr, ajaxOptions, thrownError) {
				
						toastr.error("Search Data Error");
					}
				});
				
			}else{
				setTimeout(function() {
						toastr.error('Failed run graph Approve ! ');
						$("#loadingModal").modal("hide");
					}, 300)
			}
		},
		againApproveError : function(mode){
			console.log(indexSelectRow);
			console.log('selectRow : ', selectRow);
			if(mode == 'Execute'){
				$("#modalApproveError").modal("hide");
				selectRow = selectRow.splice(indexSelectRow, selectRow.length - indexSelectRow+1);
				console.log('selectRow2 : ', selectRow);
				pageApproveReports.confirmSubmit(mode,selectRow);
			}else{
				$("#modalApproveError").modal("hide");
				if(indexSelectRow != null){
					selectRow = selectRow.splice(indexSelectRow+1, selectRow.length - indexSelectRow+1);
					console.log('selectRow2 : ', selectRow);
					if(selectRow.length > 0){
						pageApproveReports.confirmSubmit(mode,selectRow);
					}else{
						toastr.info('Finish Approve Report! ');
					}
				}else{
					pageApproveReports.confirmSubmit(mode,selectRow);
				}
				
			}
		},
		selectAll : function(){
			if(selectRowEnable == false){
				$('input[name="selectRow"]').attr("checked",true);
				selectRowEnable = true;
			}else{
				$('input[name="selectRow"]').attr("checked",false);
				selectRowEnable = false;
			}
			
		}
	};

}();
jQuery(document).ready(function() {
	pageApproveReports.initApproveReports();

});
