var selectRemove = [];
InterestReference = {};
finalInterestReference = {};
InterestIntr = {};
var management = function() {

	function buildOption(list) {
		var html = '<option value="">--Select Option--</option>';
		if (list && list.length > 0) {
			list.forEach(function(obj) {
				html += '<option value="' + obj.cls_code + '">'
					 + obj.cls_code + ' - ' + obj.description
					 + '</option>';
			});
		}
		return html;
	}

	var _loadingCount = 0;

	var _loadingTimer = null;

	function _showLoading() {
		_loadingCount++;
		if (_loadingCount === 1) {
			if (!$('#_mgmt_loading_overlay').length) {
				$('body').append('<div id="_mgmt_loading_overlay" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.4);z-index:99999;display:flex;align-items:center;justify-content:center;"><div style="background:#fff;padding:24px 48px;border-radius:8px;font-size:16px;box-shadow:0 4px 16px rgba(0,0,0,0.2);"><i class=\"fa fa-spinner fa-spin\" style=\"margin-right:10px;\"></i>Loading...</div></div>');
			} else {
				$('#_mgmt_loading_overlay').show();
			}
			clearTimeout(_loadingTimer);
			_loadingTimer = setTimeout(function() {
				_loadingCount = 0;
				$('#_mgmt_loading_overlay').hide();
			}, 30000);
		}
	}

	function _hideLoading() {
		_loadingCount--;
		if (_loadingCount <= 0) {
			_loadingCount = 0;
			clearTimeout(_loadingTimer);
			setTimeout(function() { $('#_mgmt_loading_overlay').hide(); }, 300);
		}
	}

	function loadClassification(ds, callback) {
		_showLoading();
		$.ajax({
			url: "/rdt/maintenance/crd/interestreference/getList?ds=" + (ds || ''),
			type: "GET",
			contentType: 'application/json',
			dataType: "json",
			crossDomain: true,
			success: function(res) {
				classification = res;
				try { callback(res); } catch(e) { console.error(e); }
				
			},
			error: function(xhr, ajaxOptions, thrownError) {
				toastr.error('Load data failed');
				
			},
			complete: function() {
				_hideLoading();
			}
		});
	}

	function reloadSelect2($el, data, value) {
		if (!$el || !$el.length) return;
		if ($el.hasClass("select2-hidden-accessible")) {
			$el.select2('destroy');
		}
		$el.html(buildOption(data));
		$el.select2({ width: '100%' });
		if (value === null || value === undefined || value === '') return;
		var strValue = String(value).trim();
		var matched = false;
		$el.find('option').each(function() {
			if (String($(this).val()).trim() === strValue) {
				$el.val($(this).val()).trigger('change');
				matched = true;
				return false;
			}
		});
		// ถ้าไม่ match - insert option ชั่วคราว เพื่อให้ user เห็นค่าเดิม
		if (!matched) {
			$el.append('<option value="' + strValue + '">' + strValue + '</option>');
			$el.val(strValue).trigger('change');
		}
	}

	return {
		getListInterestReference: function(ds, done) {
			var currentInterestRateType = $("#interest_rate_type").val() || "";
			var currentTenorTermUnit = $("#tenor_of_reference_rate_term_unit").val() || "";

			loadClassification(ds, function(res) {
				rdt037 = res.rdt037;
				rdt059 = res.rdt059;
				reloadSelect2($("#interest_rate_type"), res.rdt037, currentInterestRateType);
				reloadSelect2($("#tenor_of_reference_rate_term_unit"), res.rdt059, currentTenorTermUnit);

				if ($("#interest_rate_type option[value='" + currentInterestRateType + "']").length) {
					$("#interest_rate_type").val(currentInterestRateType).trigger('change');
				}
				if ($("#tenor_of_reference_rate_term_unit option[value='" + currentTenorTermUnit + "']").length) {
					$("#tenor_of_reference_rate_term_unit").val(currentTenorTermUnit).trigger('change');
				}

				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListInterestReference($("#data_date").val());
		},
		add: function() {
			InterestReference = {};
			finalInterestReference = {};
			InterestIntr = {};

			configData.mode = "add"
			mode = 'add';


			rdt037 = classification.rdt037;
			rdt059 = classification.rdt059;

			document.getElementById("modaltitle").innerHTML = 'Add New Interest Reference';

			str037 = '<option value="">--Select Option--</option>';
			rdt037.forEach(obj037 => { str037 += '<option value="' + obj037.cls_code + '">' + obj037.cls_code + ' - ' + obj037.description + '</option>'; });
			document.getElementById("interest_rate_type").innerHTML = str037; $('#interest_rate_type').select2();

			str059 = '<option value="">--Select Option--</option>';
			rdt059.forEach(obj059 => { str059 += '<option value="' + obj059.cls_code + '">' + obj059.cls_code + ' - ' + obj059.description + '</option>'; });
			document.getElementById("tenor_of_reference_rate_term_unit").innerHTML = str059; $('#tenor_of_reference_rate_term_unit').select2();


			$("#data_date").val('');
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			//$('#reservationinterestreferencedate').datetimepicker({format: 'DD/MM/YYYY',});	

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#reference_rate_id").val(''); $("#reference_rate_id").removeClass("is-invalid");
			$("#interest_rate_type").val('').change(); $("#interest_rate_type").removeClass("is-invalid");
			$("#interest_rate_type_description").val(''); $("#interest_rate_type_description").removeClass("is-invalid");
			$("#tenor_of_reference_rate").val(''); $("#tenor_of_reference_rate").removeClass("is-invalid");
			$("#tenor_of_reference_rate_term_unit").val('').change(); $("#tenor_of_reference_rate_term_unit").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Interest Reference';

			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Interest Reference';
			}

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#reference_rate_id").val(''); $("#reference_rate_id").removeClass("is-invalid");
			$("#interest_rate_type").val(''); $("#interest_rate_type").removeClass("is-invalid");
			$("#interest_rate_type_description").val(''); $("#interest_rate_type_description").removeClass("is-invalid");
			$("#tenor_of_reference_rate").val(''); $("#tenor_of_reference_rate").removeClass("is-invalid");
			$("#tenor_of_reference_rate_term_unit").val(''); $("#tenor_of_reference_rate_term_unit").removeClass("is-invalid");


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(InterestReference);
			console.log("data : ", data);

			$.ajax({
				url: '/rdt/maintenance/crd/interestreference/detail',
				type: "POST",
				data: data, // look data
				contentType: 'interestReference/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					InterestReference = res.InterestReference;
					finalInterestReference = res.finalInterestReference;

					rdt037 = classification.rdt037;
					rdt059 = classification.rdt059;

					str037 = '<option value="">--Select Option--</option>';
					rdt037.forEach(obj037 => { str037 += '<option value="' + obj037.cls_code + '">' + obj037.cls_code + ' - ' + obj037.description + '</option>'; });

					str059 = '<option value="">--Select Option--</option>';
					rdt059.forEach(obj059 => { str059 += '<option value="' + obj059.cls_code + '">' + obj059.cls_code + ' - ' + obj059.description + '</option>'; });

					document.getElementById("interest_rate_type").innerHTML = str037;
					document.getElementById("tenor_of_reference_rate_term_unit").innerHTML = str059;



					$("#data_date").val(InterestReference.data_date); $("#data_date").removeClass("is-invalid");
					$("#reference_rate_id").val(InterestReference.reference_rate_id); $("#reference_rate_id").removeClass("is-invalid");
					$("#interest_rate_type").val(InterestReference.interest_rate_type).change();
					$("#interest_rate_type_description").val(InterestReference.interest_rate_type_description); $("#interest_rate_type_description").removeClass("is-invalid");
					$("#tenor_of_reference_rate").val(InterestReference.tenor_of_reference_rate); $("#tenor_of_reference_rate").removeClass("is-invalid");
					$("#tenor_of_reference_rate_term_unit").val(InterestReference.tenor_of_reference_rate_term_unit).change();
					$("#freq").val(InterestReference.freq).change();

					$("#dept_code").val(InterestReference.dept_code);

					if (mode == 'copy') {
						delete InterestReference['OBJID'];
						delete InterestReference['GRPHID'];
					}

					/*if(mode != 'copy'){
						data.InterestReference = res.InterestReference;
						
					}else {
						delete InterestReference['OBJID'];
					}*/

					management.getListInterestReference($("#data_date").val());
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			InterestReference = obj;
			delete InterestReference["GRPHID"];
			management.edit('copy');

		},
		submit: function() {
			configData.mode = mode;
			configData.data = {}
			configData.data = InterestReference;

			configData.data.data_date = $("#data_date").val() || '';
			configData.data.reference_rate_id = $("#reference_rate_id").val() || '';
			configData.data.interest_rate_type = $("#interest_rate_type").val() || '';
			configData.data.interest_rate_type_description = $("#interest_rate_type_description").val() || '';
			configData.data.tenor_of_reference_rate = $("#tenor_of_reference_rate").val() || '';
			configData.data.tenor_of_reference_rate_term_unit = $("#tenor_of_reference_rate_term_unit").val() || '';
			configData.data.freq = $("#freq").val() || '';

			configData.data.dept_code = $("#dept_code").val() || '';

			configData.finalInterestReference = finalInterestReference;
			console.log('Enjoy : InterestReference', InterestReference);
			console.log(configData);
			console.log('mode :', configData.mode);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.reference_rate_id == '') { $("#reference_rate_id").addClass("is-invalid"); } else { $("#reference_rate_id").removeClass("is-invalid"); }

			if (configData.data.interest_rate_type == '') {
				$("#form-group_interest_rate_type .select2-selection--single").addClass("is-invalid");
			} else {
				$("#form-group_interest_rate_type .select2-selection--single").removeClass("is-invalid");
			}

			/*if(configData.data.interest_rate_type_description == ''){$( "#interest_rate_type_description" ).addClass("is-invalid"); }else{$( "#interest_rate_type_description" ).removeClass("is-invalid");}
			if(configData.data.tenor_of_reference_rate == ''){$( "#tenor_of_reference_rate" ).addClass("is-invalid"); }else{$( "#tenor_of_reference_rate" ).removeClass("is-invalid");}
			
			if(configData.data.tenor_of_reference_rate_term_unit == ''){
				$( "#form-group_tenor_of_reference_rate_term_unit .select2-selection--single" ).addClass("is-invalid"); 
			}else{
				$( "#form-group_tenor_of_reference_rate_term_unit .select2-selection--single" ).removeClass("is-invalid");
			}*/

			if (configData.data.dept_code == '') { $("#dept_code").addClass("is-invalid"); } else { $("#dept_code").removeClass("is-invalid"); }

			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.reference_rate_id != ''
				&& configData.data.interest_rate_type != ''
				/*&& configData.data.tenor_of_reference_rate != '' 
				&& configData.data.tenor_of_reference_rate_term_unit != '' 	*/
				&& configData.data.dept_code != ''
			) {
				console.log("configData : ", configData);
				$.ajax({
					url: '/rdt/maintenance/crd/interestreference/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'interestReference/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log(res);

						if (res.status == "SUCCESS") {
							toastr.success('Save Data Successfully');
							$("#editModal").modal("hide");
							//page.search(numPage);
							if (PrgMode == 'MANAGEMENT') {
								page.search(numPage);
							}
							//page.search(numPage);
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
			_showLoading();

			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ', data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/interestreference/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'interestReference/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == 'SUCCESS') {
						setTimeout(function() {
							toastr.success(res.msg);
							_hideLoading();
						}, 500);
						page.search(numPage);
					} else {
						setTimeout(function() {
							toastr.error(res.msg);
							_hideLoading();
						}, 500);


					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					setTimeout(function() {
						toastr.error('Failed Delete ! ');
						_hideLoading();
					}, 500)

				}
			});

		},


		/*######################################################*/

	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListInterestReference($('#data_date').val());
	});

});
