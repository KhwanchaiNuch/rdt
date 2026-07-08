var selectRemove = [];
var management = function() {
	var _loadingCount = 0;
	var _loadingTimer = null;

	function _showLoading() {
		_loadingCount++;
		if (_loadingCount === 1) {
			if (!$('#_mgmt_loading_overlay').length) {
				$('body').append('<div id="_mgmt_loading_overlay" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.4);z-index:99999;display:flex;align-items:center;justify-content:center;"><div style="background:#fff;padding:24px 48px;border-radius:8px;font-size:16px;box-shadow:0 4px 16px rgba(0,0,0,0.2);"><i class=\"fa fa-spinner fa-spin\" style=\"margin-right:10px;\"></i>Loading...</div></div>');
			} else {
				$('#_mgmt_loading_overlay').show();
			}
			clearTimeout(_loadingTimer);
			_loadingTimer = setTimeout(function() {
				_loadingCount = 0;
				$('#_mgmt_loading_overlay').hide();
			}, 30000);
		}
	}

	function _hideLoading() {
		_loadingCount--;
		if (_loadingCount <= 0) {
			_loadingCount = 0;
			clearTimeout(_loadingTimer);
			setTimeout(function() { $('#_mgmt_loading_overlay').hide(); }, 300);
		}
	}



	return {
		getListComplaint: function(ds, done) {
			// stub - no-op (placeholder for consistency with /maintenance pages)
			if (typeof done === 'function') {
				done({});
			}
		},
		add: function() {

			model = {};
			finalmodel = {};
			listComplaintStatus = [];
			configData.mode = "add"
			mode = 'add';

			document.getElementById("modaltitle").innerHTML = 'Add New Complaint';

			rdt061 = classification.rdt061;
			rdt062 = classification.rdt062;
			rdt063 = classification.rdt063;
			rdt064 = classification.rdt064;
			rdt065 = classification.rdt065;
			rdt066 = classification.rdt066;
			rdtCOMPS07 = classification.rdtCOMPS07;
			rdtP0591 = classification.rdtP0591;
			rdtSLAP07 = classification.rdtSLAP07;

			str061 = '<option value="">--Select Option--</option>';
			rdt061.forEach(obj => {str061 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str062 = '<option value="">--Select Option--</option>';
			rdt062.forEach(obj => {str062 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str063 = '<option value="">--Select Option--</option>';
			rdt063.forEach(obj => {str063 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str064 = '<option value="">--Select Option--</option>';
			rdt064.forEach(obj => {str064 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str065 = '<option value="">--Select Option--</option>';
			rdt065.forEach(obj => {str065 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str066 = '<option value="">--Select Option--</option>';
			rdt066.forEach(obj => {str066 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			strCOMPS07 = '<option value="">--Select Option--</option>';
			rdtCOMPS07.forEach(obj => {strCOMPS07 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			strP0591 = '<option value="">--Select Option--</option>';
			rdtP0591.forEach(obj => {strP0591 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			strSLAP07 = '<option value="">--Select Option--</option>';
			rdtSLAP07.forEach(obj => {strSLAP07 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			document.getElementById("product_or_service_type").innerHTML= str065; $('#product_or_service_type').select2();
			document.getElementById("service_channel_type").innerHTML= str061; $('#service_channel_type').select2();
			document.getElementById("complaint_type").innerHTML= str064; $('#complaint_type').select2();
			document.getElementById("complaint_channel").innerHTML= str062; $('#complaint_channel').select2();
			document.getElementById("service_type_by_sla").innerHTML= str066; $('#service_type_by_sla').select2();
			
			document.getElementById("ComplaintStatus_complaint_status").innerHTML= str063; $('#ComplaintStatus_complaint_status').select2();
			document.getElementById("ComplaintStatus_cause_from_provider_flag").innerHTML= strCOMPS07; $('#ComplaintStatus_cause_from_provider_flag').select2();
			document.getElementById("ComplaintStatus_processing_period_time_unit").innerHTML= strP0591; $('#ComplaintStatus_processing_period_time_unit').select2();
			document.getElementById("ComplaintStatus_business_day_flag").innerHTML= strSLAP07; $('#ComplaintStatus_business_day_flag').select2();
	

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_complaint_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateComplaintStatus').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateComplaintStatus_status_date').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#complaint_id").val(''); $( "#complaint_id" ).removeClass("is-invalid");
			$("#complaint_date").val(''); $( "#complaint_date" ).removeClass("is-invalid");
			$("#customer_counterparty_id").val(''); 
			$("#complaint_counterparty_id").val('');
			$("#product_or_service_type").val('').change(); $( "#product_or_service_type" ).removeClass("is-invalid");
			$("#service_channel_type").val('').change(); 
			$("#complaint_type").val('').change(); $( "#complaint_type" ).removeClass("is-invalid");
			$("#original_complaint_type").val(''); $( "#original_complaint_type" ).removeClass("is-invalid");
			$("#complaint_channel").val('').change(); $( "#complaint_channel" ).removeClass("is-invalid");
			$("#other_complaint_channel_description").val(''); 
			$("#service_type_by_sla").val('').change(); $( "#service_type_by_sla" ).removeClass("is-invalid");
			
			$("#ComplaintStatus_data_date").val('').change(); $( "#ComplaintStatus_data_date" ).removeClass("is-invalid");
			$("#ComplaintStatus_status_date").val('').change(); $( "#ComplaintStatus_status_date" ).removeClass("is-invalid");
			$("#ComplaintStatus_complaint_status").val('').change(); $( "#ComplaintStatus_complaint_status" ).removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			console.log("model : ", model);
			mode = m;
			configData = {};
			configData.mode = mode

			document.getElementById("modaltitle").innerHTML = 'Edit Complaint';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Complaint';
			}

			rdt061 = classification.rdt061;
			rdt062 = classification.rdt062;
			rdt063 = classification.rdt063;
			rdt064 = classification.rdt064;
			rdt065 = classification.rdt065;
			rdt066 = classification.rdt066;
			rdtCOMPS07 = classification.rdtCOMPS07;
			rdtP0591 = classification.rdtP0591;
			rdtSLAP07 = classification.rdtSLAP07;

			str061 = '<option value="">--Select Option--</option>';
			rdt061.forEach(obj => {str061 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str062 = '<option value="">--Select Option--</option>';
			rdt062.forEach(obj => {str062 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str063 = '<option value="">--Select Option--</option>';
			rdt063.forEach(obj => {str063 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str064 = '<option value="">--Select Option--</option>';
			rdt064.forEach(obj => {str064 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str065 = '<option value="">--Select Option--</option>';
			rdt065.forEach(obj => {str065 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			str066 = '<option value="">--Select Option--</option>';
			rdt066.forEach(obj => {str066 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			strCOMPS07 = '<option value="">--Select Option--</option>';
			rdtCOMPS07.forEach(obj => {strCOMPS07 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			strP0591 = '<option value="">--Select Option--</option>';
			rdtP0591.forEach(obj => {strP0591 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			strSLAP07 = '<option value="">--Select Option--</option>';
			rdtSLAP07.forEach(obj => {strSLAP07 += '<option value="'+obj.cls_code+'">'+obj.cls_code+' - '+obj.description+'</option>';});
			
			document.getElementById("product_or_service_type").innerHTML= str065; $('#product_or_service_type').select2();
			document.getElementById("service_channel_type").innerHTML= str061; $('#service_channel_type').select2();
			document.getElementById("complaint_type").innerHTML= str064; $('#complaint_type').select2();
			document.getElementById("complaint_channel").innerHTML= str062; $('#complaint_channel').select2();
			document.getElementById("service_type_by_sla").innerHTML= str066; $('#service_type_by_sla').select2();
			
			document.getElementById("ComplaintStatus_complaint_status").innerHTML= str063; $('#ComplaintStatus_complaint_status').select2();
			document.getElementById("ComplaintStatus_cause_from_provider_flag").innerHTML= strCOMPS07; $('#ComplaintStatus_cause_from_provider_flag').select2();
			document.getElementById("ComplaintStatus_processing_period_time_unit").innerHTML= strP0591; $('#ComplaintStatus_processing_period_time_unit').select2();
			document.getElementById("ComplaintStatus_business_day_flag").innerHTML= strSLAP07; $('#ComplaintStatus_business_day_flag').select2();
	
	
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_complaint_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateComplaintStatus').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateComplaintStatus_status_date').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#complaint_id").val(''); $( "#complaint_id" ).removeClass("is-invalid");
			$("#complaint_date").val(''); $( "#complaint_date" ).removeClass("is-invalid");
			$("#customer_counterparty_id").val(''); 
			$("#complaint_counterparty_id").val('');
			$("#product_or_service_type").val('').change(); $( "#product_or_service_type" ).removeClass("is-invalid");
			$("#service_channel_type").val('').change(); 
			$("#complaint_type").val('').change(); $( "#complaint_type" ).removeClass("is-invalid");
			$("#original_complaint_type").val(''); $( "#original_complaint_type" ).removeClass("is-invalid");
			$("#complaint_channel").val('').change(); $( "#complaint_channel" ).removeClass("is-invalid");
			$("#other_complaint_channel_description").val(''); 
			$("#service_type_by_sla").val('').change(); $( "#service_type_by_sla" ).removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });


			$("#data_date").val(model.data_date); $("#data_date").removeClass("is-invalid");
			$("#complaint_id").val(model.complaint_id); $( "#complaint_id" ).removeClass("is-invalid");
			$("#complaint_date").val(model.complaint_date); $( "#complaint_date" ).removeClass("is-invalid");
			$("#customer_counterparty_id").val(model.customer_counterparty_id); 
			$("#complaint_counterparty_id").val(model.complaint_counterparty_id);
			$("#product_or_service_type").val(model.product_or_service_type).change(); $( "#product_or_service_type" ).removeClass("is-invalid");
			$("#service_channel_type").val(model.service_channel_type).change(); 
			$("#complaint_type").val(model.complaint_type).change(); $( "#complaint_type" ).removeClass("is-invalid");
			$("#original_complaint_type").val(model.original_complaint_type); $( "#original_complaint_type" ).removeClass("is-invalid");
			$("#complaint_channel").val(model.complaint_channel).change(); $( "#complaint_channel" ).removeClass("is-invalid");
			$("#other_complaint_channel_description").val(model.other_complaint_channel_description); 
			$("#service_type_by_sla").val(model.service_type_by_sla).change(); $( "#service_type_by_sla" ).removeClass("is-invalid");

			if(mode != 'copy'){
				if (listComplaintStatus.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listComplaintStatus.length; i++) {

						var complaint_status = listComplaintStatus[i].complaint_status;
						var complaint_status_obj = rdt063.find(eml => eml.cls_code == listComplaintStatus[i].complaint_status);
						if (complaint_status_obj) {
							complaint_status = complaint_status_obj.cls_code + " - " + complaint_status_obj.description;
						}
						var cause_from_provider_flag = listComplaintStatus[i].cause_from_provider_flag;
						var cause_from_provider_flag_obj = rdtCOMPS07.find(eml => eml.cls_code == listComplaintStatus[i].cause_from_provider_flag);
						if (cause_from_provider_flag_obj) {
							cause_from_provider_flag = cause_from_provider_flag_obj.cls_code + " - " + cause_from_provider_flag_obj.description;
						}
						var processing_period_time_unit = listComplaintStatus[i].processing_period_time_unit;
						var processing_period_time_unit_obj = rdtP0591.find(eml => eml.cls_code == listComplaintStatus[i].processing_period_time_unit);
						if (processing_period_time_unit_obj) {
							processing_period_time_unit = processing_period_time_unit_obj.cls_code + " - " + processing_period_time_unit_obj.description;
						}
						var business_day_flag = listComplaintStatus[i].business_day_flag;
						var business_day_flag_obj = rdtSLAP07.find(eml => eml.cls_code == listComplaintStatus[i].business_day_flag);
						if (business_day_flag_obj) {
							business_day_flag = business_day_flag_obj.cls_code + " - " + business_day_flag_obj.description;
						}
						strHtml += '<tr id="rowComplaintStatus_' + i + '">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectComplaintStatus" value="' + i + '">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editComplaintStatus(' + i + ')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listComplaintStatus[i].data_date + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].status_date + '</td>';
						strHtml += '<td>' + complaint_status + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].action_description + '</td>';
						strHtml += '<td>' + cause_from_provider_flag + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].processing_period + '</td>';
						strHtml += '<td>' + processing_period_time_unit + '</td>';
						strHtml += '<td>' + business_day_flag + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].solved_time + '</td>';

						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditComplaintStatus").innerHTML = strHtml;
				}else{
					document.getElementById("dataTableEditComplaintStatus").innerHTML = "";

				}
			}


			if (mode == 'copy') {
				delete model['OBJID'];
				delete model['GRPHID'];
			}
		},
		copy: function(obj) {
			console.log("obj : ", obj);
			model = obj;
			listComplaintStatus = [];
			$.ajax({
				url: '../../maintenance/mkc/comp/detail',
				type: "POST",
				data: JSON.stringify(obj), // look here!
				contentType: 'guarantororEndorser/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					
					if (res.dataMaintenance) {
						model = res.dataMaintenance;
					}

					management.edit('copy');

				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				}
			});




		},
		submit: function() {
			configData = {};
			configData.mode = mode;
			configData.data = {}
			configData.data = model;
			configData.data.data_date = $("#data_date").val() || '';
			
			configData.data.contract_number = $("#contract_number").val() || '';
			configData.data.complaint_id = $("#complaint_id").val() || '';
			configData.data.complaint_date = $("#complaint_date").val() || '';
			configData.data.customer_counterparty_id = $("#customer_counterparty_id").val() || '';
			configData.data.complaint_counterparty_id = $("#complaint_counterparty_id").val() || '';
			configData.data.product_or_service_type = $("#product_or_service_type").val() || '';
			configData.data.service_channel_type = $("#service_channel_type").val() || '';
			configData.data.complaint_type = $("#complaint_type").val() || '';
			configData.data.original_complaint_type = $("#original_complaint_type").val() || '';
			configData.data.complaint_channel = $("#complaint_channel").val() || '';
			configData.data.other_complaint_channel_description = $("#other_complaint_channel_description").val() || '';
			configData.data.service_type_by_sla = $("#service_type_by_sla").val() || '';
			
			configData.data.dept_code = $("#dept_code").val() || 'TL';
			configData.pageType = pageType;
			console.log(configData);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.complaint_id == '') { $("#complaint_id").addClass("is-invalid"); } else { $("#complaint_id").removeClass("is-invalid"); }
			if (configData.data.complaint_date == '') { $("#complaint_date").addClass("is-invalid"); } else { $("#complaint_date").removeClass("is-invalid"); }
			if (configData.data.original_complaint_type == '') { $("#original_complaint_type").addClass("is-invalid"); } else { $("#original_complaint_type").removeClass("is-invalid"); }

			if (configData.data.product_or_service_type == '') {
				$("#form-group_product_or_service_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_product_or_service_type .select2-selection--single").removeClass("is-invalid");
			}
			if (configData.data.complaint_type == '') {
				$("#form-group_complaint_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_complaint_type .select2-selection--single").removeClass("is-invalid");
			}
			if (configData.data.complaint_channel == '') {
				$("#form-group_complaint_channel .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_complaint_channel .select2-selection--single").removeClass("is-invalid");
			}
			configData.listComplaintStatus = listComplaintStatus;
			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.complaint_id != ''
				&& configData.data.complaint_date != ''
				&& configData.data.original_complaint_type != ''
				&& configData.data.product_or_service_type != ''
				&& configData.data.complaint_type != ''
				&& configData.data.complaint_channel != ''
			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '../../maintenance/mkc/comp/processing',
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
							if (pageType == 'maintenance') {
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

			} else {
				toastr.error('Required Data ');
			}
		},

		selectRowDelete: function() {
			var type = [];
			$("input[name='selectRow']:checked").each(function(i) {
				type[i] = $(this).val();
			});

			if (type.length > 0) {
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;" + type.length + "&nbsp; Rows";
			} else {
				document.getElementById("txtSelectRowDelete").innerHTML = "";
			}
		},
		remove: function() {
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function(i) {
				selectRemove[i] = $(this).val();
			});

			document.getElementById('modal_delete_data').innerHTML = '' + selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
		},
		confirmRemove: function() {
			$("#modal-delete").modal("hide");
			_showLoading();

			var data = {};

			data.objIds = selectRemove.toString();
			data.pageType = pageType;
			console.log('data : ', data);
			var res = $.ajax({
				url: '../../maintenance/mkc/comp/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == 'SUCCESS') {
						setTimeout(function() {
							toastr.success(res.msg);
							$('#_mgmt_loading_overlay').hide();
						}, 500);
						page.search(numPage);
					} else {
						setTimeout(function() {
							toastr.error(res.msg);
							$('#_mgmt_loading_overlay').hide();
						}, 500);


					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						$('#_mgmt_loading_overlay').hide();
					}, 500)

				}
			});

		},
		refresh: function() {
			var data_date = $("#search_data_date").val() || '';

			if (data_date == '') {
				$("#search_data_date").addClass("is-invalid");
				toastr.error('Required Data');
				return
			}
			$.ajax({
				url: "../../maintenance/mkc/comp/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					permRunGraph = res.permRunGraph;
					refreshData.runGraph(permRunGraph, "BAD");
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
				}
			});



		},
		addComplaintStatus: function() {

			var data_date = $("#data_date").val() || '';

			document.getElementById("ComplaintStatus_complaint_status").innerHTML= str063; $('#ComplaintStatus_complaint_status').select2();
			document.getElementById("ComplaintStatus_cause_from_provider_flag").innerHTML= strCOMPS07; $('#ComplaintStatus_cause_from_provider_flag').select2();
			document.getElementById("ComplaintStatus_processing_period_time_unit").innerHTML= strP0591; $('#ComplaintStatus_processing_period_time_unit').select2();
			document.getElementById("ComplaintStatus_business_day_flag").innerHTML= strSLAP07; $('#ComplaintStatus_business_day_flag').select2();

			$('#reservationdateComplaintStatus').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdateComplaintStatus_status_date').datetimepicker({ format: 'DD/MM/YYYY', });
		
			$("#ComplaintStatus_data_date").val(''); $( "#ComplaintStatus_data_date" ).removeClass("is-invalid");
			$("#ComplaintStatus_status_date").val(''); $( "#ComplaintStatus_status_date" ).removeClass("is-invalid");
			$("#ComplaintStatus_complaint_status").val('').change(); $( "#ComplaintStatus_complaint_status" ).removeClass("is-invalid");
			$("#ComplaintStatus_action_description").val('');
			$("#ComplaintStatus_cause_from_provider_flag").val('').change();
			$("#ComplaintStatus_processing_period").val('');
			$("#ComplaintStatus_processing_period_time_unit").val('').change();
			$("#ComplaintStatus_business_day_flag").val('').change();
			$("#ComplaintStatus_solved_time").val('');
			
			$("#form-group_ComplaintStatus_complaint_status  .select2-selection--single").removeClass("is-invalid");
			$("#dataTableAddComplaintStatus").css("display", "");
		},
		confirmComplaintStatus: function() {
			var data_date = $("#ComplaintStatus_data_date").val() || '';
			var status_date = $("#ComplaintStatus_status_date").val() || '';
			var complaint_status = $("#ComplaintStatus_complaint_status").val() || '';
			var action_description = $("#ComplaintStatus_action_description").val() || '';
			var cause_from_provider_flag = $("#ComplaintStatus_cause_from_provider_flag").val() || '';
			var processing_period = $("#ComplaintStatus_processing_period").val() || '';
			var processing_period_time_unit = $("#ComplaintStatus_processing_period_time_unit").val() || '';
			var business_day_flag = $("#ComplaintStatus_business_day_flag").val() || '';
			var solved_time = $("#ComplaintStatus_solved_time").val() || '';
			
			
			if (data_date == '') { $("#ComplaintStatus_data_date").addClass("is-invalid"); } else { $("#ComplaintStatus_data_date").removeClass("is-invalid"); }
			if (status_date == '') { $("#ComplaintStatus_status_date").addClass("is-invalid"); } else { $("#ComplaintStatus_status_date").removeClass("is-invalid"); }
			if (complaint_status == '') { $("#form-group_ComplaintStatus_complaint_status .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_ComplaintStatus_complaint_status  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && status_date != '' && complaint_status != '') {
				var obj = {
					"data_date": data_date,
					"status_date": status_date,
					"complaint_status": complaint_status,
					"action_description": action_description,
					"cause_from_provider_flag": cause_from_provider_flag,
					"processing_period": processing_period,
					"processing_period_time_unit": processing_period_time_unit,
					"business_day_flag": business_day_flag,
					"solved_time": solved_time,
				};
				listComplaintStatus.push(obj);
				if (listComplaintStatus.length > 0) {
					var strHtml = '';
					for (var i = 0; i < listComplaintStatus.length; i++) {

						var complaint_status = listComplaintStatus[i].complaint_status;
						var complaint_status_obj = rdt063.find(eml => eml.cls_code == listComplaintStatus[i].complaint_status);
						if (complaint_status_obj) {
							complaint_status = complaint_status_obj.cls_code + " - " + complaint_status_obj.description;
						}
						var cause_from_provider_flag = listComplaintStatus[i].cause_from_provider_flag;
						var cause_from_provider_flag_obj = rdtCOMPS07.find(eml => eml.cls_code == listComplaintStatus[i].cause_from_provider_flag);
						if (cause_from_provider_flag_obj) {
							cause_from_provider_flag = cause_from_provider_flag_obj.cls_code + " - " + cause_from_provider_flag_obj.description;
						}
						var processing_period_time_unit = listComplaintStatus[i].processing_period_time_unit;
						var processing_period_time_unit_obj = rdtP0591.find(eml => eml.cls_code == listComplaintStatus[i].processing_period_time_unit);
						if (processing_period_time_unit_obj) {
							processing_period_time_unit = processing_period_time_unit_obj.cls_code + " - " + processing_period_time_unit_obj.description;
						}
						var business_day_flag = listComplaintStatus[i].business_day_flag;
						var business_day_flag_obj = rdtSLAP07.find(eml => eml.cls_code == listComplaintStatus[i].business_day_flag);
						if (business_day_flag_obj) {
							business_day_flag = business_day_flag_obj.cls_code + " - " + business_day_flag_obj.description;
						}
						strHtml += '<tr id="rowComplaintStatus_' + i + '">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectComplaintStatus" value="' + i + '">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editComplaintStatus(' + i + ')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listComplaintStatus[i].data_date + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].status_date + '</td>';
						strHtml += '<td>' + complaint_status + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].action_description + '</td>';
						strHtml += '<td>' + cause_from_provider_flag + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].processing_period + '</td>';
						strHtml += '<td>' + processing_period_time_unit + '</td>';
						strHtml += '<td>' + business_day_flag + '</td>';
						strHtml += '<td>' + listComplaintStatus[i].solved_time + '</td>';

						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditComplaintStatus").innerHTML = strHtml;
				}else{
					document.getElementById("dataTableEditComplaintStatus").innerHTML = "";
				}
				management.cancelComplaintStatus();
			}

		},
		cancelComplaintStatus: function() {

			$("#ComplaintStatus_data_date").val(''); $( "#ComplaintStatus_data_date" ).removeClass("is-invalid");
			$("#ComplaintStatus_status_date").val(''); $( "#ComplaintStatus_status_date" ).removeClass("is-invalid");
			$("#ComplaintStatus_complaint_status").val('').change(); $( "#ComplaintStatus_complaint_status" ).removeClass("is-invalid");
			$("#ComplaintStatus_action_description").val('');
			$("#ComplaintStatus_cause_from_provider_flag").val('').change();
			$("#ComplaintStatus_processing_period").val('');
			$("#ComplaintStatus_processing_period_time_unit").val('').change();
			$("#ComplaintStatus_business_day_flag").val('').change();
			$("#ComplaintStatus_solved_time").val('');
			
			$("#form-group_ComplaintStatus_complaint_status  .select2-selection--single").removeClass("is-invalid");


			$("#dataTableAddComplaintStatus").css("display", "none");
		},
		editComplaintStatus: function(i) {

			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" ';
			strHtml += 'aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditComplaintStatus('+i+')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditComplaintStatus('+i+')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateComplaintStatus_'+i+'" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateComplaintStatus_'+i+'" ';
			strHtml += 'id="ComplaintStatus_data_date_'+i+'" ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateComplaintStatus_'+i+'" ';
			strHtml += 'data-toggle="datetimepicker"> ';
			strHtml += '<div class="input-group-text"> ';
			strHtml += '<i class="fa fa-calendar"></i> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateComplaintStatus_status_date_'+i+'" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateComplaintStatus_status_date_'+i+'" ';
			strHtml += 'id="ComplaintStatus_status_date_'+i+'" ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateComplaintStatus_status_date_'+i+'" ';
			strHtml += 'data-toggle="datetimepicker"> ';
			strHtml += '<div class="input-group-text"> ';
			strHtml += '<i class="fa fa-calendar"></i> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" id="form-group_ComplaintStatus_complaint_status_'+i+'"> ';
			strHtml += '<select id="ComplaintStatus_complaint_status_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="ComplaintStatus_action_description_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" id="form-group_ComplaintStatus_cause_from_provider_flag_'+i+'"> ';
			strHtml += '<select id="ComplaintStatus_cause_from_provider_flag_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="ComplaintStatus_processing_period_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" id="form-group_ComplaintStatus_processing_period_time_unit_'+i+'"> ';
			strHtml += '<select id="ComplaintStatus_processing_period_time_unit_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" id="form-group_ComplaintStatus_business_day_flag_'+i+'"> ';
			strHtml += '<select id="ComplaintStatus_business_day_flag_'+i+'" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="ComplaintStatus_solved_time_'+i+'" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
													

			document.getElementById("rowComplaintStatus_" + i).innerHTML = strHtml;
			
			
			$('#reservationdateComplaintStatus_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			
			document.getElementById("ComplaintStatus_complaint_status_" + i).innerHTML= str063; 
			document.getElementById("ComplaintStatus_cause_from_provider_flag_" + i).innerHTML= strCOMPS07; 
			document.getElementById("ComplaintStatus_processing_period_time_unit_" + i).innerHTML= strP0591; 
			document.getElementById("ComplaintStatus_business_day_flag_" + i).innerHTML= strSLAP07; 

			var objComplaintStatus = listComplaintStatus[i];
			console.log("objComplaintStatus : ", objComplaintStatus);
			
			$("#ComplaintStatus_data_date_" + i).val(objComplaintStatus.data_date); 
			$("#ComplaintStatus_status_date_" + i).val(objComplaintStatus.status_date); 
			$("#ComplaintStatus_complaint_status_" + i).val(objComplaintStatus.complaint_status).change(); 
			$("#ComplaintStatus_action_description_" + i).val(objComplaintStatus.action_description);
			$("#ComplaintStatus_cause_from_provider_flag_" + i).val(objComplaintStatus.cause_from_provider_flag).change();
			$("#ComplaintStatus_processing_period_" + i).val(objComplaintStatus.processing_period);
			$("#ComplaintStatus_processing_period_time_unit_" + i).val(objComplaintStatus.processing_period_time_unit).change();
			$("#ComplaintStatus_business_day_flag_" + i).val(objComplaintStatus.business_day_flag).change();
			$("#ComplaintStatus_solved_time_" + i).val(objComplaintStatus.solved_time);
			$('.select2').select2({ dropdownParent: $('body') });
		},
		confirmEditComplaintStatus: function(i) {
			var data_date = $("#ComplaintStatus_data_date_" + i).val() || '';

			var status_date = $("#ComplaintStatus_status_date_" + i).val() || '';
			var complaint_status = $("#ComplaintStatus_complaint_status_" + i).val() || '';
			var action_description = $("#ComplaintStatus_action_description_" + i).val() || '';
			var cause_from_provider_flag = $("#ComplaintStatus_cause_from_provider_flag_" + i).val() || '';
			var processing_period = $("#ComplaintStatus_processing_period_" + i).val() || '';
			var processing_period_time_unit = $("#ComplaintStatus_processing_period_time_unit_" + i).val() || '';
			var business_day_flag = $("#ComplaintStatus_business_day_flag_" + i).val() || '';
			var solved_time = $("#ComplaintStatus_solved_time_" + i).val() || '';
			
			
			if (data_date == '') { $("#ComplaintStatus_data_date_" + i).addClass("is-invalid"); } else { $("#ComplaintStatus_data_date_" + i).removeClass("is-invalid"); }
			if (status_date == '') { $("#ComplaintStatus_status_date_" + i).addClass("is-invalid"); } else { $("#ComplaintStatus_status_date_" + i).removeClass("is-invalid"); }
			if (complaint_status == '') { $("#form-group_ComplaintStatus_complaint_status_" + i +" .select2-selection--single").addClass("is-invalid"); } else { $("#form-group_ComplaintStatus_complaint_status_" + i +"  .select2-selection--single").removeClass("is-invalid"); }

			if (data_date != '' && status_date != '' && complaint_status != '') {
				var obj = listComplaintStatus[i];

				obj.data_date = data_date,
				obj.complaint_status = complaint_status,
				obj.action_description = action_description,
				obj.cause_from_provider_flag = cause_from_provider_flag,
				obj.processing_period = processing_period,
				obj.processing_period_time_unit = processing_period_time_unit,
				obj.business_day_flag = business_day_flag,
				obj.solved_time = solved_time,
								
				listComplaintStatus[i] = obj;

				var strHtml = '';
				
			
				var complaint_status = listComplaintStatus[i].complaint_status;
				var complaint_status_obj = rdt063.find(eml => eml.cls_code == listComplaintStatus[i].complaint_status);
				if (complaint_status_obj) {
					complaint_status = complaint_status_obj.cls_code + " - " + complaint_status_obj.description;
				}
				var cause_from_provider_flag = listComplaintStatus[i].cause_from_provider_flag;
				var cause_from_provider_flag_obj = rdtCOMPS07.find(eml => eml.cls_code == listComplaintStatus[i].cause_from_provider_flag);
				if (cause_from_provider_flag_obj) {
					cause_from_provider_flag = cause_from_provider_flag_obj.cls_code + " - " + cause_from_provider_flag_obj.description;
				}
				var processing_period_time_unit = listComplaintStatus[i].processing_period_time_unit;
				var processing_period_time_unit_obj = rdtP0591.find(eml => eml.cls_code == listComplaintStatus[i].processing_period_time_unit);
				if (processing_period_time_unit_obj) {
					processing_period_time_unit = processing_period_time_unit_obj.cls_code + " - " + processing_period_time_unit_obj.description;
				}
				var business_day_flag = listComplaintStatus[i].business_day_flag;
				var business_day_flag_obj = rdtSLAP07.find(eml => eml.cls_code == listComplaintStatus[i].business_day_flag);
				if (business_day_flag_obj) {
					business_day_flag = business_day_flag_obj.cls_code + " - " + business_day_flag_obj.description;
				}
				
				strHtml += '<tr id="rowComplaintStatus_' + i + '">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectComplaintStatus" value="' + i + '">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editComplaintStatus(' + i + ')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listComplaintStatus[i].data_date + '</td>';
				strHtml += '<td>' + listComplaintStatus[i].status_date + '</td>';
				strHtml += '<td>' + complaint_status + '</td>';
				strHtml += '<td>' + listComplaintStatus[i].action_description + '</td>';
				strHtml += '<td>' + cause_from_provider_flag + '</td>';
				strHtml += '<td>' + listComplaintStatus[i].processing_period + '</td>';
				strHtml += '<td>' + processing_period_time_unit + '</td>';
				strHtml += '<td>' + business_day_flag + '</td>';
				strHtml += '<td>' + listComplaintStatus[i].solved_time + '</td>';

				strHtml += "</tr>";
				document.getElementById("rowComplaintStatus_" + i).innerHTML = strHtml;
			}

		},
		deleteComplaintStatus: function() {
			var deleteRow = [];
			$('input[name="selectComplaintStatus"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex) {
				listComplaintStatus.splice(toRemoveIndex, 1);
			});
			if (listComplaintStatus.length > 0) {
				var strHtml = '';
				for (var i = 0; i < listComplaintStatus.length; i++) {

					var complaint_status = listComplaintStatus[i].complaint_status;
					var complaint_status_obj = rdt063.find(eml => eml.cls_code == listComplaintStatus[i].complaint_status);
					if (complaint_status_obj) {
						complaint_status = complaint_status_obj.cls_code + " - " + complaint_status_obj.description;
					}
					var cause_from_provider_flag = listComplaintStatus[i].cause_from_provider_flag;
					var cause_from_provider_flag_obj = rdtCOMPS07.find(eml => eml.cls_code == listComplaintStatus[i].cause_from_provider_flag);
					if (cause_from_provider_flag_obj) {
						cause_from_provider_flag = cause_from_provider_flag_obj.cls_code + " - " + cause_from_provider_flag_obj.description;
					}
					var processing_period_time_unit = listComplaintStatus[i].processing_period_time_unit;
					var processing_period_time_unit_obj = rdtP0591.find(eml => eml.cls_code == listComplaintStatus[i].processing_period_time_unit);
					if (processing_period_time_unit_obj) {
						processing_period_time_unit = processing_period_time_unit_obj.cls_code + " - " + processing_period_time_unit_obj.description;
					}
					var business_day_flag = listComplaintStatus[i].business_day_flag;
					var business_day_flag_obj = rdtSLAP07.find(eml => eml.cls_code == listComplaintStatus[i].business_day_flag);
					if (business_day_flag_obj) {
						business_day_flag = business_day_flag_obj.cls_code + " - " + business_day_flag_obj.description;
					}
					strHtml += '<tr id="rowComplaintStatus_' + i + '">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectComplaintStatus" value="' + i + '">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editComplaintStatus(' + i + ')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listComplaintStatus[i].data_date + '</td>';
					strHtml += '<td>' + listComplaintStatus[i].status_date + '</td>';
					strHtml += '<td>' + complaint_status + '</td>';
					strHtml += '<td>' + listComplaintStatus[i].action_description + '</td>';
					strHtml += '<td>' + cause_from_provider_flag + '</td>';
					strHtml += '<td>' + listComplaintStatus[i].processing_period + '</td>';
					strHtml += '<td>' + processing_period_time_unit + '</td>';
					strHtml += '<td>' + business_day_flag + '</td>';
					strHtml += '<td>' + listComplaintStatus[i].solved_time + '</td>';

					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditComplaintStatus").innerHTML = strHtml;
			} else {
				document.getElementById("dataTableEditComplaintStatus").innerHTML = '';
			}
		},




	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListComplaint($('#data_date').val());
	});

});
