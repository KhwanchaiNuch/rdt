(function() {

	$(function() {
		//		    $( "#export_data_date" ).datepicker({ dateFormat: 'dd/mm/yy' });
		/* $( "#export_start_date" ).datepicker({
			   beforeShow: function() {
				   setTimeout(function(){
					   $('.ui-datepicker').css('z-index', 99999999999999);
				   }, 0);
			   },  dateFormat: 'dd/mm/yy'
		   });

		 $( "#export_end_date" ).datepicker({
			   beforeShow: function() {
				   setTimeout(function(){
					   $('.ui-datepicker').css('z-index', 99999999999999);
				   }, 0);
			   },  dateFormat: 'dd/mm/yy'
		   });

		 $("#toggle_start_date").click(function (event) {
			   var visible = $("#export_start_date").datepicker("widget").is(":visible");
			   $("#export_start_date").datepicker(visible ? "hide" : "show");
		   })

		 $("#toggle_end_date").click(function (event) {
			   var visible = $("#export_end_date").datepicker("widget").is(":visible");
			   $("#export_end_date").datepicker(visible ? "hide" : "show");
		   })
*/
		/*$(".showCalendar").toggle(function() {
			$("#weekDate").datepicker("show");
		}, function() {
			$("#weekDate").datepicker("hide");
		});*/
		
		$('#export_start_date').datetimepicker({ format: 'DD/MM/YYYY', });
		$('#export_end_date').datetimepicker({ format: 'DD/MM/YYYY', });
	});



	$('button').attr('type', 'button');
	var app = angular.module("export", []);
	app.controller("exportController", ['$scope', '$http', '$compile', function($scope, $http, $compile) {
		$scope.inpDs = "Please Select", $scope.inpDate = "", $scope.inpCode = "";
		$scope.hideDeptCode = true;
		$scope.findData = false;
		$scope.canExport = false;
		$scope.menuEdit = {};
		$scope.menuEdit.ckUpdate = 0;
		$scope.detailFilterEdit = [];
		$scope.detailRoleEdit = [];
		$scope.detailRptEdit = [];
		$scope.listTableMenu = [];
		$scope.detailHDREdit = {};
		$scope.reportSelect = {};
		$scope.reportExport = {};
		$scope.reportCount = 0;
		$scope.indexRole = -1;
		$scope.executeDownload = false;
		$scope.executeReportIdx = 0;
		$scope.executeComplete = false;
		$scope.editor = null;

		$scope.clearSelection = function() {
			angular.forEach($scope.reportSelect, function(value, key) {
				document.getElementById("rpt_" + key).checked = false;
			});
			$scope.reportSelect = [];
		}

		$scope.toggleSelection = function toggleSelection(reportID, reportName) {
			var checked = document.getElementById("rpt_" + reportID).checked;
			var rptName = document.getElementById("rpt_" + reportID).value;
			var temp = {};
			var idx = 0;
			$scope.reportExport = {};
			$scope.reportCount = 0;

			temp["reportID"] = reportID;
			temp["reportName"] = reportName;
			temp["checked"] = checked;
			$scope.reportSelect[reportID] = temp;

			angular.forEach($scope.reportSelect, function(value, key) {
				var isChecked = value["checked"];
				if (isChecked == true) {
					$scope.reportExport[idx] = value;
					$scope.reportCount = idx + 1;
					idx++;

				}
			});

			/*
			console.log("reportExport" , $scope.reportExport);
			console.log("reportCount : " + $scope.reportCount);

			console.clear();
			console.log($scope.reportSelect);
			console.log($scope.reportExport);
			console.log($scope.reportCount);
			var idx = $scope.selection.indexOf(fruitName);*/
		};

		$scope.exportDataset = function() {
			$scope.resultSelected = [];
			$scope.results = [];
			$scope.data = {};
			$scope.cAll = false;
			$scope.searchAction = true;

			$scope.getSelectedReport();
			$scope.data.startDate = $scope.exportStartDate;
			$scope.data.endDate = $scope.exportEndDate;
			//$scope.data.reportExport = $scope.reportExport;

			var isValid = true;
			var msg = "";
			var outflag = false;
			var timeRun = 1;

			if (!$scope.exportStartDate) { isValid = false; msg = "Invalid Dataset Date." }
			if ($scope.reportCount <= 0) { isValid = false; msg = "Please Select Report." }

			if (isValid){
				$scope.executeReportIdx = 0;
				$scope.fileDownload();
				/*setTimeout(function() {
					if($scope.executeComplete == false){
						$scope.executeReportIdx = 99999;
						toastr.error("Execution Timeout!");
					}
				}, 60000);*/
			} else {
				toastr.error(msg);
			}
		};

		$scope.fileDownload = function() {
			var idx = $scope.executeReportIdx;
			var tempReport = {};

			if (idx <= $scope.reportCount - 1) {
				tempReport[0] = $scope.reportExport[idx];
				$scope.executeDownload = true;
				//$scope.data.startDate = $scope.exportStartDate;
				//$scope.data.endDate = $scope.exportEndDate;
				$scope.data.reportExport = tempReport;
				var url = "export/exportfile?value=" + btoa(JSON.stringify($scope.data));
				toastr.options = { "preventDuplicates": true,"newestOnTop": false }
				toastr.info("Processing : " + $scope.reportExport[idx].reportName);

				$.fileDownload(url, {
					successCallback: function(results) {
						console.log("results", results);
						outflag = true;
						toastr.options = { "preventDuplicates": true, "newestOnTop": false }
						toastr.success("Completed! : " + $scope.reportExport[idx].reportName);
						$scope.executeReportIdx = $scope.executeReportIdx + 1;
						$scope.executeDownload = false;
						$scope.fileDownload();
					},
					failCallback: function(htmlErr, url, error) {
						outflag = true;
						var msg = htmlErr.replace(/<[^>]*>?/gm, '');
						if(msg == "") msg = "Execution Fail! :" + $scope.reportExport[idx].reportName;

						toastr.options = {
							"showDuration": "5000",
							"hideDuration": "5000",
							"timeOut": "10000",
							"closeButton": true,
							"newestOnTop": false,
							"preventDuplicates": true
						}
						toastr.error(msg);
						$scope.executeReportIdx = $scope.executeReportIdx + 1;
						$scope.executeDownload = false;
						$scope.fileDownload();

					}
				});

			} else { $scope.executeComplete = true; }
		}

		$scope.selectedAllReport = function() {
			var rptCheckbox = document.getElementsByClassName("rptCheckbox");
			for (var i = 0; i < rptCheckbox.length; i++) {
				rptCheckbox[i].checked = event.target.checked;
			}
		}

		$scope.getSelectedReport = function() {
			var idx = 0;
			var rptCheckbox = document.getElementsByClassName("rptCheckbox");
			$scope.reportExport = {};
			$scope.reportCount = 0;

			for (var i = 0; i < rptCheckbox.length; i++) {
				if (rptCheckbox[i].checked == true) {
					var temp = {};
					temp["reportID"] = rptCheckbox[i].id;
					temp["reportName"] = rptCheckbox[i].value;
					temp["checked"] = true;

					$scope.reportExport[idx] = temp;
					$scope.reportCount = idx + 1;
					idx++;
				}
			}
			//console.log($scope.reportExport);
			//console.log($scope.reportCount);
		};

		$scope.rowSearch = function(r) {
			$scope.rowItem = r;
			showMetroDialog('#loading');
			var url = "export/getField?rptId=" + r.RPTID;
			$http.get(url)
				.success(function(result) {
					$scope.fieldName = result.fieldName;
					setTimeout(function() {
						for (var i = 0; i < $scope.fieldName.length; i++) {
							if ($scope.fieldName[i].SEARCH_CRIT == '1') {
								$("[name='input-" + $scope.fieldName[i].SEQ_NO + "']").attr("required", "true");
							}
							if ($scope.fieldName[i].DATA_TYPE == "decimal") {
								$("[name='input-" + $scope.fieldName[i].SEQ_NO + "'],[name='inputT-" + $scope.fieldName[i].SEQ_NO + "']").keypress(function() {
									keypressField(18, 6);
								}).on('paste', function(event) {
									onPaste(event, 18, 6);
								});
							}
							else if ($scope.fieldName[i].DATA_TYPE == "int") {
								$("[name='input-" + $scope.fieldName[i].SEQ_NO + "'],[name='inputT-" + $scope.fieldName[i].SEQ_NO + "']").keypress(function() {
									return event.charCode >= 48 && event.charCode <= 57;
								}).on('paste', function(event) {
									onpasteS(event);
								});
							}
						}
						hideMetroDialog('#loading');
						showMetroDialog('#ExportFilter');
						clickDte();
					}, 300);

				}).error(function(err, val) {
					hideMetroDialog('#loading');
					errorException(err, val);
				});
		};
		/*Begin function setting*/
		$scope.findHasMenu = function() {
			var m;
			$scope.menuEdit.ckUpdate = 0;
			for (var i = 0; i < $scope.listTableMenu.length; i++) {
				m = angular.copy($scope.listTableMenu[i]);
				if ((m.name + '').toUpperCase() == ($scope.menuEdit.name + '').toUpperCase()) {
					$scope.menuEdit = m;
					$scope.menuEdit.ckUpdate = 1;
					break;
				}
			}
			if (Boolean($scope.menuEdit.RPT_ID) && $scope.mode == 'new') {
				showMessage("Error", '"' + $scope.menuEdit.name + '" exists report.', 'alert', 10000, "<span class='mif-notification'></span>");
				$scope.menuEdit = {};
				$scope.menuEdit.id = null;
				$scope.menuEdit.name = null;
				$scope.menuEdit.url = null;
				$scope.menuEdit.group_id = null;
				$scope.menuEdit.full_name = null;
				$scope.menuEdit.active = null;
				$scope.menuEdit.priority = null;
				return;
			}
			if ($scope.menuEdit.ckUpdate == 1) {
				var url = "export/getListRole?dsName=" + $scope.menuEdit.name;
				$http.get(url)
					.success(function(result) {
						$scope.detailRoleEdit = [];
						$.each(result.dataRole, function(i, v) {
							v.READ_GRP = (v.READ_GRP + '').split(',');
							v.MAINTENANCE_GRP = (v.MAINTENANCE_GRP + '').split(',');
							$scope.detailRoleEdit.push(v);
						});
					}).error(function(err, val) {

						errorException(err, val);
					});
			}
		};

		$scope.editDetail = function(typeBtn, dsName) {
			$('.dialog-body').animate({ scrollTop: 0 }, 500);
			$("[id*='setting-']").addClass("hide");
			console.clear();
			$scope.menuEdit = {};
			$scope.roleEdit = {};
			$scope.rptEdit = {};
			$scope.menuEdit.ckUpdate = 0;
			$scope.detailFilterEdit = [];
			$scope.detailRoleEdit = [];
			$scope.detailHDREdit = {};
			$scope.detailRptEdit = [];
			$scope.listTableMenu = [];
			$scope.indexRole = -1;
			$scope.indexRpt = -1;
			$scope.clearRequired();
			$scope.mode = typeBtn;
			showMetroDialog('#loading');
			var url = "export/getSetting?mode=" + $scope.mode + "&dsName=";
			if (Boolean(dsName)) url += dsName;
			$http.get(url)
				.success(function(result) {
					if (typeBtn == 'new') {
						$scope.rptEdit.RPT_ID = result.rptID;
						$scope.oldRPT_ID = result.rptID;
					}
					else {

						$scope.menuEdit.name = angular.copy(dsName);
						$("[ng-model='menuEdit.name']").trigger("blur");
						$scope.detailRptEdit = angular.copy(result.dataRPT);
						$scope.oldRPT_ID = angular.copy(result.dataHDR.RPT_ID);
						var countRPT = "";
						var rptID = angular.copy($scope.oldRPT_ID);
						if ($scope.detailRptEdit.length > 0) countRPT = "_" + $scope.detailRptEdit.length;
						$scope.rptEdit.RPT_ID = rptID + countRPT;
						$scope.detailFilterEdit = angular.copy(result.dataDTL);
						$scope.detailHDREdit = angular.copy(result.dataHDR);
						setTimeout(function() {
							for (var i = 0; i < $scope.detailFilterEdit.length; i++) {
								$("[id*='DATA_TYPE-" + i + "']").closest("td").find("span.select2.select2-container").attr('style', 'width:230px !important;');
								$("span#select2-DATA_TYPE-" + i + "-container:eq(1)").closest("span.select2.select2-container").remove();
								$("span#select2-DATA_TYPE-" + i + "-container:eq(1)").closest("span.select2.select2-container").remove();
							}
						}, 30);
					}
					$scope.deptCodeOp = result.listDept;
					$scope.listTableMenu = result.dataMenu;
					if (!Boolean($scope.menuEdit.active)) $scope.menuEdit.active = '0';
					hideMetroDialog('#loading');
					showMetroDialog("#ExportEdit");
				}).error(function(err, val) {
					hideMetroDialog('#loading');
					errorException(err, val);
				});
		};

		$scope.addNewRole = function() {
			if (!Boolean($scope.menuEdit.name)) {
				showMessage("Error", 'Please input "Dataset Name".', 'alert', 6000, "<span class='mif-notification'></span>");
				return;
			}
			$("#setting-rule").removeClass("hide");
		};
		$scope.addNewRpt = function() {
			if (!Boolean($scope.menuEdit.name)) {
				showMessage("Error", 'Please input "Dataset Name".', 'alert', 6000, "<span class='mif-notification'></span>");
				return;
			}
			$("#setting-rpt").removeClass("hide");
			var SQL_TEXT = angular.copy($scope.rptEdit.SQL_TEXT);
			if (!Boolean(SQL_TEXT)) SQL_TEXT = '';
			if (!$scope.editor) {
				$scope.editor = CodeMirror.fromTextArea(document.getElementById('SQL_TEXT'), {
					lineNumbers: true
				});
				$scope.editor.setValue(SQL_TEXT);
			}

			else {
				$scope.editor.setValue(SQL_TEXT);
			}
		};

		$scope.arrToComma = function(str) {
			var temp = angular.copy(str);
			if (Boolean(temp)) {
				temp = (temp + '').replace('[', '');
				temp = temp.replace('"', '');
				temp = temp.replace(']', '');
			}
			if (!Boolean(temp) || temp == 'null' || temp == 'undefined') temp = '';
			return temp;
		};

		$scope.rptEdit = {};
		$scope.rptEdit.RPT_ID = "RPT_00xx";
		$scope.addArray = function(scopeName) {
			var obj;
			switch (scopeName) {
				case 'detailFilterEdit':
					obj = new Object();
					obj.RPT_ID = angular.copy($scope.oldRPT_ID);
					obj.SEQ_NO = "1";
					obj.TABLE_ID = angular.copy($scope.menuEdit.id);
					//obj.COLUMN_NAME = null;
					//obj.LABEL_COLUMN = null;
					obj.DATA_TYPE = '';
					obj.OPR_SUM = 'N';
					obj.OPR_SORT = 'N';
					obj.OPR_GROUP = 'N';
					obj.OPR_NOT = 'N';
					obj.SEARCH_CRIT = '1';
					$scope[scopeName].push(angular.copy(obj));
					setTimeout(function() {
						for (var i = 0; i < $scope[scopeName].length; i++) {
							$("[id*='DATA_TYPE-" + i + "']").closest("td").find("span.select2.select2-container").attr('style', 'width:230px !important;');
							$("span#select2-DATA_TYPE-" + i + "-container:eq(1)").closest("span.select2.select2-container").remove();
							$("span#select2-DATA_TYPE-" + i + "-container:eq(1)").closest("span.select2.select2-container").remove();
						}
					}, 30);
					break;
				case 'detailRoleEdit':
					if (!$scope.checkValueRole('setting-rule')) {
						obj = angular.copy($scope.roleEdit);
						obj.APP_ID = 'DMS';
						if ($scope.indexRole > -1) {
							$scope[scopeName][$scope.indexRole] = angular.copy(obj);
							$scope.indexRole = -1;
						}
						else {
							if (Boolean($scope.menuEdit.url))
								obj.FCN_PERMISSION = 'F';
							else
								obj.FCN_PERMISSION = 'R';
							$scope[scopeName].push(obj);
						}
						$scope.roleEdit = {};
						$scope.roleEdit.ROLE_ID = '';
						$scope.roleEdit.FCN_CODE = $scope.menuEdit.name;
						$("[ng-model='roleEdit.ROLE_ID']").val('').trigger('change.select2');
						$("[ng-model='roleEdit.READ_GRP']").val('').trigger('change.select2');
						$("[ng-model='roleEdit.MAINTENANCE_GRP']").val('').trigger('change.select2');
					}
					break;
				case 'detailRptEdit':
					if (!$scope.checkValueRole('setting-rpt')) {
						obj = angular.copy($scope.rptEdit);
						obj.SQL_TEXT = $scope.editor.getValue();
						if ($scope.indexRpt > -1) {
							$scope[scopeName][$scope.indexRpt] = angular.copy(obj);
							$scope.indexRpt = -1;
						}
						else
							$scope[scopeName].push(angular.copy(obj));
						var countRPT = "";
						var rptID = angular.copy($scope.oldRPT_ID);
						if ($scope[scopeName].length > 0) countRPT = "_" + $scope[scopeName].length;
						$scope.rptEdit = {};
						$scope.rptEdit.RPT_ID = rptID + countRPT;//get from db
						$scope.rptEdit.SQL_TEXT = null;
						if (!$scope.editor) {
							$scope.editor = CodeMirror.fromTextArea(document.getElementById('SQL_TEXT'), {
								lineNumbers: true
							});
						}
						$scope.editor.setValue('');
					}
					break;
			}
		};

		$scope.checkValueRole = function(idSection) {
			$scope.clearRequired();
			$("div#" + idSection + " input[required],div#" + idSection + " select[required],div#" + idSection + " textarea[required]").each(function() {
				var val = this.value;
				if (Boolean(val)) val = val.trim();
				if (!$(this).is("select") && !Boolean(val)) {
					if ($(this).closest(".input-date"))
						$(this).closest(".input-date").addClass("error-required");
					else
						$(this).closest(".field-input").addClass("error-required");
					$(this).addClass("invalid");
				}
				else if (($(this).is("select") && val == "-") || ($(this).is("select") && !Boolean(val))) {
					$(this).closest(".field-input").addClass("error-required");
					$(this).closest(".field-input").find("span.select2.select2-container").addClass("invalid");
				}
			});
			if ($("div#" + idSection + " div.error-required").length > 0)
				return true;
			else
				return false;
		};

		$scope.selectItem = function(scopeName, obj, index) {
			switch (scopeName) {

				case 'detailRoleEdit':
					$scope.addNewRole();
					$scope.roleEdit = angular.copy(obj);
					$scope.indexRole = index;
					var listREAD_GRP = angular.copy($scope.roleEdit.READ_GRP);
					var listMAINTENANCE_GRP = angular.copy($scope.roleEdit.MAINTENANCE_GRP);
					$("[ng-model='roleEdit.READ_GRP']").val(listREAD_GRP).trigger('change.select2');
					$("[ng-model='roleEdit.MAINTENANCE_GRP']").val(listMAINTENANCE_GRP).trigger('change.select2');
					$("[ng-model='roleEdit.ROLE_ID']").val($scope.roleEdit.ROLE_ID).trigger('change.select2');
					break;
				case 'detailRptEdit':
					$scope.rptEdit=angular.copy(obj);
					$scope.indexRpt = index;
					$scope.addNewRpt();
					break;
			}
		};

		$scope.removeArray = function(scopeName, index) {
			$scope[scopeName].splice(index, 1);
		};
		$scope.closeSetting = function(idName) {
			$("#" + idName).addClass("hide");
			switch (idName) {

				case 'setting-rule':
					$scope.roleEdit = {};
					$scope.roleEdit.ROLE_ID = '';
					$scope.roleEdit.FCN_CODE = $scope.menuEdit.name;
					$("[ng-model='roleEdit.ROLE_ID']").val('').trigger('change.select2');
					$("[ng-model='roleEdit.READ_GRP']").val('').trigger('change.select2');
					$("[ng-model='roleEdit.MAINTENANCE_GRP']").val('').trigger('change.select2');
					break;
				case 'setting-rpt':
					var countRPT = "";
					var rptID = angular.copy($scope.oldRPT_ID);
					if ($scope['detailRptEdit'].length > 0) countRPT = "_" + $scope['detailRptEdit'].length;
					$scope.rptEdit = {};
					$scope.rptEdit.SQL_TEXT = '';
					$scope.rptEdit.RPT_ID = rptID+countRPT;
					break;
			}
		};


		$scope.submitDetail = function() {
			$scope.clearRequired();
			var ckMenu = $scope.checkValueMenu(), ckFilter=$scope.checkValueFilter();
		if( ckMenu || ckFilter) {
				showError('#edit-error-box');
			return;
		}
		if ($scope.detailRptEdit.lengt =0 ){
			showMessage("Error", 'Please input section "REPORT QUERY".', 'alert', 10000, "<span class='mif-notification'></span>");
			return;
		}
		if ($scope.detailRoleEdit.length <= 0){
			showMessage("Error", 'Please input section "ROLE FUNCTION".', 'alert', 10000, "<span class='mif-notification'></span>");
			return;
		}

		$scope.data = {};
		$scope.data.mode = $scope.mode;
		$scope.data.map = {};
		$scope.data.map.remark = {};
		$scope.data.map.remark.oldValue = [];
		//$scope.data.map.remark.newValue =  [remarkInput()];
		$scope.data.map.remark.newValue = [];

		$scope.data.menuValue = angular.copy($scope.menuEdit);
		$scope.data.roleValue = angular.copy($scope.detailRoleEdit);
		for (var i = 0; i < $scope.data.roleValue.length; i++) {
			$scope.data.roleValue[i].READ_GRP = $scope.arrToComma($scope.data.roleValue[i].READ_GRP);
			$scope.data.roleValue[i].MAINTENANCE_GRP = $scope.arrToComma($scope.data.roleValue[i].MAINTENANCE_GRP);
		}
		$scope.data.rptValue = angular.copy($scope.detailRptEdit);
		$scope.data.filterValue = angular.copy($scope.detailFilterEdit);
		$scope.data.HDRValue = angular.copy($scope.detailHDREdit);

		console.clear();
		//return;
		showMetroDialog('#loading');
		hideMetroDialog("#ExportEdit");
		var url = 'export/processing';
		$http.post(url, $scope.data, {
			headers: { 'Content-Type': 'application/json; charset=UTF-8' }
		}).success(function(message) {
			var time = 6000;
			if (message.type == 'alert') {
				time = 10000;
				showMessage(message.caption, message.content, message.type, time, message.icon);
				hideMetroDialog('#loading');
				setTimeout(function() { showMetroDialog('#ExportEdit'); }, 100);
			}
			else if (message.type == 'success') {
				showMessage(message.caption, message.content, message.type, 6000, message.icon);
				setTimeout(function() {
					location.reload();
				}, 50);

			}
		}).error(function(err, val) {
			hideMetroDialog('#loading');
			errorException(err, val);
		});
	};

	$scope.checkValueFilter = function() {
		$("table#table-filter tbody tr td input[required],table#table-filter tbody tr td select[required]").each(function() {
			var val = this.value;
			if (Boolean(val)) val = val.trim();
			if (!$(this).is("select") && !Boolean(val)) {
				$(this).closest("td").addClass("error-required");
				$(this).addClass("invalid");
			}
			else if (($(this).is("select") && val == "-") || ($(this).is("select") && !Boolean(val))) {
				$(this).closest("td").addClass("error-required");
				$(this).closest("td").find("span.select2.select2-container").addClass("invalid");
			}
		});
		if ($("table#table-menu tbody tr td.error-required").length > 0)
			return true;
		else
			return false;
	};

	$scope.checkValueMenu = function() {
		$("table#table-menu tbody tr td input[required]").each(function() {
			var val = this.value;
			if (Boolean(val)) val = val.trim();
			if (!$(this).is("select") && !Boolean(val)) {
				$(this).closest("td").addClass("error-required");
				$(this).addClass("invalid");
			}
			else if ($(this).is("select") && val == "-") {
				$(this).closest("td").addClass("error-required");
				$(this).closest("td").find("span.select2.select2-container").addClass("invalid");
			}
		});
		if ($("table#table-menu tbody tr td.error-required").length >0)
		return true;
			else
		return false;
	};
	$scope.clearRequired = function() {
		$(".error-required").removeClass("error-required");
		$(".invalid").removeClass("invalid");
	};
	/*end function setting*/




	$scope.submitFilter = function() {
		var tempForm = $("div#ExportFilter [name='myForm']").serializeArray();
		var form = $("div#ExportFilter [name='myForm'] input:required");
		if (form.length > 0) {
			var flag=false;
			for (var i=0;i<form.length;i++)
			{
				var name = form[i].name;
				if (!Boolean(form[i].value))
				{
					showErrorField("[name='" + name + "']", true);
					flag = true;
				}
					else
				{
					showErrorField("[name='" + name + "']", false);
				}
			}
			if (flag == true) {
				showError('#search-error-box-export');
				return;
			}
		}

		var dataFilter = [];
		for (var i = 0; i < $scope.fieldName.length; i++) {
			var temp = $scope.fieldName[i];
			var obj = new Object();
			obj.fieldName = temp.COLUMN_NAME;
			obj.type = temp.DATA_TYPE;
			obj.value = [];
			for (var j = 0; j < tempForm.length; j++) {
				var nameL = (tempForm[j].name + "").split('-');
				if (nameL[1] == temp.SEQ_NO) {
					if (tempForm[j].value == "")
						tempForm[j].value = null;
					obj.value.push(tempForm[j].value);
				}
			}
			dataFilter.push(obj);
		}
		console.log("ST 1 : exportExcel");
		//			$scope.exportExcel(dataFilter);
		$scope.downloadExport2(dataFilter);
		////console.log("dataFilter : ",dataFilter);
	};


	function Download(url) {
		var link = document.createElement('a');
		link.href = url;
		link.setAttribute('target', '_blank');
	};

	$scope.downloadExport2 = function(value) {
		hideMetroDialog('#ExportFilter');
		//showMetroDialog('#generating');

		console.log("-----downloadExport2--------");
		var d = new Date();
		var str = d.getTime();
		console.log("$scope.rowItem.RPTID : ", $scope.rowItem.RPTID);
		console.log("$scope.rowItem.RPTNAME : ", $scope.rowItem.RPTNAME);
		var RPTID = angular.copy($scope.rowItem.RPTID);
		var ckCode = $scope.mapCode[$scope.rowItem.RPTNAME];

		var url = "export/loadFile?RPTID=" + RPTID
			+ "&value=" + btoa(JSON.stringify(value))
			+ "&code=" + ckCode;
		url = url.replace(/{/g, '_x_x_');
		url = url.replace(/}/g, '_y_y_');

		console.log("downloadExport : ", url, " : ", str);

		$.fileDownload(url, {
			successCallback: function(url) {
				var d2 = new Date();
				var end = d2.getTime();
				var total = ((end - str) / 1000);

				var urlSetTime = "export/setLogTimeFromScript?Time=" + total;
				$http.get(urlSetTime)
					.success(function(result) {
						$scope.checkFileDL = $scope.getCookie('fileDownload');
						console.log("$scope.checkFileDL : ", $scope.checkFileDL);
						//						if($scope.checkFileDL != 'true'){
						//							$scope.myLoop();
						//						}

						$.Notify({
							caption: "Download File",
							content: "Starting Download ...",
							type: "success",
							timeout: 8000,
							shadow: true,
							icon: "<span class='mif-checkmark'></span>"
						});
						hideMetroDialog('#generating');
					}).error(function(err,val) {
						hideMetroDialog('#generating');
						console.log("setLogTimeFromScript error");
					});
				hideMetroDialog('#generating');
			},
			failCallback: function(htmlErr, url, error) {
				var d2 = new Date();
				var end = d2.getTime();
				var total = ((end - str) / 1000);

				var urlSetTime = "export/setLogTimeFromScript?Time=" + total;
				$http.get(urlSetTime)
					.success(function(result) {
						console.log("setLogTimeFromScript success : " + result);
					}).error(function(err, val) {
						console.log("setLogTimeFromScript error");
					});

				$.Notify({
					caption: "Download File",
					content: "Warning! NO Data.",
					type: "warning",
					timeout: 6000,
					shadow: true,
					icon: "<span class='mif-notification'></span>"
				});
				hideMetroDialog('#generating');
				showMetroDialog('#ExportFilter');
			}
		});
	};

	//		$scope.exportExcel = function(value)
	//		{
	//			console.log("ST 2 : exportExcel");
	//			var d = new Date();
	//			var str = d.getTime();
	//
	//			hideMetroDialog('#ExportFilter');
	//			showMetroDialog('#generating');
	//			var RPTID=angular.copy($scope.rowItem.RPTID);
	//			var ckCode=$scope.mapCode[$scope.rowItem.RPTNAME];
	//
	//			var url = "export/loadFile?RPTID="+RPTID
	//			+"&value="+btoa(JSON.stringify(value))
	//			+"&code="+ckCode;
	//			url=url.replace(/{/g,'_x_x_');
	//			url=url.replace(/}/g,'_y_y_');
	//
	//			$.ajax({
	//				type: "GET",
	//				url: url,
	//				contentType: "application/json; charser=utf-8",
	//				success: function(result){
	//
	//					$scope.tempResult = result.msg;
	//					var expectResult = "Data not found.";
	//
	//					if($scope.tempResult == expectResult){
	//						var type = "warning";
	//						var content="Data not found.";
	//
	//						$.Notify({
	//							caption: "Download File",
	//							content: content,
	//							type: type,
	//							timeout: 6000,
	//							shadow: true,
	//							icon: "<span class='mif-notification'></span>"
	//						});
	//						hideMetroDialog('#generating');
	//						showMetroDialog('#ExportFilter');
	//					}else{
	//
	//						$scope.downloadExport(url, str);
	//					}
	//				},error: function(result){
	//
	//					hideMetroDialog('#generating');
	//					showMetroDialog('#ExportFilter');
	//					var type = "alert";
	//					var content="HTTP Status 500 - Request processing failed";
	//
	//					$.Notify({
	//						caption: "Download File",
	//						content: content,
	//						type: type,
	//						timeout: 6000,
	//						shadow: true,
	//						icon: "<span class='mif-notification'></span>"
	//					});
	//				}
	//			});
	//		};

	//		$scope.downloadExport = function(url, str){
	//			console.log("downloadExport : ",url," : ",str);
	//
	//			$.fileDownload(url, {
	//				successCallback: function (url) {
	//					var d2 = new Date();
	//					var end = d2.getTime();
	//					var total = ((end - str)/1000);
	//
	//					var urlSetTime = "export/setLogTimeFromScript?Time=" + total;
	//					$http.get(urlSetTime)
	//					.success(function(result){
	//						$scope.checkFileDL = $scope.getCookie('fileDownload');
	//						console.log("$scope.checkFileDL : ",$scope.checkFileDL);
	////						if($scope.checkFileDL != 'true'){
	////							$scope.myLoop();
	////						}
	//
	//						$.Notify({
	//							caption: "Download File",
	//							content: "Starting Download ...",
	//							type: "success",
	//							timeout: 8000,
	//							shadow: true,
	//							icon: "<span class='mif-checkmark'></span>"
	//						});
	//						hideMetroDialog('#generating');
	//					}).error(function(err,val){
	//						console.log("setLogTimeFromScript error");
	//					});
	//
	//				},
	//				failCallback: function (htmlErr, url, error) {
	//					var d2 = new Date();
	//					var end = d2.getTime();
	//					var total = ((end - str)/1000);
	//
	//					var urlSetTime = "export/setLogTimeFromScript?Time=" + total;
	//					$http.get(urlSetTime)
	//					.success(function(result){
	//						console.log("setLogTimeFromScript success : " + result);
	//					}).error(function(err,val){
	//						console.log("setLogTimeFromScript error");
	//					});
	//
	//					$.Notify({
	//						caption: "Download File",
	//						content: "Error! Please try again later.",
	//						type: "",
	//						timeout: 6000,
	//						shadow: true,
	//						icon: "<span class='mif-notification'></span>"
	//					});
	//					hideMetroDialog('#generating');
	//					showMetroDialog('#ExportFilter');
	//				}
	//			});
	//		};

	$scope.getCookie = function(cname) {
		var name = cname + "=";
		var decodedCookie = decodeURIComponent(document.cookie);
		var ca = decodedCookie.split(';');
		for (var i = 0; i < ca.length; i++) {
			var c = ca[i];
			while (c.charAt(0) == ' ') {
				c = c.substring(1);
			}
			if (c.indexOf(name) == 0) {
				return c.substring(name.length, c.length);
			}
		}
		return "No fileDownloaded";
	};

	$scope.myLoop = function() {
		setTimeout(function() {
			$scope.checkFileDL = $scope.getCookie('fileDownload');
			if ($scope.checkFileDL != 'true') {
				$scope.myLoop();
			} else {
				$.Notify({
					caption: "Download File",
					content: "Starting . . .",
					type: "success",
					timeout: 6000,
					shadow: true,
					icon: "<span class='mif-checkmark'></span>"
				});
				hideMetroDialog('#generating');
			}
		}, 30000);
	};

	$scope.loadResult = function() {
		$scope.listCode = ["All Dept Code"];
		$scope.inpCode = $scope.listCode[0];

		$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
		var d = new Date();
		var strDate = d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear();
		$scope.exportStartDate = strDate;

		var elem = $('#select2-code-container');
		elem.text($scope.listCode[0]);
		elem.attr('title', $scope.listCode[0]);
		var url = "export/get-code";
		$http.get(url).success(function(result) {
			$scope.mapCode = result.dsCode;
			//var temp = angular.copy($scope.mapCode["Loan Arr"]);
			//$scope.mapCode.DS_LAR = temp;
		}).error(function(err, val) {
			errorException(err, val);
		});

		var url = "export/getRptName";
		$http.get(url).success(function(result) {
			$scope.resultsRptName = result.listRptName;
			$("#loadingModal").modal("hide");
		}).error(function(err, val) {
			errorException(err, val);
			$("#loadingModal").modal("hide");
		});

		var url = "export/getAllRoleId";
		$http.get(url).success(function(result) {
			$scope.ROLE_IDOp = result.ROLE_IDOp;
		}).error(function(err, val) {
			errorException(err, val);
		});
		// อ้างอิงตารางด้วยตัวแปร a
	/*	for (i = 0; i < a.length; i++) { // วน Loop นับจำนวนแถวในตาราง
			if (i > 0) {  // ตรวจสอบถ้าไม่ใช่แถวหัวข้อ
				if (i %2== 1) {   // ตรวจสอบถ้าไม่ใช่แถวรายละเอียด
					a[i].className = "tr_odd";     // กำหนด class แถวแรก
				} else {
					a[i].className = "tr_even";  // กำหนด class แถวที่สอง
				}
			} else { // ถ้าเป็นแถวหัวข้อกำหนด class 
				a.rows[i].className = "tr_head";
			}
		}*/
		setTimeout(function() { $("#loadingModal").modal("hide"); }, 5000);
	};
	//$scope.loadResult();

	$scope.search = function() {

		if ($scope.inpDs != "Please Select" && $scope.inpDate) {
			showMetroDialog('#generating');
			showErrorField("inpDs", false);
			showErrorField("inpDate", false);
			var url = "export/" + $scope.inpDs + "?date=" + $scope.inpDate + "&code=" + $scope.inpCode;
			//				window.open(url, '_self');
			//				$("body").append("<iframe id='result' src='" + url +
			//				"' style='' onload='test()'></iframe>");
			//				$scope.iframe = $('#result').contents();

			$.fileDownload(url, {
				successCallback: function(url) {
					hideMetroDialog('#generating');
					$.Notify({
						caption: "Download File",
						content: "File is generated. Starting download file.",
						type: "success",
						timeout: 6000,
						shadow: true,
						icon: "<span class='mif-checkmark'></span>"
					});
					$scope.inpCode = $scope.listCode[0];
				},
				failCallback: function(html, url, error) {
					hideMetroDialog('#generating');
					$.Notify({
						caption: "Download File",
						content: "Error! Please try again later.",
						type: "alert",
						timeout: 6000,
						shadow: true,
						icon: "<span class='mif-notification'></span>"
					});
				}
			});
		} else {
			showError('#search-error-box');
			if ($scope.inpDs == "Please Select")
				showErrorField("inpDs", true);
			if (!$scope.inpDate)
				showErrorField("inpDate", true);
		}
	};
	$scope.getCodes = function() {
		$scope.findData = false;
		$scope.canExport = false;
		$scope.hideDeptCode = true;
		$scope.listCode = ["All Dept Code"];
		if ($scope.mapCode[$scope.inpDs] == 'Y') {
			$scope.inpCode = $scope.listCode[0];
			$scope.hideDeptCode = false;
			if ($scope.inpDs != "Please Select" && $scope.inpDate) {
				showMetroDialog('#loading');
				var url = "export/code?ds=" + $scope.inpDs + "&date=" + $scope.inpDate;
				$http.get(url).success(function(result) {
					$scope.listCode = result.codes;
					$scope.inpCode = $scope.listCode[0];
					var elem = $('#select2-code-container');
					elem.text($scope.listCode[0]);
					elem.attr('title', $scope.listCode[0]);
					$scope.findData = true;
					if ($scope.listCode.length > 1) {
						$scope.canExport = true;
					}
					hideMetroDialog('#loading');
				});
			}
		} else {
			$scope.hideDeptCode = true;
			if ($scope.inpDs != "Please Select" && $scope.inpDate) {
				showMetroDialog('#loading');
				var url = "export/find?ds=" + $scope.inpDs + "&date=" + $scope.inpDate;
				$http.get(url).success(function(result) {
					$scope.findData = true;
					if (result.num > 0) {
						$scope.canExport = true;
						$scope.inpCode = 'No Code';
					}
					hideMetroDialog('#loading');
				});
			}
		}
	};

	$scope.chkRequiredInput = function() {
		if ($scope.inpDs != "Please Select" && $scope.inpDate) {
			return true;
		}
		return false;
	};

	//------------------//
	// Service Function //
	//------------------//

	$scope.rmvDateVal = function(scopeName, index) {
		if (index) {
			var name = scopeName.substring(0, scopeName.indexOf('.'));
			var prop = scopeName.substring(scopeName.indexOf('.') + 1);
			$scope[name][index][prop] = "";
		} else {
			if (scopeName.indexOf('.') > 0) {
				var name = scopeName.substring(0, scopeName.indexOf('.'));
				var prop = scopeName.substring(scopeName.indexOf('.') + 1);
				$scope[name][prop] = "";
			} else {
				$scope[scopeName] = "";
			}
		}
	};


}]);
}) ();