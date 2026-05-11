var configData = {};
var mode = 'add';
var classification = {};
var management = true;
var rdt = [];
var permRunGraph = [];
var numPage = 1;
var str072 = ''; var str073 = '';
var rdt072 = {}; var rdt073 = {};

var vehicle = {};
var currentVehicleKey = {};

var PrgMode = 'MANAGEMENT';
var objDetail = null;

var page = function() {

	return {
		//main function to initiate the module

		init: function() {
			$("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": "dt-body-center" }],
				"pageLength": paginationMax
			});

			page.bindSearchDate();
			page.loadContent();
		},

		bindSearchDate: function() {
			if ($("#datetimesearch_data_date").data("datetimepicker")) {
				$("#datetimesearch_data_date").datetimepicker("destroy");
			}

			$("#datetimesearch_data_date").datetimepicker({
				format: "DD/MM/YYYY"
			});

			$("#datetimesearch_data_date")
				.off("change.datetimepicker")
				.on("change.datetimepicker", function(e) {
					page.loadContent();
				});

			$("#search_data_date")
				.off("change")
				.on("change", function() {
					page.loadContent();
				});
		},

		loadContent: function() {

			$.ajax({
				url: "../crd/vehicle/getList?ds=" + ($("#search_data_date").val() || ""),
				type: "GET",
				contentType: "application/json",
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res || {};
					permRunGraph = res.permRunGraph || [];
					console.log(res);

					rdt072 = (classification && classification.rdt072) ? classification.rdt072 : [];
					rdt073 = (classification && classification.rdt073) ? classification.rdt073 : [];

					var str072 = '<option value="">--Select Option--</option>';
					rdt072.forEach(function(obj) {
						str072 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
					});

					var str073 = '<option value="">--Select Option--</option>';
					rdt073.forEach(function(obj) {
						str073 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>';
					});

					$("#search_vehicle_brand").html(str072);
					$("#search_vehicle_type").html(str073);

					var perm = res.perm || "";
					var permArray = perm ? perm.split(",") : [];
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="' + permArray[i] + '">' + permArray[i] + '</option>';
					}
					$("#search_dept_code").html(strHtml);

					strHtml = "";
					var permGrp = res.permGrp || "";
					if (permGrp !== "") {
						var permGrpArray = permGrp.split(",");
						for (var j = 0; j < permGrpArray.length; j++) {
							strHtml += '<option value="' + permGrpArray[j] + '">' + permGrpArray[j] + '</option>';
						}
					}
					$("#dept_code").html(strHtml);

					if ($("#search_vehicle_brand").hasClass("select2-hidden-accessible")) {
						$("#search_vehicle_brand").select2("destroy");
					}
					if ($("#search_vehicle_type").hasClass("select2-hidden-accessible")) {
						$("#search_vehicle_type").select2("destroy");
					}
					if ($("#search_dept_code").hasClass("select2-hidden-accessible")) {
						$("#search_dept_code").select2("destroy");
					}
					if ($("#dept_code").hasClass("select2-hidden-accessible")) {
						$("#dept_code").select2("destroy");
					}

					$("#search_vehicle_brand").select2();
					$("#search_vehicle_type").select2();
					$("#search_dept_code").select2();
					$("#dept_code").select2();
				

					
				},
				error: function(xhr, ajaxOptions, thrownError) {
					console.log(xhr);
					toastr.error("Load classification error");
				
				}
			});
		},


		search: function(p) {

			$.ajax({
				url: "../crd/vehicle/getList?ds=" + $("#search_data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;

					rdt072 = classification.rdt072;
					rdt073 = classification.rdt073;



				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = "";



			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			//rdt020 = classification.rdt020;
			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.collateral_id = $("#search_collateral_id").val() || '';
			configData.vehicle_brand = $("#search_vehicle_brand").val() || '';
			configData.vehicle_type = $("#search_vehicle_type").val() || '';

			configData.dept_code = $("#search_dept_code").val() || '';


			$.ajax({
				url: '/rdt/maintenance/crd/vehicle/search',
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
								//strHtml += "<div class='status circle circle-copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy("+obj+")'></i></div>";
								strHtml += "<div class='status circle circle-copy' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' onclick='management.copy(" + obj + ")'></i></div>";
							} else {
								//strHtml += "<div class='status circle circle-copy disable'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
								strHtml += "<div class='status circle circle-copy disable' data-toggle='tooltip' data-placement='right' title='copy'><i class='fas fa-copy' aria-hidden='true' ></i></div>";
							}

							var stateDes = "Created";
							if (data[i].state == 'c') { stateDes = "Updated" }
							strHtml += '<div class="status status-state state-' + data[i].state + '" data-toggle="tooltip" data-placement="right" title="' + stateDes + ' : ' + data[i].text + '"><span >' + data[i].state + '</span></div>';


							strHtml += '</td>';
							strHtml += '<td>' + data[i].data_date + '</td>';
							strHtml += '<td>' + data[i].collateral_id + '</td>';
							//	strHtml += '<td>' + data[i].vehicle_brand + '</td>';
							var vehicle_brand = data[i].vehicle_brand;
							var vehicle_brand_obj = rdt072.find(eml => eml.cls_code == data[i].vehicle_brand);
							if (vehicle_brand_obj) { vehicle_brand = vehicle_brand_obj.cls_code + " - " + vehicle_brand_obj.description; }
							strHtml += '<td>' + vehicle_brand + '</td>';

							//	strHtml += '<td>' + data[i].vehicle_type + '</td>';
							var vehicle_type = data[i].vehicle_type;
							var vehicle_type_obj = rdt073.find(eml => eml.cls_code == data[i].vehicle_type);
							if (vehicle_type_obj) { vehicle_type = vehicle_type_obj.cls_code + " - " + vehicle_type_obj.description; }
							strHtml += '<td>' + vehicle_type + '</td>';

							strHtml += '<td>' + data[i].dept_code + '</td>';
							strHtml += '</tr>';

							/*var currency = data[i].currency;
							var currency_obj = rdt020.find(eml => eml.cls_code == data[i].currency);
							if(currency_obj){currency = currency_obj.cls_code + " - " + currency_obj.description;}
							strHtml += '<td>' + currency + '</td>';
							strHtml += '<td style="text-align: right;">' + toCurrency(data[i].transaction_amount_in_original_currency) + '</td>';*/


						}

						document.getElementById("dataTable").innerHTML = strHtml;
						page.updateTable()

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
				"order": [[1, "desc"]],
				"columnDefs": [
					{ width: 40, targets: 0 },
					{ width: 70, targets: 1 }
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
			objDetail = obj;

			currentVehicleKey = {
				collateral_id: obj.collateral_id,
				OBJID: obj.OBJID,
				data_date: obj.data_date,
				dept_code: obj.dept_code
			};

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: '/rdt/maintenance/crd/vehicle/detail',
				type: "POST",
				data: JSON.stringify(currentVehicleKey),
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("detail : ", res);

					vehicle = res.rdt || {};
					finalvehicle = res.finalvehicle || {};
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

					document.getElementById("txt_cre_dte_tme").innerHTML = obj.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = obj.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = obj.user_id;
					document.getElementById("txt_dept_code").innerHTML = obj.dept_code;
					document.getElementById("txt_sys_id").innerHTML = obj.sys_id;

					document.getElementById("data-title").innerHTML = 'Collateral ID : ' + obj.collateral_id; //objRow.portfolio_name;

					document.getElementById("txt_data_date").innerHTML = obj.data_date;
					document.getElementById("txt_collateral_id").innerHTML = obj.collateral_id;
					//document.getElementById("txt_vehicle_brand").innerHTML = obj.vehicle_brand;
					var vehicle_brand_obj = rdt072.find(eml => eml.cls_code == obj.vehicle_brand);
					if (vehicle_brand_obj) {
						document.getElementById("txt_vehicle_brand").innerHTML = vehicle_brand_obj.cls_code + " - " + vehicle_brand_obj.description;
					} else {
						document.getElementById("txt_vehicle_brand").innerHTML = obj.vehicle_brand;;
					}
					document.getElementById("txt_other_vehicle_brand_description").innerHTML = obj.other_vehicle_brand_description;
					//	document.getElementById("txt_vehicle_type").innerHTML = obj.vehicle_type;	
					var vehicle_type_obj = rdt073.find(eml => eml.cls_code == obj.vehicle_type);

					if (vehicle_type_obj) {
						document.getElementById("txt_vehicle_type").innerHTML = vehicle_type_obj.cls_code + " - " + vehicle_type_obj.description;
					} else {
						document.getElementById("txt_vehicle_type").innerHTML = obj.vehicle_type;;
					}

					$("span").tooltip({ container: 'body' });
					/*document.getElementById("txt_identification_number").innerHTML = textMask(obj.identification_number);
					document.getElementById("txt_branch_fi_code").innerHTML = obj.branch_fi_code;*/

					document.getElementById("detail").style.display = 'block';
					//document.getElementById("data-title").innerHTML = 'Portfolio Id : '+ portfolio.portfolio_id + ' '+ objRow.portfolio_name;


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