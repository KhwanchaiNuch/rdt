<%@page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
	<meta name="apple-mobile-web-app-capable" content="yes"/>
	<meta name="mobile-web-app-capable" content="yes"/>
	<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"/>

	<title>RDT : 404</title>
	<link rel="icon" href="/rdt/resources/img/rdt-logo-mini.png"/>
    <link rel="stylesheet" type="text/css" href="/rdt/resources/Elastic/fonts/font-awesome-4.2.0/css/font-awesome.min.css" />
    <link rel="stylesheet" type="text/css" href="/rdt/resources/css/spinner.css" />
    <link rel="stylesheet" type="text/css" href="/rdt/resources/css/theme-orange.css" />

    <link rel="stylesheet" type="text/css" href="/rdt/resources/MetroUI/css/metro-icons.css"/>
    <link rel="stylesheet" type="text/css" href="/rdt/resources/css/styles.css"/>
    <link rel="stylesheet" type="text/css" href="/rdt/resources/css/loading.css"/>
    <link rel="stylesheet" type="text/css" href="/rdt/resources/css/theme-ks.css" />
    <script src="/rdt/resources/js/jquery-2.1.3.min.js"></script>
    <script src="/rdt/resources/js/classie.js"></script>
    <script src="/rdt/resources/MetroUI/js/metro.js"></script>
	<style>
	body{
        font-family: 'Raleway', 'Prompt', sans-serif !important;
	    margin: 0px;
	}
    .home-body{
        /*margin-top: 55px;*/
        width: 100%;
        opacity: 1;
        filter:alpha(opacity=100);
    }
    #background {
	    position: fixed;
	    top: 0;
	    left: 0;
	    width: 100%;
	    height: 100%;
	    background-image: url(/rdt/resources/img/rdt-new-logo.png);
	    background-position: center;
	    background-repeat: no-repeat;
	    background-attachment: fixed;
	    background-size: 50%;
	    opacity: 0.35;
	    filter:alpha(opacity=35);
	}
	</style>
</head>
<body id="theme-orange">
	<div class="se-pre-con">
		<div class="outer">
			<div class="middle">
				<div class="inner">
					<img src="/rdt/resources/img/rdt-logo-mini.png" /><br /> <label
						id="loading-text">loading</label><br /> <span class="one">.</span><span
						class="two">.</span><span class="three">.</span>
				</div>
			</div>
		</div>
	</div>
<div class="navbar navbar-default navbar-static-top">
	<div class="container-fluid">
	    <div class="navbar-header">
	    	<button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu">
		        <span class="icon-bar"></span>
		        <span class="icon-bar"></span>
		        <span class="icon-bar"></span>
		    </button>
			<img src="/rdt/resources/img/rdt-logo-small-black.png" class="navbar-brand"/>
		</div>
	    <div class="collapse navbar-collapse" id="navbar-menu">
	    	<div class="navbar-right">
	    		<div class="navbar-form navbar-left">
    			</div>
    			<ul class="nav navbar-nav">
		    		<li><a href="/portal"><i class="fa fa-chevron-circle-left"></i> back to portal</a></li>
		    		<li><a href="logout"><i class="fa fa-sign-out"></i> sign out</a></li>
		    		<li><p class="navbar-text"><i class="fa fa-user"></i> ${userName }</p></li>
					<li>
						<img src="/rdt/resources/img/krungsri-logo.png" class="navbar-brand navbar-logo"/>
					</li>
				</ul>
	    	</div>
		</div>
	</div>
</div>
    <div class="home-body" id="home-body">
        <br/><br/>
    	<div style="width:50%;margin:0px auto;">
    	   <div style="font-size: 220px; text-align: center;"><span class="fa fa-question"></span></div>
    	   <div style="font-size: 100px; text-align: center; color: red; font-weight: bold;">404</div>
    	   <div style="font-size: 20px; letter-spacing: 10px; text-align: center;">PAGE NOT FOUND</div>
    	   <br/><br/>
    	   <div style="text-align: center; text-decoration: underline;">
    	       <a href="/rdt/home">Back to DMS menu.</a>
    	   </div>
    	</div>
	</div>
    <!-- <div id="background"></div> -->

	<script>
		$(window).load(function() {
			//$(".se-pre-con").fadeOut("slow");
            setTimeout(function(){ $(".se-pre-con").fadeOut("slow"); }, 1000);

            var msg = "Redirecting to Home Page."
            showMetroDialog('#loading');
            $.Notify({
                caption:"SERVER ERROR OR PAGE NOT FOUND!",
                content: msg,
                type: "alert",
                timeout: 6000,
                shadow: true,
                icon: "<span class='mif-notification'></span>"
              });

            setTimeout(function(){ window.location.href = window.location.origin+"/rdt/home"; }, 5000);
		});
	</script>
</body>
</html>