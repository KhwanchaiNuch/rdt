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
<title>RDT | Expected Credit Loss Detail</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/ExpectedCreditLossDetail/md.js"></script>
<script src="../../resources/scripts/ExpectedCreditLossDetail/management.js"></script>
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
												onclick="window.history.go(-1); return false;"><h4>Expected Credit Loss Details</h4>
												<div class="page-title-subheading">Data Model
													Management / Expected Credit Loss Detail</div></a>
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
												<label class="mr-sm-2">Data Date  : </label>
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
												<label class="mx-2">Account Id :</label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_account_id">
												</div>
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
											<button type="button" class="btn btn-success btn-add"
												id="btn_add" onclick="management.add('add');">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-plus fa-w-20"></i></span> Add Expected Credit Loss Details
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
												<th width="200px">Account ID</th>
												<th>Probability of Default (PD)</th>
												<th>Loss Given Default (LGD)</th>
												<th>Drawn Expected CreditLoss (Drawn ECL) in Baht</th>
												<th>Drawn Exposure at Default (Drawn EAD) in Baht</th>
												<th>Drawn Provision for Loan Loss Amount in Baht</th>
												<th>Dept code</th>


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
											<div class="data-title" id="data-title">Account ID :</div>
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
												<label class="col-form-label">System ID : &nbsp;</label> <span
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
											Expected Credit Loss Details <span id="section1-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section1" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Data
															Date :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">

													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Account ID
														  :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_account_id"></span>
														</div>
													</div>

												</div>


											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Probability of Default (PD) :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_probability_of_default"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Loss Given Default (LGD) :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_loss_given_default"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Drawn Exposure at Default (Drawn EAD) in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<br><span id="txt_drawn_exposure_at_default_drawn_ead_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Drawn Expected Credit Loss (Drawn ECL) in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<br><span id="txt_drawn_expected_credit_loss_drawn_ecl_in_baht"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Drawn Provision for Loan Loss Amount in Baht :
														</label>
														<div class="col-sm-7 col-form-label">
															<br><span id="txt_drawn_provision_for_loan_loss_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Undrawn Exposure at Default (Undrawn EAD) in Baht :
														</label>
														<div class="col-sm-7 col-form-label">
															<br><span id="txt_undrawn_exposure_at_default_undrawn_ead_in_baht"></span>
														</div>
													</div>												
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Undrawn Expected Credit Loss (Undrawn ECL) in Baht :
														</label>
														<div class="col-sm-7 col-form-label">
															<br><span id="txt_undrawn_expected_credit_loss_undrawn_ecl_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Undrawn Provision for Loan Loss Amount in Baht :
														</label>
														<div class="col-sm-7 col-form-label">
															<br><span id="txt_undrawn_provision_for_loan_loss_amount_in_baht"></span>
														</div>
													</div>												
												</div>
											</div>											
										</form>
									</div>
								</div>
							</div>
						</div>

<!-- 						<div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
										<h5 class="card-title pointer"
											onclick="page.showData('section6');">
											Related Loan or Investment <span id="section6-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section6" style="display: '';">
											<table class="mb-0 table table-bordered" >
												<thead>
													<tr>
														<th width="140px">Data Date </th>
														<th>Investment Type</th>
														<th>Financial Market Instrument Type</th>
														<th>Term Range</th>
														<th>Interest Rate Type</th>
														<th>Interest Rate</th>
														<th>Interest Rate Margin</th>
														<th width="140px">First Installment Date</th>
														<th width="140px">First Disbursement Date</th>
														<th width="140px">Maturity Date</th>
														<th>Loan Declaration Type</th>
														<th>Repayment Due Indicator</th>
													</tr>
												</thead>
												<tbody id="dataTableRelatedLoanorInvestment">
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
											onclick="page.showData('section7');">
											BOT Reference Document <span id="section7-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section7" style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th width="140px">Data Date </th>
														<th>BOT Document Type </th>
														<th>BOT Document Number </th>
														<th width="140px">BOT Document Date </th>
													</tr>
												</thead>
												<tbody id="dataTableBOTReferenceDocument">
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
											onclick="page.showData('section8');">
											Related Deposit Account <span id="section8-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section8" style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th width="140px">Data Date </th>
														<th>Deposit FI Code</th>
														<th>Deposit Account Number </th>
													</tr>
												</thead>
												<tbody id="dataTableRelatedDepositAccount">
												</tbody>
											</table>
										</div>

									</div>
								</div>
							</div>
						</div> -->
						
					</div>
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/mdExpectedCreditLossDetail/edit.jsp" />
	<jsp:include page="function/mdExpectedCreditLossDetail/delete.jsp" /> 
	<jsp:include page="function/finalCreditAccount/selectCreditAccount.jsp" /> 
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