var selectRemove = [];
var management = function() {
	return {
		getList: function() {
			$.ajax({
				url: "../crd/portfolio/getList?ds=" + $("#data_date").val() || '',
				type: "GET",
				contentType: 'application/json',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					classification = res;

					
				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error(xhr);
				}
			});

		},
		add: function() {

			portfolio = {};
			finalPortfolio = {};
			configData.mode = "add"
			mode = 'add';
			console.log("mode : ", mode);
			document.getElementById("modaltitle").innerHTML = 'Add New Portfolio';

			$("#data_date").val('');
			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });
			//$('#reservationportfoliodate').datetimepicker({format: 'DD/MM/YYYY',});	


			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#portfolio_id").val(''); $("#portfolio_id").removeClass("is-invalid");
			$("#portfolio_name").val(''); $("#portfolio_name").removeClass("is-invalid");
			//$("#dept_code").val(''); $("#dept_code").removeClass("is-invalid");

			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit: function(m) {
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Portfolio';
			if (mode == 'copy') {
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Portfolio';
			}

			$('#reservationdate').datetimepicker({ format: 'DD/MM/YYYY', });

			$("#data_date").val(''); $("#data_date").removeClass("is-invalid");
			$("#portfolio_id").val(''); $("#portfolio_id").removeClass("is-invalid");
			$("#portfolio_name").val(''); $("#portfolio_name").removeClass("is-invalid");


			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(portfolio);
			console.log("data : ", data);
			$.ajax({
				url: '/rdt/maintenance/crd/portfolio/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'portfolio/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ", res);
					portfolio = res.portfolio;
					finalPortfolio = res.finalPortfolio;

					$("#data_date").val(portfolio.data_date); $("#data_date").removeClass("is-invalid");
					$("#portfolio_id").val(portfolio.portfolio_id); $("#portfolio_id").removeClass("is-invalid");
					$("#portfolio_name").val(portfolio.portfolio_name); $("#portfolio_name").removeClass("is-invalid");
					/*$("#dept_code").val(portfolio.dept_code); $( "#dept_code" ).removeClass("is-invalid");*/
					$("#dept_code").val(portfolio.dept_code).change(); $("#dept_code").removeClass("is-invalid");
					if (mode == 'copy') {
						delete portfolio['OBJID'];
						delete portfolio['GRPHID'];
					}

					/*  if(mode != 'copy'){
						   portfolio = res.portfolio;
					   	
					   }else {
						   delete portfolio['OBJID'];
					   }*/

				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});



		},
		copy: function(obj) {
			console.log("obj : ", obj);
			portfolio = obj;
			delete portfolio["GRPHID"];
			management.edit('copy');

		},
		submit: function() {
			configData.mode = mode;
			configData.data = {}
			configData.data = portfolio;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.portfolio_id = $("#portfolio_id").val() || '';
			configData.data.portfolio_name = $("#portfolio_name").val() || '';
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalPortfolio = finalPortfolio;
			console.log('Enjoy : portfolio', portfolio);
			console.log(configData);
			console.log('mode :', configData.mode);

			if (configData.data.data_date == '') { $("#data_date").addClass("is-invalid"); } else { $("#data_date").removeClass("is-invalid"); }
			if (configData.data.portfolio_id == '') { $("#portfolio_id").addClass("is-invalid"); } else { $("#portfolio_id").removeClass("is-invalid"); }
			if (configData.data.portfolio_name == '') { $("#portfolio_name").addClass("is-invalid"); } else { $("#portfolio_name").removeClass("is-invalid"); }
			/*if(configData.data.dept_code == ''){$( "#dept_code" ).addClass("is-invalid"); }else{$( "#dept_code" ).removeClass("is-invalid");}*/

			console.log("configData : ", configData);

			if (configData.data.data_date != ''
				&& configData.data.portfolio_id != ''
				&& configData.data.portfolio_name != ''
				&& configData.data.dept_code != ''
			) {
				//console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/portfolio/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'portfolio/json; charset=utf-8',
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
				url: '/rdt/maintenance/crd/portfolio/remove',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'portfolio/json; charset=utf-8',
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