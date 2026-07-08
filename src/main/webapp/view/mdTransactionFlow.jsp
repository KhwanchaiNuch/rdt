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
<title>RDT | Transaction Flow</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/transactionFlow/md.js"></script>
<script src="../../resources/scripts/transactionFlow/management.js"></script>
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
												onclick="window.history.go(-1); return false;"><h4>Transaction
													Flow</h4>
												<div class="page-title-subheading">Data Model
													Management / Transaction Flow</div></a>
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
												<label class="mx-2">Transaction Id : </label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_transaction_id">
												</div>
												<label class="mx-2">Account Id :</label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_account_id">
												</div>
												<label class="mx-2">Movement Type :</label> <select
													class="form-control flex-fill form-control-sm select2"
													id="search_movement_type" style="max-width: 150px;"></select>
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
												id="btn_add" onclick="management.add();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-plus fa-w-20"></i></span> Add Transaction Flow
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
												<th>Transaction Id</th>
												<th>Account Id</th>
												<th width="200px">Movement Type</th>
												<th width="200px">Currency</th>
												<th width="150px">Transaction Amount in Original Currency</th>
												<th>Counterparty Name</th>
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
											<div class="data-title" id="data-title">Transaction Id Refer :</div>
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
						<div class="row" id="rowAccount ">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">

										<h5 class="card-title pointer"
											onclick="page.showData('section1');">
											Transaction Flow <span id="section1-icon"><i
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
														<label class="col-sm-5 col-form-label textRight">Transaction
															Id ID :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_transaction_id"></span>
														</div>
													</div>

												</div>


											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Account
															Id :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_account_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Movement
															Type :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_movement_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Transaction
															Purpose : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_transaction_purpose"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Other
															Transaction Purpose Description : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_other_transaction_purpose_description"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Installment
															Number : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_installment_number"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Currency :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_currency"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Transaction
															Amount in Original Currency
															:
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_transaction_amount_in_original_currency"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">From
															or To Transaction Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_from_or_to_transaction_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Beneficiary
															or Sender Name : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_beneficiary_or_sender_name"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Country
															of Beneficiary or Sender : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_country_of_beneficiary_or_sender"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Relationship
															with Beneficiary or Sender : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_relationship_with_beneficiary_or_sender"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Underlying
															Owner Name : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_underlying_owner_name"></span>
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
							<div class="col-lg-12" >
								<div class="main-card mb-3 card" >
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
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/mdTransactionFlow/edit.jsp" />
	<jsp:include page="function/mdTransactionFlow/delete.jsp" />
	<jsp:include page="function/mdTransactionFlow/editRelatedLoanorInvestment.jsp" />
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