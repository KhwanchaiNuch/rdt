
var pageHistory = function() {

	return {
		init: function(id){
			console.log("history init");
		},
		showHistory : function(v){
			document.getElementById("dataTableHistory").innerHTML = "";
			document.getElementById("versionN").innerHTML = "";
			document.getElementById("versionO").innerHTML = "";
			console.log("v : ",v);
			$("#historyModal").modal({ backdrop: "static", keyboard: false, show: true });
			
			var data = {};
			data.id = v.key;
		

				$.ajax({
					url: '/rdt/maintenance/history',
					type: "POST",
					data: JSON.stringify(data), // look here!
					contentType: 'application/json; charset=utf-8',
					dataType: "json",
					crossDomain: true,
					success: function(res) {
						console.log("res : ",res);
						var body = res.body;
						var header = res.header;
						
						if (body.length > 0) {
							var strHtml = '';
							for (var i = 0; i < body.length; i++) {
								
								if(body[i].newValue == body[i].oldValue){
									strHtml += "<tr class='historyO'>";
								}else{
									strHtml += "<tr class='historyN'>";
								}
							
								strHtml += "<td style='text-align: right;padding-right: 12px;'>"+body[i].field+"</td>";
								strHtml += "<td>"+body[i].newValue+"</td>";
								strHtml += "<td>"+body[i].oldValue+"</td>";
								strHtml += "</tr>";
							}
							document.getElementById("dataTableHistory").innerHTML = strHtml;
							
							document.getElementById("versionN").innerHTML = "Version " + v.value +'<br>'+ header.titleNewValue;
							document.getElementById("versionO").innerHTML = "Version " + (v.value-1) +'<br>'+header.titleOldValue;
						}
						
					}, error: function(xhr, ajaxOptions, thrownError) {
						/*page.updateTable();*/
						toastr.error(xhr);
					}
				});
		}
	};
		
}();
jQuery(document).ready(function() {
	console.log("history");
	pageHistory.init();
});