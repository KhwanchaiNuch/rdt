<!-- <script src="../resources/js/jquery-2.1.3.min.js"></script> -->
<script src="${pageContext.servletContext.contextPath}/resources/js/jquery-3.5.1.min.js"></script>


<script src="${pageContext.servletContext.contextPath}/resources/plugins/bootstrap/js/bootstrap.bundle.min.js"></script>



<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/datatables/jquery.dataTables.min.js"></script>
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/datatables-bs4/js/dataTables.bootstrap4.min.js"></script>
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/datatables-responsive/js/dataTables.responsive.min.js"></script>
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/datatables-responsive/js/responsive.bootstrap4.min.js"></script>
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/toastr/toastr.min.js"></script>
<!-- InputMask -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/moment/moment.min.js"></script>
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/moment/datetime-moment.js"></script>


<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/inputmask/jquery.inputmask.min.js"></script>
<!-- date-range-picker -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/daterangepicker/daterangepicker.js"></script>
<!-- bootstrap color picker -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/bootstrap-colorpicker/js/bootstrap-colorpicker.min.js"></script>
<!-- Tempusdominus Bootstrap 4 -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/tempusdominus-bootstrap-4/js/tempusdominus-bootstrap-4.min.js"></script>
<!-- Bootstrap Switch -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/bootstrap-switch/js/bootstrap-switch.min.js"></script>
<!-- BS-Stepper -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/bs-stepper/js/bs-stepper.min.js"></script>
<!-- dropzonejs -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/dropzone/min/dropzone.min.js"></script>
<!-- Select2 -->
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/select2/js/select2.full.min.js"></script>

<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/jquery-validation/jquery.validate.min.js"></script>
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/jquery-validation/additional-methods.min.js"></script>
<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/scripts/history.js"></script>

<script type="text/javascript" src="${pageContext.servletContext.contextPath}/resources/plugins/moment/datetime-moment.js"></script>

<script>

	function textMask(txtValue) {
		if(txtValue){
			   var txtLength = txtValue.length;
			   var maskValue = "";
			   if(txtLength > 0){
				   if(txtLength>=1 && txtLength <=3 ){ maskValue = txtValue.substring(0,(txtLength-1)) + "*"; }
				   if(txtLength>3 && txtLength <=6 ){ maskValue = txtValue.substring(0,(txtLength-2)) + "**"; }
				   if(txtLength>6 && txtLength <=9 ){ maskValue = txtValue.substring(0,(txtLength-3)) + "***"; }
				   if(txtLength>9 && txtLength <=12 ){ maskValue = txtValue.substring(0,(txtLength-4)) + "****"; }
				   if(txtLength>12 && txtLength <=15 ){ maskValue = txtValue.substring(0,(txtLength-5)) + "*****"; }
				   if(txtLength>15 ){ maskValue = txtValue.substring(0,(txtLength-5)) + "*****"; }
				   
				   
			   }
		   }
	   return maskValue;
	}
	

	function replaceAtMask(text , index) {
		var index = Math.round((text.length / 3));
		console.log("index : ",index);
		var replacement = "";
		for(var i=0 ;i<index;i++){
			replacement = replacement+"*";
		}
	    return text.substring(0, (text.length - index)) + replacement;
	}
	function toCurrency(amount){
	    return amount.replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,");
	}
	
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

    function loadClassification(ds, callback,uri) {
        $('body').append($('#loadingModal'));
        $("#loadingModal").modal({ backdrop: "static", keyboard: false, show: true });

        $.ajax({
            url: uri + (ds || ''),
            type: "GET",
            contentType: "application/json",
            dataType: "json",
            crossDomain: true,
            success: function(res) {
                classification = res;
                if (typeof callback === "function") {
                    callback(res);
                }
                setTimeout(function() {
                    $("#loadingModal").modal("hide");
                }, 300);
            },
            error: function(xhr) {
                toastr.error(xhr.responseText || "Load data failed");
                setTimeout(function() {
                    $("#loadingModal").modal("hide");
                }, 300);
            }
        });
    }
	
	

</script>


<%@ page language="java" import="java.util.*" %> 
<%@ page import = "java.util.ResourceBundle" %>
<% ResourceBundle resource = ResourceBundle.getBundle("config");
  String name=resource.getString("pagination.max");%>

 <script type="text/javascript">
	var paginationMax = <%=name%>;
	console.log("paginationMax : ",paginationMax);
</script>





