var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var numPage = 1;
var data_type = '';
var page = function() {
	var data = {};
	var dataTable;
	var dataResults;
	var dataRow;
	var modaltitle = 'Legal Operations';
	var dataSelectRow = [];
	var submitMode;
	var rowID;
	var OBJID;

	return {

		init: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			dataTable = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 1, "type": "date-eu", "className": 'dt-body-center' }],"pageLength": paginationMax
			});

			$('#table tbody').on('dblclick', 'tr', function() {
				//var data = dataTable.row(this).data();
				//dataRow = this;
				rowID = this.getAttribute('data-index');
				OBJID = this.getAttribute('data-OBJID');
				page.showDetail(rowID);
			});

			$('#btn_search').on('click', function() {
				page.search();
			});

			$('#btn_edit').on('click', function() {
				$('#data_date').removeClass("is-invalid");
				$('#legal_operation_date').removeClass("is-invalid");
				$("#form-group_legal_operation_status .select2-selection--single").removeClass("is-invalid");
				$('#account_id').removeClass("is-invalid");
				page.openEditDetail('edit');
			});

			$('#btn_save').on('click', function() {
				page.submitData();
			});

			$('#btn_add').on('click', function() {
				$('#data_date').removeClass("is-invalid");
				$('#legal_operation_date').removeClass("is-invalid");
				$("#form-group_legal_operation_status .select2-selection--single").removeClass("is-invalid");
				$('#account_id').removeClass("is-invalid");
				page.openEditDetail('add');
			});

			$('#btn_remove').on('click', function() {
				page.removeSelectedRow();
			});

			$('#btn_modalSubmitDelete').on('click', function() {
				page.submitDeleteRow();
			});


			$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#datadate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#legaloperationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#search_dept_code').select2();
			$('#search_dept_code').append($("<option></option>").attr("value", '').text('All'));
			$('#dept_code').select2();
			$('#legal_operation_status').select2();

			//data.MandatoryField = ["data_date","organization_id","account_id","legal_operation_date","legal_operation_status"];
			data.MandatoryField = ["data_date", 'dept_code', 'account_id', "legal_operation_date", "legal_operation_status"];
			page.getBotClass();
			page.getDeptCode();
			//page.loadContent();

			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });
			});
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
		},

		loadContent: function() {
			var def = {};
			page.getBotClass();
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../crd/legaloperation/search",
				type: "POST",
				data: JSON.stringify(def),
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(results) {
					page.drawDataTable(results);
					data['results'] = results;
					if (data.detail != null) page.showDetail(data.rowID);

					$("div").tooltip({ container: 'body' });
					$("span").tooltip({ container: 'body' });

					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Error : " + xhr.status + " - " + xhr.statusText);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});
		},

		search: function() {
			$("#detail").hide();
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			var searchDataDate = $("#search_data_date").val();
			var searchAccountID = $("#search_account_id").val();
			data.search = {};
			data.search.data_date = $("#search_data_date").val();
			data.search.account_id = $("#search_account_id").val();
			data.search.dept_code = $("#search_dept_code").val();

			$.ajax({
				url: "../crd/legaloperation/search",
				type: "POST",
				data: JSON.stringify(data.search),
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(results) {
					dataTable.clear().draw();
					page.drawDataTable(results);
					data['results'] = results;

					$("div").tooltip({ container: 'body' });
					$("span").tooltip({ container: 'body' });

					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Error : " + xhr.status + " - " + xhr.statusText);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});

			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
			//console.log('data.search',data.search);
		},

		drawDataTable: function(results) {
			for (i = 0; i <= results.data.length - 1; i++) {
				var d = results.data[i]
				var checkbox = page.createActionCheckbox(i, d);
				var legal_operation_status = page.getDescriptionBotClass(d.legal_operation_status);
				//var trd = dataTable.row.add([checkbox, d.data_date, d.dept_code, d.account_id,  d.legal_operation_date, legal_operation_status]).draw(false).node();
				var trd = dataTable.row.add([checkbox, d.data_date, d.account_id, d.legal_operation_date, legal_operation_status, d.dept_code]).draw(false).node();
				$(trd).attr('data-index', i);
				$(trd).attr('data-OBJID', d.OBJID);
				//$.each(d, function( index, value ) { $(trd).attr('data-'+index, value); });
				//console.log('results.data',results.data);
			}
		},

		createActionCheckbox: function(index, data) {
			var state = (data.upd_dte_tme.length) ? 'c' : 'n';
			var title = (data.upd_dte_tme.length) ? 'Updated : ' + data.upd_dte_tme + ' -- ' + data.user_id : 'Created : ' + data.cre_dte_tme + ' -- ' + data.user_id;
			var checkbox = '';
			checkbox += ' <input type="checkbox" name="selectLegalOperation" id="checkbox_' + data.OBJID + '" ';
			checkbox += ' 		onchange="selectRowDelete(' + index + ',' + "'" + data.OBJID + "'" + ')">'
			checkbox += ' 	<div class="status circle circle-copy" data-original-title="" data-rowID="' + index + '" title="" class="btn_copy" onclick="selectRowCopy(' + index + ')"> ';
			checkbox += ' 		<i class="fas fa-copy" aria-hidden="true" ></i> ';
			checkbox += ' 	</div> ';
			checkbox += ' 	<div class="status status-state state-' + state + '" ';
			checkbox += ' 		data-toggle="tooltip" data-placement="right" title="" ';
			checkbox += ' 		data-original-title="' + title + '"> ';
			checkbox += ' 		<span data-original-title="" title="">c</span> ';
			checkbox += ' 	</div> ';

			return checkbox;
		},

		showDetail: function(rowID) {
			//var resultID = dataAttr.getAttribute('data-index');
			//var OBJID = dataAttr.getAttribute('data-OBJID');
			data.detail = {};
			data.detail = page.clone(data.results.data[rowID]);
			data.detail.organization_id = data.detail.dept_code;
			data['rowID'] = rowID;

			$("#detail").show();
			$.each(data.detail, function(index, value) {
				if ($("#txt_" + index)) {
					$("#txt_" + index).html(value);
				}
			});

			var legal_operation_status = page.getDescriptionBotClass(data.detail.legal_operation_status);
			$("#txt_legal_operation_status").html(legal_operation_status);
			$(".account_id").html(data.detail.account_id);


			var element = document.getElementById("detail");
			element.scrollIntoView({ behavior: 'smooth' });
		},

		openEditDetail: function(mode, i) {
			var addNew = (mode == 'add') ? ' New' : '';
			var inputElement = $("#editModal :input");
			$.each(inputElement, function(index, value) {
				var inputType = $(value).prop('nodeName');
				if (inputType.toLowerCase() == 'input' || inputType.toLowerCase() == 'select') {
					$(value).val('');
				}
			});

			if (mode == 'edit') {
				data['detailEdit'] = page.clone(data.detail);
				data.detailEdit.organization_id = data.detailEdit.dept_code;
				data.detailEdit.mode = 'edit';

				$.each(data.detailEdit, function(index, value) {
					if ($("#" + index)) {
						$("#" + index).val(value);
					}
				});
			} else if (mode == 'copy') {
				data['detailEdit'] = page.clone(data.results.data[i]);
				data.detailEdit.organization_id = data.detailEdit.dept_code;
				data.detailEdit.mode = 'copy';
				data.detailEdit.OBJID = '';
				$.each(data.detailEdit, function(index, value) {
					if ($("#" + index)) {
						$("#" + index).val(value);
					}
				});

			} else if (mode == 'add') {
				data['detailEdit'] = {};
				data.detailEdit.OBJID = '';
				data.detailEdit.mode = 'add';
				$.each(inputElement, function(index, value) {
					var inputType = $(value).prop('nodeName');
					if (inputType.toLowerCase() == 'input' || inputType.toLowerCase() == 'select') {
						data.detailEdit[$(value).attr('id')] = '';
					}
				});
			}

			data.detailEdit['mode'] = mode;
			page.getBotClass();
			page.genOptionBotClass(data.detailEdit);
			page.setOptionBotClass(data.detailEdit);

			$.each(data.MandatoryField, function(index, value) { $("#" + value).css("background-color", "#fff"); });
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			$("#modaltitle").html(mode + addNew + ' ' + modaltitle);
		},

		submitDataValidation: function() {
			var isValid = true;
			var legal_operation_status = $('#legal_operation_status').val();
			if ($("#dept_code").val() == null) {
				try { $("#dept_code").val($("#dept_code option:first-child").val()); } catch (e) { }
			}

			if (legal_operation_status == '') {
				$("#form-group_legal_operation_status .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_legal_operation_status .select2-selection--single").removeClass("is-invalid");
			}
			$.each(data.MandatoryField, function(index, value) {
				$("#" + value).css("background-color", "#fff");
				if ($("#" + value).length) {
					if ($("#" + value).val() == null || $("#" + value).val() == '') {
						$("#" + value).addClass("is-invalid");
						isValid = false;
					}
				}
			});


			return isValid;
		},

		submitData: function() {
			var isValid = page.submitDataValidation();
			if (isValid == true) {
				$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
				$.each(data.detailEdit, function(index, value) {
					if ($("#" + index).length) {
						data.detailEdit[index] = $("#" + index).val();
						console.log(index, $("#" + index).val());
					}
				});
				data.detailEdit['sys_id'] = 'RDT';
				$("#editModal").modal("hide");
				console.log('submit data', data.detailEdit);

				$.ajax({
					url: "../crd/legaloperation/processing",
					type: "POST",
					data: JSON.stringify(data.detailEdit), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						if (res.status.toUpperCase() == "SUCCESS") {
							toastr.info(res.msg);
							page.updateTable();
						} else {
							toastr.error(res.msg);
							console.log(res.exception);
						}
						setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
					}, error: function(xhr, ajaxOptions, thrownError) {
						toastr.error("Error : " + xhr.status + " - " + xhr.statusText);
						setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
					}
				});

				$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
				setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);

			} else {
				toastr.error("Please Input Required Field");
			}
		},

		removeSelectedRow: function() {
			var size = dataSelectRow.length;
			if (size > 0) {
				$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
				$("#modal_delete_data").html(size);

			} else {
				toastr.error('Please select row.');
			}
		},

		submitDeleteRow: function() {
			$("#modal-delete").modal("hide");
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../crd/legaloperation/remove",
				type: "POST",
				data: JSON.stringify(dataSelectRow), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					//console.log(res);
					//console.log(res.status);
					if (res.status.toUpperCase() == "SUCCESS") {
						toastr.info(res.msg);
						page.updateTable();
					} else {
						toastr.error(res.msg);
					}

					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}, error: function(xhr, ajaxOptions, thrownError) {
					//console.log("xhr",xhr,"ajaxOptions",ajaxOptions,"thrownError",thrownError)
					toastr.error("Error : " + xhr.status + " - " + xhr.statusText);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});

			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#editModal").modal("hide"); }, 500);
		},

		getBotClass: function() {
			var datadate = $("#datadate").val();
			data.getBotClass = {};
			data.getBotClass.clsID = [039];
			data.getBotClass.dataDate = datadate;

			$.ajax({
				url: "../crd/legaloperation/getbotcls",
				type: "POST",
				data: JSON.stringify(datadate), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					//console.log(res);
					data.botClass = res;

				}, error: function(xhr, ajaxOptions, thrownError) {
					console.log("Error : " + xhr.status + " - " + xhr.statusText);
				}
			});

		},

		getDeptCode: function() {
			var data = {};

			$.ajax({
				url: "../crd/legaloperation/getdeptcode",
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					var perm = res.perm;
					var permArray = perm.split(",");

					$('#search_dept_code').html('');
					$('#search_dept_code').append($("<option></option>").attr("value", '').text('All'));
					//$('#dept_code').append($("<option></option>").attr("value", 'All') .text('All'));
					for (var i = 0; i < permArray.length; i++) {
						$('#search_dept_code').append($("<option></option>").attr("value", permArray[i]).text(permArray[i]));
						$('#dept_code').append($("<option></option>").attr("value", permArray[i]).text(permArray[i]));
					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					console.log("Error : " + xhr.status + " - " + xhr.statusText);
				}
			});

		},

		genOptionBotClass: function() {
			$('#legal_operation_status').find('option').remove();
			$('#legal_operation_status').append($("<option></option>").attr("value", '').text('Not Selected'));
			$.each(data.botClass.LegalOperationStatus, function(key, value) {
				$('#legal_operation_status').append($("<option></option>")
					.attr("value", value.cls_code)
					.text(value.cls_code + '-' + value.description));
			});

			//			$('#search_dept_code') .append($("<option></option>").attr("value", 'All') .text('All'));
			//			$.each(data.botClass.LegalOperationStatus, function(key, value) {
			//				$('#legal_operation_status') .append($("<option></option>")
			//						.attr("value", value.cls_code)
			//						.text(value.cls_code+'-'+value.description));
			//			});
		},

		setOptionBotClass: function(dataEdit) {
			if (dataEdit.legal_operation_status) {
				if (dataEdit.legal_operation_status.length) $("#legal_operation_status").val(dataEdit.legal_operation_status);
			}
		},

		getDescriptionBotClass: function(cls_code) {
			var LegalOperationStatusDesc = cls_code;
			if (data.botClass.LegalOperationStatus) {
				var botClassLegalOperationStatusDesc = data.botClass.LegalOperationStatus.filter(function(obj) {
					return obj.cls_code == cls_code;
				});

				if (botClassLegalOperationStatusDesc.length > 0)
					LegalOperationStatusDesc = botClassLegalOperationStatusDesc[0].cls_code + " - " + botClassLegalOperationStatusDesc[0].description
			}

			return LegalOperationStatusDesc;
		},

		selectRow: function(OBJID, Checked) {

			var size = Object.keys(dataSelectRow).length;
			var findRow = false;

			for (var i = 0, len = dataSelectRow.length; i < len; i++) {
				if (dataSelectRow[i] == OBJID) {
					findRow = true; break;
				}
			}

			if (findRow == false) {
				if (Checked == true) {
					dataSelectRow.push(OBJID);
				}
			} else { // findRow==true
				if (Checked == false) {
					dataSelectRow = dataSelectRow.filter(function(obj) {
						return obj !== OBJID;
					});
				}
			}

		},

		updateTable: function() {
			try {

				dataTable.clear().draw();
				//dataTable.destroy();

				page.search();
				$(document).ready(function() {
					$("div").tooltip({ container: 'body' });
					$("span").tooltip({ container: 'body' });
				});
				setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
			} catch (e) {
				setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
			}
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
		},

		showData: function(id) {
			var element = document.querySelector('#' + id);
			var display = element.style.display;
			//console.log("ID : ",id);
			//console.log("display : ",display);
			if (display == 'none') {
				//document.getElementById(id).style.display = "";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-up"></i>';
				$("#" + id).show(500);
			} else {
				//document.getElementById(id).style.display = "none";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-down"></i>';
				$("#" + id).hide(500);
			}
		},

		selectCreditAccount: function(id) {
			//			objSelected = {};
			//			objSelected.id = id;
			//			$("#search_select_entity").val('');
			//			document.getElementById("dataTableCreditAccount").innerHTML= '';
			//			document.getElementById("btnSearchCreditAccount").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			//			document.getElementById("btnSearchCreditAccount").disabled = false;

			var table = $("#tableCreditAccount").DataTable();
			$("#modalCreditAccount").modal({ backdrop: "static", keyboard: false, show: true });
		},

		searchCreditAccount: function() {
			console.log('searchCreditAccount');

			var search_select_CreditAccount = $("#search_select_CreditAccount").val() || '';

			if (search_select_CreditAccount != '') {
				document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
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
						console.log('get account id');
						console.log(res);
						var option = res.data;
						var strHtml = '';
						option.forEach(option => {
							//option.id = objSelected.id;
							var obj = JSON.stringify(option);
							strHtml += "<tr ondblclick='page.selectRoleCreditAccount(" + obj + ")'>";
							strHtml += '<td>' + option.account_id + '</td>';
							strHtml += '<td>'+option.entity_id+'</td>';
							strHtml += '<td>'+option.original_contract_number+'</td>';
							strHtml += '</tr>'
						});

						document.getElementById("dataTableCreditAccount").innerHTML = strHtml;
						setTimeout(function() { page.updateTableCreditAccount(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCreditAccount").innerHTML = '';
						setTimeout(function() { page.updateTableCreditAccount(); }, 300);
						toastr.error("Search Data Error");
					}
				});
			}
		},

		selectRoleCreditAccount: function(obj) {
			//document.getElementById(obj.id).value = obj.account_id;
			$("#account_id").val(obj.account_id);
			$("#search_select_CreditAccount").val('');
			setTimeout(function() { $("#modalCreditAccount").modal("hide"); }, 100);
		},

		updateTableCreditAccount: function() {
			$("#tableCreditAccount").DataTable();
			document.getElementById("btnSearchCreditAccount").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCreditAccount").disabled = false;
		},

		clone: function(obj) {
			return $.extend(true, {}, obj);
		},

		merge: function(obj1, obj2) {
			return $.extend(obj1, obj2);
		},

		today: function() {
			var today = new Date();
			var date = today.getDate() + '/' + (today.getMonth() + 1) + '/' + today.getFullYear();
			var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();

			return date;
		},

	};

}();

function selectRowCopy(rowID) {
	$('#data_date').removeClass("is-invalid");
	$('#legal_operation_date').removeClass("is-invalid");
	$("#form-group_legal_operation_status .select2-selection--single").removeClass("is-invalid");
	$('#account_id').removeClass("is-invalid");
	page.openEditDetail('copy', rowID);
}
function selectRowDelete(i, OBJID) {
	var cb = document.querySelector('#checkbox_' + OBJID);
	page.selectRow(OBJID, cb.checked);
}

jQuery(document).ready(function() {
	page.init();

});
