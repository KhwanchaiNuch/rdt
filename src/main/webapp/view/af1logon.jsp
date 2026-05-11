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
<title>AF1 Logon</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />


<script type="text/javascript" src="../resources/scripts/af1logon.js"></script>

<style type="text/css">
#table td:nth-child(1), #table th:nth-child(1) {
	width: 110px !important;
}
</style>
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
									<div class="page-title-heading">
										<div class="page-title-icon">
											<i class="fas fa-map-marker-alt"></i>
										</div>
										<div>
											<a href="/rdt/home"
												onclick="window.history.go(-1); return false;"><h4>AF1
													Logon</h4> </a>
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
												<!-- Effective Date -->
												<label class="mx-sm-2">Effective Date :</label>
												<div class="form-group">
													<div class="input-group date" id="search_eff_date_picker"
														name="search_eff_date_picker" data-target-input="nearest">

														<input type="text"
															class="form-control flex-fill form-control-sm datetimepicker"
															id="search_eff_date" data-input autocomplete="off"
															name="search_eff_date" />

														<div class="input-group-append"
															data-target="#search_eff_date_picker"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>

												<!-- User Id -->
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
												onclick="page.search();">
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
										<div class="row">
											<div class="col-lg-12">
												<button type="button" class="btn btn-success btn-add"
													id="btn_add" onclick="page.addUser();">
													<span class="btn-icon-wrapper pr-2 opacity-7"> <i
														class="fa fa-plus fa-w-20"></i></span> Add Logon
												</button>
												<button type="button" class="btn btn-success"
													onclick="page.removeUser();">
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
									</div>

									<table class="table table-bordered table-striped" id="table"></table>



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
											<div class="data-title" id="data-title">Debtor Group ID
												:</div>
										</div>
										<div class="page-title-actions">
											<button type="button" class="btn btn-success btn-add"
														onclick="page.clearUser();" id="btn_clear">
														<span class="btn-icon-wrapper pr-2 opacity-7"> <i
															class="fa fa-eraser fa-w-20"></i></span> Clear Bad Password
													</button>

											<button type="button" class="btn btn-warning" id="btn_edit"
												onclick="page.editUser();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-edit fa-w-20"></i></span> Edit
											</button>
											<!-- <div class="d-inline-block dropdown">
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
												</div> -->
										</div>



									</div>
								</div>
							</div>
						</div>

						<div class="row" id="rowDebtorGroup ">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">

										<h5 class="card-title pointer"
											onclick="page.showData('section1');">
											AF1 Logon <span id="section1-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section1" style="display: '';">
											<!-- ROW 1 -->
											<div class="form-row">
												<div class="col-md-1"></div>

												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label ">User Name
															:</label>
														<div class="col-sm-7 col-form-label">
															<span id="detailUserName"></span>
														</div>
													</div>
												</div>

												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label ">Password :</label>
														<div class="col-sm-7 col-form-label">
															<span id="detailPassword"></span>
														</div>
													</div>
												</div>
											</div>

											<!-- ROW 2 -->
											<div class="form-row">
												<div class="col-md-1"></div>

												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label ">Effective
															Date :</label>
														<div class="col-sm-7 col-form-label">
															<span id="detailEffDate"></span>
														</div>
													</div>
												</div>

												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label ">End Date :</label>
														<div class="col-sm-7 col-form-label">
															<span id="detailExpDate"></span>
														</div>
													</div>
												</div>
											</div>

											<!-- ROW 3 -->
											<div class="form-row">
												<div class="col-md-1"></div>

												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label ">Account
															Locked :</label>
														<div class="col-sm-7 col-form-label">
															<span id="detailAccLocked"></span>
														</div>
													</div>
												</div>

												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label ">Force Change Password :</label>
														<div class="col-sm-7 col-form-label">
															<span id="detailForceChangePwd"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>

												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label ">Remark :</label>
														<div class="col-sm-7 col-form-label">
															<span id="detailRemark"></span>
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
										<h5 class="card-title pointer"
											onclick="page.showData('dataTableAuditLogDTL');">
											History&nbsp; <span id="dataTableAuditLogDTL-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="dataAuditLogDTL"
											style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>

														<th width="50px">No.</th>
														<th>Old Value</th>
														<th>New Value</th>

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
					<button type="button" class="close" data-dismiss="modal"
						aria-label="Close">
						<span aria-hidden="true">&times;</span>
					</button>
				</div>

				<div class="modal-body">
					<form role="form" autocomplete="off" onsubmit="return false;"
						action="return false;">

						<!-- ROW 1 -->
						<div class="form-row">

							<div class="col-md-12">
								<div class="position-relative row form-group">
									<label class="col-sm-12 col-form-label "> User Id <i
										class="fas fa-asterisk"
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
									<label class="col-sm-12 col-form-label "> User Name <i
										class="fas fa-asterisk"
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
									<label class="col-sm-12 col-form-label "> Password <i
										class="fas fa-asterisk"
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
									<label class="col-sm-12 col-form-label "> Account
										Locked <i class="fas fa-asterisk"
										style="color: red; font-size: 10px; vertical-align: top;"></i>
										:
									</label>
									<div class="col-sm-12 col-form-label">
										<select class="form-control form-control-sm" id="acc_locked"
											style="width: 128px !important;">
											<option value="">-- Select --</option>
											<option value="Y">Yes</option>
											<option value="N">No</option>
										</select>
									</div>
								</div>
							</div>
							<div class="col-md-12">
								<div class="position-relative row form-group">
									<label class="col-sm-12 col-form-label "> Force Change Password <i class="fas fa-asterisk"
										style="color: red; font-size: 10px; vertical-align: top;"></i>
										:
									</label>
									<div class="col-sm-12 col-form-label">
										<select class="form-control form-control-sm" id="force_change_pwd"
											style="width: 128px !important;">
											<option value="">-- Select --</option>
											<option value="Y">Yes</option>
											<option value="N">No</option>
										</select>
									</div>
								</div>
							</div>

							<div class="col-md-12">
								<div class="position-relative row form-group">
									<label class="col-sm-12 col-form-label"> Effective Date
										<i class="fas fa-asterisk"
										style="color: red; font-size: 10px; vertical-align: top;"></i>
										:
									</label>

									<div class="col-sm-12 col-form-label">
										<div class="input-group date" id="effective_date_picker"
											name="effective_date_picker" data-target-input="nearest">

											<input type="text"
												class="form-control flex-fill form-control-sm datetimepicker"
												id="effective_date" name="effective_date"
												data-target="#effective_date_picker" autocomplete="off" />

											<div class="input-group-append"
												data-target="#effective_date_picker"
												data-toggle="datetimepicker">
												<div class="input-group-text">
													<i class="fa fa-calendar"></i>
												</div>
											</div>

										</div>
									</div>
								</div>
							</div>
							<div class="col-md-12">
								<div class="position-relative row form-group">
									<label class="col-sm-12 col-form-label"> End Date <i
										class="fas fa-asterisk"
										style="color: red; font-size: 10px; vertical-align: top;"></i>
										:
									</label>

									<div class="col-sm-12 col-form-label">
										<div class="input-group date" id="expire_date_picker"
											name="expire_date_picker" data-target-input="nearest">

											<input type="text"
												class="form-control flex-fill form-control-sm datetimepicker"
												id="expire_date" name="expire_date"
												data-target="#expire_date_picker" autocomplete="off" />

											<div class="input-group-append"
												data-target="#expire_date_picker"
												data-toggle="datetimepicker">
												<div class="input-group-text">
													<i class="fa fa-calendar"></i>
												</div>
											</div>

										</div>
									</div>
								</div>
							</div>





							<div class="col-md-12">
								<div class="position-relative row form-group">
									<label class="col-sm-12 col-form-label ">Remark :</label>
									<div class="col-sm-12 col-form-label">
										<textarea class="form-control form-control-sm" id="remark"
											rows="3"></textarea>
									</div>
								</div>
							</div>
						</div>

					</form>
				</div>


				<div class="modal-footer">
					<button type="button" class="btn btn-secondary"
						data-dismiss="modal">Close</button>
					<button type="button" class="btn btn-success btn-add" id="btn_save"
						onclick="page.submit();">Save</button>
					<!--  -->
				</div>

			</div>
		</div>
	</div>

	<div class="modal fade" id="modal-delete" tabindex="-1"
		aria-hidden="true">
		<div class="modal-dialog modal-delete">
			<div class="modal-content">

				<div class="modal-header">
					<h5 class="modal-title" id="modal_delete_title">Confirm Delete</h5>
					<button type="button" class="close" data-dismiss="modal"
						aria-label="Close">
						<span aria-hidden="true">&times;</span>
				</div>

				<div class="modal-body">
					<div class="card-body">
						<span> Do you want remove &nbsp;"</span> <span
							id="modal_delete_data"></span> <span>" records</span>
					</div>
				</div>


				<div class="modal-footer">
					<button type="button" class="btn btn-secondary"
						data-dismiss="modal">Close</button>
					<button type="button" class="btn btn-success btn-add" id="btn_save"
						onclick="page.confirmRemove();">Delete</button>

				</div>

			</div>
		</div>
	</div>

	<jsp:include page="layout/loading.jsp" />

</body>
</html>