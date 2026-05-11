var selectRemove = [];
var configData = {};
var mode = 'add';

var AF1_CONFIG = {
	PWD_ENCRYPTKEY: '',
	PWD_MINLEN: 0,
	PWD_HIST: 0,
	PWD_CHGDAY: 0,
	PWD_CPX: ''
};

var page = (function() {

	var table;
	var resData = [];
	var selectedIndex = -1;

	/* =======================
	   LOADING MODAL (jQuery modal)
	======================= */
	var lastActiveEl = null;
	var d = {};

	function showLoading() {
		lastActiveEl = document.activeElement; // จำ element ที่ focus อยู่ (เช่นปุ่ม Save)
		$("#loadingModal").modal({
			backdrop: "static",
			keyboard: false,
			show: true,
			focus: false // สำคัญ: ไม่ให้ bootstrap บังคับ focus เข้า loadingModal
		});
	}

	function hideLoading() {
		var lm = document.getElementById("loadingModal");

		// ถ้า focus อยู่ใน loadingModal ให้ย้ายออกก่อน
		if (lm && lm.contains(document.activeElement)) {
			document.activeElement.blur();
		}

		// คืน focus กลับไปจุดเดิม (เช่น Save button ใน editModal)
		if (lastActiveEl && typeof lastActiveEl.focus === "function") {
			try { lastActiveEl.focus(); } catch (e) { }
		}

		$("#loadingModal").modal("hide");
	}


	/* =======================
	   MODAL HELPERS (jQuery modal)
	======================= */
	function showModal(id) {
		var $el = $("#" + id);
		if ($el.length === 0) { console.error(id + " not found"); return; }
		$el.modal({ backdrop: "static", keyboard: false, show: true });
	}

	function hideModal(id) {
		var $el = $("#" + id);
		if ($el.length === 0) return;
		$el.modal("hide");
	}

	/* =======================
	   TOASTR HELPERS
	======================= */
	function toastSuccess(text) {
		if (window.toastr) toastr.success(text || "Success");
		else console.log("SUCCESS:", text);
	}

	function toastError(text) {
		if (window.toastr) toastr.error(text || "Error");
		else console.error("ERROR:", text);
	}

	function toastWarning(text) {
		if (window.toastr) toastr.warning(text || "Warning");
		else console.warn("WARNING:", text);
	}

	/* =======================
	   DATEPICKER (datetimepicker + moment)
	   ใช้ format DD/MM/YYYY ตามที่คุณต้องการ
	======================= */
	function initDatePicker() {
		try {
			// Search Effective Date
			if ($('#search_eff_date_picker').length && $.fn.datetimepicker) {
				$('#search_eff_date_picker').datetimepicker({ format: 'DD/MM/YYYY' });
			} else if ($('#search_eff_date').length && $.fn.datetimepicker) {
				$('#search_eff_date').datetimepicker({ format: 'DD/MM/YYYY' });
			}

			if ($('#effective_date_picker').length && $.fn.datetimepicker) {
				$('#effective_date_picker').datetimepicker({
					format: 'DD/MM/YYYY'
				});
			}

			if ($('#expire_date_picker').length && $.fn.datetimepicker) {
				$('#expire_date_picker').datetimepicker({
					format: 'DD/MM/YYYY'
				});
			}

		} catch (e) {
			console.warn("initDatePicker error:", e);
		}
	}

	/* =======================
	   FORM HELPERS
	======================= */
	function clearForm() {
		$("#user_id").val('').removeClass("is-invalid").prop("disabled", false);
		$("#user_name").val('').removeClass("is-invalid");
		$("#password").val('').removeClass("is-invalid");
		$("#effective_date").val('').removeClass("is-invalid");
		$("#expire_date").val('').removeClass("is-invalid");
		$("#acc_locked").val('').removeClass("is-invalid");
		$("#remark").val('').removeClass("is-invalid");
		$("#force_change_pwd").val('').removeClass("is-invalid");
	}

	function fillForm(d) {
		d = d || {};
		$("#user_id").val(d.userid || '');
		$("#user_name").val(d.username || '');
		$("#password").val(d.password || '');
		$("#effective_date").val(d.effdate || '');
		$("#expire_date").val(d.expdate || '');
		$("#acc_locked").val(d.acc_locked || '');
		$("#remark").val(d.remark || '');
		$("#force_change_pwd").val(d.force_change_pwd || '');
	}

	function validateForm() {
		var ok = true;

		function required(id) {
			var $el = $("#" + id);
			var v = ($el.val() || "").trim();

			if (v === "") {
				$el.addClass("is-invalid");
				ok = false;
			} else {
				$el.removeClass("is-invalid");
			}
		}

		required("user_id");
		required("user_name");
		required("password");
		required("acc_locked");
		required("effective_date");
		required("expire_date");
		required("force_change_pwd");

		return ok;
	}

	function validatePasswordByPolicy(pwd, userId) {

		pwd = (pwd || '').trim();
		userId = (userId || '').trim();

		if (!pwd) {
			return { ok: false, msg: 'กรุณากรอก Password' };
		}

		var minLen = parseInt(AF1_CONFIG.PWD_MINLEN || 0, 10);
		if (minLen > 0 && pwd.length < minLen) {
			return { ok: false, msg: 'Password ต้องมีอย่างน้อย ' + minLen + ' ตัวอักษร' };
		}

		if (userId && pwd.toLowerCase().includes(userId.toLowerCase())) {
			return { ok: false, msg: 'Password ห้ามมี User Id อยู่ในรหัสผ่าน' };
		}

		var cpx = (AF1_CONFIG.PWD_CPX || 'NO').toUpperCase();
		if (cpx === 'YES') {
			var hasUpper = /[A-Z]/.test(pwd);
			var hasLower = /[a-z]/.test(pwd);
			var hasDigit = /[0-9]/.test(pwd);
			var hasSpecial = /[^A-Za-z0-9]/.test(pwd);

			if (!hasUpper) return { ok: false, msg: 'Password ต้องมีตัวพิมพ์ใหญ่ (A-Z) อย่างน้อย 1 ตัว' };
			if (!hasLower) return { ok: false, msg: 'Password ต้องมีตัวพิมพ์เล็ก (a-z) อย่างน้อย 1 ตัว' };
			if (!hasDigit) return { ok: false, msg: 'Password ต้องมีตัวเลข (0-9) อย่างน้อย 1 ตัว' };
			if (!hasSpecial) return { ok: false, msg: 'Password ต้องมีอักขระพิเศษ (!,$,#,%,...) อย่างน้อย 1 ตัว' };
		}

		return { ok: true };
	}

	/* =======================
	   PUBLIC
	======================= */
	return {

		loadAf1PasswordConfig: function() {
			return $.ajax({
				url: '../utilities/af1logon/getConfigMap',
				type: 'GET',
				dataType: 'json',
				success: function(res) {
					res = res || {};

					AF1_CONFIG.PWD_ENCRYPTKEY = res.PWD_ENCRYPTKEY || '';
					AF1_CONFIG.PWD_MINLEN = parseInt(res.PWD_MINLEN || 0, 10);
					AF1_CONFIG.PWD_HIST = parseInt(res.PWD_HIST || 0, 10);
					AF1_CONFIG.PWD_CHGDAY = parseInt(res.PWD_CHGDAY || 0, 10);
					AF1_CONFIG.PWD_CPX = res.PWD_CPX || 'NO';

					console.log('AF1_CONFIG loaded', AF1_CONFIG);
				},
				error: function() {
					toastError('Cannot load AF1 password configuration');
				}
			});
		},

		init: function() {

			initDatePicker();

			var strHtml = '<thead><tr>';
			strHtml += '<th width="10px"></th>';
			strHtml += '<th>User Id</th>';
			strHtml += '<th>User Name</th>';
			strHtml += '<th>Effective Date</th>';
			strHtml += '<th>End Date</th>';
			strHtml += '<th>Remark</th>';
			strHtml += '</tr></thead>';
			strHtml += '<tbody id="dataTableAf1"></tbody>';

			$("#table").html(strHtml);

			page.updateTable();
			page.search();

			setTimeout(function() { hideLoading(); }, 300);
		},

		search: function() {
			document.getElementById("detail").style.display = 'none';

			showLoading();

			var req = {
				effdate: $("#search_eff_date").val() || '',
				userid: $("#search_user_id").val() || ''
			};

			$.ajax({
				url: '../utilities/af1logon/search',
				type: "POST",
				data: JSON.stringify(req),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",

				success: function(res) {
					resData = res || [];
					selectedIndex = -1;
					selectRemove = [];

					if (table) {
						table.clear().draw();
						table.destroy();
						table = null;
					}

					var str = '';
					for (var i = 0; i < resData.length; i++) {
						var r = resData[i];
						str += `<tr onclick="page.selectRow(${i})">
              <td style="text-align:center;">
                <input type="checkbox" name="selectRow" value="${r.userid || ''}"
                  onclick="event.stopPropagation()"
                  onchange="page.selectRowDelete()">
              </td>
              <td>${r.userid || ''}</td>
              <td>${r.username || ''}</td>
              <td>${r.effdate || ''}</td>
              <td>${r.expdate || ''}</td>
              <td>${r.remark || ''}</td>
            </tr>`;
					}

					$("#dataTableAf1").html(str);

					// init ใหม่ให้เหมือน pattern ที่คุณใช้
					page.clearDetail();
					setTimeout(function() {
						page.updateTable();
						hideLoading();

					}, 500);
				},

				error: function() {
					$("#dataTableAf1").html('');

					if (table) {
						table.clear().draw();
						table.destroy();
						table = null;
					}

					page.updateTable();
					page.clearDetail();

					toastError("Search Data Error");
					setTimeout(function() { hideLoading(); }, 300);
				}
			});
		},

		updateTable: function() {

			// ให้ sort วันที่ DD/MM/YYYY ได้ถูกต้อง
			if ($.fn.dataTable && $.fn.dataTable.moment) {
				$.fn.dataTable.moment('DD/MM/YYYY');
			}

			var paginationMax = 10; // ปรับได้ตามต้องการ

			table = $("#table").DataTable({
				order: [[1, 'asc']],
				searching: false,
				autoWidth: false,
				responsive: true,
				pageLength: paginationMax,
				columnDefs: [
					{ width: 15, targets: 0, orderable: false }, // checkbox
					{ width: 80, targets: 1 },  // User Id
					{ width: 160, targets: 2 }, // User Name
					{ width: 110, targets: 3 }, // Effective Date
					{ width: 110, targets: 4 }, // Expire Date
					{ width: 250, targets: 5 }  // Remark
				]
			});

			// reset checkbox state
			$('input[name="selectRow"]').prop("checked", false);
			selectRemove = [];

			var selectAllEl = document.getElementById("selectAll");
			if (selectAllEl) selectAllEl.checked = false;
		},

		selectRow: function(index) {
			selectedIndex = index;
			d = resData[index] || {};

			$("#data-title").text("User Id : " + (d.userid || '-'));
			$("#detailUserName").text(d.username || '');
			$("#detailEffDate").text(d.effdate || '');
			$("#detailExpDate").text(d.expdate || '');
			$("#detailPassword").text(d.password || '');
			$("#detailAccLocked").text(d.acc_locked || '');
			$("#detailRemark").text(d.remark || '');
			$("#detailForceChangePwd").text(d.force_change_pwd || '');

			document.getElementById("detail").style.display = 'block';

			page.loadHistory(d.userid);
		},

		clearDetail: function() {
			$("#data-title").text("User Id : -");
			$("#detailUserName,#detailEffDate,#detailExpDate,#detailPassword,#detailAccLocked,#detailRemark").text('');
			$("#dataTableAuditLogDTL").html('');
		},
		loadHistory: function(userId) {
			userId = (userId || '').trim();
			if (!userId) {
				$("#dataTableAuditLogDTL").html('');
				return;
			}

			$.ajax({
				url: '../utilities/af1logon/history',
				type: "POST",
				data: JSON.stringify({ userId: userId }),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				success: function(res) {
					res = res || [];

					// ตาราง 4 คอลัมน์: No, Field-Name, Old Value, New Value
					if (res.length === 0) {
						$("#dataTableAuditLogDTL").html(
							"<tr><td colspan='4' style='text-align:center;color:#999;'>No history</td></tr>"
						);
						return;
					}

					var html = "";
					for (var i = 0; i < res.length; i++) {
						var r = res[i] || {};
						html += "<tr>";
						html += "<td style='width:50px; text-align:center;'>" + (i + 1) + "</td>";
						html += "<td style='word-break:break-all;'>" + (r.old_pwd || '-') + "</td>";
						html += "<td style='word-break:break-all;'>" + (r.new_pwd || '-') + "</td>";
						html += "</tr>";
					}

					$("#dataTableAuditLogDTL").html(html);
				},
				error: function() {
					$("#dataTableAuditLogDTL").html(
						"<tr><td colspan='4' style='text-align:center;color:red;'>Load history error</td></tr>"
					);
				}
			});
		},


		/* =======================
		   ADD / EDIT
		======================= */
		addUser: function() {
			mode = 'add';
			clearForm();
			$("#modaltitle").text("Add AF1 Logon");
			showModal('editModal');

			// ให้ datepicker ทำงานใน modal แน่นอน
			setTimeout(function() { initDatePicker(); }, 200);
		},

		editUser: function() {
			if (selectedIndex < 0) {
				toastWarning("กรุณาเลือกแถวที่ต้องการแก้ไข");
				return;
			}

			mode = 'edit';
			clearForm();
			fillForm(resData[selectedIndex]);
			$("#user_id").prop("disabled", true);
			$("#modaltitle").text("Edit AF1 Logon");
			showModal('editModal');

			setTimeout(function() { initDatePicker(); }, 200);
		},

		submit: function() {

			if (!validateForm()) {
				toastWarning("Required Data");
				return;
			}

			var userId = $("#user_id").val();
			var pwd = $("#password").val();

			var chk = validatePasswordByPolicy(pwd, userId);
			if (!chk.ok) {
				toastWarning(chk.msg);
				$("#password").addClass("is-invalid");
				return;
			}
			$("#password").removeClass("is-invalid");

			var payload = {
				mode: mode,
				data: {
					userid: $("#user_id").val(),
					username: $("#user_name").val(),
					password: $("#password").val(),
					effdate: $("#effective_date").val(),
					expdate: $("#expire_date").val(),
					acc_locked: $("#acc_locked").val(),
					remark: $("#remark").val(),
					force_change_pwd: $("#force_change_pwd").val()
				}
			};
			

			$.ajax({
				url: '../utilities/af1logon/processing',
				type: "POST",
				data: JSON.stringify(payload),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",

				success: function(res) {
					if (res && res.status === "SUCCESS") {
						hideModal('editModal');
						toastSuccess(res.msg || "Save Success!");
						page.search();
					} else {
						toastError((res && res.msg) ? res.msg : "Save failed");
					}
				},

				error: function() {
					toastError("Save error");
				}
			});
		},

		/* =======================
		   DELETE
		======================= */
		selectRowDelete: function() {
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function() {
				selectRemove.push($(this).val());
			});
		},

		removeUser: function() {
			if (selectRemove.length === 0) {
				toastWarning("กรุณาเลือกแถวที่ต้องการลบ");
				return;
			}
			$("#modal_delete_data").text(selectRemove.length);
			showModal('modal-delete');
		},

		confirmRemove: function() {
			hideModal('modal-delete');
			showLoading();

			$.ajax({
				url: '../utilities/af1logon/remove',
				type: "POST",
				data: JSON.stringify({ userids: selectRemove.join(",") }),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",

				success: function(res) {
					setTimeout(function() { hideLoading(); }, 300);

					if (res && res.status === "SUCCESS") {
						toastSuccess(res.msg || "Delete Success!");
						page.search();
					} else {
						toastError((res && res.msg) ? res.msg : "Delete failed");
					}
				},

				error: function() {
					setTimeout(function() { hideLoading(); }, 300);
					toastError("Delete error");
				}
			});
		},
		clearUser: function() {
			showLoading();

					$.ajax({
						url: '../utilities/af1logon/clearUser',
						type: "POST",
						data: JSON.stringify({ userid: d.userid }),
						contentType: 'application/json; charset=utf-8',
						dataType: "json",

						success: function(res) {
							setTimeout(function() { hideLoading(); }, 300);

							if (res && res.status === "SUCCESS") {
								toastSuccess(res.msg || "Clear Bad Password Success!");

							} else {
								toastError((res && res.msg) ? res.msg : "Clear Bad Password failed");

							}
						},

						error: function() {
							setTimeout(function() { hideLoading(); }, 300);
							toastError("Clear Bad Password error");
						}
					});
				}
	};

})();

$(document).ready(function() {
	page.loadAf1PasswordConfig().always(function() {
		page.init();
	});
});
