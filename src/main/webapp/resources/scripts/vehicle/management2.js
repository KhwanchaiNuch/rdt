var selectRemove = [];
var management = function() {
	return {
		getList: function() {
			$.ajax({
				url: "../crd/vehicle/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;
				
					rdt072 = classification.rdt072;
					rdt073 = classification.rdt073;
					
					str072 = '<option value="">--Select Option--</option>';
					rdt072.forEach(obj => { str072 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

					str073 = '<option value="">--Select Option--</option>';
					rdt073.forEach(obj => { str073 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
					
					document.getElementById("vehicle_brand").innerHTML = str072; 
					document.getElementById("vehicle_type").innerHTML = str073; 
					
					if ($('#vehicle_brand').hasClass('select2-hidden-accessible')) {
					        $('#vehicle_brand').select2('destroy');
					    }
					    if ($('#vehicle_type').hasClass('select2-hidden-accessible')) {
					        $('#vehicle_type').select2('destroy');
					    }

					    $('#vehicle_brand').select2({
					        width: '100%',
					        dropdownParent: $('#editModal')
					    });

					    $('#vehicle_type').select2({
					        width: '100%',
					        dropdownParent: $('#editModal')
					    });

					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add: function() {

			vehicle = {};
			finalvehicle = {};
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ", mode);
			document.getElementById("modaltitle").innerHTML = 'Add New vehicle';
			
			rdt072 = classification.rdt072;
			rdt073 = classification.rdt073;
			
			str072 = '<option value="">--Select Option--</option>';
			rdt072.forEach(obj => { str072 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });

			str073 = '<option value="">--Select Option--</option>';
			rdt073.forEach(obj => { str073 += '<option value="' + obj.cls_code + '">' + obj.cls_code + ' - ' + obj.description + '</option>'; });
				
			document.getElementById("vehicle_brand").innerHTML = str072; $('#vehicle_brand').select2();
			document.getElementById("vehicle_type").innerHTML = str073; $('#vehicle_type').select2();		

			$("#data_date").val('');
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#reservationdate').on("change.datetimepicker", function () {
			        management.getList();
			 });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#vehicle_id").val(''); $("#vehicle_id").removeClass("is-invalid");
			$("#vehicle_name").val(''); $("#vehicle_name").removeClass("is-invalid");
			//$("#dept_code").val(''); $("#dept_code").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			$("#data_date").val(vehicle.data_date); $("#data_date").removeClass("is-invalid");
			awmanagement.getList();
			
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit vehicle';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy vehicle';
			}

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#vehicle_id").val(''); $("#vehicle_id").removeClass("is-invalid");
			$("#vehicle_name").val(''); $("#vehicle_name").removeClass("is-invalid");


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(vehicle);
			console.log("data : ", data);
			$.ajax({
				url: '/rdt/maintenance/crd/vehicle/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					vehicle = res.rdt;
					finalvehicle = res.final;

					$("#data_date").val(vehicle.data_date); $("#data_date").removeClass("is-invalid");
					$("#collateral_id").val(vehicle.collateral_id); $("#collateral_id").removeClass("is-invalid");
					$("#vehicle_brand").val(vehicle.vehicle_brand); $("#vehicle_brand").removeClass("is-invalid");$('#vehicle_brand').select2();
					$("#other_vehicle_brand_description").val(vehicle.other_vehicle_brand_description); $("#other_vehicle_brand_description").removeClass("is-invalid");
					$("#vehicle_type").val(vehicle.vehicle_type); $("#vehicle_type").removeClass("is-invalid");$('#vehicle_type').select2();
					$("#dept_code").val(vehicle.dept_code).change(); $("#dept_code").removeClass("is-invalid");
					if (mode == 'copy') {
						delete vehicle['OBJID'];
						delete vehicle['GRPHID'];
					}

					/*  if(mode != 'copy'){
						   vehicle = res.vehicle;
					   	
					   }else {
						   delete vehicle['OBJID'];
					   }*/

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			vehicle = obj;
			delete vehicle["GRPHID"];
			management.edit('copy');

		},
		submit: function() {
			configData.mode = mode;
			configData.data = {}
			configData.data = vehicle;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.collateral_id = $("#collateral_id").val() || '';
			configData.data.vehicle_brand = $("#vehicle_brand").val() || '';
			configData.data.other_vehicle_brand_description = $("#other_vehicle_brand_description").val() || '';
			configData.data.vehicle_type = $("#vehicle_type").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalvehicle = finalvehicle;
			console.log('Enjoy : vehicle', vehicle);
			console.log(configData);
			console.log('mode :', configData.mode);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.collateral_id == '') { $("#collateral_id").addClass("is-invalid"); } else { $("#collateral_id").removeClass("is-invalid"); }
			if (configData.data.vehicle_brand == '') { $("#vehicle_brand").addClass("is-invalid"); } else { $("#vehicle_brand").removeClass("is-invalid"); }
			if (configData.data.other_vehicle_brand_description == '') { $("#other_vehicle_brand_description").addClass("is-invalid"); } else { $("#other_vehicle_brand_description").removeClass("is-invalid"); }
			if (configData.data.vehicle_type == '') { $("#vehicle_type").addClass("is-invalid"); } else { $("#vehicle_type").removeClass("is-invalid"); }
			if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }

			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.collateral_id != ''
				&& configData.data.vehicle_brand != ''
				&& configData.data.other_vehicle_brand_description != ''
				&& configData.data.vehicle_type != ''
				&& configData.data.dept_code != ''
			) {
				//console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/vehicle/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					 contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						//console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								page.search(numPage);
								if (configData.mode == 'edit') {
									page.view(configData.data);
								}
							}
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
			//data.OBJID = selectRemove.toString();
			console.log('data : ', data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/vehicle/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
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

	};

}();
jQuery(document).ready(function() {


});