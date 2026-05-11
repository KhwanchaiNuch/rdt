/**
 * 
 */
var pageCrossValidation = function() {

	var listcvld = [];
	var listvalidate = [];
	var permRunGraphExecute = [];

	return {

		initpageCrossValidation: function() {
			var date = new Date();
			var newdate = date.getDate().toString().padStart(2, '0') + '/' + (date.getMonth() + 1).toString().padStart(2, '0') + '/' + date.getFullYear();

			console.log("newdate : ", newdate);
			$('#data_date_cross').val(newdate);
			$('#reservationdatecross').datetimepicker({ format: 'DD/MM/YYYY', });

			var table = $("#tableCrossValidation").DataTable({
				"autoWidth": true,"pageLength": paginationMax
				
			});


		},
		loadingpagecross: function() {

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			var table2 = $("#tableCrossValidation").DataTable();
			document.getElementById("dataTableCrossValidation").innerHTML = '';
			table2.clear().draw();
			table2.destroy();
			var configData = {};
			configData.pcs_dte = $('#data_date_cross').val();
			configData.freq = $('#data_frequency').val();
			configData.Val_status = $('#search_validation_type').val();



			$.ajax({
				url: 'validation/cvld/list',
				type: "POST",
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				data: JSON.stringify(configData), // look here!
				crossDomain: true,
				success: function(res) {
					console.log(res);
					var strHtml = '';
					listcvld = res.list;
					console.log(listcvld);
					for (var i = 0; i < listcvld.length; i++) {
						var index = i + 1;
						strHtml += '</tr>';

						strHtml += '<td >' + index + '</td>';
						strHtml += '<td>' + listcvld[i].rule_id + '</td>';
						strHtml += '<td>' + listcvld[i].data_entity + '</td>';
						strHtml += '<td>' + listcvld[i].dms_dataset + '</td>';
						strHtml += '<td>' + listcvld[i].KEY_ID_DESC + '</td>';
						
						
						var RDT_Amount = (Math.round(listcvld[i].RDT_Amount * 100) / 100).toFixed(2)
						var DMS_Amount = (Math.round(listcvld[i].DMS_Amount * 100) / 100).toFixed(2)
						var Diff_Amount = (Math.round(listcvld[i].Diff_Amount * 100) / 100).toFixed(2)
						strHtml += '<td style="text-align: right;">' + RDT_Amount.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
						//strHtml += '<td style="text-align: right;">' + listcvld[i].RDT_Amount.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
						strHtml += '<td style="text-align: right;">' + DMS_Amount.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
						strHtml += '<td style="text-align: right;">' + Diff_Amount.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",") + '</td>';
/*						strHtml += '<td style="text-align: right;">' + toCurrency(listcvld[i].RDT_Amount) + '</td>';
						strHtml += '<td style="text-align: right;">' + toCurrency(listcvld[i].DMS_Amount) + '</td>';
						strHtml += '<td style="text-align: right;">' + toCurrency(listcvld[i].Diff_Amount) + '</td>';*/
						
						strHtml += '<td>'

						if (listcvld[i].Val_status == 'P') {
							strHtml += '<div class="status " data-toggle="tooltip" data-placement="right" title="Passed" style="margin-left: auto;margin-right: auto;display: block;"><img src="/rdt/resources/assets/images/status_completed.png" style="size: auto;display: inline-block;" width="18" height="18"> </div>';
						} else {

							strHtml += '<div class="status " data-toggle="tooltip" data-placement="right" title="Failed" style="margin-left: auto;margin-right: auto;display: block;"><img src="/rdt/resources/assets/images/status_Failed.jpg" style="size: auto;display: inline-block;" width="18" height="18" ></div>';
						}
						+ '</td>';
						strHtml += '</tr>';
					}
					document.getElementById("dataTableCrossValidation").innerHTML = strHtml;
					
					setTimeout(function() {  pageCrossValidation.updateTable(); }, 1000);


				}, error: function(xhr, ajaxOptions, thrownError) {
					
					toastr.error("Search Data Error");
					setTimeout(function() {  pageCrossValidation.updateTable();}, 1000);
				}
			});



		},
		updateTable: function() {
$.fn.dataTable.moment('DD/MM/YYYY');
		$("#tableCrossValidation").DataTable({

				"columnDefs": [
					{ width: 10, targets: 0 },
					{ width: 60, targets: 1 },
					{ width: 80, targets: 2 },
					{ width: 100, targets: 3 },
					{ width: 300, targets: 4 },
					{ width: 100, targets: 5 },
					{ width: 100, targets: 6 },
					{ width: 100, targets: 7 },
					{ width: 20, targets: 8 }
				],"pageLength": paginationMax


			});
			$(document).ready(function() {
				$("div").tooltip({ container: 'body' });
				$("span").tooltip({ container: 'body' });

			});

			setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);

		},
		reValidate: function() {
			console.log("Re-Validate");


			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

			var Type = $('#data_frequency').val();
			console.log(Type);
			if (Type == "D") {
				Type = "XVALD";
			} else {
				Type = "XVALM";
			}
			var configData = {};

			configData.Type = Type;



			$.ajax({
				url: 'validation/cvld/listvalidate',
				type: "POST",
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				data: JSON.stringify(configData), // look here!
				crossDomain: true,
				success: function(res) {
					console.log(res);

					listvalidate = res.list;
					console.log(listvalidate);
					for (var i = 0; i < listvalidate.length; i++) {
						pageCrossValidation.runGraph(listvalidate[i].GRAPH_ID, Type);	
					}
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 5000);


				}, error: function(xhr, ajaxOptions, thrownError) {

					toastr.error("Search Data Error");
					setTimeout(function() { $("#loadingModal").modal("hide"); }, 1000);
				}
			});





		},
		runGraph: function(graphIDs, page) {
			pageRunGraph = page;

			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			permRunGraphExecute = graphIDs;
			var data_date = $("#data_date_cross").val();

			var data = {};
			data.processDate = data_date;
			data.graphIDs = graphIDs.toString();
			data.page = pageRunGraph;

			console.log('data : ', data);
			var res = $.ajax({
				url: 'management/graph/run',
				type: "POST",
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);

					if (res.status == 'SUCCESS') {
						setTimeout(function() {
							toastr.success('Successfully Execute Cross Validation');
							$("#loadingModal").modal("hide");
						}, 500);
					} else {
						var graphID = res.graphID;
						if (graphID != null) { document.getElementById("modal_revalidate_title").innerHTML = "Run Graph ID : " + graphID; }
						indexRungGraph = res.index;

						document.getElementById("modal_revaliDate_detail").innerHTML = "<spen>" + res.msg + "</spen>";
						setTimeout(function() {
							$("#loadingModal").modal("hide");
							$("#modalRevaliDate").modal({ backdrop: "static", keyboard: false, show: true });
						}, 500);


					}

				}, error: function(xhr, ajaxOptions, thrownError) {
					setTimeout(function() {
						toastr.error('Failed run graph Execute Cross Validation ! ');
						$("#loadingModal").modal("hide");
					}, 500)

				}
			});

			return res;
		},
		againExecuteCrossValidation: function(mode) {

			if (mode == 'Execute') {
				$("#modalRevaliDate").modal("hide");
				pageCrossValidation.runGraph(permRunGraph, pageRunGraph);
			} else {
				$("#modalRevaliDate").modal("hide");
				if (indexRungGraph != null) {
					permRunGraphExecute = permRunGraphExecute.splice(indexRungGraph + 1, permRunGraphExecute.length - indexRungGraph + 1);
					if (permRunGraphExecute.length > 0) {
						pageCrossValidation.runGraph(permRunGraphExecute, pageRunGraph);
					} else {
						toastr.info('Finish run graph Execute CrossValidation ! ');
					}
				} else {
					refreshData.runGraph(permRunGraph, pageRunGraph);
				}

			}
		}
	};

}();
jQuery(document).ready(function() {
	pageCrossValidation.initpageCrossValidation();

});
