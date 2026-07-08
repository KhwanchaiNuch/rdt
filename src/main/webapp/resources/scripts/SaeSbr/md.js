function _fmtDate(d) {
	if (!d) return '';
	var m = d.match(/^(\d{4})-(\d{2})-(\d{2})/);
	return m ? m[3] + '/' + m[2] + '/' + m[1] : d;
}

var configData = {};
var mode = 'add';
var classification = {};
var numPage = 1;
var sae = {};
var finalSae = {};
var objDetail = null;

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
				url: "/rdt/maintenance/sbr/sae/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;
					if (res.permAdd == true) {
						document.getElementById("btn_add").disabled = false;
					} else {
						document.getElementById("btn_add").disabled = true;
					}
					var perm = res.perm;
					var permArray = perm ? perm.split(",") : [];
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="' + permArray[i] + '">' + permArray[i] + '</option>';
					}
					if (document.getElementById("search_dept_code")) {
						document.getElementById("search_dept_code").innerHTML = strHtml;
					}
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
			document.getElementById("txtSelectRowDelete").innerHTML = "";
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
			configData.search_dept_code = $("#search_dept_code").val() || 'All';

			$.ajax({
				url: '/rdt/maintenance/sbr/sae/search',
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
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							strHtml += '<td width="70px">';
							if (data[i].permRemove == "true" || data[i].permRemove == "Y") {
								strHtml += '<input type="checkbox" name="selectRow" value="' + data[i].OBJID + '" onchange="management.selectRowDelete()">';
							} else {
								strHtml += '<input type="checkbox" disabled>';
							}
							if (data[i].permAdd == "true") {
								strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy(" + obj + ")'></i></div>";
							} else {
								strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true'></i></div>";
							}
							var stateDes = data[i].state == 'c' ? "Updated" : "Created";
							strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="' + stateDes + ' : ' + data[i].text + '"><span>' + data[i].state + '</span></div>';
							strHtml += '</td>';
							strHtml += '<td>' + (data[i].data_date || '') + '</td>';
							strHtml += '<td>' + (data[i].reference_number || '') + '</td>';
							var typeDesc = data[i].type_person_juristic || '';
							if (typeDesc && classification.rdt014) {
								for (var k=0; k<classification.rdt014.length; k++) {
									if (classification.rdt014[k].cls_code == typeDesc) { typeDesc = typeDesc + ' - ' + classification.rdt014[k].description; break; }
								}
							}
							strHtml += '<td>' + typeDesc + '</td>';
							strHtml += '<td>' + _fmtDate(data[i].date_EDD_finish) + '</td>';
							var insDesc = data[i].inspection_result || '';
							if (insDesc && classification.rdtSAE01) {
								for (var k=0; k<classification.rdtSAE01.length; k++) {
									if (classification.rdtSAE01[k].cls_code == insDesc) { insDesc = insDesc + ' - ' + classification.rdtSAE01[k].description; break; }
								}
							}
							strHtml += '<td>' + insDesc + '</td>';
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
			management.getListSae(obj.data_date, function() {
				sae = obj;
				objDetail = obj;
				_showLoading();

				var data = {};
				data.data_date = obj.data_date;
				data.reference_number = obj.reference_number;
				data.dept_code = obj.dept_code;
				data.OBJID = obj.OBJID;

				$.ajax({
					url: '/rdt/maintenance/sbr/sae/detail',
					type: "POST",
					data: JSON.stringify(data),
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						sae = res.sae;
						finalSae = res.finalSae;

						var history = res.history;
						var strHtml = '';
						if (history.length > 0) {
							history.forEach(function(element) {
								var o = JSON.stringify(element);
								strHtml += "<li class='nav-item'><a class='av-link' onclick='pageHistory.showHistory(" + o + ");'><i class='nav-link-icon lnr-inbox'></i><span>&nbsp;version " + element.value + "</span></a></li>";
							});
							document.getElementById("listHistory").innerHTML = strHtml;
							document.getElementById("btn_history").disabled = false;
						} else {
							document.getElementById("listHistory").innerHTML = "";
							document.getElementById("btn_history").disabled = true;
						}

						if (res.permUpdate == true) {
							document.getElementById("btn_edit").disabled = false;
						} else {
							document.getElementById("btn_edit").disabled = true;
						}

						document.getElementById("txt_cre_dte_tme").innerHTML = sae.cre_dte_tme || '';
						document.getElementById("txt_upd_dte_tme").innerHTML = sae.upd_dte_tme || '';
						document.getElementById("txt_user_id").innerHTML = sae.user_id || '';
						document.getElementById("txt_dept_code").innerHTML = sae.dept_code || '';
						document.getElementById("txt_sys_id").innerHTML = sae.sys_id || '';

						document.getElementById("txt_data_date").innerHTML = sae.data_date || '';
						document.getElementById("txt_reference_number").innerHTML = sae.reference_number || '';
						var typeDesc = sae.type_person_juristic || '';
						if (typeDesc && classification.rdt014) {
							for (var k=0; k<classification.rdt014.length; k++) {
								if (classification.rdt014[k].cls_code == typeDesc) { typeDesc = typeDesc + ' - ' + classification.rdt014[k].description; break; }
							}
						}
						document.getElementById("txt_type_person_juristic").innerHTML = typeDesc;
						document.getElementById("txt_date_EDD_finish").innerHTML = _fmtDate(sae.date_EDD_finish);
						var insDesc = sae.inspection_result || '';
						if (insDesc && classification.rdtSAE01) {
							for (var k=0; k<classification.rdtSAE01.length; k++) {
								if (classification.rdtSAE01[k].cls_code == insDesc) { insDesc = insDesc + ' - ' + classification.rdtSAE01[k].description; break; }
							}
						}
						document.getElementById("txt_inspection_result").innerHTML = insDesc;
						document.getElementById("txt_detail_observed_behaviors_after_EDD").innerHTML = sae.detail_observed_behaviors_after_EDD || '';

						document.getElementById("data-title").innerHTML = 'Reference : ' + sae.reference_number;
						document.getElementById("detail").style.display = 'block';
					},
					error: function() {
						toastr.error("Get Data Error");
					},
					complete: function() { _hideLoading(); }
				});
			});
		},
		showData: function(id) {
			var element = document.querySelector('#' + id);
			var display = element.style.display;
			if (display == 'none') {
				document.getElementById(id).style.display = "";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-up"></i>';
			} else {
				document.getElementById(id).style.display = "none";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-down"></i>';
			}
		}
	};
}();

jQuery(document).ready(function() {
	page.init();
});

console.log("XXXXXXXXXXXXXXXXXXXX SAE md XXXXXXXXXXXXXXXX");
