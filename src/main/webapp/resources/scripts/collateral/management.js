var selectRemove = [];
finalCollateral = {};
var management = function() {


	return {
		getList: function() {
			$.ajax({
				url: "../crd/collateral/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log('getList : ',res);

					classification = res;
					
					rdt013 = classification.rdt013;
					rdt012 = classification.rdt012;
					
					str013 = '<option value="">--Select Option--</option>';
					rdt013.forEach(obj => { str013 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					document.getElementById("search_collateral_type").innerHTML = str013; $('#search_collateral_type').select2();

					str012 = '<option value="">--Select Option--</option>';
					rdt012.forEach(obj => { str012 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					document.getElementById("search_collateral_status").innerHTML = str012; $('#search_collateral_status').select2();


					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add: function() {
			console.log("ADD");
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ", mode);

			collateral = {};
			listCollateralxId = [];
			listLand = [];
			listBuilding = [];

			document.getElementById("modaltitle").innerHTML = 'Add New Collateral';
			document.getElementById("dataTableEditCollateralxId").innerHTML = '';
			document.getElementById("dataTableEditLand").innerHTML = '';
			document.getElementById("dataTableEditBuilding").innerHTML = '';
			$("#dataTableAddCollateralxId").css("display", "none");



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

			str013 = '<option value="">--Select Option--</option>';
			rdt013.forEach(obj => { str013 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strCOL05 = '<option value="">--Select Option--</option>';
			rdtCOL05.forEach(obj => { strCOL05 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strCOL06 = '<option value="">--Select Option--</option>';
			rdtCOL06.forEach(obj => { strCOL06 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str012 = '<option value="">--Select Option--</option>';
			rdt012.forEach(obj => { str012 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str011 = '<option value="">--Select Option--</option>';
			rdt011.forEach(obj => { str011 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => { str022 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str021 = '<option value="">--Select Option--</option>';
			rdt021.forEach(obj => { str021 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strLND04 = '<option value="">--Select Option--</option>';
			rdtLND04.forEach(obj => { strLND04 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => { str015 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str049 = '<option value="">--Select Option--</option>';
			rdt049.forEach(obj => { str049 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str024 = '<option value="">--Select Option--</option>';
			rdt024.forEach(obj => { str024 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });


			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			

			document.getElementById("collateral_type").innerHTML = str013; $('#collateral_type').select2();
			document.getElementById("collateral_registration_flag").innerHTML = strCOL05; $('#collateral_registration_flag').select2();
			document.getElementById("collateral_provision_flag").innerHTML = strCOL06; $('#collateral_provision_flag').select2();
			document.getElementById("collateral_status").innerHTML = str012; $('#collateral_status').select2();

			
			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#collateral_id").val(''); $("#collateral_id").removeClass("is-invalid");
			$("#collateral_type").val('').change(); $("#collateral_type").removeClass("is-invalid");
			$("#collateral_registration_flag").val('').change(); $("#collateral_registration_flag").removeClass("is-invalid");
			$("#collateral_provision_flag").val('').change();
			$("#collateral_status").val('').change(); $("#collateral_status").removeClass("is-invalid");
			$("#remark_1").val('');


		

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Collateral';

			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Collateral';
			}
			/*			document.getElementById("modaltitle").innerHTML = 'Edit Collateral';
						if(mode == 'copy'){
							document.getElementById("modaltitle").innerHTML = 'Copy Collateral';
						}*/

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#collateral_id").val(''); $("#collateral_id").removeClass("is-invalid");
			$("#collateral_type").val('').change(); $("#collateral_type").removeClass("is-invalid");
			$("#collateral_registration_flag").val('').change(); $("#collateral_registration_flag").removeClass("is-invalid");
			$("#collateral_provision_flag").val('').change();
			$("#collateral_status").val('').change(); $("#collateral_status").removeClass("is-invalid");
			$("#remark_1").val('');


		

			document.getElementById("dataTableEditCollateralxId").innerHTML = '';
			document.getElementById("dataTableEditLand").innerHTML = '';
			document.getElementById("dataTableEditBuilding").innerHTML = '';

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

			str013 = '<option value="">--Select Option--</option>';
			rdt013.forEach(obj => { str013 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strCOL05 = '<option value="">--Select Option--</option>';
			rdtCOL05.forEach(obj => { strCOL05 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strCOL06 = '<option value="">--Select Option--</option>';
			rdtCOL06.forEach(obj => { strCOL06 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str012 = '<option value="">--Select Option--</option>';
			rdt012.forEach(obj => { str012 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str011 = '<option value="">--Select Option--</option>';
			rdt011.forEach(obj => { str011 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str022 = '<option value="">--Select Option--</option>';
			rdt022.forEach(obj => { str022 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str021 = '<option value="">--Select Option--</option>';
			rdt021.forEach(obj => { str021 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			strLND04 = '<option value="">--Select Option--</option>';
			rdtLND04.forEach(obj => { strLND04 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str015 = '<option value="">--Select Option--</option>';
			rdt015.forEach(obj => { str015 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str049 = '<option value="">--Select Option--</option>';
			rdt049.forEach(obj => { str049 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
			str024 = '<option value="">--Select Option--</option>';
			rdt024.forEach(obj => { str024 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });


			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_Land_data_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate_Building_data_date').datetimepicker({ format: 'DD/MM/YYYY', });

			document.getElementById("collateral_type").innerHTML = str013; $('#collateral_type').select2();
			document.getElementById("collateral_registration_flag").innerHTML = strCOL05; $('#collateral_registration_flag').select2();
			document.getElementById("collateral_provision_flag").innerHTML = strCOL06; $('#collateral_provision_flag').select2();
			document.getElementById("collateral_status").innerHTML = str012; $('#collateral_status').select2();

			
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(collateral);
			$.ajax({
				url: '/rdt/maintenance/crd/collateral/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					collateral = res.collateral;
					finalCollateral = res.finalCollateral;

					$("#data_date").val(collateral.data_date);
					$("#collateral_id").val(collateral.collateral_id);
					$("#collateral_type").val(collateral.collateral_type).change();
					$("#collateral_registration_flag").val(collateral.collateral_registration_flag).change();
					$("#collateral_provision_flag").val(collateral.collateral_provision_flag).change();
					$("#collateral_status").val(collateral.collateral_status).change();
					$("#remark_1").val(collateral.remark_1);
					$("#dept_code").val(collateral.dept_code).change();


					if (mode != 'copy') {

						listCollateralxId = res.listCollateralxId;
						listLand = res.listLand;
						listBuilding = res.listBuilding;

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
								strHtml += '<tr id="rowCollateralxId_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectCollateralxId" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCollateralxId(' + i + ')"></i>';
								strHtml += '</td>';
								strHtml += '<td>' + listCollateralxId[i].data_date + '</td>';
								strHtml += '<td>' + collateral_reference_type + '</td>';
								strHtml += '<td>' + listCollateralxId[i].collateral_reference + '</td>';
								strHtml += '<td>' + dopa_location + '</td>';
								strHtml += '<td>' + dol_location + '</td>';

								strHtml += "</tr>";
							}
							document.getElementById("dataTableEditCollateralxId").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditCollateralxId").innerHTML = "";
							document.getElementById("dataTableEditCollateralxId").style.display = "";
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
								strHtml += '<tr id="rowLand_' + i + '">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectLand" value="' + i + '">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editLand(' + i + ')"></i>';
								strHtml += '</td>';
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
							document.getElementById("dataTableEditLand").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditLand").innerHTML = "";
							document.getElementById("dataTableEditLand").style.display = "";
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
								strHtml += '<tr id="rowBuilding_'+i+'">';
								strHtml += '<td class="action">';
								strHtml += '<input type="checkbox" name="selectBuilding" value="'+i+'">';
								strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBuilding('+i+')"></i>';
								strHtml += '</td>';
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
							document.getElementById("dataTableEditBuilding").innerHTML = strHtml;
						} else {
							document.getElementById("dataTableEditBuilding").innerHTML = "";
							document.getElementById("dataTableEditBuilding").style.display = "";
						}

		
						

						

					} else {
						delete collateral['OBJID'];
						delete collateral['GRPHID'];

					}


				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {

			collateral = obj;
			listCollateralxId = [];
			listLand = [];
			listBuilding = [];

			management.edit('copy');

		},
		submit: function() {
			//configData = {};
			
			configData.data = {}
			configData.mode = mode;
			configData.data = collateral;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.collateral_id = $("#collateral_id").val() || '';
			configData.data.collateral_type = $("#collateral_type").val() || '';
			configData.data.collateral_registration_flag = $("#collateral_registration_flag").val() || '';
			configData.data.collateral_provision_flag = $("#collateral_provision_flag").val() || '';
			configData.data.collateral_status = $("#collateral_status").val() || '';
			configData.data.remark_1 = $("#remark_1").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalCollateral = finalCollateral;

			
			configData.listCollateralxId = listCollateralxId;
			configData.listLand = listLand;
			configData.listBuilding = listBuilding;

			for (var obj in listCollateralxId) {
				obj.collateral_id = configData.data.collateral_id;
				obj.dept_code = configData.data.dept_code;
			}

/*			console.log("configData.data.dept_code : ", configData.data.dept_code);
			configData.land = {};
			configData.land = land;
			configData.land.data_date = configData.data.data_date;
			configData.land.collateral_id = configData.data.collateral_id;
			configData.land.dept_code = configData.data.dept_code;
			configData.land.land_ownership_flag = $("#Land_land_ownership_flag").val() || '';
			configData.land.country = $("#Land_country").val() || '';
			configData.land.dopa_location = $("#Land_dopa_location").val() || '';
			configData.land.dol_location = $("#Land_dol_location").val() || '';
			configData.land.land_area = $("#Land_land_area").val() || '';
			configData.land.latitude = $("#Land_latitude").val() || '';
			configData.land.longitude = $("#Land_longitude").val() || '';

			console.log("configData.land : ", configData.land);

			configData.building = {};
			configData.building = building;
			configData.building.data_date = configData.data.data_date;
			configData.building.collateral_id = configData.data.collateral_id;
			configData.building.dept_code = configData.data.dept_code;
			configData.building.property_type = $("#Building_property_type").val() || '';
			configData.building.country = $("#Building_country").val() || '';
			configData.building.dopa_location = $("#Building_dopa_location").val() || '';
			configData.building.dol_location = $("#Building_dol_location").val() || '';
			configData.building.developer_type = $("#Building_developer_type").val() || '';
			configData.building.project_name = $("#Building_project_name").val() || '';
			configData.building.building_completion_year = $("#Building_building_completion_year").val() || '';
			configData.building.number_of_floor = $("#Building_number_of_floor").val() || '';
			configData.building.floor_number = $("#Building_floor_number").val() || '';
			configData.building.area_utilization = $("#Building_area_utilization").val() || '';*/




			console.log(configData);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.collateral_id == '') { $("#collateral_id").addClass("is-invalid"); } else { $("#collateral_id").removeClass("is-invalid"); }
			if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }
			//if (configData.land.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }


			if (configData.data.collateral_type == '') {
				$("#form-group_collateral_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_collateral_type .select2-selection--single").removeClass("is-invalid");
			}
			if (configData.data.collateral_status == '') {
				$("#form-group_collateral_status .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_collateral_status .select2-selection--single").removeClass("is-invalid");
			}
		/*	if (configData.land.country == '') {
				$("#form-group_Land_country .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_Land_country .select2-selection--single").removeClass("is-invalid");
			}*/
			if (configData.data.collateral_provision_flag == '') {
				$("#form-group_collateral_provision_flag .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_collateral_provision_flag .select2-selection--single").removeClass("is-invalid");
			}


			if (configData.data.data_date != '' && configData.data.collateral_id != '' 
			&& configData.data.collateral_type != '' && configData.data.collateral_status != '' && configData.data.collateral_provision_flag != '') {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/collateral/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							page.search(numPage);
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



		addCollateralxId: function() {
			/*			document.getElementById("CollateralxId_loan_and_contingent_type").innerHTML= str040; $('#CollateralxId_loan_and_contingent_type').select2();
			*/
			var data_date = $("#data_date").val() || '';

			$('#reservationdateCollateralxId').datetimepicker({ format: 'DD/MM/YYYY', });
			$("#CollateralxId_data_date").val(data_date);
			$("#CollateralxId_collateral_reference_type").val('').change();
			$("#CollateralxId_collateral_reference").val('');
			$("#CollateralxId_dopa_location").val('').change();
			$("#CollateralxId_dol_location").val('').change();

			document.getElementById("CollateralxId_collateral_reference_type").innerHTML = str011; $('#CollateralxId_collateral_reference_type').select2();
			document.getElementById("CollateralxId_dopa_location").innerHTML = str022; $('#CollateralxId_dopa_location').select2();
			document.getElementById("CollateralxId_dol_location").innerHTML = str021; $('#CollateralxId_dol_location').select2();

			$("#CollateralxId_data_date").removeClass("is-invalid");
			$("#CollateralxId_collateral_reference").removeClass("is-invalid");
			$("#form-group-CollateralxId_collateral_reference_type .select2-selection--single").removeClass("is-invalid");

			$("#dataTableAddCollateralxId").css("display", "");
		},
		confirmCollateralxId: function() {
			var data_date = $("#CollateralxId_data_date").val() || '';
			var collateral_reference_type = $("#CollateralxId_collateral_reference_type").val() || '';
			var collateral_reference = $("#CollateralxId_collateral_reference").val() || '';
			var dopa_location = $("#CollateralxId_dopa_location").val() || '';
			var dol_location = $("#CollateralxId_dol_location").val() || '';

			if (data_date == '') { $("#CollateralxId_data_date").addClass("is-invalid"); } else { $("#CollateralxId_data_date").removeClass("is-invalid"); }
			if (collateral_reference_type == '') { $("#form-group-CollateralxId_collateral_reference_type .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-CollateralxId_collateral_reference_type  .select2-selection--single").removeClass("is-invalid"); }
			if (collateral_reference == '') { $("#CollateralxId_collateral_reference").addClass("is-invalid"); } else { $("#CollateralxId_collateral_reference").removeClass("is-invalid"); }

			if (data_date != '' && collateral_reference_type != '' && collateral_reference != '') {
				var obj = {
					"data_date": data_date,
					"collateral_reference_type": collateral_reference_type,
					"collateral_reference": collateral_reference,
					"dopa_location": dopa_location,
					"dol_location": dol_location
				};
				console.log("listCollateralxId : ", listCollateralxId);
				listCollateralxId.push(obj);
				console.log("listCollateralxId : ", listCollateralxId);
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
						strHtml += '<tr id="rowCollateralxId_' + i + '">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectCollateralxId" value="' + i + '">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCollateralxId(' + i + ')"></i>';
						strHtml += '</td>';
						strHtml += '<td>' + listCollateralxId[i].data_date + '</td>';
						strHtml += '<td>' + collateral_reference_type + '</td>';
						strHtml += '<td>' + listCollateralxId[i].collateral_reference + '</td>';
						strHtml += '<td>' + dopa_location + '</td>';
						strHtml += '<td>' + dol_location + '</td>';

						strHtml += "</tr>";
					}
					document.getElementById("dataTableEditCollateralxId").innerHTML = strHtml;
				}
				management.cancelCollateralxId();
			}

		},
		cancelCollateralxId: function() {

			$("#CollateralxId_data_date").val() || '';
			$("#CollateralxId_collateral_reference_type").val() || '';
			$("#CollateralxId_collateral_reference").val() || '';
			$("#CollateralxId_dopa_location").val() || '';
			$("#CollateralxId_dol_location").val() || '';

			$("#CollateralxId_data_date").removeClass("is-invalid");
			$("#CollateralxId_collateral_reference").removeClass("is-invalid");
			$("#form-group-CollateralxId_collateral_reference_type .select2-selection--single").removeClass("is-invalid");

			$("#dataTableAddCollateralxId").css("display", "none");
		},
		editCollateralxId: function(i) {

			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditCollateralxId(' + i + ')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" onclick="management.confirmEditCollateralxId(' + i + ')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" id="reservationdateCollateralxId_' + i + '" ';
			strHtml += 'name="reservationdateCollateralxId_' + i + '" data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateCollateralxId_' + i + '" ';
			strHtml += 'id="CollateralxId_data_date_' + i + '" name="CollateralxId_data_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateCollateralxId_' + i + '" ';
			strHtml += 'data-toggle="datetimepicker"> ';
			strHtml += '<div class="input-group-text"> ';
			strHtml += '<i class="fa fa-calendar"></i> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-CollateralxId_collateral_reference_type_' + i + '"> ';
			strHtml += '<select id="CollateralxId_collateral_reference_type_' + i + '" ';
			strHtml += 'name="CollateralxId_collateral_reference_type_' + i + '" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" ';
			strHtml += 'id="CollateralxId_collateral_reference_' + i + '" ';
			strHtml += 'name="CollateralxId_collateral_reference_' + i + '" ';
			strHtml += 'class="form-control  form-control-sm"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-CollateralxId_dopa_location_' + i + '"> ';
			strHtml += '<select id="CollateralxId_dopa_location_' + i + '" ';
			strHtml += 'name="CollateralxId_dopa_location_' + i + '" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-CollateralxId_dol_location_' + i + '"> ';
			strHtml += '<select id="CollateralxId_dol_location_' + i + '" ';
			strHtml += 'name="CollateralxId_dol_location_' + i + '" ';
			strHtml += 'class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';

			strHtml += '</tr> ';

			document.getElementById("rowCollateralxId_" + i).innerHTML = strHtml;
			$('#reservationdateCollateralxId_' + i).datetimepicker({ format: 'DD/MM/YYYY', });
			document.getElementById("CollateralxId_collateral_reference_type_" + i).innerHTML = str011;
			document.getElementById("CollateralxId_dopa_location_" + i).innerHTML = str022;
			document.getElementById("CollateralxId_dol_location_" + i).innerHTML = str021;

			var objCollateralxId = listCollateralxId[i];

			$("#CollateralxId_data_date_" + i).val(objCollateralxId.data_date);
			$("#CollateralxId_collateral_reference_type_" + i).val(objCollateralxId.collateral_reference_type).change();
			$("#CollateralxId_collateral_reference_" + i).val(objCollateralxId.collateral_reference);
			$("#CollateralxId_dopa_location_" + i).val(objCollateralxId.dopa_location).change();
			$("#CollateralxId_dol_location_" + i).val(objCollateralxId.dol_location).change();

			$('.select2').select2({ dropdownParent: $('body') });
		},
		confirmEditCollateralxId: function(i) {
			var data_date = $("#CollateralxId_data_date_" + i).val() || '';
			var collateral_reference_type = $("#CollateralxId_collateral_reference_type_" + i).val() || '';
			var collateral_reference = $("#CollateralxId_collateral_reference_" + i).val() || '';
			var dopa_location = $("#CollateralxId_dopa_location_" + i).val() || '';
			var dol_location = $("#CollateralxId_dol_location_" + i).val() || '';


			if (data_date == '') { $("#CollateralxId_data_date_" + i).addClass("is-invalid"); } else { $("#CollateralxId_data_date_" + i).removeClass("is-invalid"); }
			if (collateral_reference_type == '') { $("#form-group-CollateralxId_collateral_reference_type_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-CollateralxId_collateral_reference_type_" + i + "  .select2-selection--single").removeClass("is-invalid"); }
			if (collateral_reference == '') { $("#CollateralxId_collateral_reference_" + i).addClass("is-invalid"); } else { $("#CollateralxId_collateral_reference_" + i).removeClass("is-invalid"); }

			if (data_date != '' && collateral_reference_type != '' && collateral_reference != '') {
				var obj = listCollateralxId[i];

				obj.data_date = data_date,
					obj.collateral_reference_type = collateral_reference_type,
					obj.collateral_reference = collateral_reference,
					obj.dopa_location = dopa_location,
					obj.dol_location = dol_location,
					listCollateralxId[i] = obj;

				var strHtml = '';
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
				strHtml += '<tr id="rowCollateralxId_' + i + '">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectCollateralxId" value="' + i + '">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCollateralxId(' + i + ')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listCollateralxId[i].data_date + '</td>';
				strHtml += '<td>' + collateral_reference_type + '</td>';
				strHtml += '<td>' + listCollateralxId[i].collateral_reference + '</td>';
				strHtml += '<td>' + dopa_location + '</td>';
				strHtml += '<td>' + dol_location + '</td>';

				strHtml += "</tr>";
				document.getElementById("rowCollateralxId_" + i).innerHTML = strHtml;
			}

		},
		deleteCollateralxId: function() {
			var deleteRow = [];
			$('input[name="selectCollateralxId"]:checked').each(function() {
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex) {
				listCollateralxId.splice(toRemoveIndex, 1);
			});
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
					strHtml += '<tr id="rowCollateralxId_' + i + '">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectCollateralxId" value="' + i + '">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editCollateralxId(' + i + ')"></i>';
					strHtml += '</td>';
					strHtml += '<td>' + listCollateralxId[i].data_date + '</td>';
					strHtml += '<td>' + collateral_reference_type + '</td>';
					strHtml += '<td>' + listCollateralxId[i].collateral_reference + '</td>';
					strHtml += '<td>' + dopa_location + '</td>';
					strHtml += '<td>' + dol_location + '</td>';

					strHtml += "</tr>";
				}
				document.getElementById("dataTableEditCollateralxId").innerHTML = strHtml;
			} else {
				document.getElementById("dataTableEditCollateralxId").innerHTML = '';
			}
		},


		addLand: function() {
			/*			document.getElementById("CollateralxId_loan_and_contingent_type").innerHTML= str040; $('#CollateralxId_loan_and_contingent_type').select2();
			*/
			var data_date = $("#data_date").val() || '';

			$('#reservationdateLand').datetimepicker({ format: 'DD/MM/YYYY', });
			$("#Land_data_date").val(data_date);
			$("#Land_land_ownership_flag").val('').change();
			$("#Land_country").val('').change();
			$("#Land_dopa_location").val('').change();
			$("#Land_dol_location").val('').change();
			$("#Land_land_area").val('');
			$("#Land_latitude").val('');
			$("#Land_longitude").val('');

			document.getElementById("Land_land_ownership_flag").innerHTML = strLND04; $('#Land_land_ownership_flag').select2();
			document.getElementById("Land_country").innerHTML = str015; $('#Land_country').select2();
			document.getElementById("Land_dopa_location").innerHTML = str022; $('#Land_dopa_location').select2();
			document.getElementById("Land_dol_location").innerHTML = str021; $('#Land_dol_location').select2();

			$("#Land_data_date").removeClass("is-invalid");
			$("#form-group-Land_country .select2-selection--single").removeClass("is-invalid");
			$("#Land_land_area").removeClass("is-invalid");


			$("#dataTableAddLand").css("display", "");
		},
		confirmLand: function() {
			var data_date = $("#Land_data_date").val() || '';
			var land_ownership_flag = $("#Land_land_ownership_flag").val() || '';
			var country = $("#Land_country").val() || '';
			var dopa_location = $("#Land_dopa_location").val() || '';
			var dol_location = $("#Land_dol_location").val() || '';
			var land_area = $("#Land_land_area").val() || '';
			var latitude = $("#Land_latitude").val() || '';
			var longitude = $("#Land_longitude").val() || '';

			if (data_date == '') { $("#Land_data_date").addClass("is-invalid"); } else { $("#Land_data_date").removeClass("is-invalid"); }
			if (country == '') { $("#form-group-Land_country .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-Land_countrye  .select2-selection--single").removeClass("is-invalid"); }
			if (land_area == '') { $("#Land_land_area").addClass("is-invalid"); } else { $("#Land_land_area").removeClass("is-invalid"); }
				
			console.log("data_date : ",data_date);
			console.log("country : ",country);
			console.log("land_area : ",land_area);	
				
			if (data_date != '' && country != '' && land_area != '') {
				var obj = {
					"data_date": data_date,
					"land_ownership_flag": land_ownership_flag,
					"country": country,
					"dopa_location": dopa_location,
					"dol_location": dol_location,
					"land_area": land_area,
					"latitude": latitude,
					"longitude": longitude
				};
				console.log("listLand : ", listLand);
				listLand.push(obj);
				console.log("listLand : ", listLand);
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
						strHtml += '<tr id="rowLand_' + i + '">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectLand" value="' + i + '">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editLand(' + i + ')"></i>';
						strHtml += '</td>';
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
					document.getElementById("dataTableEditLand").innerHTML = strHtml;
				}
				management.cancelLand();
			}

		},
		cancelLand: function() {

			$("#Land_data_date").val('');
			$("#Land_land_ownership_flag").val('').change();
			$("#Land_country").val('').change();
			$("#Land_dopa_location").val('').change();
			$("#Land_dol_location").val('').change();
			$("#Land_land_area").val('');
			$("#Land_latitude").val('');
			$("#Land_longitude").val('');

			$("#Land_data_date").removeClass("is-invalid");
			$("#form-group-Land_country .select2-selection--single").removeClass("is-invalid");
			$("#Land_land_area").removeClass("is-invalid");

			$("#dataTableAddLand").css("display", "none");
		},
		editLand: function(i) {

			var strHtml = '';

			strHtml += '<td class="action"><i class="fas fa-check"aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditLand(' + i + ')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditLand(' + i + ')"></i></td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateLand_data_date_' + i + '" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateLand_data_date_' + i + '" ';
			strHtml += 'id="Land_data_date_' + i + '" name="data_date_' + i + '" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateLand_data_date_' + i + '" ';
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
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Land_land_ownership_flag_' + i + '"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" id="form-group-Land_country_' + i + '"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Land_country_' + i + '"></select> ';
			strHtml += '</div> ';

			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-CollateralxId_dol_location_' + i + '"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Land_dopa_location_' + i + '"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-CollateralxId_dol_location_' + i + '"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Land_dol_location_' + i + '"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Land_land_area_' + i + '"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Land_latitude_' + i + '"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Land_longitude_' + i + '"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';


			document.getElementById("rowLand_" + i).innerHTML = strHtml;
			$('#reservationdateLand_data_date_' + i).datetimepicker({ format: 'DD/MM/YYYY', });

			document.getElementById("Land_land_ownership_flag_" + i).innerHTML = strLND04;
			document.getElementById("Land_country_" + i).innerHTML = str015
			document.getElementById("Land_dopa_location_" + i).innerHTML = str022;
			document.getElementById("Land_dol_location_" + i).innerHTML = str021;

			var objLand = listLand[i];

			$("#Land_data_date_" + i).val(objLand.data_date);
			$("#Land_land_ownership_flag_" + i).val(objLand.land_ownership_flag).change();
			$("#Land_country_" + i).val(objLand.country).change();
			$("#Land_dopa_location_" + i).val(objLand.dopa_location).change();
			$("#Land_dol_location_" + i).val(objLand.dol_location).change();
			$("#Land_land_area_" + i).val(objLand.land_area);
			$("#Land_latitude_" + i).val(objLand.latitude);
			$("#Land_longitude_" + i).val(objLand.longitude);

			$('.select2').select2({ dropdownParent: $('body') });
		},
		confirmEditLand: function(i) {
			var data_date = $("#Land_data_date_" + i).val() || '';
			var land_ownership_flag = $("#Land_land_ownership_flag_" + i).val() || '';
			var country = $("#Land_country_" + i).val() || '';
			var dopa_location = $("#Land_dopa_location_" + i).val() || '';
			var dol_location = $("#Land_dol_location_" + i).val() || '';
			var land_area = $("#Land_land_area_" + i).val() || '';
			var latitude = $("#Land_latitude_" + i).val() || '';
			var longitude = $("#Land_longitude_" + i).val() || '';

			if (data_date == '') { $("#Land_data_date_" + i).addClass("is-invalid"); } else { $("#Land_data_date_" + i).removeClass("is-invalid"); }
			if (country == '') { $("#form-group-Land_country_" + i + " .select2-selection--single").addClass("is-invalid"); } else { $("#form-group-Land_countrye_" + i + "  .select2-selection--single").removeClass("is-invalid"); }
			if (land_area == '') { $("#Land_land_area_" + i).addClass("is-invalid"); } else { $("#Land_land_area_" + i).removeClass("is-invalid"); }

			console.log("data_date : ",data_date);
			console.log("country : ",country);
			console.log("land_area : ",land_area);
			if (data_date != '' && country != '' && land_area != '') {
				var obj = listLand[i];

				obj.data_date = data_date,

					obj.land_ownership_flag = land_ownership_flag,
					obj.country = country,
					obj.dopa_location = dopa_location,
					obj.dol_location = dol_location,
					obj.land_area = land_area,
					obj.latitude = latitude,
					obj.longitude = longitude

				listLand[i] = obj;

				var strHtml = '';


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
				strHtml += '<tr id="rowLand_' + i + '">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectLand" value="' + i + '">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editLand(' + i + ')"></i>';
				strHtml += '</td>';
				strHtml += '<td>' + listLand[i].data_date + '</td>';
				strHtml += '<td>' + land_ownership_flag + '</td>';
				strHtml += '<td>' + country + '</td>';
				strHtml += '<td>' + dopa_location + '</td>';
				strHtml += '<td>' + dol_location + '</td>';
				strHtml += '<td>' + listLand[i].land_area + '</td>';
				strHtml += '<td>' + listLand[i].latitude + '</td>';
				strHtml += '<td>' + listLand[i].longitude + '</td>';


				strHtml += "</tr>";
				document.getElementById("rowLand_" + i).innerHTML = strHtml;

			}
		},
		deleteLand: function () {
			var deleteRow = [];
			$('input[name="selectLand"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listLand.splice(toRemoveIndex,1);
			});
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
						strHtml += '<tr id="rowLand_' + i + '">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectLand" value="' + i + '">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editLand(' + i + ')"></i>';
						strHtml += '</td>';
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
					document.getElementById("dataTableEditLand").innerHTML = strHtml;
			}else{
				document.getElementById("dataTableEditLand").innerHTML = '';
			}	
		},
		
		
		addBuilding: function() {
		
			var data_date = $("#data_date").val() || '';

			$('#reservationdateBuilding').datetimepicker({ format: 'DD/MM/YYYY', });
			$("#Building_data_date").val(data_date);	
			$("#Building_property_type").val('').change();
			$("#Building_country").val('').change();
			$("#Building_dopa_location").val('').change();
			$("#Building_dol_location").val('').change();
			$("#Building_developer_type").val('').change();
			$("#Building_project_name").val('');
			$("#Building_building_completion_year").val('');
			$("#Building_number_of_floor").val('');
			$("#Building_floor_number").val('');
			$("#Building_area_utilization").val('');
	

			document.getElementById("Building_property_type").innerHTML= str049; $('#Building_property_type').select2();
			document.getElementById("Building_country").innerHTML= str015; $('#Building_country').select2();
			document.getElementById("Building_dopa_location").innerHTML= str022; $('#Building_dopa_location').select2();
			document.getElementById("Building_dol_location").innerHTML= str021; $('#Building_dol_location').select2();
			document.getElementById("Building_developer_type").innerHTML= str024; $('#Building_developer_type').select2();
			

			
			$( "#Building_data_date" ).removeClass("is-invalid");
			$( "#form-group-Building_property_type  .select2-selection--single" ).removeClass("is-invalid");
			$( "#form-group-Building_country  .select2-selection--single" ).removeClass("is-invalid");


			$("#dataTableAddBuilding").css("display", "");
		},
		
		confirmBuilding: function () {
			var data_date = $("#Building_data_date").val() || '';
			var property_type = $("#Building_property_type").val() || '';
			var country = $("#Building_country").val() || '';
			var dopa_location = $("#Building_dopa_location").val() || '';
			var dol_location = $("#Building_dol_location").val() || '';
			var developer_type = $("#Building_developer_type").val() || '';
			var project_name = $("#Building_project_name").val() || '';
			var building_completion_year = $("#Building_building_completion_year").val() || '';
			var number_of_floor = $("#Building_number_of_floor").val() || '';
			var floor_number = $("#Building_floor_number").val() || '';
			var area_utilization = $("#Building_area_utilization").val() || '';

			
			if(data_date == ''){$( "#Building_data_date" ).addClass("is-invalid"); }else{$( "#Building_data_date" ).removeClass("is-invalid");}
			if(property_type == ''){$("#form-group-Building_property_type .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-Building_property_type  .select2-selection--single" ).removeClass("is-invalid");}
			if(country == ''){$("#form-group-Building_country .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-Building_country  .select2-selection--single" ).removeClass("is-invalid");}

			
			
			if(data_date != '' && property_type != '' && country != ''){
				var obj = {
					"data_date":data_date,
					"property_type":property_type,
					"country":country,
					"dopa_location":dopa_location,
					"dol_location":dol_location,
					"developer_type":developer_type,
					"project_name":project_name,
					"building_completion_year":building_completion_year,
					"number_of_floor":number_of_floor,
					"floor_number":floor_number,
					"area_utilization":area_utilization
				};
				console.log("listBuilding : ",listBuilding);
				listBuilding.push(obj);
				console.log("listBuilding : ",listBuilding);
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
						strHtml += '<tr id="rowBuilding_'+i+'">';
						strHtml += '<td class="action">';
						strHtml += '<input type="checkbox" name="selectBuilding" value="'+i+'">';
						strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBuilding('+i+')"></i>';
						strHtml += '</td>';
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
					document.getElementById("dataTableEditBuilding").innerHTML = strHtml;
				}
				management.cancelBuilding();
			}
			
		},
		cancelBuilding: function () {
			
			$("#Building_data_date").val('');	
			$("#Building_property_type").val('').change();
			$("#Building_country").val('').change();
			$("#Building_dopa_location").val('').change();
			$("#Building_dol_location").val('').change();
			$("#Building_developer_type").val('').change();
			$("#Building_project_name").val('');
			$("#Building_building_completion_year").val('');
			$("#Building_number_of_floor").val('');
			$("#Building_floor_number").val('');
			$("#Building_area_utilization").val('');

			$( "#Building_data_date" ).removeClass("is-invalid");
			$( "#form-group-Building_property_type  .select2-selection--single" ).removeClass("is-invalid");
			$( "#form-group-Building_country  .select2-selection--single" ).removeClass("is-invalid");


			$("#dataTableAddBuilding").css("display", "none");	
			
		},
		
		editBuilding: function (i) {

			var strHtml = '';
			strHtml += '<td class="action"><i class="fas fa-check" ';
			strHtml += 'aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditBuilding('+i+')"></i> <i ';
			strHtml += 'class="fas fa-times" aria-hidden="true" ';
			strHtml += 'onclick="management.confirmEditBuilding('+i+')"></i> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<div class="input-group date" ';
			strHtml += 'id="reservationdateBuilding_data_date_'+i+'" ';
			strHtml += 'data-target-input="nearest"> ';
			strHtml += '<input type="text" ';
			strHtml += 'class="form-control datetimepicker-input form-control-sm" ';
			strHtml += 'data-target="#reservationdateBuilding_data_date_'+i+'" ';
			strHtml += 'id="Building_data_date_'+i+'" name="data_date_'+i+'" /> ';
			strHtml += '<div class="input-group-append" ';
			strHtml += 'data-target="#reservationdateBuilding_data_date_'+i+'" ';
			strHtml += 'data-toggle="datetimepicker"> ';
			strHtml += '<div class="input-group-text"> ';
			strHtml += '<i class="fa fa-calendar"></i> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group form-group-Building_property_type_'+i+'"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Building_property_type_'+i+'"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group form-group-Building_country_'+i+'"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Building_country_'+i+'"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-Building_dol_location_'+i+'"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Building_dopa_location_'+i+'"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-Building_dol_location_'+i+'"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Building_dol_location_'+i+'"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group" ';
			strHtml += 'id="form-group-Building_dol_location"> ';
			strHtml += '<select class="form-control select2  form-control-sm" ';
			strHtml += 'style="width: 100%;" id="Building_developer_type_'+i+'"></select> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Building_project_name_'+i+'"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Building_building_completion_year_'+i+'"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Building_number_of_floor_'+i+'"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Building_floor_number_'+i+'"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			strHtml += '<td> ';
			strHtml += '<div class="form-group"> ';
			strHtml += '<input type="text" class="form-control  form-control-sm" ';
			strHtml += 'id="Building_area_utilization_'+i+'"> ';
			strHtml += '</div> ';
			strHtml += '</td> ';
			
			
			document.getElementById("rowBuilding_"+i).innerHTML = strHtml;
			$('#reservationdateBuilding_data_date_'+i).datetimepicker({format: 'DD/MM/YYYY',});

			document.getElementById("Building_property_type_"+i).innerHTML= str049; $('#Building_property_type').select2();
			document.getElementById("Building_country_"+i).innerHTML= str015; $('#Building_country').select2();
			document.getElementById("Building_dopa_location_"+i).innerHTML= str022; $('#Building_dopa_location').select2();
			document.getElementById("Building_dol_location_"+i).innerHTML= str021; $('#Building_dol_location').select2();
			document.getElementById("Building_developer_type_"+i).innerHTML= str024; $('#Building_developer_type').select2();
			
			var objBuilding = listBuilding[i];
			
			$("#Building_data_date_"+i).val(objBuilding.data_date);
			$("#Building_property_type_"+i).val(objBuilding.property_type).change();
			$("#Building_country_"+i).val(objBuilding.country).change();
			$("#Building_dopa_location_"+i).val(objBuilding.dopa_location).change();
			$("#Building_dol_location_"+i).val(objBuilding.dol_location).change();
			$("#Building_developer_type_"+i).val(objBuilding.developer_type).change();
			$("#Building_project_name_"+i).val(objBuilding.project_name);
			$("#Building_building_completion_year_"+i).val(objBuilding.building_completion_year);
			$("#Building_number_of_floor_"+i).val(objBuilding.number_of_floor);
			$("#Building_floor_number_"+i).val(objBuilding.floor_number);
			$("#Building_area_utilization_"+i).val(objBuilding.area_utilization);
			
			$('.select2').select2({ dropdownParent: $('body')})
		
		},
		
		confirmEditBuilding: function (i) {
			var data_date = $("#Building_data_date_"+i).val() || '';
			var property_type = $("#Building_property_type_"+i).val() || '';
			var country = $("#Building_country_"+i).val() || '';
			var dopa_location = $("#Building_dopa_location_"+i).val() || '';
			var dol_location = $("#Building_dol_location_"+i).val() || '';
			var developer_type = $("#Building_developer_type_"+i).val() || '';
			var project_name = $("#Building_project_name_"+i).val() || '';
			var building_completion_year = $("#Building_building_completion_year_"+i).val() || '';
			var number_of_floor = $("#Building_number_of_floor_"+i).val() || '';
			var floor_number = $("#Building_floor_number_"+i).val() || '';
			var area_utilization = $("#Building_area_utilization_"+i).val() || '';

		
			if(data_date == ''){$( "#Building_data_date_"+i ).addClass("is-invalid"); }else{$( "#Building_data_date_"+i ).removeClass("is-invalid");}
			if(property_type == ''){$("#form-group-Building_property_type_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-Building_property_type_"+i+" .select2-selection--single" ).removeClass("is-invalid");}
			if(country == ''){$("#form-group-Building_country_"+i+" .select2-selection--single").addClass("is-invalid"); }else{$( "#form-group-Building_country_"+i+"  .select2-selection--single" ).removeClass("is-invalid");}

			if(data_date != '' && property_type != '' && country != ''){
				var obj = listBuilding[i];
			
				obj.data_date = data_date;
				obj.property_type = property_type;
				obj.country = country;
				obj.dopa_location = dopa_location;
				obj.dol_location = dol_location;
				obj.developer_type = developer_type;
				obj.project_name = project_name;
				obj.building_completion_year = building_completion_year;
				obj.number_of_floor = number_of_floor;
				obj.floor_number = floor_number;
				obj.area_utilization = area_utilization;
				
				listBuilding[i] = obj;

				var strHtml = '';
						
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
				strHtml += '<tr id="rowBuilding_'+i+'">';
				strHtml += '<td class="action">';
				strHtml += '<input type="checkbox" name="selectBuilding" value="'+i+'">';
				strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBuilding('+i+')"></i>';
				strHtml += '</td>';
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
					
				document.getElementById("rowBuilding_"+i).innerHTML = strHtml;
			}
			
		},
		deleteBuilding: function () {
			var deleteRow = [];
			$('input[name="selectBuilding"]:checked').each(function() {		
				deleteRow.push(this.value);
			});
			deleteRow.sort();
			deleteRow.reverse();
			deleteRow.forEach(function(toRemoveIndex){
			    listBuilding.splice(toRemoveIndex,1);
			});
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
					strHtml += '<tr id="rowBuilding_'+i+'">';
					strHtml += '<td class="action">';
					strHtml += '<input type="checkbox" name="selectBuilding" value="'+i+'">';
					strHtml += '<i class="fas fa-edit" aria-hidden="true" onclick="management.editBuilding('+i+')"></i>';
					strHtml += '</td>';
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
				document.getElementById("dataTableEditBuilding").innerHTML = strHtml;	
			}else{
				document.getElementById("dataTableEditBuilding").innerHTML = '';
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
				url: '/rdt/maintenance/crd/collateral/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {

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
		/*######################################################*/
		selectCollateral: function(id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_Collateral").val('');
			document.getElementById("dataTableCollateral").innerHTML = '';
			document.getElementById("btnSearchCollateral").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCollateral").disabled = false;
			var table = $("#tableCollateral").DataTable();
			if (id == 'collateral_id') {
				document.getElementById("modalCollateralTitle").innerHTML = 'Collateral ID';
			}
			/*if(id == 'parent_credit_line_id'){
									document.getElementById("modalEntityIdTitle").innerHTML = 'Parent Credit Line ID ';
			}else if(id == 'root_credit_line_id'){
									document.getElementById("modalEntityIdTitle").innerHTML = 'Root Credit Line Id';
			}*/
			var table = $("#tableCollateral").DataTable();
			$("#modalCollateral").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchCollateral: function() {
			var search_select_Collateral = $("#search_select_Collateral").val() || '';
			if (search_select_Collateral != '') {
				document.getElementById("btnSearchCollateral").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCollateral").disabled = true;

				configData = {};
				configData.Collateral = search_select_Collateral;

				var table = $('#tableCollateral').DataTable();
				document.getElementById("dataTableCollateral").innerHTML = '';
				table.clear().draw();
				table.destroy();

				$.ajax({
					url: '/rdt/maintenance/crd/collateral/getDataList',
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
							strHtml += "<tr ondblclick='management.selectRoleCollateral(" + obj + ")'>";
							strHtml += '<td>' + option.collateral_id + '</td>';
							strHtml += '<td>' + option.collateral_type + '</td>';
							strHtml += '<td>' + option.collateral_provision_flag + '</td>';
							strHtml += '<td>' + option.collateral_status + '</td>';

							strHtml += '</tr>'
						});
						document.getElementById("dataTableCollateral").innerHTML = strHtml;
						setTimeout(function() { management.updateTableCollateral(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCollateral").innerHTML = '';
						setTimeout(function() { management.updateTableCollateral(); }, 300);
						toastr.error("Search Data Error");
					}
				});

			}

		},
		selectRoleCollateral: function(obj) {
			document.getElementById(obj.id).value = obj.collateral_id;
			//console.log('obj.id : ',obj.id);
			setTimeout(function() { $("#modalCollateral").modal("hide"); }, 100);
		},
		updateTableCollateral: function() {
			$("#tableCollateral").DataTable();
			document.getElementById("btnSearchCollateral").innerHTML = '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCollateral").disabled = false;
		},

		/*######################################################*/

	};

}();
jQuery(document).ready(function() {


});