<%@page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%
response.setHeader("Cache-Control","no-cache");
response.setHeader("Pragma","no-cache");
response.setDateHeader ("Expires", -1);
%>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
	<meta name="apple-mobile-web-app-capable" content="yes"/>
	<meta name="mobile-web-app-capable" content="yes"/>
	<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"/>

	<title>RDT : LOGON</title>
	<link rel="icon" href="resources/img/rdt-logo-mini.png"/>
    <link rel="stylesheet" type="text/css" href="resources/css/theme-orange.css" />
    <link rel="stylesheet" type="text/css" href="resources/Elastic/fonts/font-awesome-4.2.0/css/font-awesome.min.css" />

    <script src="resources/js/jquery-2.1.3.min.js"></script>
    <script src="resources/js/classie.js"></script>
    <script src="resources/MetroUI/js/metro.js"></script>
    <style>
	button:focus {outline:0;}
	</style>
</head>
<body id="theme-ks">
	<div class="wrap-center-outer">
		<div class="wrap-center-middle">
			<div class="wrap-center-inner">
				<div id="loading" class="loading">
					<div><img src="resources/img/rdt-logo-mini.png" /></div>
					<div><label id="loading-text">loading</label></div>
					<div><span class="one">.</span><span class="two">.</span><span class="three">.</span></div>
				</div>
				<form id="form-logon" class="form-logon" action="logon" method="post" style="display: none;">
					<div class="panel panel-default">
						<div class="panel-heading clearfix">
							<h3 class="panel-title pull-left">Select Test User</h3>
							<button class="pull-right btn btn-default btn-xs btn-pill">Go !!</button>
						</div>
						<ul class="list-group list-users">
							<c:forEach items="${users }" var="u" varStatus="loop">
								<li class="list-group-item">
									<button class="list-group-item" name="user" value="${u.user }" type="submit">${u.user } ${u.role }</button>
									<!--
									<input type="radio" name="user" id="user${loop.index }" value="${u.user }" ${u.user == userName ? 'checked' : '' }/>
									<label for="user${loop.index }">
										<span class="name">${u.user }</span>
										<span class="fullname">${u.role }</span>
									</label>
									-->
								</li>
							</c:forEach>
						</ul>
					</div>
				</form>
			</div>
		</div>
	</div>
	<script>
		$(window).load(function() {
			setTimeout(function() {
				$("#loading").fadeOut("slow", function(){
					$("#form-logon").fadeIn("slow");
				});

			}, 1000);
		});
	</script>
</body>
</html>