var selectRemove = [];
var OverrideOrDeviation = {};
var finalOverrideOrDeviation = {};
var creditLine = {};
var management = function() {
	return {
		getList: function() {
			$.ajax({
				url: "../crd/overrideordeviation/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ', res);

					classification = res;
					rdt045 = classification.rdt045;


					str045 = '<option value="">--Select Option--</option>';
					rdt045.forEach(obj045 => { str045 += '<option value="' + obj045.cls_code + '">' + obj045.cls_code + ' - ' + obj045.description + '</option>'; });
					document.getElementById("override_and_deviation_type").innerHTML = str045; $('#override_and_deviation_type').select2();



				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},

		add: function() {
			OverrideOrDeviation = {};
			finalOverrideOrDeviation = {};

			configData.mode = "add"
			mode = 'add';
			console.log("mode : ", mode);


			rdt045 = classification.rdt045;

			document.getElementById("modaltitle").innerHTML = 'Add New Override or Deviation';

			str045 = '<option value="">--Select Option--</option>';
			rdt045.forEach(obj045 => { str045 += '<option value="' + obj045.cls_code + '">' + obj045.cls_code + ' - ' + obj045.description + '</option>'; });
			document.getElementById("override_and_deviation_type").innerHTML = str045; $('#override_and_deviation_type').select2();

			$("#data_date").val('');
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			//$('#reservationinterestreferencedate').datetimepicker({format: 'DD/MM/YYYY',});	

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#credit_line_id").val(''); $("#credit_line_id").removeClass("is-invalid");
			$("#override_and_deviation_type").val('').change(); $("#override_and_deviation_type").removeClass("is-invalid");
			$("#reason").val(''); $("#reason").removeClass("is-invalid");
			$("#reason_code").val(''); $("#reason_code").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Override or Deviation';

			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Override or Deviation';
			}

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#credit_line_id").val(''); $("#credit_line_id").removeClass("is-invalid");
			$("#override_and_deviation_type").val(''); $("#override_and_deviation_type").removeClass("is-invalid");
			$("#reason").val(''); $("#reason").removeClass("is-invalid");
			$("#reason_code").val(''); $("#reason_code").removeClass("is-invalid");


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(OverrideOrDeviation);
			console.log("data : ", data);

			$.ajax({
				url: '/rdt/maintenance/crd/overrideordeviation/detail',
				type: "POST",
				data: data, // look data
				contentType: 'overrideordeviation/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					OverrideOrDeviation = res.OverrideOrDeviation;
					finalOverrideOrDeviation = res.finalOverrideOrDeviation;

					str045 = '<option value="">--Select Option--</option>';
					rdt045.forEach(obj045 => { str045 += '<option value="' + obj045.cls_code + '">' + obj045.cls_code + ' - ' + obj045.description + '</option>'; });

					document.getElementById("override_and_deviation_type").innerHTML = str045;



					$("#data_date").val(OverrideOrDeviation.data_date); $("#data_date").removeClass("is-invalid");
					$("#credit_line_id").val(OverrideOrDeviation.credit_line_id); $("#credit_line_id").removeClass("is-invalid");
					$("#override_and_deviation_type").val(OverrideOrDeviation.override_and_deviation_type).change();
					$("#reason").val(OverrideOrDeviation.reason); $("#reason").removeClass("is-invalid");
					$("#reason_code").val(OverrideOrDeviation.reason_code); $("#reason_code").removeClass("is-invalid");
					$("#dept_code").val(OverrideOrDeviation.dept_code);

					if (mode == 'copy') {
						delete OverrideOrDeviation['OBJID'];
						delete OverrideOrDeviation['GRPHID'];
					}

					/*if(mode != 'copy'){
						data.InterestReference = res.InterestReference;
						
					}else {
						delete InterestReference['OBJID'];
					}*/

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			OverrideOrDeviation = obj;
			management.edit('copy');

		},
		submit: function() {
			configData.mode = mode;
			configData.data = {}
			configData.data = OverrideOrDeviation;

			configData.data.data_date = $("#data_date").val() || '';
			configData.data.credit_line_id = $("#credit_line_id").val() || '';
			configData.data.override_and_deviation_type = $("#override_and_deviation_type").val() || '';
			configData.data.reason = $("#reason").val() || '';
			configData.data.reason_code = $("#reason_code").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';

			configData.finalOverrideOrDeviation = finalOverrideOrDeviation;
			console.log('Enjoy : OverrideOrDeviation', OverrideOrDeviation);
			console.log(configData);
			console.log('mode :', configData.mode);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.credit_line_id == '') { $("#credit_line_id").addClass("is-invalid"); } else { $("#credit_line_id").removeClass("is-invalid"); }

			if (configData.data.override_and_deviation_type == '') {
				$("#form-group_override_and_deviation_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_override_and_deviation_type .select2-selection--single").removeClass("is-invalid");
			}

			if (configData.data.reason == '') { $("#reason").addClass("is-invalid"); } else { $("#reason").removeClass("is-invalid"); }


			if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }

			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.credit_line_id != ''
				&& configData.data.override_and_deviation_type != ''
				&& configData.data.reason != ''
				&& configData.data.dept_code != ''
			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/overrideordeviation/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'overrideordeviation/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								objDetail = configData.data;
								page.search(numPage);
							}
							//page.search(numPage);
						} else {
							toastr.error('Failed added data ! ' + res.msg);
						}
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error('Failed added data ! Please inform the relevant person.');
					}
				});

			} else {
				toastr.error('Required Data');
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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ', data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/overrideordeviation/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'overrideordeviation/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == 'SUCCESS') {
						setTimeout(function() {
							toastr.success(res.msg);
							$("#loadingModal").modal("hide");
						}, 500);
						page.search(numPage);
					} else {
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
		/*######################################################*/
		selectCreditLine: function(id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_creditLine").val('');
			document.getElementById("dataTableCreditLine").innerHTML = '';
			document.getElementById("btnSearchCreditLine").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditLine").disabled = false;
			var table = $("#tableCreditLine").DataTable();
			/*if(id == 'credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Credit Line ID';
			}*/
			/*else if(id == 'root_credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Root Credit Line Id';
			}*/

			$("#modalCreditLine").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchCreditLine: function() {
			var search_select_creditLine = $("#search_select_creditLine").val() || '';
			if (search_select_creditLine != '') {
				document.getElementById("btnSearchCreditLine").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCreditLine").disabled = true;

				configData = {};
				configData.creditLine = search_select_creditLine;

				var table = $('#tableCreditLine').DataTable();
				document.getElementById("dataTableCreditLine").innerHTML = '';
				table.clear().draw();
				table.destroy();

				$.ajax({
					url: '/rdt/maintenance/crd/overrideordeviation/getdatalistCreditline',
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
							strHtml += "<tr ondblclick='management.selectRoleCreditLine(" + obj + ")'>";
							strHtml += '<td>' + option.credit_line_id + '</td>';
							strHtml += '<td>' + option.parent_credit_line_id + '</td>';
							strHtml += '<td>' + option.root_credit_line_id + '</td>';
							strHtml += '<td>' + option.level_number + '</td>';

							strHtml += '</tr>'
						});
						document.getElementById("dataTableCreditLine").innerHTML = strHtml;
						setTimeout(function() { management.updateTableCreditLine(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditLine").innerHTML = '';
						setTimeout(function() { management.updateTableCreditLine(); }, 300);
						toastr.error("Search Data Error");
					}
				});

			}

		},
		selectRoleCreditLine: function(obj) {
			document.getElementById(obj.id).value = obj.credit_line_id;
			setTimeout(function() { $("#modalCreditLine").modal("hide"); }, 100);
		},
		updateTableCreditLine: function() {
			$("#tableCreditLine").DataTable();
			document.getElementById("btnSearchCreditLine").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditLine").disabled = false;
		},
		/*######################################################*/

	};

}();
jQuery(document).ready(function() {


});