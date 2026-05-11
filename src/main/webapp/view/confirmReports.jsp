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
<title>FINAL | Credit Application Status</title>


<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script
	src="${pageContext.servletContext.contextPath}/resources/scripts/confirmReports.js"></script>

</head>
<body>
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
									<!-- <div class="page-title-heading">
										<div class="page-title-icon">
											<i class="fas fa-map-marker-alt"></i>
										</div>
										<div>
											<h4>Confirm Report</h4>
										</div>
									</div> -->
									<div class="page-title-heading">
		                                <div class="page-title-icon">
		                                    <i class="fas fa-map-marker-alt">
		                                    </i>
		                                    	</div>	
		                                	<div><a href="/rdt/home" onclick="window.history.go(-1); return false;"><h4>Confirm/Approve</h4> <div class="page-title-subheading">Confirm and Approve / Confirm Reports</div></a></div> 			                            			
		                            </div>
								</div>
							</div>
						</div>
					</div>
					<div class="row">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">

									<div class="row" id="searchData"
										style="z-index: 9999999; position: absolute;">
										<form class="form-group form-inline form-inline-fill">
											<button type="button" class="btn btn-success btn-add"
												id="btn_confirm" onclick="pageApproveReports.confirm();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-check fa-w-20"></i></span> Confirm
											</button>
											&nbsp;&nbsp;&nbsp;
											<button type="button" class="btn btn-info" style="background: #356eee;" 
												id="btn_unConfirm" onclick="pageApproveReports.unConfirm();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-check fa-w-20" ></i></span> Unconfirm
											</button>
											&nbsp;&nbsp;&nbsp;
											<!-- 		<div class="form-group">
		                        <div class="form-check">
		                          <input class="form-check-input" type="checkbox" onchange="pageApproveReports.selectAll();">
		                          <label class="form-check-label" style="color: #008080;">Show All Reports</label>
		                        </div>
		                    </div>
							&nbsp; -->
											<div class="form-group">
												<label class="mr-sm-2">Data Date : </label>
												<div class="input-group date" id="reservationdate1"
													data-target-input="nearest">

													<input type="text"
														class="form-control datetimepicker-input form-control-sm"
														data-target="#reservationdate1" id="data_date_approve"
														name="data_date_approve" />
													<div class="input-group-append"
														data-target="#reservationdate1"
														data-toggle="datetimepicker">
														<div class="input-group-text">
															<i class="fa fa-calendar"></i>
														</div>
													</div>
												</div>
												&nbsp; <label class="mr-sm-2">Entity Group : </label> <select
													class="form-control select2  form-control-sm"
													style="width: 75px;" id="data_entity_group">
													<option value="*">All</option>
													<option value="CTP">CTP</option>
													<option value="CRD">CRD</option>
													<option value="MKC">MKC</option>
													<option value="BPN">BPN</option>
												</select>
													&nbsp;
													<label for="examplePassword22" class="mr-sm-2"> Frequency :
													</label> <select class="form-control flex-fill form-control-sm select2"
														id="data_frequency" style="width: 100px;">
														<option value="ALL">All</option>
														<option value="Daily">Daily</option>
														<option value="Monthly">Monthly</option>
														<option value="Quarterly">Quarterly</option>
														<option value="Yearly">Yearly</option>
													</select>
											
												
												&nbsp;&nbsp;
												
												<button type="button" class="btn btn-sm btn-success "
													onclick="pageApproveReports.loadContent();">
													<span class="btn-icon-wrapper pr-2 opacity-7"> <i
														class="fa fa-search fa-w-20"></i>
													</span> SEARCH
												</button>
											</div>
										</form>

									</div>



									<table class="table table-bordered table-striped"
										id="tableApproveReports">
										<thead>
											<tr>
												<!-- 							<th class="w20" style="width: 50px !important;">&nbsp;Action</th>
 -->
												<th class="w20"
													style="width: 30px !important; text-align: center;"><input
													type="checkbox" id="selectAll" name="selectAll"
													value="selectAll"
													onchange="pageApproveReports.selectAll();"></th>

												<th>No</th>
												<th>Group</th>
												<th>ABBR</th>
												<th>Entity Name</th>
												<th style="text-align: center;">Frequency</th>
												<th>Dept Code</th>
												<th style="text-align: center;">Confirm Status</th>
												<th>Confirmed By</th>
												<th>Confirmed Date</th>
												<th>Validation Errors</th>
												<th>Total Rows</th>
												<th style="text-align: center;">Status</th>

											</tr>
										</thead>
										<tbody id="dataTableApproveReports">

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
	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/approveReports/confirm.jsp" />
	<jsp:include page="function/refreshData/refreshData.jsp" />
	

	<div class="modal fade" id="modal-remark">
		<div class="modal-dialog modal-remark">
			<div class="modal-content">
				<div class="modal-header">
					<h4 class="modal-title" id="modal_remark_title">Remark</h4>
					<button type="button" class="close" data-dismiss="modal"
						aria-label="Close">
						<span aria-hidden="true">&times;</span>
					</button>
				</div>
				<div class="modal-body">
					<div class="card-body">
						<div class="row">
							<span id="modal_remark_data"></span>
						</div>
					</div>
				</div>
				<div class="modal-footer justify-content-between">
					<button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
					
				</div>
			</div>
			<!-- /.modal-content -->
		</div>
		<!-- /.modal-dialog -->
	</div>


</body>
</html>
