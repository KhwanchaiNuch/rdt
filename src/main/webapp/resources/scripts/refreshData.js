
var refreshData = function() {
	var indexRungGraph = null;
	var permRunGraphExecute = [];
	var pageRunGraph = '';
	return {
		//main function to initiate the module

		runGraph :  function(graphIDs,page){
			pageRunGraph = page;
				
			$("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });
			permRunGraphExecute = graphIDs;
			var data_date = $("#search_data_date").val();
		
			var data = {};
			data.processDate = data_date;
			data.graphIDs = graphIDs.toString();
			data.page = pageRunGraph;
			
			console.log('data : ',data);
			var res = $.ajax({
				url: '/rdt/management/graph/run',
				type: "POST",	
				data: JSON.stringify(data), // look here!
				contentType: 'application/json; charset=utf-8',
				dataType: "json",
				crossDomain: true,
				success: function(res) {
					console.log(res);
					
					if(res.status == 'SUCCESS'){
						setTimeout(function() {
							toastr.success('Successfully Refresh Data');
							$("#loadingModal").modal("hide");
						}, 500);
					}else{
						var graphID = res.graphID ;
						if(graphID != null){document.getElementById("modal_refreshData_title").innerHTML = "Run Graph ID : "+graphID;}
						indexRungGraph = res.index;
				
						document.getElementById("modal_refreshData_detail").innerHTML = "<spen>"+res.msg+"</spen>";
						setTimeout(function() {
							$("#loadingModal").modal("hide");
							$("#modalRefreshData").modal({ backdrop: "static", keyboard: false, show: true });
						}, 500);
				
						
					}
			
				}, error: function(xhr, ajaxOptions, thrownError) {					
					setTimeout(function() {
						toastr.error('Failed run graph refreshData ! ');
						$("#loadingModal").modal("hide");
					}, 500)
				
				}
			});
			
			return res;
		},
		againRefreshData : function(mode){
		
			if(mode == 'Execute'){
				$("#modalRefreshData").modal("hide");
				refreshData.runGraph(permRunGraph,pageRunGraph);
			}else{
				$("#modalRefreshData").modal("hide");
				if(indexRungGraph != null){
					permRunGraphExecute = permRunGraphExecute.splice(indexRungGraph+1, permRunGraphExecute.length - indexRungGraph+1);
					if(permRunGraphExecute.length > 0){
						refreshData.runGraph(permRunGraphExecute,pageRunGraph);
					}else{
						toastr.info('Finish run graph refreshData ! ');
					}
				}else{
					refreshData.runGraph(permRunGraph,pageRunGraph);
				}
				
			}
		}
	};
		
}();
jQuery(document).ready(function() {

});