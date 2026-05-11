<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<%@ taglib uri="http://kwonnam.pe.kr/jsp/template-inheritance"
	prefix="layout"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>EXPORT REPORTS</title>


<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />

<link href="../resources/main.css" rel="stylesheet">
<link href="../resources/style.css" rel="stylesheet">
<link href="../resources/css/tab.css" rel="stylesheet">
<link href="../resources/css/togbtn.css" rel="stylesheet">
<link href="../resources/css/codemirror.css">

<!-- <script src="../resources/js/jquery-2.1.3.min.js"></script> -->
<script type="text/javascript" src="../resources/AngularJS/angular.js"></script>
<script type="text/javascript" src="../resources/AngularJS/jszip.min.js"></script>
<script type="text/javascript" src="../resources/scripts/main.js"></script>
<script type="text/javascript"
	src="../resources/scripts/export/export.js"></script>
<script src="../resources/plugins/bootstrap/js/bootstrap.js"></script>
<script src="../resources/plugins/bootstrap/js/bootstrap.bundle.min.js"></script>
<script src="../resources/plugins/toastr/toastr.min.js"></script>
<script src="../resources/js/jquery.fileDownload.js"></script>
<script src="../resources/js/codemirror.js"></script>
<script src="../resources/js/jquery-1.3.1.ui.js"></script>
<!-- <link rel="stylesheet" href="../resources/css/jquery-1.13.1-ui.css"> -->

<!-- <script src="https://code.jquery.com/ui/1.13.1/jquery-ui.js"></script> -->
<!-- <link rel="stylesheet" href="//code.jquery.com/ui/1.13.1/themes/base/jquery-ui.css"> -->
<!-- <script type="text/javascript" src="../../resources/plugins/toastr/toastr.min.js"></script> -->
<!-- <script type="text/javascript" src="../../resources/scripts/home.js"></script> -->
<!-- <script type="text/javascript" src="../../resources/js/jquery-2.1.3.min.js"></script> -->
<!-- <script type="text/javascript" src="https://code.jquery.com/ui/1.13.1/jquery-ui.js"></script> -->
<!-- <link rel="stylesheet" href="//code.jquery.com/ui/1.13.1/themes/base/jquery-ui.css"> -->
<!-- <script src="../../resources/scripts/acxac/finalAcxac.js"></script> -->
<!-- <script src="../../resources/scripts/refreshData.js"></script> -->

</head>

<body>

	<input id="management" style="display: none;" value="${management}">
	<div
		class="app-container app-theme-white body-tabs-shadow fixed-sidebar fixed-header">
		<jsp:include page="layout/header.jsp" />
		<div class="app-main" class="main" id="main" ng-app="export"
			ng-controller="exportController" ng-init="loadResult()">
			<div class="app-main__outer">
				<div class="app-main__inner">
					<div class="row">
						<div class="col-lg-12">
							<div class="app-page-title">
								<div class="page-title-wrapper">
									<div class="page-title-heading">
										<div class="page-title-icon">
											<i class="fas fa-map-marker-alt"></i>
										</div>
										<div>
											<a> <!-- <a href="/rdt/home" onclick="window.history.go(-1); return false;"> -->
												<h4>Export Reports</h4> <!-- <div class="page-title-subheading">Credit Account /Account x Account</div> -->
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div class="row row_search">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<div class="row">
										<div class="col-lg-12" style="text-align: center">
											<form class="form-group form-inline form-inline-fill">
												<label class="mx-2">Report Name :</label>
												<div class="form-group width-20">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_report_id" ng-model="reportName"
														ng-change="clearSelection()">
												</div>

												<!-- <i class="fas fa-asterisk"></i> -->

												<label class="mx-2">Date : </label>
												<div class="form-group">
													<div class="input-group date" id="datetimesearch_data_date"
														name="datetimesearch_data_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control flex-fill form-control-sm"
															data-inputmask-alias="datetime"
															data-inputmask-inputformat="dd/mm/yyyy"
															id="export_start_date" ng-model="exportStartDate"
															name="datetimesearch_data_date" />
														<div class="input-group-append"
															data-target="#export_start_date"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
												<label class="mx-sm-2"> To : </label>
												<div class="form-group">
													<div class="input-group date" id="datetimesearch_to"
														name="datetimesearch_to" data-target-input="nearest">
														<input type="text"
															class="form-control flex-fill form-control-sm"
															data-inputmask-alias="datetime"
															data-inputmask-inputformat="dd/mm/yyyy"
															id="export_end_date" ng-model="exportEndDate"
															name="datetimesearch_data_date" />
														<div class="input-group-append"
															data-target="#export_end_date"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
												&nbsp; &nbsp;
												<div class="form-group width-10">
													<button type="button" class="btn btn-success"
														ng-click="exportDataset();">
														<span class="btn-icon-wrapper pr-2 opacity-7"><i
															class="fa fa-search fa-w-20"></i> </span> EXPORT
													</button>
													{{selection}}
												</div>
											</form>
										</div>
									</div>
									<!-- <div class="row">
										<div class="col-lg-12" style="text-align: center;">
											<button type="button" class="btn btn-success" onclick="page.nextPage('search');">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-search fa-w-20"></i>
												</span> SEARCH
											</button>
										</div>
									</div> -->
									</form>
								</div>
							</div>
						</div>
					</div>

					<div class="row">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<div class="row">
										<div class="col-lg-12">
											<!-- <button type="button" class="btn btn-success" id="btn_refreshData" onclick="page.refreshData();">
												<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-fw fa-w-20"" aria-hidden="true" ></i></span> Refresh Data
											</button>
 											<button type="button" class="btn btn-success btn-add" id="btn_addAccountxAccount" onclick="management.btn_addAccountxAccount();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-plus fa-w-20"></i></span> Add Account x Account
											</button> -->
											<span id="actionTable"> <a id="actionPrevious"
												onclick="page.nextPage('Previous');">Previous <i
													class="fas fa-angle-double-left"></i></a> <span
												id="actionRemark">&nbsp;1000 shows at a time &nbsp;</span> <a
												id="actionNext" onclick="page.nextPage('Next');"><i
													class="fas fa-angle-double-right"></i> Next</a> <span>&nbsp;&nbsp;|&nbsp;</span>
											</span>
										</div>
									</div>
									<div class="row">
										<div class="col-lg-12">
											<div class="main-card mb-3 card">
												<div class="card-body">
													<table class="table table-bordered table-striped"
														id="table" style="margin-top: 1px; margin-bottom: 1px;">
														<colgroup>
															<col width="3%" />
															<col width="5%" />
															<col width="10%" />
															<col width="72%" />
														</colgroup>
														<thead>
															<tr>
																<th style="text-align: center;"><input
																	type="checkbox" ng-click="selectedAllReport()"></th>
																<th style="text-align: center;">No</th>
																<th>Report Name</th>
																<th>Report Full Name</th>
															</tr>
														</thead>
														<tbody id="dataTable"
															 >
															<tr ng-repeat="r in resultsRptName | filter:{RPTNAME:reportName}"  > 
																<td style="text-align: center;"><input
																	type="checkbox" name="selectedDataset[]"
																	id="{{r.RPTID}}" value="{{r.RPTNAME}}"
																	class="rptCheckbox"> <!-- ng-click="toggleSelection(r.RPTID,r.RPTNAME)" id="rpt_{{r.RPTID}}"-->
																	<!--  value="{{r.RPT_ID}}" https://stackoverflow.com/questions/14514461/how-do-i-bind-to-list-of-checkbox-values-with-angularjs -->
																</td>
																<td style="text-align: center;"  >{{$index+1}}</td>
																<td >{{r.RPTNAME}}</td>
																<td>{{r.RPT_FULLNAME}}</td>
															</tr>
														</tbody>
													</table>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<%-- <c:forEach items="${menuesExport}" var="m">
						                        <tr>
													<td style="text-align: center;">${m.no}</th>
													<td>${m.name}</th>
													<td>${m.fullname }</th>
												</tr>
					                        </c:forEach> --%>
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/refreshData/refreshData.jsp" />
	<jsp:include page="function/validation/validation.jsp" />


</body>

</html>