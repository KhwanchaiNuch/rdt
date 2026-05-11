var configData = {};

var mode = 'add';

var rdt = [];

var numPage = 1;

var auditLog = {};
var listauditLogDTL = [];
var listauditLogEXC = [];



var page = function() {
	return {
		init: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			var table = $("#table").DataTable({
				"columnDefs": [
					{ "width": "110px", "targets": 0, type: "date" },
					{ "width": 120, "targets": 1 },
					{ "width": 160, "targets": 2 },
					{ "width": 600, "targets": 3 },
					{ "width": 300, "targets": 4 },
					{ "width": 140, "targets": 5 },
					{ "width": 140, "targets": 6 },
				], "pageLength": paginationMax
			});


			$('#datetimesearch_date').datetimepicker({ format: 'DD/MM/YYYY', });
			$('#datetimesearch_to').datetimepicker({ format: 'DD/MM/YYYY', });

			var objDrop = {
				"PORTAL": { "LOGIN": [], "LOGOUT": [] },
				"AF1": {
					"EXECUTE": [], "INSERT": [], "SEARCH": [], "UPDATE": [], "DELETE": [], "LOGOUT": []
				},

				"Data Correction": {
					"DELETE": [], "INSERT": [], "SEARCH": [], "UPDATE": [], "EXPORT": [],
				},
				"File Management": {
					"DOWNLOAD FILE": [], "REMOVE FILE": [], "REMOVE FOLDER": [], "RENAME FILE": [], "RENAME FOLDER": [], "UPLOAD FILE": [], "CREATE FOLDER": []
					, "DOWNLOAD ALL FILE": []
				},
				"RDT": { "DELETE": [], "INSERT": [], "SEARCH": [], "UPDATE": [], "EXPORT": [], "COPY": [] },
				"API": { "DELETE": [], "INSERT": [], "SEARCH": [], "UPDATE": [], "APPROVE": [], "EXPORT": [], "COPY": [] },


			}

			var appl_id_Sel = document.getElementById("search_appl_id");
			var func_Sel = document.getElementById("search_function");

			for (var x in objDrop) {
				appl_id_Sel.options[appl_id_Sel.options.length] = new Option(x, x);
			}
			appl_id_Sel.onchange = function() {
				//empty Chapters- and Topics- dropdowns

				func_Sel.length = 1;
				//display correct values
				for (var y in objDrop[this.value]) {
					func_Sel.options[func_Sel.options.length] = new Option(y, y);
				}
			}
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
		},
		loadContent: function() {
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

		},
		search: function(p) {
			document.getElementById("detail").style.display = 'none';

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			console.log('searchauditLog');


			configData = {};
			numPage = p;
			configData.page = numPage;
			configData.MainSub = $('#search_appl_id').val() || '';
			configData.LOG_ACTION = $("#search_function").val() || '';
			configData.CREATE_DATE = $("#search_data").val() || '';
			configData.DATE_TO = $("#search_to").val() || '';
			configData.CREATE_BY = $("#search_user_id").val() || '';

			/*	if(configData.LOG_ACTION == '' && configData.CREATE_DATE == '' &&  configData.CREATE_BY == ''){
					$("#search_function").val('');
					$("#search_data").val('');
					$("#search_user_id").val('');
				} else {
				configData.data.LOG_ACTION = $("#search_function").val() || '';
				configData.data.CREATE_DATE = $("#search_data").val() || '';
				configData.data.CREATE_BY = $("#search_user_id").val() || '';			
				}	*/

			var table = $('#table').DataTable();
			document.getElementById("dataTable").innerHTML = '';
			table.clear().draw();
			table.destroy();
			var data = JSON.stringify(configData);
			console.log(data);
			$.ajax({
				url: '/rdt/utilities/auditlog/search',
				type: "POST",
				data: data, // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					var strHtml = '';
					var data = res.data;
					if (data.length > 0) {

						for (var i = 0; i < data.length; i++) {
							var obj = JSON.stringify(data[i]);
							strHtml += "<tr ondblclick='page.view(" + obj + ")'>";
							/*		strHtml += '<td>';
						
									strHtml += '<input type="checkbox" name="selectRow" value="'+data[i].OBJID+'" onchange="management.selectRowDelete()">';
									
									
									strHtml += '</td>';*/
							strHtml += '<td width="110px" style="width: 110px !important;"> ' + data[i].CREATE_DATE + '</td>';
							strHtml += '<td>' + data[i].CREATE_BY + '</td>';
							strHtml += '<td>' + data[i].LOG_ACTION + '</td>';
							/*	strHtml += '<td>' + data[i].MainSub + '</td>';*/




							if (data[i].MAIN_MENU && data[i].SUB_MENU) {
								strHtml += '<td>' + data[i].MAIN_MENU + " - " + data[i].SUB_MENU + '</td>';
							} else if (data[i].MAIN_MENU) {
								strHtml += '<td>' + data[i].MAIN_MENU + '</td>';
							} else if (data[i].SUB_MENU) {
								strHtml += '<td>' + data[i].SUB_MENU + '</td>';
							} else {
								strHtml += '<td></td>';  // กรณีที่ไม่มีค่าเลย
							}


							if (configData.MainSub == 'PORTAL') {
								strHtml += '<td>' + data[i].REMARK + '</td>';

							} else if (configData.MainSub == 'File Management' || configData.LOG_ACTION == "EXPORT") {
								strHtml += '<td>' + (data[i].REMARK).replace(/\.xlsx/g, ".xlsx<br>").replace(";", ";<br>"); + '</td>';

							} else {
								if (data[i].DB_NAME && data[i].TABLE_NAME) {
									strHtml += '<td>' + data[i].DB_NAME + " - " + data[i].TABLE_NAME + '</td>';
								} else if (data[i].DB_NAME) {
									strHtml += '<td>' + data[i].DB_NAME + '</td>';
								} else if (data[i].Tablename) {
									strHtml += '<td>' + data[i].TABLE_NAME + '</td>';
								} else if (data[i].MAIN_MENU == 'LOCK REPORT') {
									strHtml += '<td>' + data[i].REMARK + '</td>';
								} else {
									strHtml += '<td></td>';
								}

							}


							strHtml += '<td>' + data[i].CLIENT_IP + '</td>';
							strHtml += '<td>' + data[i].LOG_ID + '</td>';
							strHtml += '</tr>';

						}

						document.getElementById("dataTable").innerHTML = strHtml;
						setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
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
		view: function(obj) {


			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			listauditLogDTL = [];
			listauditLogEXC = [];

			var data = {};
			data.LOG_ID = obj.LOG_ID;
			data.CREATE_DATE = obj.CREATE_DATE;

			$.ajax({
				url: '/rdt/utilities/auditlog/detail',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log("Get datail");
					console.log(res);
					auditLog = res.auditLog
					console.log(res.auditLog);


					document.getElementById("txt_create_date").innerHTML = auditLog.CREATE_DATE;
					document.getElementById("txt_user_id").innerHTML = auditLog.CREATE_BY;
					document.getElementById("txt_log_action").innerHTML = auditLog.LOG_ACTION;
					//document.getElementById("txt_main_menu_function").innerHTML = auditLog.MAIN_MENU + '' + auditLog.SUB_MENU;


					if (auditLog.MAIN_MENU && auditLog.SUB_MENU) {
						document.getElementById("txt_main_menu_function").innerHTML = auditLog.MAIN_MENU + " - " + auditLog.SUB_MENU;
					} else if (auditLog.MAIN_MENU) {
						document.getElementById("txt_main_menu_function").innerHTML = auditLog.MAIN_MENU;
					} else if (auditLog.SUB_MENU) {
						document.getElementById("txt_main_menu_function").innerHTML = auditLog.SUB_MENU;
					} else {
						document.getElementById("txt_main_menu_function").innerHTML = '';
					}


					//document.getElementById("txt_tablename_filename").innerHTML = auditLog.DB_NAME + '' + auditLog.TABLE_NAME;

					if (auditLog.MAIN_MENU == 'PORTAL') {
						document.getElementById("txt_tablename_filename").innerHTML = auditLog.REMARK;

					} else if (auditLog.MAIN_MENU == 'File Management' || auditLog.LOG_ACTION == "EXPORT") {
						document.getElementById("txt_tablename_filename").innerHTML = (auditLog.REMARK.replace(/\/af1\/BOFA\/BOFA_DATA\//g, "")).replace(/\.xlsx/g, ".xlsx<br>");

					} else {
						if (auditLog.DB_NAME && auditLog.TABLE_NAME) {
							document.getElementById("txt_tablename_filename").innerHTML = auditLog.DB_NAME + " - " + auditLog.TABLE_NAME + '</td>';
						} else if (auditLog.DB_NAME) {
							document.getElementById("txt_tablename_filename").innerHTML = auditLog.DB_NAME;
						} else if (auditLog.Tablename) {
							document.getElementById("txt_tablename_filename").innerHTML = auditLog.TABLE_NAME;
						} else {
							document.getElementById("txt_tablename_filename").innerHTML = '';
						}
					}

					document.getElementById("txt_ip_address").innerHTML = auditLog.CLIENT_IP;
					document.getElementById("txt_log_id").innerHTML = auditLog.LOG_ID;
					$("span").tooltip({ container: 'body' });
					document.getElementById("detail").style.display = 'block';
					document.getElementById("data-title").innerHTML = 'LOG ID : ' + auditLog.LOG_ID;


					document.getElementById("dataTableAuditLogDTL").innerHTML = '';
					document.getElementById("dataTableAuditlogEXC").innerHTML = '';


					listauditLogDTL = res.auditLogDTL;
					listauditLogEXC = res.auditLogEXC;

					console.log("listauditLogDTL.length : ", listauditLogDTL.length);
					if (listauditLogDTL.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listauditLogDTL.length; i++) {
							
							 // Function to replace every 5th comma with ",<br>"
					        function replaceEveryFifthComma(value) {
					            var parts = value.split(',');
					            for (var j = 3; j < parts.length; j += 4) { // Start from the 5th element (index 4) and replace every 5th comma
					                if (j < parts.length - 1) {
							            // Add comma and <br> after every fifth element except for the last one
							            parts[j] = parts[j] + ',<br>';
							        } else {
							            // For the last element, just add <br> without a comma
							            parts[j] = parts[j] + '<br>';
							        }
					            }
					            return parts.join(','); // Join the array back into a string with commas
					        }
					
					        // Process OLD_VALUE
					        var oldValue = replaceEveryFifthComma(listauditLogDTL[i].OLD_VALUE);
					
					        // Process NEW_VALUE
					        var newValue = replaceEveryFifthComma(listauditLogDTL[i].NEW_VALUE);

							if (listauditLogDTL[i].OLD_VALUE != listauditLogDTL[i].NEW_VALUE) {
								strHtml += "<tr>";
								strHtml += '<td>' + (i+1) + '</td>';
								strHtml += '<td>' + listauditLogDTL[i].FIELD_NAME + '</td>';
								strHtml += '<td>' + oldValue  + '</td>';
								strHtml += '<td><font color="##ff0000">' + newValue  + '</font></td>';
								strHtml += "</tr>";
							} else {
								strHtml += "<tr>";
								strHtml += '<td>' + (i+1) + '</td>';
								strHtml += '<td>' + listauditLogDTL[i].FIELD_NAME + '</td>';
								strHtml += '<td>' + oldValue  + '</td>';
								strHtml += '<td>' + newValue  + '</td>';
								strHtml += "</tr>";
							}



						}

						document.getElementById("dataTableAuditLogDTL").innerHTML = strHtml;
					}
					console.log("listauditLogEXC.length : ", listauditLogEXC.length);
					if (listauditLogEXC.length > 0) {
						var strHtml = '';
						for (var i = 0; i < listauditLogEXC.length; i++) {
							strHtml += "<tr>";
							strHtml += '<td>' + listauditLogEXC[i].SEQ_NO + '</td>';
							strHtml += '<td>' + listauditLogEXC[i].EXEC_GRAPH_NAME + '</td>';

							strHtml += "</tr>";
						}
						document.getElementById("dataTableAuditlogEXC").innerHTML = strHtml;

					}
				}, error: function(xhr, ajaxOptions, thrownError) {
					/*page.updateTable();*/
					toastr.error(xhr);
				}
			});
			$('html, body').animate({ scrollTop: $("#detail").offset().top - 60 }, 500);
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 500);
		},
		updateTable: function() {

			$.fn.dataTable.moment('DD/MM/YYYY HH:mm:ss');

			// เรียกใช้ DataTable โดยการเรียงลำดับตามคอลัมน์ที่ 0 (วันที่)
			var table = $("#table").DataTable({
				"order": [[0, "desc"]],
				"columnDefs": [
					{ width: "110px", targets: 0 },
					{ width: 120, targets: 1 },
					{ width: 160, targets: 2 },
					{ width: 600, targets: 3 },
					{ width: 300, targets: 4 },
					{ width: 140, targets: 5 },
					{ width: 140, targets: 6 },
				],
				"fixedColumns": true,"pageLength": paginationMax
			});
			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });

			});
			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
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
		nextPage: function(action) {
			if (action == 'Next') {
				numPage = numPage + 1;
			} else if (action == 'Previous') {
				numPage = numPage - 1;
			} else {
				numPage = 1;
			}
			page.search(numPage);

		},

	};


}();
jQuery(document).ready(function() {
	page.init();

});

console.log("XXXXXXXXXXXXXXXXXXXX md XXXXXXXXXXXXXXXX");
