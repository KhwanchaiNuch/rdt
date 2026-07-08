var configData = {};
var mode = 'add';
var classification = {};
var numPage = 1;
var sbe = {};
var finalSbe = {};
var objDetail = null;

function _fmtDate(d) {
	if (!d) return '';
	var m = d.match(/^(\d{4})-(\d{2})-(\d{2})/);
	return m ? m[3] + '/' + m[2] + '/' + m[1] : d;
}

function _fmtNum(n) {
	if (!n) return '';
	var s = String(n).replace(/,/g, '');
	var num = parseFloat(s);
	if (isNaN(num)) return n;
	return num.toLocaleString('en-US');
}

function _getDesc(list, code) {
	if (!code || !list) return code || '';
	for (var i = 0; i < list.length; i++) {
		if (list[i].cls_code == code) return code + ' - ' + list[i].description;
	}
	return code;
}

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
				url: "/rdt/maintenance/sbr/sbe/getList?ds=",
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
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="' + permArray[i] + '">' + permArray[i] + '</option>';
					}
					if (document.getElementById("search_dept_code")) {
						document.getElementById("search_dept_code").innerHTML = strHtml;
					}
					// Init search dropdowns for types & country
					var typeOpts = '<option value="">-- All --</option>';
					if (res.rdt035) {
						res.rdt035.forEach(function(o) { typeOpts += '<option value="' + o.cls_code + '">' + o.cls_code + ' - ' + o.description + '</option>'; });
					}
					if ($("#search_types_reference").hasClass("select2-hidden-accessible")) { $("#search_types_reference").select2("destroy"); }
					$("#search_types_reference").html(typeOpts).select2({ width: '120px', allowClear: true, placeholder: '-- All --' });

					var cntryOpts = '<option value="">-- All --</option>';
					if (res.rdt015) {
						res.rdt015.forEach(function(o) { cntryOpts += '<option value="' + o.cls_code + '">' + o.cls_code + ' - ' + o.description + '</option>'; });
					}
					if ($("#search_country_reference").hasClass("select2-hidden-accessible")) { $("#search_country_reference").select2("destroy"); }
					$("#search_country_reference").html(cntryOpts).select2({ width: '120px', allowClear: true, placeholder: '-- All --' });

					setTimeout(function() {
						_hideLoading();
					}, 500);
				},
				error: function(xhr, ajaxOptions, thrownError) {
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
			configData.types_reference_numbers_juristic_person = $("#search_types_reference").val() || '';
			configData.country_reference_numbers_juristic_person = $("#search_country_reference").val() || '';
			configData.search_dept_code = $("#search_dept_code").val() || 'All';

			$.ajax({
				url: '/rdt/maintenance/sbr/sbe/search',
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
							strHtml += '<td>' + (data[i].behavioral_nature || '') + '</td>';
							var typesDesc = data[i].types_reference_numbers_juristic_person || '';
							if (typesDesc && classification.rdt035) {
								for (var k=0; k<classification.rdt035.length; k++) {
									if (classification.rdt035[k].cls_code == typesDesc) { typesDesc = typesDesc + ' - ' + classification.rdt035[k].description; break; }
								}
							}
							strHtml += '<td>' + typesDesc + '</td>';
							var cntryDesc = data[i].country_reference_numbers_juristic_person || '';
							if (cntryDesc && classification.rdt015) {
								for (var k=0; k<classification.rdt015.length; k++) {
									if (classification.rdt015[k].cls_code == cntryDesc) { cntryDesc = cntryDesc + ' - ' + classification.rdt015[k].description; break; }
								}
							}
							strHtml += '<td>' + cntryDesc + '</td>';
							strHtml += '<td>' + (data[i].reference_number_juristic_person || '') + '</td>';
							var flagDesc = data[i].flag_type_person || '';
							if (flagDesc && classification.rdtSBE01) {
								for (var k=0; k<classification.rdtSBE01.length; k++) {
									if (classification.rdtSBE01[k].cls_code == flagDesc) { flagDesc = flagDesc + ' - ' + classification.rdtSBE01[k].description; break; }
								}
							}
							strHtml += '<td>' + flagDesc + '</td>';
							strHtml += '<td>' + (data[i].dept_code || '') + '</td>';
							strHtml += '</tr>';
						}
						document.getElementById("dataTable").innerHTML = strHtml;
						page.updateTable();
					} else {
						page.updateTable();
					}
				},
				error: function(xhr, ajaxOptions, thrownError) {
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
				if (mode == "edit") {
					page.view(objDetail);
				}
			}, 1000);
		},
		nextPage: function(action) {
			mode = "add";
			if (action == 'Next') { numPage = numPage + 1; }
			else if (action == 'Previous') { numPage = numPage - 1; }
			else { numPage = 1; }
			page.search(numPage);
		},
		view: function(obj) {
			management.getListSbe(obj.data_date, function() {
				sbe = obj;
				objDetail = obj;
				_showLoading();

				var data = {};
				data.data_date = obj.data_date;
				data.reference_number = obj.reference_number;
				data.dept_code = obj.dept_code;
				data.OBJID = obj.OBJID;

				$.ajax({
					url: '/rdt/maintenance/sbr/sbe/detail',
					type: "POST",
					data: JSON.stringify(data),
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						sbe = res.sbe;
						finalSbe = res.finalSbe;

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

						document.getElementById("txt_cre_dte_tme").innerHTML = sbe.cre_dte_tme || '';
						document.getElementById("txt_upd_dte_tme").innerHTML = sbe.upd_dte_tme || '';
						document.getElementById("txt_user_id").innerHTML = sbe.user_id || '';
						document.getElementById("txt_dept_code").innerHTML = sbe.dept_code || '';
						document.getElementById("txt_sys_id").innerHTML = sbe.sys_id || '';

						document.getElementById("txt_data_date").innerHTML = sbe.data_date || '';
						document.getElementById("txt_reference_number").innerHTML = sbe.reference_number || '';
						document.getElementById("txt_behavioral_nature").innerHTML = sbe.behavioral_nature || '';
						document.getElementById("txt_behavior_description").innerHTML = sbe.behavior_description || '';
						document.getElementById("txt_types_reference_numbers_juristic_person").innerHTML = _getDesc(classification.rdt035, sbe.types_reference_numbers_juristic_person);
						document.getElementById("txt_country_reference_numbers_juristic_person").innerHTML = _getDesc(classification.rdt015, sbe.country_reference_numbers_juristic_person);
						document.getElementById("txt_reference_number_juristic_person").innerHTML = sbe.reference_number_juristic_person || '';
						document.getElementById("txt_flag_type_person").innerHTML = _getDesc(classification.rdtSBE01, sbe.flag_type_person);
						document.getElementById("txt_title").innerHTML = sbe.title || '';
						document.getElementById("txt_name").innerHTML = sbe.name || '';
						document.getElementById("txt_middle_name").innerHTML = sbe.middle_name || '';
						document.getElementById("txt_last_name").innerHTML = sbe.last_name || '';
						document.getElementById("txt_address").innerHTML = sbe.address || '';
						document.getElementById("txt_zip_code").innerHTML = sbe.zip_code || '';
						document.getElementById("txt_occupation").innerHTML = _getDesc(classification.rdt043, sbe.occupation);
						document.getElementById("txt_business_type_code").innerHTML = _getDesc(classification.rdt010, sbe.business_type_code);
						document.getElementById("txt_monthly_income").innerHTML = _fmtNum(sbe.monthly_income);
						document.getElementById("txt_registered_capital").innerHTML = _fmtNum(sbe.registered_capital);
						document.getElementById("txt_account_detail").innerHTML = sbe.account_detail || '';
						document.getElementById("txt_date_abnormality_discovered").innerHTML = _fmtDate(sbe.date_abnormality_discovered);
						document.getElementById("txt_flag_bank_deposit_account").innerHTML = _getDesc(classification.rdtSBE02, sbe.flag_bank_deposit_account);
						document.getElementById("txt_flag_electronic_money_account").innerHTML = _getDesc(classification.rdtSBE03, sbe.flag_electronic_money_account);

						document.getElementById("data-title").innerHTML = 'Reference : ' + sbe.reference_number;
						document.getElementById("detail").style.display = 'block';
					},
					error: function(xhr, ajaxOptions, thrownError) {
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

console.log("XXXXXXXXXXXXXXXXXXXX SBE md XXXXXXXXXXXXXXXX");
