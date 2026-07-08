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
<title>RDT | Collateral</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/collateral/md.js"></script>
<script src="../../resources/scripts/collateral/management.js"></script>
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
												onclick="window.history.go(-1); return false;"><h4>Collateral</h4>
												<div class="page-title-subheading">Data Model
													Management / Collateral</div></a>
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
												<label class="mr-sm-2">Data Date : </label>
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
												<label class="mx-2">Collateral Type : </label>
												<select
													class="form-control flex-fill form-control-sm select2"
													id="search_collateral_type" style="max-width: 200px;"></select>
												<!-- <div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_collateral_type">
												</div> -->
												<label class="mx-2">Collateral Id :</label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_collateral_id">
												</div>
												<label class="mx-2">Collateral Status :</label> 
												<select
													class="form-control flex-fill form-control-sm select2"
													id="search_collateral_status" style="max-width: 170px;"></select>
											
												<label class="mx-2">Dept Code :</label> 
												<select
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
											<button type="button" class="btn btn-success btn-add"
												id="btn_add" onclick="management.add();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-plus fa-w-20"></i></span> Add Collateral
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
												<th width="20px"><input type="checkbox" id="selectAllRows" onclick="$('#table input[name=selectRow]').prop('checked', this.checked).trigger('change')" title="Select All"> Action</th>
												<th width="100px">Data Date</th>
												<th>Collateral Id</th>
												<th>Collateral Type</th>
												<th>Collateral Status</th>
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
											<div class="data-title" id="data-title">Collateral ID :</div>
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
														class="btn-shadow dropdown-toggle btn btn-success" id="btn_history">
														<span class="btn-icon-wrapper pr-2 opacity-7"> <i
															class="fa fa-business-time fa-w-20"></i>
														</span> History
													</button>
													<div tabindex="-1" role="menu" aria-hidden="true"
														class="dropdown-menu dropdown-menu-right">
														<ul class="nav flex-column" id ="listHistory">
															
															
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
						

						<div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">

										<h5 class="card-title pointer"
											onclick="page.showData('section10');">
											Collateral <span id="section10-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section10" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Data
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_data_date"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Collateral
															Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_collateral_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Collateral
															Registration Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_collateral_registration_flag"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">collateral
															Provision Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_collateral_provision_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Collateral
															Status</i> :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_collateral_status"></span>
														</div>
													</div>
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
										<h5 class="card-title pointer"
											onclick="page.showData('section6');">
											Collateral x Id <span id="section6-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section6" style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th width="140px">Data Date</th>
														<th>Collateral Reference_type</th>
														<th>Collateral Reference</th>
														<th>DOPA Location</th>
														<th>DOL Location</th>
													</tr>
												</thead>
												<tbody id="dataTableCollateralLoanType">
												</tbody>
											</table>
										</div>

									</div>
								</div>
							</div>
						</div>
						<div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">

										<h5 class="card-title pointer"
											onclick="page.showData('section01');">
											Land <span id="section01-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<div class="form-row" id="section01" style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th width="140px">Data Date</th>
														<th>Land Ownership Flag</th>
														<th>Country</th>
														<th>Dopa Location</th>
														<th>Dol Location</th>
														<th>Land Area</th>
														<th>Latitude</th>
														<th>Longitude</th>
													</tr>
												</thead>
												<tbody id="dataTableLand">
												</tbody>
											</table>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">

										<h5 class="card-title pointer"
											onclick="page.showData('section02');">
											Building <span id="section02-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<div class="form-row" id="section02" style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th width="140px">Data Date</th>
														<th>Property Type</th>
														<th>Country</th>
														<th>Dopa Location</th>
														<th>Dol Location</th>
														<th>Developer Type</th>
														<th>Project Name</th>
														<th>Building Completion Year</th>
														<th>Number Of Floor</th>
														<th>Floor Number</th>
														<th>Area Utilization</th>
													</tr>
												</thead>
												<tbody id="dataTableBuilding">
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

		</div>
	</div>
	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/mdCollateral/edit.jsp" />
	<jsp:include page="function/mdCollateral/delete.jsp" />	
	<jsp:include page="layout/history.jsp" />	

<script>
// Auto-sync header checkbox with row checkboxes (Select All toggle)
$(document).on('change', '#table input[name="selectRow"]', function() {
    var $all = $('#table input[name="selectRow"]');
    var $checked = $all.filter(':checked');
    $('#selectAllRows').prop('checked', $all.length > 0 && $checked.length === $all.length);
});
</script>
</body>
</html>