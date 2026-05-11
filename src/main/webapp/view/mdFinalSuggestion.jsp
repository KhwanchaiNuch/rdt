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

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/suggestion/md.js"></script>
<script src="../../resources/scripts/suggestion/management.js"></script>
<script src="../../resources/scripts/refreshData.js"></script>
<script > pageType = 'final';</script>
</head>
<body>
	<input id="management" style="display: none;" value="${management}">
	<div
		class="app-container app-theme-white body-tabs-shadow fixed-sidebar fixed-header">
		<jsp:include page="layout/header.jsp" />
		<div class="app-main">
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
											<a href="/rdt/home"
												onclick="window.history.go(-1); return false;"><h4>Service Quality</h4>
												<div class="page-title-subheading">Complaint/ suggestion Transaction / Suggestion</div></a>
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

										<div class="col-lg-12">
											<form class="form-group form-inline form-inline-fill">
												<label class="mr-sm-2">Data Date<i class="fas fa-asterisk"></i> : </label>
												<div class="form-group">
													<div class="input-group date" id="datetimesearch_data_date"
														name="datetimesearch_data_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control flex-fill form-control-sm"
															data-inputmask-alias="datetime"
															data-inputmask-inputformat="dd/mm/yyyy"
															id="search_data_date" name="datetimesearch_data_date" />
														<div class="input-group-append"
															data-target="#datetimesearch_data_date"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
												
												<label class="mx-2">Suggestion ID :</label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_suggestion_id">
												</div>
												<label class="mx-2">Suggestion Date :</label>
												<div class="form-group">
													<div class="input-group date"
														id="datetimesearch_suggestion_date"
														name="datetimesearch_suggestion_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control flex-fill form-control-sm"
															data-inputmask-alias="datetime"
															data-inputmask-inputformat="dd/mm/yyyy"
															id="search_suggestion_date"
															name="datetimesearch_suggestion_date" />
														<div class="input-group-append"
															data-target="#datetimesearch_suggestion_date"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
												<label class="mx-2">Validation Status :</label>
												<select class="form-control flex-fill form-control-sm select2"  id="search_validation_status" style="max-width: 100px;">
													<option value="all">All</option>
													<option value="success">Success</option>
													<option value="fixing">Fixing</option>
													<option value="error">Error</option>
												</select>
												<label class="mx-2">Dept Code :</label> <select
													class="form-control flex-fill form-control-sm select2"
													id="search_dept_code" style="max-width: 100px;"></select>
											</form>
										</div>


									</div>
									<div class="row">
										<div class="col-lg-12" style="text-align: center;">

											<button type="button" class="btn btn-success"
												onclick="page.nextPage('search');">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-search fa-w-20"></i>
												</span> SEARCH
											</button>
										</div>
									</div>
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
											<button type="button" class="btn btn-success"
												id="btn_refreshData" onclick="management.refresh();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-times fa-w-20"></i>
												</span> Refresh Data
											</button>
											<button type="button" class="btn btn-success btn-add"
												id="btn_add" onclick="management.add();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-plus fa-w-20"></i></span> Add Suggestion
											</button>
											<button type="button" class="btn btn-success"
												onclick="management.remove();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-times fa-w-20"></i>
												</span> Remove
											</button>
										
											<span id="txtSelectRowDelete"></span> <span id="actionTable">
												<a id="actionPrevious" onclick="page.nextPage('Previous');">Previous
													<i class="fas fa-angle-double-left"></i>
											</a> <span id="actionRemark">&nbsp;1000 shows at a time
													&nbsp;</span> <a id="actionNext" onclick="page.nextPage('Next');"><i
													class="fas fa-angle-double-right"></i> Next</a> <span>&nbsp;&nbsp;|&nbsp;</span>
											</span>


										</div>
									</div>


									<table class="table table-bordered table-striped" id="table">
										<thead>
											<tr>
												<th>Action</th>
												<th>Data Date</th>
												<th>Suggestion ID</th>
												<th>Suggestion Date</th>
												<th>Product or Service Type</th>
												<th>Suggestion Type</th>
												<th>Dept Code</th>

											</tr>
										</thead>
										<tbody id="dataTable">

										</tbody>
									</table>


								</div>
							</div>
						</div>
					</div>
					<div id="detail" style="display: none;">
						<div class="row" id="detailTitle">
							<div class="col-lg-12">
								<div class="app-page-title">
									<div class="page-title-wrapper">
										<div class="page-title-heading">
											<div class="page-title-icon">

												<i class="fa fa-database icon-gradient bg-ripe-malin"> </i>
											</div>
											<div class="data-title" id="data-title">Suggestion ID :</div>
										</div>


										<div class="page-title-actions">
											<button type="button" class="btn btn-warning"
												onclick="management.edit('edit')" id="btn_edit">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-edit fa-w-20"></i></span> Edit
											</button>

											<div class="d-inline-block dropdown">
												<button type="button" data-toggle="dropdown"
													aria-haspopup="true" aria-expanded="false"
													class="btn-shadow dropdown-toggle btn btn-success"
													id="btn_history">
													<span class="btn-icon-wrapper pr-2 opacity-7"> <i
														class="fa fa-business-time fa-w-20"></i>
													</span> History
												</button>
												<div tabindex="-1" role="menu" aria-hidden="true"
													class="dropdown-menu dropdown-menu-right">
													<ul class="nav flex-column" id="listHistory">


													</ul>
												</div>
											</div>

										</div>

									</div>
								</div>
							</div>
						</div>
						<div class="row common-header">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
										<h5 class="card-title pointer"
											onclick="page.showData('common-header');">
											COMMON HEADER <span id="common-header-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="common-header" style="display: '';">
											<div class="row width-20">
												<label class="col-form-label">Create Date : &nbsp;</label> <span
													id="txt_cre_dte_tme"></span>
											</div>

											<div class="row width-20">
												<label class="col-form-label">Update Date : &nbsp;</label> <span
													id="txt_upd_dte_tme"></span>
											</div>

											<div class="row width-20">
												<label class="col-form-label">User ID : &nbsp;</label> <span
													id="txt_user_id"></span>
											</div>

											<div class="row width-20">
												<label class="col-form-label">Dept Code : &nbsp;</label> <span
													id="txt_dept_code"></span>
											</div>

											<div class="row width-20">
												<label class="col-form-label">System ID : </label> <span
													id="txt_sys_id"></span>
											</div>

										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="row" id="rowAccount ">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">

										<h5 class="card-title pointer"
											onclick="page.showData('section1');">
											Suggestion <span id="section1-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section1" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Data
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">

													
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Suggestion ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_suggestion_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Suggestion Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_suggestion_date"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Customer Counterparty ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_customer_counterparty_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Suggester Counterparty ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_suggester_counterparty_id"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Product or Service Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_product_or_service_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Service Channel Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_service_channel_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Suggestion Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_suggestion_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Original Suggestion Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_original_suggestion_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Aggregation Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_aggregation_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Aggregate Suggestion Amount : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_aggregate_suggestion_amount"></span>
														</div>
													</div>
												</div>
											</div>
											
										</form>
									</div>
								</div>
							</div>
						</div>
						 
					  
					</div>
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/refreshData/refreshData.jsp" />
	<jsp:include page="function/validation/validation.jsp" />
	<jsp:include page="function/suggestion/edit.jsp" />
	<jsp:include page="function/suggestion/delete.jsp" />
	<jsp:include page="layout/history.jsp" />
</body>
</html>