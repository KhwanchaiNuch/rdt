var selectRemove = [];
collateralValuationGroup = {};
finalCollateralValuationGroup = {};
var collateral = {};
var PrgMode = 'MANAGEMENT';
var management = function() {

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
			url: "/rdt/maintenance/crd/collateralvaluationgroup/getList?ds=" + (ds || ''),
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

	return {
		getListCollateralValuationGroup: function(ds, done) {
			loadClassification(ds, function(res) {
				// ไม่มี dropdown ใน block นี้ - แค่โหลด classification เก็บไว้
				if (typeof done === 'function') {
					done(res);
				}
			});
		},
		getList: function() {
			management.getListCollateralValuationGroup($("#data_date").val());
		},
		add: function() {
	
			configData.mode = "add"
			mode = 'add';	
			console.log("mode : ",mode);	
			
			document.getElementById("modaltitle").innerHTML = 'Add New Collateral Valuation Group';
			
		    $("#data_date").val(''); 
			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
			$('#reservationcollateralvaluationgroupdate').datetimepicker({format: 'DD/MM/YYYY',});
			
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#valuation_group_id").val(''); $( "#valuation_group_id" ).removeClass("is-invalid");
			$("#collateral_id").val(''); $( "#collateral_id" ).removeClass("is-invalid");	
					
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
		},
		edit : function (m) {
			
			configData = {};
			configData.mode = "edit"
			mode = m;
			document.getElementById("modaltitle").innerHTML = 'Edit Collateral Valuation Group';
			
			if(mode == 'copy'){
				configData.mode = "copy"
				mode = 'copy';
				document.getElementById("modaltitle").innerHTML = 'Copy Collateral Valuation Group';
			}			
			/*document.getElementById("modaltitle").innerHTML = 'Edit Pledge Valuation Group';
			if(mode == 'copy'){
				document.getElementById("modaltitle").innerHTML = 'Copy Pledge Valuation Group';
			}*/

			$('#reservationdate').datetimepicker({format: 'DD/MM/YYYY',});
						
			$("#data_date").val(''); $( "#data_date" ).removeClass("is-invalid");
			$("#valuation_group_id").val(''); $( "#valuation_group_id" ).removeClass("is-invalid"); 
			$("#collateral_id").val(''); $( "#collateral_id" ).removeClass("is-invalid");	
						
			$("#editModal").modal({ backdrop: "static", keyboard: false, show: true });
			var data = JSON.stringify(collateralValuationGroup);
			console.log("data : ",data);
			$.ajax({
				url: '/rdt/maintenance/crd/collateralvaluationgroup/detail',
				type: "POST",
				data: data, // look here!
				contentType: 'collateralvaluationgroup/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("res : ",res);
					collateralValuationGroup = res.collateralValuationGroup;
					finalCollateralValuationGroup = res.finalCollateralValuationGroup;
					
					$("#data_date").val(collateralValuationGroup.data_date); $( "#data_date" ).removeClass("is-invalid");
					$("#valuation_group_id").val(collateralValuationGroup.valuation_group_id); $( "#valuation_group_id" ).removeClass("is-invalid");					//$("#dept_code").val(portfolio.dept_code); 
					$("#collateral_id").val(collateralValuationGroup.collateral_id); $( "#collateral_id" ).removeClass("is-invalid");
					
					if(mode == 'copy'){ 
						delete collateralValuationGroup['OBJID'];
						delete collateralValuationGroup['GRPHID'];
					}

					
					management.getListCollateralValuationGroup($("#data_date").val());
				}, error: function(xhr, ajaxOptions, thrownError) {
					toastr.error("Get Data Error");
				}
			});
			
			
			
		},
		copy : function (obj) {
			console.log("obj : ",obj);
			collateralValuationGroup = obj;
			delete collateralValuationGroup["GRPHID"];	
			management.edit('copy');
			
		},
		submit: function () {
			//configData = {};
			configData.mode = mode; 
			configData.data = {}
			configData.data = collateralValuationGroup;
			configData.data.data_date = $("#data_date").val() || '';
			configData.data.valuation_group_id = $("#valuation_group_id").val() || '';
			configData.data.collateral_id = $("#collateral_id").val() || '';			
			configData.data.dept_code = $("#dept_code").val() || '';
			configData.finalCollateralValuationGroup = finalCollateralValuationGroup;
	
			
			if(configData.data.data_date == ''){$( "#data_date" ).addClass("is-invalid"); }else{$( "#data_date" ).removeClass("is-invalid");}
			if(configData.data.valuation_group_id == ''){$( "#valuation_group_id" ).addClass("is-invalid"); }else{$( "#valuation_group_id" ).removeClass("is-invalid");}
			if(configData.data.collateral_id == ''){$( "#collateral_id" ).addClass("is-invalid"); }else{$( "#collateral_id" ).removeClass("is-invalid");}
			if(configData.data.dept_code == ''){$( "#dept_code" ).addClass("is-invalid"); }else{$( "#dept_code" ).removeClass("is-invalid");}

			
			
			console.log("configData : ",configData);
			
			if(configData.data.data_date != '' 
			 	&& configData.data.valuation_group_id != '' 
				&& configData.data.collateral_id != ''			
				&& configData.data.dept_code != '' 
			 ){
				console.log("configData : ",configData);
				$.ajax({
					url: '/rdt/maintenance/crd/collateralvaluationgroup/processing',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'collateralvaluationgroup/json; charset=utf-8',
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
								if(configData.mode == 'edit'){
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
				
			}else{
				toastr.error('Required Data');
			}
		},
		
		selectRowDelete : function(){
			var type = [];
			$("input[name='selectRow']:checked").each(function (i) {
                type[i] = $(this).val();
            });

			if(type.length > 0){
				document.getElementById("txtSelectRowDelete").innerHTML = "Selected : &nbsp;"+type.length+"&nbsp; Rows"; 
			}else{
				document.getElementById("txtSelectRowDelete").innerHTML = ""; 
			}
		},			
		
		remove: function(){
			selectRemove = [];
			$("input[name='selectRow']:checked").each(function (i) {
                selectRemove[i] = $(this).val();
            });
			
			document.getElementById('modal_delete_data').innerHTML=''+selectRemove.length;
			$("#modal-delete").modal({ backdrop: "static", keyboard: false, show: true });
		},
		confirmRemove: function(){
			$("#modal-delete").modal("hide");
			_showLoading();
			
			var data = {};

			data.objIds = selectRemove.toString();
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/maintenance/crd/collateralvaluationgroup/remove',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'collateralvaluationgroup/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success(res.msg);
							_hideLoading();
						}, 500);
						page.search(numPage);
					}else{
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
		selectCollateral: function (id) {
			objSelected = {};
			objSelected.id = id;
			$("#search_select_Collateral").val('');
			document.getElementById("dataTableCollateral").innerHTML= '';
			document.getElementById("btnSearchCollateral").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCollateral").disabled = false;
			var table = $("#tableCollateral").DataTable();
			/*if(id == 'collateral_id'){
			document.getElementById("modalCollateralTitle").innerHTML= 'Collateral ID';
			}
			if(id == 'parent_credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Parent Credit Line ID ';
			}else if(id == 'root_credit_line_id'){
				document.getElementById("modalEntityIdTitle").innerHTML= 'Root Credit Line Id';
			}*/
			//var table = $("#tableCollateral").DataTable();
			$("#modalCollateral").modal({ backdrop: "static", keyboard: false, show: true });
		},
		searchCollateral : function () {
			var search_select_Collateral = $("#search_select_Collateral").val() || '';
			if(search_select_Collateral != ''){
				document.getElementById("btnSearchCollateral").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-spinner fa-spin fa-w-20"></i></span> SEARCH';
				document.getElementById("btnSearchCollateral").disabled = true;
				
				configData = {};
				configData.collateral = search_select_Collateral;
				
				var table = $('#tableCollateral').DataTable();
				document.getElementById("dataTableCollateral").innerHTML = '';
				table.clear().draw();
				table.destroy();
				console.log('configData searchCollateral : ',configData);
				//var data = JSON.stringify(configData);
				$.ajax({
					url: '/rdt/maintenance/crd/collateralvaluationgroup/getdatalistCollateral',
					type: "POST",
					data: JSON.stringify(configData), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log('res :', res);							
						var option = res.data;
						var strHtml = '';
						option.forEach(option => {
							option.id = objSelected.id;						
							var obj = JSON.stringify(option);
							strHtml += "<tr ondblclick='management.selectRoleCollateral(" + obj + ")'>";
							
							strHtml += '<td>'+option.collateral_id+'</td>';
							strHtml += '<td>'+option.collateral_type+'</td>';
							strHtml += '<td>'+option.collateral_provision_flag+'</td>';
							strHtml += '<td>'+option.collateral_status+'</td>';
						
							strHtml += '</tr>'
						});
						document.getElementById("dataTableCollateral").innerHTML= strHtml;
						setTimeout(function() { management.updateTableCollateral(); }, 300);
					}, error: function(xhr, ajaxOptions, thrownError) {
						document.getElementById("dataTableCollateral").innerHTML= '';
						setTimeout(function() { management.updateTableCollateral(); }, 300);
						toastr.error("Search Data Error");
					}
				});
				
			}
			
		},
		selectRoleCollateral : function (obj) {
			document.getElementById(obj.id).value = obj.collateral_id;
			setTimeout(function() { $("#modalCollateral").modal("hide"); }, 100);	
		},
		updateTableCollateral: function() {	
			$("#tableCollateral").DataTable();
			document.getElementById("btnSearchCollateral").innerHTML= '<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH';
			document.getElementById("btnSearchCollateral").disabled = false;	
		},	
		
       /*######################################################*/		
	};

}();
jQuery(document).ready(function() {

	$('#reservationdate').on('dp.change', function(e) {
		if (!e.date) return;
		management.getListCollateralValuationGroup($('#data_date').val());
	});

});