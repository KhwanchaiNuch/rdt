/**
 * 
 */
var pageApproveReports = function() {
	
	var listVld = [];
	var selectRow = [];
	var indexSelectRow = null;
	var selectRowEnable = false;
	var confirmStatus = "";
	return {
		
		initApproveReports: function() {
			var date = new Date();
			var newdate=  date.getDate().toString().padStart(2, '0') + '/' + (date.getMonth() + 1).toString().padStart(2, '0') + '/' + date.getFullYear();
			console.log("newdate : ",newdate);
			$('#data_date_approve').val(newdate); 
			$('#reservationdate1').datetimepicker({format: 'DD/MM/YYYY',});
			$('#data_entity_group').select2();
			$('#data_confirm_status').select2();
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
			configData.confirm_status = $('#data_confirm_status').val();
			configData.frequency = $('#data_frequency').val();
			configData.status = 'TRUE';
			document.getElementById("dataTableApproveReports").innerHTML = '';
			table.clear().draw();
			table.destroy();
			$.ajax({
				url: '../confirmapprove/confirm/list',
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
						/*if(listVld[i].Action == 'TRUE'){
							strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRow" value="'+i+'"></td>';
						}else{
							strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRowDisabled" value="'+i+'" disabled></td>';
						}*/
						var obj = JSON.stringify(listVld[i]);
						strHtml += '<td style="text-align: center;"><input type="checkbox" name="selectRow" value="'+i+'"></td>';
						strHtml += '<td>' + listVld[i].	Seq_No + '</td>';
						strHtml += '<td>' + listVld[i].Group + '</td>';
						strHtml += '<td>' + listVld[i].ABBR + '</td>';
						strHtml += '<td>' + listVld[i].Entity_name + '</td>';
						strHtml += '<td style="text-align: center;">' + listVld[i].Frequency  + '</td>';
												strHtml += '<td>' + listVld[i].dept_code + '</td>';

						/*if(listVld[i].Status != '' && listVld[i].Status != null){
							strHtml += "<td style='text-align: center;' onclick='pageApproveReports.showRemark("+obj+")'><a style='text-decoration: underline;color: #0056b3 !important;'> " + listVld[i].Status  + "</a></td>";
						}else{
							strHtml += "<td style='text-align: center;'> " + listVld[i].Confirm_Status  + "</td>";

						}*/
						strHtml += "<td style='text-align: center;' onclick='pageApproveReports.showRemark("+obj+")'><a style='text-decoration: underline;color: #0056b3 !important;'> " + listVld[i].Confirm_Status  + "</a></td>";
						strHtml += '<td>' + listVld[i].Confirmed_By  + '</td>';
						strHtml += '<td>' + listVld[i].Confirm_Date  + '</td>';
						strHtml += "<td style='text-align: center;'> " + listVld[i].No_Val_Error  + "</td>";
						strHtml += "<td style='text-align: center;'> " + toCurrency(listVld[i].Total_Rows)   + "</td>";
						strHtml += "<td> " + listVld[i].Status  + "</td>";

						strHtml += '</tr>';
					}
					document.getElementById("dataTableApproveReports").innerHTML = strHtml;
					pageApproveReports.updateTable();
					setTimeout(function() {  $("#loadingModal").modal("hide"); }, 1000);
				}, error: function(xhr, ajaxOptions, thrownError) {
					pageApproveReports.updateTable();
					toastr.error("Search Data Error");
					setTimeout(function() {  $("#loadingModal").modal("hide"); }, 1000);
				}
			});
			
			
			
		},
		updateTable: function() {
				$.fn.dataTable.moment('DD/MM/YYYY');
			var table = $("#tableApproveReports").DataTable({
				"order": [[1, 'asc']],
				"columnDefs" : [
					{ width: 20, targets: 0 },
		            { width: 20, targets: 1 },
					{ width: 30, targets: 2 },
					{ width: 30, targets: 3 },
					{ width: 50, targets: 5 },
					{ width: 70, targets: 6 },
					{ width: 70, targets: 7 },
					{ width: 60, targets: 8 },
					{ width: 60, targets: 9 },
					{ width: 50, targets: 10 },
			
					
		        ],"pageLength": paginationMax
		
			});
			
			$('input[name="selectRowEnable"]').attr("checked",false);
			selectRowEnable = false;
			document.getElementById("selectAll").checked = false;
			
		},
		selectAll : function() {
			console.log('selectAll : 1');
			$('#data_date_approve').val(); 
			pageApproveReports.loadContent();
			
		},
		confirm: function() {
			
			var selectConfirm = [];
			$('input[name="selectRow"]:checked').each(function() {
				selectConfirm.push(listVld[this.value]);
			});
			if(selectConfirm.length > 0){
				confirmStatus = "C"
				$('#data_remark').val('');
				selectRow = [];
				$("#confirmmodal").modal({ backdrop: "static", keyboard: false, show: true });
			}else{
				toastr.error("Select Data Confirm !");
			}	
			
			

		},
		unConfirm: function() {
			var selectConfirm = [];
			$('input[name="selectRow"]:checked').each(function() {
				selectConfirm.push(listVld[this.value]);
			});
			if(selectConfirm.length > 0){
				console.log("confirm");
				confirmStatus = "U"
				$('#data_remark').val('');
				selectRow = [];
				$("#confirmmodal").modal({ backdrop: "static", keyboard: false, show: true });
			}else{
				toastr.error("Select Data UnConfirm !");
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
				configData.confirmStatus = confirmStatus;
				console.log("configData : ",configData);
				$.ajax({
					url: '../confirmapprove/confirm/processing',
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
								toastr.success('Successfully Confirm Data');
								$("#loadingModal").modal("hide");
								
							}, 300);
						}else{
							
					
							document.getElementById("modal_approveError_detail").innerHTML = "<spen>"+res.msg+"</spen>";
							setTimeout(function() {
								$("#loadingModal").modal("hide");
								$("#modalApproveError").modal({ backdrop: "static", keyboard: false, show: true });
							}, 300);
						}
						
					}, error: function(xhr, ajaxOptions, thrownError) {
				
						toastr.error("Confirm Data Error");
						$("#loadingModal").modal("hide");
					}
				});
				
			}else{
				
				toastr.error('Confirm Data Error ! ');
				$("#loadingModal").modal("hide");
					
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
			
		},
		showRemark  : function(data){
			console.log("data : ",data);
			
			var configData = {};
			configData.data_date = $('#data_date_approve').val();
			configData.dept_code = data.dept_code;
			configData.id = data.ID;
	
			$.ajax({
					url: '../confirmapprove/confirm/getremark',
					type: "POST",
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					data: JSON.stringify(configData), // look here!
					crossDomain: true,
					success: function(res) {
						console.log(res);
						var list = res.list || [];
						if(list.length > 0){
							var d = list[0];
							console.log('d : ',d);
							document.getElementById("modal_remark_data").innerHTML = d.remark;
							$("#modal-remark").modal({ backdrop: "static", keyboard: false, show: true });
						}else{
							toastr.warning("No remark Data !");
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
				
						toastr.error("Confirm Data Error");
					}
				});

		}
	};

}();
jQuery(document).ready(function() {
	pageApproveReports.initApproveReports();

});
