var configData = {};
var validator;
var mode = 'add';
var classification = {};
var management = true;
var str013 = ''; var strCOL05 = ''; var strCOL06 = ''; var str012 = ''; var str011 = ''; var str022 = ''; var str021 = ''; var strLND04 = '';
var str015 = ''; var str049 = ''; var str024 = '';

var rdt013 = {}; var rdtCOL05 = {}; var rdtCOL06 = {}; var rdt012 = {}; var rdt011 = {}; var rdt022 = {}; var rdt021 = {}; var rdtLND04 = {};
var rdt015 = {}; var rdt049 = {}; var rdt024 = {};

var permRunGraph = [];
var numPage = 1;

var collateral = {};
var listCollateralxId = [];
var listLand = [];
var listBuilding = [];
var land = {};
var building = {};
var finalCollateral = {};
var objDetail = null;
var page = function() {


	return {
		//main function to initiate the module

		init: function() {
			var table = $("#table").DataTable({
				"autoWidth": true,
				"columnDefs": [{ "width": "70px", "targets": 0, "className": 'dt-body-center' }],"pageLength": paginationMax
			});


			page.loadContent();

		}, loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			$.ajax({
				url: "../crd/collateral/getList?ds=",
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

					classification = res;
					permRunGraph = res.permRunGraph;
					console.log(res);
					if (res.permAdd == true) {
						document.getElementById("btn_add").disabled = false;
					} else {
						document.getElementById("btn_add").disabled = true;
					}

					rdt013 = classification.rdt013;
					rdt012 = classification.rdt012;
					var perm = res.perm;
					var permArray = perm.split(",");
					var strHtml = '<option value="All">All</option>';
					for (var i = 0; i < permArray.length; i++) {
						strHtml += '<option value="' + permArray[i] + '">' + permArray[i] + '</option>';
					}

					str013 = '<option value="">--Select Option--</option>';
					rdt013.forEach(obj => { str013 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					document.getElementById("search_collateral_type").innerHTML = str013; $('#search_collateral_type').select2();

					str012 = '<option value="">--Select Option--</option>';
					rdt012.forEach(obj => { str012 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					document.getElementById("search_collateral_status").innerHTML = str012; $('#search_collateral_status').select2();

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


					$('#datetimesearch_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
					

					setTimeout(function() { $('#search_dept_code').select2();
					$('#dept_code').select2();
					$("#loadingModal").modal("hide"); }, 1000);

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error(xhr);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});




		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';
			document.getElementById("txtSelectRowDelete").innerHTML = "";

			var counterparty_id = $("#search_counterparty_id").val() || '';


			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			$("#search_data_date").removeClass("is-invalid");

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();

			rdt013 = classification.rdt013;
			rdt012 = classification.rdt012;
			numPage = p;
			configData.page = numPage;
			configData.data_date = $("#search_data_date").val() || '';
			configData.collateral_type = $("#search_collateral_type").val() || '';
			configData.collateral_id = $("#search_collateral_id").val() || '';
			configData.collateral_status = $("#search_collateral_status").val() || '';
			configData.dept_code = $("#search_dept_code").val() || '';


			$.ajax({
				url: '/rdt/maintenance/crd/collateral/search',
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
							strHtml += '<td>' + data[i].collateral_id + '</td>';

							var collateral_type = data[i].collateral_type;
							var collateral_type_obj = rdt013.find(eml => eml.cls_code == data[i].collateral_type);
							if (collateral_type_obj) { collateral_type = collateral_type_obj.cls_code + " - " + collateral_type_obj.description; }
							strHtml += '<td>' + collateral_type + '</td>';
							var collateral_status = data[i].collateral_status;
							var collateral_status_obj = rdt012.find(eml => eml.cls_code == data[i].collateral_status);
							if (collateral_status_obj) { collateral_status = collateral_status_obj.cls_code + " - " + collateral_status_obj.description; }
							strHtml += '<td>' + collateral_status + '</td>';
							strHtml += '<td>' + data[i].dept_code + '</td>';
							strHtml += '</tr>';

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
				"columnDefs": [
					{ width: 60, targets: 0 },
					{ width: 70, targets: 1 }
				],"pageLength": paginationMax,
				"order": [[1, 'desc']] // จัดเรียงตาม data_date ในคอลัมน์ที่ 1 (index 1) จากมากไปน้อย
			});

			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });

			});


			setTimeout(function() {
				$("#loadingModal").modal("hide");
				$("#loadingModal").removeClass("in");
				$(".modal-backdrop").remove();
				$("#loadingModal").hide();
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
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			rdt013 = classification.rdt013;
			rdtCOL05 = classification.rdtCOL05;
			rdtCOL06 = classification.rdtCOL06;
			rdt012 = classification.rdt012;
			rdt011 = classification.rdt011;
			rdt022 = classification.rdt022;
			rdt021 = classification.rdt021;
			rdtLND04 = classification.rdtLND04;
			rdt015 = classification.rdt015;
			rdt049 = classification.rdt049;
			rdt024 = classification.rdt024;

			collateral = {};
			listCollateralxId = [];
			listLand = [];
			listBuilding = [];


			var data = {};
			data.collateral_id = obj.collateral_id;
			data.OBJID = obj.OBJID;
			data.data_date = obj.data_date;
			data.dept_code = obj.dept_code;

			$.ajax({
				url: '/rdt/maintenance/crd/collateral/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					collateral = res.collateral;
					console.log("collateral : ", res.collateral);
					listCollateralxId = res.listCollateralxId;
					listLand = res.listLand;
					listBuilding = res.listBuilding;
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
					
					if(res.permUpdate == true){
						document.getElementById("btn_edit").disabled = false;
					}else{
					
						document.getElementById("btn_edit").disabled = true;
						
					}

					document.getElementById("txt_cre_dte_tme").innerHTML = collateral.cre_dte_tme;
					document.getElementById("txt_upd_dte_tme").innerHTML = collateral.upd_dte_tme;
					document.getElementById("txt_user_id").innerHTML = collateral.user_id;
					document.getElementById("txt_dept_code").innerHTML = collateral.dept_code;
					document.getElementById("txt_sys_id").innerHTML = collateral.sys_id;

					document.getElementById("data-title").innerHTML = 'Collateral Id : ' + collateral.collateral_id;

					document.getElementById("txt_data_date").innerHTML = collateral.data_date;

					var obj = rdt013.find(eml => eml.cls_code == collateral.collateral_type);
					if (obj) {
						document.getElementById("txt_collateral_type").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_collateral_type").innerHTML = collateral.collateral_type;
					}
					var obj = rdtCOL05.find(eml => eml.cls_code == collateral.collateral_registration_flag);
					if (obj) {
						document.getElementById("txt_collateral_registration_flag").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_collateral_registration_flag").innerHTML = collateral.collateral_registration_flag;
					}
					var obj = rdtCOL06.find(eml => eml.cls_code == collateral.collateral_provision_flag);
					if (obj) {
						document.getElementById("txt_collateral_provision_flag").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_collateral_provision_flag").innerHTML = collateral.collateral_provision_flag;
					}
					var obj = rdt012.find(eml => eml.cls_code == collateral.collateral_status);
					if (obj) {
						document.getElementById("txt_collateral_status").innerHTML = obj.cls_code + " - " + obj.description;
					} else {
						document.getElementById("txt_collateral_status").innerHTML = collateral.collateral_status;
					}

					if (listCollateralxId.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listCollateralxId.length; i++) {
							var collateral_reference_type = listCollateralxId[i].collateral_reference_type;
							var collateral_reference_type_obj = rdt011.find(eml => eml.cls_code == listCollateralxId[i].collateral_reference_type);
							if (collateral_reference_type_obj) {
								collateral_reference_type = collateral_reference_type_obj.cls_code + " - " + collateral_reference_type_obj.description;
							}
							var dopa_location = listCollateralxId[i].dopa_location;
							var dopa_location_obj = rdt022.find(eml => eml.cls_code == listCollateralxId[i].dopa_location);
							if (dopa_location_obj) {
								dopa_location = dopa_location_obj.cls_code + " - " + dopa_location_obj.description;
							}
							var dol_location = listCollateralxId[i].dol_location;
							var dol_location_obj = rdt021.find(eml => eml.cls_code == listCollateralxId[i].dol_location);
							if (dol_location_obj) {
								dol_location = dol_location_obj.cls_code + " - " + dol_location_obj.description;
							}
							strHtml += '<tr>'
							strHtml += '<td>' + listCollateralxId[i].data_date + '</td>';
							strHtml += '<td>' + collateral_reference_type + '</td>';
							strHtml += '<td>' + listCollateralxId[i].collateral_reference + '</td>';
							strHtml += '<td>' + dopa_location + '</td>';
							strHtml += '<td>' + dol_location + '</td>';
							strHtml += '</tr>'
						}
						document.getElementById("dataTableCollateralLoanType").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableCollateralLoanType").innerHTML = '';
					}



					if (listLand.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listLand.length; i++) {

							var land_ownership_flag = listLand[i].land_ownership_flag;
							var land_ownership_flag_obj = rdtLND04.find(eml => eml.cls_code == listLand[i].land_ownership_flag);
							if (land_ownership_flag_obj) {
								land_ownership_flag = land_ownership_flag_obj.cls_code + " - " + land_ownership_flag_obj.description;
							}

							var country = listLand[i].country;
							var country_obj = rdt015.find(eml => eml.cls_code == listLand[i].country);
							if (country_obj) {
								country = country_obj.cls_code + " - " + country_obj.description;
							}

							var dopa_location = listLand[i].dopa_location;
							var dopa_location_obj = rdt022.find(eml => eml.cls_code == listLand[i].dopa_location);
							if (dopa_location_obj) {
								dopa_location = dopa_location_obj.cls_code + " - " + dopa_location_obj.description;
							}
							var dol_location = listLand[i].dol_location;
							var dol_location_obj = rdt021.find(eml => eml.cls_code == listLand[i].dol_location);
							if (dol_location_obj) {
								dol_location = dol_location_obj.cls_code + " - " + dol_location_obj.description;
							}
							strHtml += '<tr >';

							strHtml += '<td>' + listLand[i].data_date + '</td>';
							strHtml += '<td>' + land_ownership_flag + '</td>';
							strHtml += '<td>' + country + '</td>';
							strHtml += '<td>' + dopa_location + '</td>';
							strHtml += '<td>' + dol_location + '</td>';
							strHtml += '<td>' + listLand[i].land_area + '</td>';
							strHtml += '<td>' + listLand[i].latitude + '</td>';
							strHtml += '<td>' + listLand[i].longitude + '</td>';


							strHtml += "</tr>";
						}

						document.getElementById("dataTableLand").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableLand").innerHTML = '';
					}

					if (listBuilding.length > 0) {

						var strHtml = '';
						for (var i = 0; i < listBuilding.length; i++) {

							var property_type = listBuilding[i].property_type;
							var property_type_obj = rdt011.find(eml => eml.cls_code == listBuilding[i].property_type);
							if (property_type_obj) {
								property_type = property_type_obj.cls_code + " - " + property_type_obj.description;
							}

							var country = listBuilding[i].country;
							var country_obj = rdt011.find(eml => eml.cls_code == listBuilding[i].country);
							if (country_obj) {
								country = country_obj.cls_code + " - " + country_obj.description;
							}

							var developer_type = listBuilding[i].developer_type;
							var developer_type_obj = rdt011.find(eml => eml.cls_code == listBuilding[i].developer_type);
							if (developer_type_obj) {
								developer_type = developer_type_obj.cls_code + " - " + developer_type_obj.description;
							}

							var dopa_location = listBuilding[i].dopa_location;
							var dopa_location_obj = rdt022.find(eml => eml.cls_code == listBuilding[i].dopa_location);
							if (dopa_location_obj) {
								dopa_location = dopa_location_obj.cls_code + " - " + dopa_location_obj.description;
							}

							var dol_location = listBuilding[i].dol_location;
							var dol_location_obj = rdt021.find(eml => eml.cls_code == listBuilding[i].dol_location);
							if (dol_location_obj) {
								dol_location = dol_location_obj.cls_code + " - " + dol_location_obj.description;
							}
							strHtml += '<tr >';

							strHtml += '<td>' + listBuilding[i].data_date + '</td>';
							strHtml += '<td>' + property_type + '</td>';
							strHtml += '<td>' + country + '</td>';
							strHtml += '<td>' + dopa_location + '</td>';
							strHtml += '<td>' + dol_location + '</td>';
							strHtml += '<td>' + developer_type + '</td>';
							strHtml += '<td>' + listBuilding[i].project_name + '</td>';
							strHtml += '<td>' + listBuilding[i].building_completion_year + '</td>';
							strHtml += '<td>' + listBuilding[i].number_of_floor + '</td>';
							strHtml += '<td>' + listBuilding[i].floor_number + '</td>';
							strHtml += '<td>' + listBuilding[i].area_utilization + '</td>';
							strHtml += "</tr>";
						}
						document.getElementById("dataTableBuilding").innerHTML = strHtml;
					} else {
						document.getElementById("dataTableBuilding").innerHTML = '';
					}


					document.getElementById("detail").style.display = 'block';
					$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);



				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
					$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
				}
			})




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