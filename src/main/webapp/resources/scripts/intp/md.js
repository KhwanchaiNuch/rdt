var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str036 = ''; var strINTP11 = ''; var strINTP14 = ''; var strINTP15 = '';
var rdt036 = {}; var rdtINTP11 = {}; var rdtINTP14 = {}; var rdtINTP15 = {};
//var listinterestplan = [];
var rdt = [];
var permRunGraph = [];
var numPage = 1;

var interestplan = {};
var finalinterestplan = {};
var InterestIntr = {};


var PrgMode = 'MANAGEMENT';
var objDetail = null;
var page = function() {
	return {
		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }], "pageLength": paginationMax
			});

			page.loadContent();

		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../crd/interestplan/getList?fq=D&ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					console.log("Detail : ", res);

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
					document.getElementById("search_dept_code").innerHTML = strHtml;

					strHtml = '';
					var permGrp = res.permGrp;
					if (permGrp != '' && permGrp != null) {
						var permGrpArray = permGrp.split(",");
						for (var i = 0; i < permGrpArray.length; i++) {
							strHtml += '<option value="' + permGrpArray[i] + '">' + permGrpArray[i] + '</option>';
						}
					}
					document.getElementById("dept_code").innerHTML = strHtml;

					rdt036 = classification.rdt036;

					rdtINTP11 = classification.rdtINTP11;
					rdtINTP14 = classification.rdtINTP14;
					rdtINTP15 = classification.rdtINTP15;

					str036 = '<option value="">--Select Option--</option>';
					rdt036.forEach(obj => { str036 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });


					strINTP11 = '<option value="">--Select Option--</option>';
					rdtINTP11.forEach(obj => { strINTP11 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strINTP14 = '<option value="">--Select Option--</option>';
					rdtINTP14.forEach(obj => { strINTP14 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					strINTP15 = '<option value="">--Select Option--</option>';
					rdtINTP15.forEach(obj => { strINTP15 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });



					$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
					$('#search_account_id').text();
					$('#search_reference_rate_id').text();
					$('#search_dept_code').select2();
					$('#search_Frequency').select2();

					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}

			});
		},
		search: function(p) {
			console.log("search");
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = '';


			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			//rdt019 = classification.rdt019; 
			//rdt046 = classification.rdt046; 
			//rdtAPP_17 = classification.rdtAPP_17;

			numPage = p;
			configData.page = numPage;



			configData.data_date = $("#search_data_date").val() || '';
			configData.account_id = $("#search_account_id").val() || '';
			configData.reference_rate_id = $("#search_reference_rate_id").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';
			//configData.Frequency = $("#search_Frequency").val() || '';
			console.log('configData : ', configData);

			$.ajax({
				url: '/rdt/maintenance/crd/interestplan/search',
				type: "POST",
				data: JSON.stringify(configData), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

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
							strHtml += '<td>';

							strHtml += '<input type="checkbox" name="selectRow" value="' + data[i].OBJID + '" onchange="management.selectRowDelete()">';
							if (data[i].permAdd == "true") {
								strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy(" + obj + ")'></i></div>";
							} else {
								strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
							}

							var stateDes = "Created";
							if (data[i].state == 'c') { stateDes = "Updated" }
							strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="' + stateDes + ' : ' + data[i].text + '"><span >' + data[i].state + '</span></div>';


							strHtml += '</td>';
							strHtml += '<td>' + data[i].data_date + '</td>';
							strHtml += '<td><span>' + data[i].account_id + '</span></td>';
							strHtml += '<td><span>' + data[i].interest_rate_effective_date + '</span></td>';
							strHtml += '<td><span>' + data[i].interest_rate_end_date + '</span></td>';
							strHtml += '<td><span>' + data[i].reference_rate_id + '</span></td>';
							strHtml += '<td><span>' + data[i].margin_or_interest_rate + '</span></td>';

							strHtml += '<td>' + data[i].display_name_rdt + '</td>';

							strHtml += '<td>' + data[i].dept_code + '</td>';
							strHtml += '</tr>';
						}
						document.getElementById("dataTable").innerHTML = strHtml;
						page.updateTable();

					} else {
						page.updateTable();
					}


				}, error: function(xhr, ajaxOptions, thrownError) {
					page.updateTable();
					toastr.error("Search Data Error");
				}

			});
		},
		updateTable: function() {
$.fn.dataTable.moment('DD/MM/YYYY');
			var table = $("#table").DataTable({
				"order": [[1, "desc"], [3, "asc"], [4, "asc"]],
				"columnDefs": [
					{ width: 50, targets: 0 },
					{ width: 50, targets: 1 },
					{ width: 120, targets: 2 },
					{ width: 60, targets: 3 },
					{ width: 60, targets: 4 },
					{ width: 60, targets: 5 },
					{ width: 60, targets: 6 },
					{ width: 50, targets: 8 }
				], "pageLength": paginationMax
			});
			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });
			});
			setTimeout(function() {
				$("#loadingModal").modal("hide");
				if (mode == "edit") {
					page.view(objDetail);
				}
			}, 1000);


		},
		nextPage: function(action) {
			mode = "add";
			if (action == 'Next') {
				numPage = numPage + 1;
			} else if (action == 'Previous') {
				numPage = numPage - 1;
			} else {
				numPage = 1;
			}
			page.search(numPage);

		},
		view: function(obj) {
			//var objReq = obj;
			//interestplan = obj;
			objDetail = obj;
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });


			interestplan = {};
			finalinterestplan = {};
			InterestIntr = {};

			var data = {};
			data.reference_rate_id = obj.reference_rate_id;
			data.OBJID = obj.OBJID;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;
			data.account_id = obj.account_id;

			console.log('data : ', data);

			$.ajax({
				url: '/rdt/maintenance/crd/interestplan/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("detail : ", res);
					interestplan = res.interestplan;
					/*################history#####################*/

					var history = res.history;
					var strHtml = '';

					if (history.length > 0) {
						history.forEach(element => {
							var obj = JSON.stringify(element);
							strHtml += "<li class='nav-item'><a  class='av-link' onclick='pageHistory.showHistory(" + obj + ");'> <i class='nav-link-icon lnr-inbox'></i><span>&nbsp;version " + element.value + "</span></a></li>";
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



					document.getElementById("txt_cre_dte_tme").innerHTML = interestplan.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = interestplan.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = interestplan.user_id;
					document.getElementById("txt_dept_code").innerHTML = interestplan.dept_code;
					document.getElementById("txt_sys_id").innerHTML = interestplan.sys_id;

					//document.getElementById("data-title").innerHTML = 'Reference Rate ID : '+ interestplan.reference_rate_id ;/*+' ' + obj.real_group_name;*/ 


					document.getElementById("txt_data_date").innerHTML = obj.data_date;
					document.getElementById("txt_account_id").innerHTML = '<span>' + obj.account_id + '</span>';
					document.getElementById("txt_interest_rate_effective_date").innerHTML = '<span>' + obj.interest_rate_effective_date + '</span>';
					document.getElementById("txt_interest_rate_end_date").innerHTML = '<span>' + obj.interest_rate_end_date + '</span>';
					document.getElementById("txt_tier_by_balance_threshold").innerHTML = '<span>' + obj.tier_by_balance_threshold.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</span>';
					document.getElementById("txt_reference_rate_id").innerHTML = '<span>' + obj.reference_rate_id + '</span>';

					document.getElementById("txt_other_interest_calculation_description").innerHTML = '<span>' + obj.other_interest_calculation_description + '</span>';
					document.getElementById("txt_margin_or_interest_rate").innerHTML = '<span>' + obj.margin_or_interest_rate + '</span>';
					
					var interest_calculation = obj.interest_calculation;
					var interest_calculation_obj = rdt036.find(eml => eml.cls_code == obj.interest_calculation);
					if (interest_calculation_obj) {
						interest_calculation = interest_calculation_obj.cls_code + " - " + interest_calculation_obj.description;
					} 
					document.getElementById("txt_interest_calculation").innerHTML = '<span>'+interest_calculation+'</span>'; 

								
					//document.getElementById("txt_whole_amount_interest_calculation_flag").innerHTML = '<span>'+obj.whole_amount_interest_calculation_flag+'</span>'; 
					var whole_amount_interest_calculation_flag_obj = rdtINTP11.find(eml => eml.cls_code == obj.whole_amount_interest_calculation_flag);
					if (whole_amount_interest_calculation_flag_obj) {
						document.getElementById("txt_whole_amount_interest_calculation_flag").innerHTML = whole_amount_interest_calculation_flag_obj.cls_code + " - " + whole_amount_interest_calculation_flag_obj.description;
					} else {
						document.getElementById("txt_whole_amount_interest_calculation_flag").innerHTML = obj.whole_amount_interest_calculation_flag;
					}

					document.getElementById("txt_fixed_rate_quoted_from_reference_rate_id").innerHTML = '<span>' + obj.fixed_rate_quoted_from_reference_rate_id + '</span>';
					document.getElementById("txt_fixed_rate_quoted_from_reference_rate_margin").innerHTML = '<span>' + obj.fixed_rate_quoted_from_reference_rate_margin + '</span>';

					var flat_rate_flag_obj = rdtINTP14.find(eml => eml.cls_code == obj.flat_rate_flag);
					if (flat_rate_flag_obj) {
						document.getElementById("txt_flat_rate_flag").innerHTML = flat_rate_flag_obj.cls_code + " - " + flat_rate_flag_obj.description;
					} else {
						document.getElementById("txt_flat_rate_flag").innerHTML = obj.flat_rate_flag;
					}

					var billing_interest_flag_obj = rdtINTP15.find(eml => eml.cls_code == obj.billing_interest_flag);
					if (billing_interest_flag_obj) {
						document.getElementById("txt_billing_interest_flag").innerHTML = billing_interest_flag_obj.cls_code + " - " + billing_interest_flag_obj.description;
					} else {
						document.getElementById("txt_billing_interest_flag").innerHTML = obj.billing_interest_flag;
					}




					$("span").tooltip({ container: 'body' });
					/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
					document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/

					document.getElementById("detail").style.display = 'block';
					document.getElementById("data-title").innerHTML = 'Account Id : ' + interestplan.account_id;



				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				}
			});

			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
		},
		showData: function(id) {
			console.log("ID : ", id);
			var element = document.querySelector('#' + id);
			var display = element.style.display;
			console.log("display : ", display);
			if (display == 'none') {
				document.getElementById(id).style.display = "";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-up"></i>';
			} else {
				document.getElementById(id).style.display = "none";
				document.getElementById(id + '-icon').innerHTML = '<i class="fas fa-angle-down"></i>';
			}
		},


	};

}();
jQuery(document).ready(function() {
	page.init();

});