var configData = {};
var mode = 'add';
var classification = {};
var numPage = 1;
var sae = {};
var finalSae = {};
var objDetail = null;
var permRunGraph = [];

var page = function() {
	return {
		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],
				"pageLength": paginationMax
			});
			$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY' });
			page.loadContent();
		},
		loadContent: function() {
			_showLoading();
			$.ajax({
				url: "/rdt/suspiciousbehaviorreport/sbr/sae/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;
					permRunGraph = res.permRunGraph || [];

					document.getElementById("btn_add") && (document.getElementById("btn_add").disabled = !(res.permAdd == true));

					var btn_refresh = document.getElementById("btn_refreshData");
					if (btn_refresh) {
						btn_refresh.disabled = !(permRunGraph && permRunGraph.length > 0);
					}

					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="' + permArray[i] + '">' + permArray[i] + '</option>';
					}
					document.getElementById("search_dept_code") && (document.getElementById("search_dept_code").innerHTML = strHtml);
					$('#search_dept_code').select2();
					$('#search_validation_status').select2();

					var insOpts = '<option value="">-- All --</option>';
					if (res.rdtSAE01) {
						res.rdtSAE01.forEach(function(o) { insOpts += '<option value="' + o.cls_code + '">' + o.cls_code + ' - ' + o.description + '</option>'; });
					}
					if ($("#search_inspection_result").hasClass("select2-hidden-accessible")) { $("#search_inspection_result").select2("destroy"); }
					$("#search_inspection_result").html(insOpts).select2({ width: '200px', allowClear: true, placeholder: '-- All --' });

					setTimeout(function() { _hideLoading(); }, 500);
				},
				error: function() {
					toastr.error('Load data failed');
					_hideLoading();
				}
			});
		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			_showLoading();

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.reference_number = $("#search_reference_number").val() || '';
			configData.inspection_result = $("#search_inspection_result").val() || '';
			configData.validation_status = $("#search_validation_status").val() || 'all';

			$.ajax({
				url: '/rdt/suspiciousbehaviorreport/sbr/sae/search',
				type: "POST",
				data: JSON.stringify(configData),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					if (numPage == 1) { document.getElementById("actionPrevious").style.display = "none"; }
					else { document.getElementById("actionPrevious").style.display = ""; }

					var pageAmount = res.range.pageAmount;
					if (numPage == pageAmount) { document.getElementById("actionNext").style.display = "none"; }
					else { document.getElementById("actionNext").style.display = ""; }

					var strHtml = '';
					var data = res.data;
					if (data.length > 0) {
						for (var i = 0; i < data.length; i++) {
							var obj = JSON.stringify(data[i]);
							var validation = data[i].validation;

							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							strHtml += '<td>';
							if (validation == '0') {
								strHtml += '<div class="status status-validation validation-0" data-toggle="tooltip" data-placement="right" title="Success"><i class="fa fa-check"></i></div>';
							} else {
								if (!data[i].upd_dte_tme) {
									strHtml += "<div class='status status-validation validation-1' data-toggle='tooltip' data-placement='right' title='Error'><i class='fa fa-exclamation' onclick='page.showValidationModal(" + obj + ");'></i></div>";
								} else {
									strHtml += "<div class='status status-validation validation-2' data-toggle='tooltip' data-placement='right' title='Fixing'><i class='fa fa-tools' onclick='page.showValidationModal(" + obj + ");'></i></div>";
								}
							}
							strHtml += '</td>';
							strHtml += '<td>' + (data[i].data_date || '') + '</td>';
							strHtml += '<td>' + (data[i].reference_number || '') + '</td>';
							var insDesc = data[i].inspection_result || '';
							if (insDesc && classification.rdtSAE01) {
								for (var k = 0; k < classification.rdtSAE01.length; k++) {
									if (classification.rdtSAE01[k].cls_code == insDesc) { insDesc = insDesc + ' - ' + classification.rdtSAE01[k].description; break; }
								}
							}
							strHtml += '<td>' + insDesc + '</td>';
							strHtml += '<td>' + _fmtDate(data[i].date_EDD_finish) + '</td>';
							strHtml += '<td>' + (data[i].dept_code || '') + '</td>';
							strHtml += '</tr>';
						}
						document.getElementById("dataTable").innerHTML = strHtml;
						page.updateTable();
					} else {
						page.updateTable();
					}
				},
				error: function() {
					page.updateTable();
					toastr.error("Search Data Error");
				}
			});
		},
		updateTable: function() {
			$.fn.dataTable.moment('DD/MM/YYYY');
			var table = $("#table").DataTable({
				"columnDefs": [{ "width": 100, "targets": 0, "orderable": false, "searchable": false }],
				"pageLength": paginationMax
			});
			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });
			});
			setTimeout(function() {
				_hideLoading();
				if (mode == "edit") { page.view(objDetail); }
			}, 1000);
		},
		nextPage: function(action) {
			mode = "add";
			if (action == 'Next') { numPage++; }
			else if (action == 'Previous') { numPage--; }
			else { numPage = 1; }
			page.search(numPage);
		},
		view: function(obj) {
			sae = obj;
			objDetail = obj;
			_showLoading();

			var data = {};
			data.data_date = obj.data_date;
			data.reference_number = obj.reference_number;
			data.dept_code = obj.dept_code;
			data.OBJID = obj.OBJID;

			$.ajax({
				url: '/rdt/suspiciousbehaviorreport/sbr/sae/detail',
				type: "POST",
				data: JSON.stringify(data),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					finalSae = res.finalSae;
					sae = res.sae;

					if (res.permUpdate == true && res.lockState != true) {
						document.getElementById("btn_edit").disabled = false;
					} else {
						document.getElementById("btn_edit").disabled = true;
					}

					document.getElementById("txt_cre_dte_tme").innerHTML = finalSae.cre_dte_tme || '';
					document.getElementById("txt_upd_dte_tme").innerHTML = finalSae.upd_dte_tme || '';
					document.getElementById("txt_user_id").innerHTML = finalSae.user_id || '';
					document.getElementById("txt_dept_code").innerHTML = finalSae.dept_code || '';
					document.getElementById("txt_sys_id").innerHTML = finalSae.sys_id || '';

					document.getElementById("txt_data_date").innerHTML = finalSae.data_date || '';
					document.getElementById("txt_reference_number").innerHTML = finalSae.reference_number || '';
					document.getElementById("txt_type_person_juristic").innerHTML = finalSae.type_person_juristic || '';
					document.getElementById("txt_date_EDD_finish").innerHTML = finalSae.date_EDD_finish || '';
					var insDescDetail = finalSae.inspection_result || '';
					if (insDescDetail && classification.rdtSAE01) {
						for (var k = 0; k < classification.rdtSAE01.length; k++) {
							if (classification.rdtSAE01[k].cls_code == insDescDetail) { insDescDetail = insDescDetail + ' - ' + classification.rdtSAE01[k].description; break; }
						}
					}
					document.getElementById("txt_inspection_result").innerHTML = insDescDetail;
					document.getElementById("txt_detail_observed_behaviors_after_EDD").innerHTML = finalSae.detail_observed_behaviors_after_EDD || '';
					document.getElementById("txt_startdate_suspicious_behavior").innerHTML = finalSae.startdate_suspicious_behavior || '';
					document.getElementById("txt_enddate_suspicious_behavior").innerHTML = finalSae.enddate_suspicious_behavior || '';
					document.getElementById("txt_type_transaction").innerHTML = finalSae.type_transaction || '';
					document.getElementById("txt_channel_transaction").innerHTML = finalSae.channel_transaction || '';
					document.getElementById("txt_total_amount_baht").innerHTML = finalSae.total_amount_baht || '';
					document.getElementById("txt_total_amount_ccy").innerHTML = finalSae.total_amount_ccy || '';
					document.getElementById("txt_detail_transaction_participants").innerHTML = finalSae.detail_transaction_participants || '';
					document.getElementById("txt_transaction_location").innerHTML = finalSae.transaction_location || '';
					document.getElementById("txt_detail_releated_account").innerHTML = finalSae.detail_releated_account || '';

					document.getElementById("data-title").innerHTML = 'Reference : ' + (finalSae.reference_number || '');
					document.getElementById("detail").style.display = 'block';
				},
				error: function() {
					toastr.error("Get Data Error");
				},
				complete: function() { _hideLoading(); }
			});
		},
		refreshData: function() {
			var data_date = $("#search_data_date").val() || '';
			if (data_date == '') {
				$("#search_data_date").addClass("is-invalid");
				toastr.error('Required Data');
				return;
			}
			$.ajax({
				url: "/rdt/suspiciousbehaviorreport/sbr/sae/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					permRunGraph = res.permRunGraph || [];
					refreshData.runGraph(permRunGraph, "SAE");
				},
				error: function() {
					toastr.error('Load data failed');
				}
			});
		},
		showValidationModal: function(obj) {
			toastr.info('Validation detail for: ' + obj.reference_number);
		},
		showData: function(id) {
			var element = document.querySelector('#' + id);
			if (!element) return;
			if (element.style.display == 'none') {
				element.style.display = "";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-up"></i>';
			} else {
				element.style.display = "none";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-down"></i>';
			}
		}
	};
}();

jQuery(document).ready(function() {
	page.init();
});

console.log("XXXXXXXXXXXXXXXXXXXX Final SAE XXXXXXXXXXXXXXXX");
