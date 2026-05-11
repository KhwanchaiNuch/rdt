<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<!DOCTYPE html>

<div
	style="background-color: #FFFF99 !important; padding: 5px; color: #000; font-weight: bold; text-align: center; position: fixed; top: 0; width: 100%; z-index: 9;">
	${currentServer}
</div>


<div class="app-header header-shadow"style="background-color: #34495e !important;" id="app-header" >
	<div class="app-header__logo">
		<a href="/rdt/home"><img
			src="${pageContext.servletContext.contextPath}/resources/assets/images/logo-inverse2.png"
			style="width: 70px;" /></a>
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
<input value="${currentServer}" type="hidden" id="currentServer">
<script type="text/javascript">
	console.log("cc",$( "#currentServer" ).val());
	var currentServer = $( "#currentServer" ).val();
	if(currentServer != ''){
		$( "#app-header" ).addClass( "top30" ); 
		$(".app-main").addClass("paddingTop90");
	}
</script>
