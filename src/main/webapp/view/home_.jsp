<%@page contentType="text/html; charset=UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>

<%
response.setHeader("Cache-Control", "no-cache");
response.setHeader("Pragma", "no-cache");
response.setDateHeader("Expires", -1);
%>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" >
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="viewport"
	content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />

<title>rdt : HOME</title>
<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<jsp:include page="layout/loading.jsp" />

<link href="resources/css/tab.css" rel="stylesheet">
<link href="resources/css/togbtn.css" rel="stylesheet">
</head>

	 <!--  <script src="resources/js/jquery-2.1.3.min.js"></script>   -->
<!-- <script type="text/javascript" src="resources/AngularJS/angular.js"></script>
<script type="text/javascript" src="resources/AngularJS/jszip.min.js"></script> -->
<script type="text/javascript" src="resources/scripts/main.js"></script>
<script type="text/javascript" src="resources/scripts/home.js"></script>
<script src="resources/plugins/bootstrap/js/bootstrap.js"></script>
<script src="resources/plugins/bootstrap/js/bootstrap.bundle.min.js"></script>
<script src="resources/plugins/toastr/toastr.min.js"></script>
<script src="resources/js/jquery-1.3.1.ui.js"></script>
<link rel="stylesheet" href="resources/css/jquery-1.13.1-ui.css"> 

<script src="resources/js/xlsx.full.min.js"></script>


<style>
.body-tabs-shadow .body-tabs-animated {
	padding: 0;
}

.nav {
	margin-bottom: 20px;
	position: relative;
	background-color: #34495e;
	border-radius: 8px;
	font-size: 0;
}

.nav a {
	line-height: 38px;
	height: 100%;
	font-size: 15px;
	display: inline-block;
	position: relative;
	z-index: 1;
	text-decoration: none;
	text-transform: uppercase;
	text-align: center;
	color: white;
	cursor: pointer;
}

.nav .animation {
	position: absolute;
	height: 100%;
	top: 0;
	z-index: 0;
	transition: all .5s ease 0s;
	border-radius: 8px;
}

.nav a {
	padding: 0px 10px;
}

.nav a:hover, .nav a.active {
	left: 0;
	background-color: #1abc9c;
	border-radius: 8px;
}

.tab-content .tab-pane>.row>.col-md-12 {
	padding-right: 0px;
	padding-left: 0px;
}

.tab-content .tab-pane>.row {
	padding: 0px;
}

.card-body {
	flex: 1 1 auto;
	padding: 9px 10px;
}

.font-icon-wrapper:hover {
	background: #c9f1dda6;
}
</style>
</head>
<body>
	<div class="app-container app-theme-white body-tabs-shadow fixed-sidebar fixed-header home-page">
		<c:if test="${currentServer != ''}">
			<div style="background-color: #FFFF99 !important;padding:5px;color: #000;font-weight: bold;text-align: center;position: fixed;top:0;width: 100%;z-index: 9;">
				${currentServer }
			</div>
		</c:if>
		<c:if test="${currentServer != ''}">
			<div class="app-header header-shadow top30"style="background-color: #34495e !important;">
		</c:if>	
		<c:if test="${currentServer == ''}">
				<div class="app-header header-shadow"style="background-color: #34495e !important;">
		</c:if>
			<div class="app-header__logo">
				<a href="/rdt/home"> <img
					src="resources/assets/images/logo-inverse2.png"
					style="width: 70px;" />
				</a>

			</div>
			<div class="app-header__mobile-menu">
				<div>
					<button type="button"
						class="hamburger hamburger--elastic mobile-toggle-nav">
						<span class="hamburger-box"> <span class="hamburger-inner"></span>
						</span>
					</button>
				</div>
			</div>
			<div class="app-header__menu">
				<span>
					<button type="button"
						class="btn-icon btn-icon-only btn btn-primary btn-sm mobile-toggle-header-nav">
						<span class="btn-icon-wrapper"> <i
							class="fa fa-ellipsis-v fa-w-6"></i>
						</span>
					</button>
				</span>
			</div>
			<div class="app-header__content">
				<div class="app-header-left">
					<!-- <div class="search-wrapper">
						<div class="input-holder">
							<input type="text" class="search-input"
								placeholder="Type to search">
							<button class="search-icon">
								<span></span>
							</button>
						</div>
						<button class="close"></button>
					</div> -->
				</div>
				<div class="app-header-right">
					<div class="header-btn-lg pr-0">
						<div class="widget-content p-0">
							<div class="widget-content-wrapper">
								<div class="widget-content-left  ml-3 header-user-info">
									<div class="widget-heading">
										<a href="/portal/index"><i class="fa fa-chevron-circle-left"></i>
											back to portal</a>
									</div>
								</div>
								<div class="widget-content-left  ml-3 header-user-info">
									<div class="widget-heading">
										<a href="/rdt/logout"><i class="fa fa-sign-out-alt"></i>
											sign out</a>
									</div>
								</div>
								<div class="widget-content-left  ml-3 header-user-info">
									<div class="widget-heading">
										<i class="fa fa-user"></i> ${userName } 
									</div>
								</div>

							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		
		<c:if test="${currentServer != ''}">
			<div class="app-main" style="padding-top: 90px;">
		</c:if>	
		<c:if test="${currentServer == ''}">
				<div class="app-main">
		</c:if>
			<div class="app-main__outer">
		
				<div class="app-main__inner">
					<div class="row">

						<div class="col-lg-12">

							<ul
								class="body-tabs body-tabs-layout tabs-animated body-tabs-animated nav">
								<c:forEach items="${menuMain}" var="m" varStatus="loop">
									<c:if test="${loop.index  == 0}">
										<li class="nav-item"><a role="tab"
											class="nav-link-1 show active" id="tab-${m.id}"
											data-toggle="tab" href="#tab-content-${m.id}"> <span
												style="font-weight: bold; font-size: 16px;">${m.name}</span>
										</a></li>
									</c:if>
									<c:if test="${loop.index  != 0}">
										<li class="nav-item "><a role="tab"
											class="nav-link-1 show" id="tab-${m.id}" data-toggle="tab"
											href="#tab-content-${m.id}"> <span
												style="font-weight: bold; font-size: 16px;">${m.name}</span>
										</a></li>
									</c:if>

								</c:forEach>

							</ul>
							<div class="animation start-home"></div>
							<div class="tab-content">
								<c:forEach items="${menuMain}" var="m" varStatus="loop">
									<c:if test="${loop.index  == 0}">
										<div class="tab-pane tabs-animation fade show active"
											id="tab-content-${m.id}" role="tabpanel">
											<c:if test="${m.name  == 'Home'}">
												<jsp:include page="home_dashboard.jsp" />
											</c:if>
										</div>
									</c:if>
									<c:if test="${loop.index  == 7 }">
										<div class="tab-pane tabs-animation fade"
											id="tab-content-${m.id}" role="tabpanel">

											<c:if test="${m.name  == 'Cross Validation'}">

												<jsp:include page="crossValidation.jsp" />
											</c:if>
											-
										</div>
									</c:if>
								
									<c:if test="${loop.index  != 0}">
										<div class="tab-pane tabs-animation fade "
											id="tab-content-${m.id}" role="tabpanel">
											<div class="row">
												<c:forEach items="${menuGroups}" var="mg" varStatus="loop">
													<c:if test="${m.id == mg.mainId }">
														<div class="col-md-12">
															<div class="main-card mb-3 card">
																<div class="card-body">
																	<div class="panel panel-default col-xs-12 p0">
																		<div class="panel-heading col-xs-12 p0" role="tab"
																			id="heading-${loop.index }">
																			<a class="openMenu" onclick="openMenu('${mg.id}')">
																				<h5 class="card-title"
																					style="text-transform: uppercase; color: #20bd9e; font-weight: bold; font-size: 16px;">${mg.name}
																					(
																					<spanid="size-${loop.index }">${mg.size }</span>)
																					<span> <i class="fa fa-fw actionOpenMenu"
																						aria-hidden="true" id="actionOpenMenu_${mg.id}"></i>
																				</h5>
																			</a>
																		</div>
																		<div id="detail_${mg.id}"
																			style="display: none; padding-top: 10px">
																			<div class="row">
																				<c:forEach items="${menues}" var="menu">
																					<c:if test="${menu.groupId == mg.id }">
																						<div class="col-md-3">
																							<div class="font-icon-wrapper"
																								style="text-align: left;">
																								<a href="${menu.url }">
																									<div class="item">
																										<div class="ds-name"
																											style="text-align: left; color: #000;">
																											<span style="font-weight: bold;">${menu.name }</span><br />
																											${menu.fullname }

																										</div>
																										<%-- <div class="ds-fullname" style="color: #000;">${menu.fullname }</div> --%>
																									</div>
																								</a>
																							</div>

																						</div>
																					</c:if>
																				</c:forEach>
																			</div>
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</c:if>
												</c:forEach>
											</div>
										</div>
									</c:if>


								</c:forEach>
							</div>

						</div>
					</div>
				</div>
			</div>
		</div>


		<script>
			$('.toggle-all').click(
					function() {

						if ($(this).data("lastState") === null
								|| $(this).data("lastState") === 0) {
							$('.collapse.in').collapse('hide');
							$(this).data("lastState", 1);
							$(this).text("+ Open All Menu Groups");
						} else {

							$('.panel-collapse').removeData('bs.collapse')
									.collapse({
										parent : false,
										toggle : false
									}).collapse('show').removeData(
											'bs.collapse').collapse({
										parent : '#accordion',
										toggle : false
									});
							$('a.collapsed').attr('aria-expanded', 'true');

							$(this).data("lastState", 0);
							$(this).text("- Close All Menu Groups");
						}

					});
			$('#acc-0').trigger('click');
			$('li').click(function() {
				var link = $(this).data('link');
				if (link) {
					window.location.href = link;
				}
			})
			function showDialog(id) {
				var dialog = $(id).data('dialog');
				dialog.open();
			}

			function closeDialog(id) {
				var dialog = $(id).data('dialog');
				dialog.close();
			}
			/* $(window).load(
					function() {
						console.log(window.location.origin + "/rdt/getMode");
						$.get(window.location.origin + "/rdt/getMode",
								function(response) {
									if (response.status == "pass") {
										$("#release-notes").css("display", "");
									}
								}).always(function() {
							$(".se-pre-con").fadeOut("slow");
						});
						;
					}); */
			var delayTimer;
			var content = "#home-body > .accordion-template > .panel-group > .panel > .panel-collapse > .content";
			function searchText() {
				closeMenuGroups();
				clearTimeout(delayTimer);
				delayTimer = setTimeout(function() {
					$(".content").removeHighlight();
					$(content + " a > div").css("display", "").parent().css(
							"display", "");
					if ($('#search').val()) {
						var a, count;
						$('.content').highlight($('#search').val());
						$(content + " a > div").fadeOut(
								200,
								function() {
									$(this).parent().hide();
									$(content + " .highlight").closest("div")
											.css("display", "").parent().css(
													"display", "");
									$(content + " .highlight").closest("a")
											.css("display", "").parent().css(
													"display", "");
								});
						setTimeout(function() {
							$("[id*='collapse-']").each(function(i, v) {
								a = $(v).find("a");
								count = 0;
								a.each(function(k, u) {
									if ($(u).attr('style') != 'display: none;')
										count++;
								});
								$("#size-" + i).text(count);
								if (count > 0)
									openMenuGroups("#collapse-" + i, i);
							});
						}, 210);
					} else {
						$("[id*='collapse-']").each(function(i, v) {
							var a = $(v).find("a");
							var count = 0;
							a.each(function(j, t) {
								if ($(t).attr('style') != 'display: none;')
									count++;
							});
							$("#size-" + i).text(count);
						});
						setTimeout(function() {
							closeMenuGroups();
							openMenuGroups("#collapse-0", 0);
						}, 5);
					}
				}, 500);

			};

			function openMenu(id) {
				var x = document.getElementById("detail_" + id).style.display;
				console.log('x : ', x);
				if (x == 'block') {
					document.getElementById("detail_" + id).style.display = 'none';
					document.getElementById("actionOpenMenu_" + id).innerHTML = '';
					document.getElementById("actionOpenMenu_" + id).style.color = '#20bd9e';
				} else {
					document.getElementById("detail_" + id).style.display = 'block';
					document.getElementById("actionOpenMenu_" + id).innerHTML = '';
					document.getElementById("actionOpenMenu_" + id).style.color = 'red';
				}

			}
		</script>

		
		<jsp:include page="function/approveReports/confirm.jsp" />
		<jsp:include page="function/approveReports/approveError.jsp" />
		<jsp:include page="function/home/reportValidationErrorMsg.jsp" />
		<jsp:include page="function/CrossValidation/revalidate.jsp" />
</body>
</html>
