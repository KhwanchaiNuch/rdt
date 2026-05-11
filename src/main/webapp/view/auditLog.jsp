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
<title>Audit log</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />



<script type="text/javascript" src="../resources/scripts/AuditLog/md.js"></script>
<style type="text/css">
#table td:nth-child(1), #table th:nth-child(1) {
    width: 110px !important;
}
</style>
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
												onclick="window.history.go(-1); return false;"><h4>Audit log</h4>
											</a>
		                                </div>
		                            </div>
		                        </div>
		                    </div>
	                    </div>
                    </div>
					<div class="row row_search" >
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<div class="row">
							
										<div class="col-lg-12">
											<form class="form-group form-inline form-inline-fill">
												<label class="mx-2">Appl Id :</label> 
												<select
													class="form-control flex-fill form-control-sm select2"
													id="search_appl_id" style="max-width: 150px;">
													<option value="" selected="selected">--Select Option--</option>
													</select>
												<label class="mx-2">Function :</label> 
												<select
													class="form-control flex-fill form-control-sm select2"
													id="search_function" style="max-width: 180px;">
													<option value="" selected="selected">--Select Option--</option>
													</select>
												<label class="mx-2">Date : </label>
												<div class="form-group">
													<div class="input-group date" id="datetimesearch_date"
														name="datetimesearch_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control flex-fill form-control-sm"
															data-inputmask-alias="datetime"
															data-inputmask-inputformat="dd/mm/yyyy"
															id="search_data" name="datetimesearch_date" />
														<div class="input-group-append"
															data-target="#datetimesearch_date"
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
														name="datetimesearch_to"
														data-target-input="nearest">
														<input type="text"
															class="form-control flex-fill form-control-sm"
															data-inputmask-alias="datetime"
															data-inputmask-inputformat="dd/mm/yyyy"
															id="search_to" name="datetimesearch_to" />
														<div class="input-group-append"
															data-target="#datetimesearch_to"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
												<label class="mx-2">User id :</label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_user_id">
												</div>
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
										<div class="col-lg-12" >
									
											
											<div style = "margin-bottom :30px">
								
											<span id="actionTable">
												<a id="actionPrevious" onclick="page.nextPage('Previous');">Previous <i class="fas fa-angle-double-left"></i></a> 
												<span id="actionRemark">&nbsp;1000 shows at a time &nbsp;</span>
												<a id="actionNext" onclick="page.nextPage('Next');"><i class="fas fa-angle-double-right"></i> Next</a>
												<span>&nbsp;&nbsp;|&nbsp;</span>
											</span>
											</div>
										
										</div>
									</div>
									<table class="table table-bordered table-striped" id="table">
										<thead>
											<tr>
												<th style="width: 110px !important;">Create Date</th>
												<th >UserId</th>
												<th >Log Action</th>
												<th >Menu / Function</th>
												<th >Table Name / File Name</th>
												<th >IP Address</th>
												<th >LOG ID</th>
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
											<div class="data-title" id="data-title">Debtor Group ID : </div>
										</div>
								
									
											<!-- <div class="page-title-actions">
												<button type="button" class="btn btn-warning" onclick="management.editDebtor('edit')" id="btn_editDebtor">
													<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-edit fa-w-20"></i></span> Edit
												</button>
												<div class="d-inline-block dropdown">
													<button type="button" data-toggle="dropdown"
														aria-haspopup="true" aria-expanded="false"
														class="btn-shadow dropdown-toggle btn btn-success">
														<span class="btn-icon-wrapper pr-2 opacity-7"> <i
															class="fa fa-business-time fa-w-20"></i>
														</span> History
													</button>
													<div tabindex="-1" role="menu" aria-hidden="true"
														class="dropdown-menu dropdown-menu-right">
														<ul class="nav flex-column">
															<li class="nav-item"><a href="javascript:void(0);"
																class="nav-link"> <i class="nav-link-icon lnr-inbox"></i>
																	<span>version 4</span>

															</a></li>
															<li class="nav-item"><a href="javascript:void(0);"
																class="nav-link"> <i class="nav-link-icon lnr-book"></i>
																	<span>version 3</span>

															</a></li>
															<li class="nav-item"><a href="javascript:void(0);"
																class="nav-link"> <i
																	class="nav-link-icon lnr-picture"></i> <span>version
																		2</span>
															</a></li>
															<li class="nav-item"><a disabled=""
																href="javascript:void(0);" class="nav-link disabled">
																	<i class="nav-link-icon lnr-file-empty"></i> <span>version
																		1</span>
															</a></li>
														</ul>
													</div>
												</div>
											</div> -->
							
									</div>
								</div>
							</div>
						</div>
						<!-- <div class="row common-header">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
										<h5 class="card-title pointer" onclick="page.showData('common-header');">COMMON HEADER <span id="common-header-icon"><i class="fas fa-angle-up"></i></span></h5>
										<div class="form-row" id="common-header" style="display: '';">
											<div class="row width-20">
												<label class="col-form-label" >Create Date : &nbsp;</label>
												<span id="txt_cre_dte_tme"></span>
											</div>
										
											<div class="row width-20">
												<label class="col-form-label" >Update Date : &nbsp;</label>
												<span id="txt_upd_dte_tme"></span>
											</div>
										
											<div class="row width-20">
												<label class="col-form-label">User ID : &nbsp;</label>
												<span id="txt_user_id"></span>
											</div>
										
											<div class="row width-20">
												<label class="col-form-label" >Dept Code : &nbsp;</label>
												<span id="txt_dept_code"></span>
											</div>
										
											<div class="row width-20">
												<label class="col-form-label" >System ID : </label>
												<span id="txt_sys_id"></span>
											</div>
											
										</div>
									</div>
								</div>
							</div>
						</div> -->
						<div class="row" id="rowDebtorGroup ">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
								
										<h5 class="card-title pointer" onclick="page.showData('section1');">Audit Log HDR <span id="section1-icon"><i class="fas fa-angle-up"></i></span></h5>
								
										<form id="section1" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">
														Create Date :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_create_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">User ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_user_id"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Log Action : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_log_action"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">
															Main Menu / Function :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_main_menu_function"></span>
														</div>
													</div>
												</div>
												
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
						
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Table Name / File Name : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_tablename_filename"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">IP Address :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_ip_address"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Log ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_log_id"></span>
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
										<!-- 	<h5 class="card-title">COUNTERPARTY X ID</h5> -->
										<h5 class="card-title pointer" onclick="page.showData('dataTableAuditLogDTL');">Detail of changed&nbsp; <span id="dataTableAuditLogDTL-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataAuditLogDTL" style="display: '';">
												<table class="mb-0 table table-bordered">
													<thead>
														<tr>
								
														<th width="30px">No.</th>
														<th width="150px">Field-Name</th>
														<th width="60px">Old Value</th>
														<th width="60px">New Value</th>
											
														</tr>
													</thead>
													<tbody id="dataTableAuditLogDTL">
													</tbody>
												</table>
											</div>

										</div>
									</div>
								</div>
							</div>
							 <div class="row" id="rowPersonalLoanProfile">
								<div class="col-lg-12">
									<div class="main-card mb-3 card">
										<div class="card-body">
									
											<h5 class="card-title pointer" onclick="page.showData('dataAuditlogEXC');">ETL Execution&nbsp; <span id="dataAuditlogEXC-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataAuditlogEXC" style="display: '';">
												<table class="mb-0 table table-bordered">
													<thead>
														<tr>
														<th width="140px">No.</th>
														<th>Graph_Name</th>
														</tr>
													</thead>
													<tbody id="dataTableAuditlogEXC">
	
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
	
	
	
	
		<div class="modal fade " tabindex="-1"
			aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
			<div class="modal-dialog ">
				<div class="modal-content">

					<div class="modal-header">
						<h5 class="modal-title w-100 text-center" id="modaltitle">AF1
							Logon</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal"
							aria-label="Close"></button>
					</div>

					<div class="modal-body">
						<form role="form" autocomplete="off" onsubmit="return false;"
							action="return false;">

							<!-- ROW 1 -->
							<div class="form-row">

								<div class="col-md-12">
									<div class="position-relative row form-group">
										<label class="col-sm-12 col-form-label textRight">
											User Id <i class="fas fa-asterisk"
											style="color: red; font-size: 10px; vertical-align: top;"></i>
											:
										</label>
										<div class="col-sm-12 col-form-label">
											<input type="text" class="form-control form-control-sm"
												id="user_id">
										</div>
									</div>
								</div>

								<div class="col-md-12">
									<div class="position-relative row form-group">
										<label class="col-sm-12 col-form-label textRight">
											User Name <i class="fas fa-asterisk"
											style="color: red; font-size: 10px; vertical-align: top;"></i>
											:
										</label>
										<div class="col-sm-12 col-form-label">
											<input type="text" class="form-control form-control-sm"
												id="user_name">
										</div>
									</div>
								</div>


								<div class="col-md-12">
									<div class="position-relative row form-group">
										<label class="col-sm-12 col-form-label textRight">
											Password <i class="fas fa-asterisk"
											style="color: red; font-size: 10px; vertical-align: top;"></i>
											:
										</label>
										<div class="col-sm-12 col-form-label">
											<input type="password" class="form-control form-control-sm"
												id="password">
										</div>
									</div>
								</div>

								<div class="col-md-12">
									<div class="position-relative row form-group">
										<label class="col-sm-12 col-form-label textRight"> ACC
											Locked <i class="fas fa-asterisk"
											style="color: red; font-size: 10px; vertical-align: top;"></i>
											:
										</label>
										<div class="col-sm-12 col-form-label">
											<select class="form-control form-control-sm" id="acc_locked">
												<option value="">-- Select --</option>
												<option value="Y">Yes</option>
												<option value="N">No</option>
											</select>
										</div>
									</div>
								</div>


								<div class="col-md-12">
									<div class="position-relative row form-group">
										<label class="col-sm-12 col-form-label textRight">
											Effective Date <i class="fas fa-asterisk"
											style="color: red; font-size: 10px; vertical-align: top;"></i>
											:
										</label>
										<div class="col-sm-12 col-form-label">
											<div class="input-group" id="effective_date_picker">
												<input type="text"
													class="form-control form-control-sm datetimepicker"
													id="effective_date" autocomplete="off"> <span
													class="input-group-text"><i class="fa fa-calendar"></i></span>
											</div>
										</div>
									</div>
								</div>

								<div class="col-md-12">
									<div class="position-relative row form-group">
										<label class="col-sm-12 col-form-label textRight">
											Expire Date <i class="fas fa-asterisk"
											style="color: red; font-size: 10px; vertical-align: top;"></i>
											:
										</label>
										<div class="col-sm-12 col-form-label">
											<div class="input-group" id="expire_date_picker">
												<input type="text"
													class="form-control form-control-sm datetimepicker"
													id="expire_date" autocomplete="off"> <span
													class="input-group-text"><i class="fa fa-calendar"></i></span>
											</div>
										</div>
									</div>
								</div>


								<div class="col-md-10">
									<div class="position-relative row form-group">
										<label class="col-sm-12 col-form-label textRight">Remark
											:</label>
										<div class="col-sm-12 col-form-label">
											<textarea class="form-control form-control-sm" id="remark"
												rows="3"></textarea>
										</div>
									</div>
								</div>
							</div>

						</form>
					</div>

					<div class="modal-footer justify-content-between">
						<button type="button" class="btn btn-default"
							data-bs-dismiss="modal">Close</button>
						<button type="button" class="btn btn-primary"
							onclick="page.submit();">Save</button>
					</div>

				</div>
			</div>
		</div>

		<div class="modal fade" id="modal-delete" tabindex="-1"
			aria-hidden="true">
			<div class="modal-dialog modal-delete">
				<div class="modal-content">

					<div class="modal-header">
						<h5 class="modal-title" id="modal_delete_title">Confirm
							Delete</h5>
						<button type="button" class="btn-close" data-bs-dismiss="modal"
							aria-label="Close"></button>
					</div>

					<div class="modal-body">
						<div class="card-body">
								<span > Do you want remove &nbsp;"</span> 
								<span id="modal_delete_data"></span> 
								<span>" records</span>
						</div>
					</div>

					<div class="modal-footer justify-content-between">
						<button type="button" class="btn btn-default"
							data-bs-dismiss="modal">Close</button>
						<button id="modal_submit" type="button" class="btn btn-primary"
							onclick="page.confirmRemove();">Delete</button>
					</div>

				</div>
			</div>
		</div>
	
	
	<%-- <jsp:include page="function/mdDebtorGroup/delete.jsp" /> --%>
	<jsp:include page="layout/loading.jsp" />
 <%-- 	<jsp:include page="function/mdDebtorGroup/edit.jsp" /> --%>


</body>
</html>