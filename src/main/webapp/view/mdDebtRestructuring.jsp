<%@ page language="java" contentType="text/html; charset=utf-8"	pageEncoding="utf-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<%@ taglib uri="http://kwonnam.pe.kr/jsp/template-inheritance"	prefix="layout"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>RDT | Debt Restructuring</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script type="text/javascript" src="../../resources/js/jutil.js"></script>
<script type="text/javascript" src="../../resources/scripts/debtRestructuring/mdDebtRestructuring.js"></script>
<script type="text/javascript" src="../../resources/scripts/debtRestructuring/managementDebtRestructuring.js"></script>
</head>
<body ng-app="home" class="main" id="main" ng-controller="homeController">
<style>
.nowrap{white-space: nowrap;}
</style>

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
		                                <div><a href="" onclick="window.history.go(-1); return false;"><h4>Debt Restructuring</h4> <div class="page-title-subheading">Data Model Management / Debt Restructuring</div></a></div>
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
										<!-- INPUT SEARCH -->
										<div class="col-lg-12">
											<form class="form-group form-inline form-inline-fill">
												<label class="mr-sm-2">Data Date : </label>
														<div class="form-group">
															<div class="input-group date" id="datetimesearch_data_date" name="datetimesearch_data_date" data-target-input="nearest">
																<input type="text" class="form-control flex-fill form-control-sm" data-inputmask-alias="datetime" data-inputmask-inputformat="dd/mm/yyyy" id="search_data_date" name = "datetimesearch_data_date"/>
																<div class="input-group-append" data-target="#datetimesearch_data_date" data-toggle="datetimepicker">
																	<div class="input-group-text"><i class="fa fa-calendar"></i></div>
																</div>
															</div>
														</div>
												<label class="mx-2">Account ID : </label>
												<div class="form-group width-10">
													<input type="text" class="form-control flex-fill form-control-sm" id="search_account_id">
												</div>
												<label class="mx-2">Dept Code : </label>
												<select class="form-control flex-fill form-control-sm select2"  id="search_dept_code" style="width: 80px;"></select>

												<!-- END INPUT SEARCH -->
											</form>
										</div>
									</div>
									<div class="row">
										<div class="col-lg-12" style="text-align: center;">
											<button type="button" class="btn btn-success" id="btn_search" onclick="page.nextPage('search')">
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
											<button type="button" class="btn btn-success btn-add" id="btn_add" onclick = "management.addDebt('add')">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-plus fa-w-20"></i></span> Add Debt Restructuring
											</button>

											<button type="button" class="btn btn-success" id="btn_remove" onclick = "management.remove()">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-times fa-w-20"></i></span> Remove
											</button>

											<span id="txtSelectRowDelete"></span>

											<span id="actionTable">
												<a id="actionPrevious" onclick="page.nextPage('Previous');">Previous <i class="fas fa-angle-double-left"></i></a>
												<span id="actionRemark">&nbsp;1000 shows at a time &nbsp;</span>
												<a id="actionNext" onclick="page.nextPage('Next');"><i class="fas fa-angle-double-right"></i> Next</a>
												<span>&nbsp;&nbsp;|&nbsp;</span>
											</span>

										</div>
									</div>
									<table class="table table-bordered table-striped" id="table">
										<colgroup>
						                    <col span="1" style="width: 5%;">
						                    <col span="1" style="width: 15%;">
						                    <col span="1" style="width: 15%;">
						                    <col span="1" style="width: 15%;">
						                    <col span="1" style="width: 30%;">
						                    <col span="1" style="width: 5%;">
						                </colgroup>
										<thead>
											<tr>
												<th><input type="checkbox" id="selectAllRows" onclick="$('#table input[name=selectRow]').prop('checked', this.checked).trigger('change')" title="Select All"> Action</th>
												<th>Data Date</th>
												<th>Debt Restructuring Date</th>
												<th>Account Id</th>
												<th>Pre-DR Asset and Contingent Class</th>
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
					<div id="tableTail" ></div>
					<div id="detail" style="display:none">
						<div class="row" id="detailTitle">
							<div class="col-lg-12">
								<div class="app-page-title">
									<div class="page-title-wrapper">
										<div class="page-title-heading">
											<div class="page-title-icon">
												<i class="fa fa-database icon-gradient bg-ripe-malin"> </i>
											</div>
											<div class="data-title" id="data-title">Account ID : <span class="account_id"></span> </div>
										</div>


											<div class="page-title-actions">
												
												<button type="button" class="btn btn-warning" id="btn_edit" onclick="management.editDebt('edit');">
													<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-edit fa-w-20"></i></span> Edit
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
						<div class="row common-header" id="row-common-header">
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
						</div>

						<div class="row" id="rowJuristicCounterparty">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">

										<h5 class="card-title pointer" onclick="page.showData('section1');">Debt Restructuring<span id="section1-icon"><i class="fas fa-angle-up"></i></span></h5>

										<form id="section1" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Data Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Debt Restructuring Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_debt_restructuring_date"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Account ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_account_id"></span>
														</div>
													</div>
												</div>
										
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Pre-DR Asset and Contingent Class : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_pre_dr_asset_and_contingent_class"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Days Past Due : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_days_past_due"></span>
														</div>
													</div>
												</div>
											


											
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Post-DR Outstanding Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_post_dr_outstanding_amount_in_baht"></span>
														</div>
													</div>
												</div>
												</div>
												<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Post-DR Interest Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_post_dr_interest_amount_in_baht"><br></span>
														</div>
													</div>
												</div>
										


											
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Principal Hair Cut Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_principal_hair_cut_amount_in_baht"></span>
														</div>
													</div>
												</div>
													</div>
													<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Interest Hair Cut Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_interest_hair_cut_amount_in_baht"></span>
														</div>
													</div>
												</div>
											


											
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Conditional Principal Hair Cut in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_conditional_principal_hair_cut_amount_in_baht"></span>
														</div>
													</div>
												</div>
												</div>
													<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Conditional Interest Hair Cut Amount in Baht: </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_conditional_interest_hair_cut_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Modification Gain/Loss Amount in Baht: </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_modification_gain_loss_amount_in_baht"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">DR Policy Group : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_dr_policy_group"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">New Money Date: </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_new_money_date"></span>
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

											<h5 class="card-title pointer" onclick="page.showData('dataDebtMethod');">Debt Restructuring Method<span id="dataDebtMethod-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataDebtMethod" style="display: '';">
<%-- 											<table class="table table-bordered table-striped" id="table">
												<colgroup>
								                    <col span="1" style="width: 10%;">
								                    <col span="1" style="width: 10%;">
								                    <col span="1" style="width: 15%;">
								                    <col span="1" style="width: 15%;">
								                    <col span="1" style="width: 30%;">
								                </colgroup> --%>

												<table class="mb-0 table table-bordered table-striped" id="tableMethod">
													<thead>
														<tr>
															<th>Data Date</th>
															<th>Debt Restructuring Date</th>
															<th>Account ID</th>
															<th>DR Method</th>
															<th>Other DR Method Description</th>
														</tr>
													</thead>
													<tbody id="dataTableDebtRestructuringMethod"></tbody>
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
	<jsp:include page="function/mdDebtRestructuring/edit.jsp" />
	<jsp:include page="function/mdDebtRestructuring/editMethod.jsp" />
	<jsp:include page="function/mdDebtRestructuring/delete.jsp" />
	<jsp:include page="function/mdDebtRestructuring/selectCreditAccount.jsp" />
	<jsp:include page="layout/history.jsp" />	
<%-- 	<jsp:include page="function/mdJuristic/selectMainFactoryLocation.jsp" /> --%>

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