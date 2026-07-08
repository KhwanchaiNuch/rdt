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
<title>RDT | Credit Account</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/creditaccount/md.js"></script>
<script src="../../resources/scripts/creditaccount/management.js"></script>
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
												onclick="window.history.go(-1); return false;"><h4>Credit
													Account</h4>
												<div class="page-title-subheading">Data Model
													Management / Credit Account</div></a>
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
												<label class="mx-2">Account Id : </label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_account_id">
												</div>
												<label class="mx-2">Entity Id :</label>
												<div class="form-group width-10">
													<input type="text"
														class="form-control flex-fill form-control-sm"
														id="search_entity_id">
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
												id="btn_add" onclick="management.add();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fa fa-plus fa-w-20"></i></span> Add Credit Account 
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
												<th width="40px">    <input type="checkbox" id="selectAllDelete" onchange="management.selectAllDelete(this)"> Action</th>
												<th width="100px">Data Date</th>
												<th>Account ID</th>
												<th>Entity Id</th>
												<th width="100px">Effective Date</th>
												<th>Currency</th>
												<th width="150px">Contract Amount In Original Currency</th>
												<th>Counterparty Name</th>
												<th width="100px">Dept Code</th>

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
											<div class="data-title" id="data-title">Account  ID
												:</div>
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
											<%-- -------------------------------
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
        									------------------------------- --%>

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
												<label class="col-form-label">Create Date : &nbsp;</label>
												<span id="txt_cre_dte_tme"></span>
											</div>

											<div class="row width-20">
												<label class="col-form-label">Update Date : &nbsp;</label>
												<span id="txt_upd_dte_tme"></span>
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
											Credit Account <span id="section1-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section1" style="display: '';">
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
															class="col-sm-5 col-form-label textRight">Account
															ID</i> :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_account_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Entity
															ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_entity_id"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Original
															Contract Number : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_original_contract_number"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Original
															Account Number</i> :
														</label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_original_account_number"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Branch
															Number : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_branch_number"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Contract
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_contract_date"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Effective
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_effective_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Maturity
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_maturity_date"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Loan
															And Contingent Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_loan_and_contingent_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Original
															Loan And Contingent Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_original_loan_and_contingent_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Share
															Lending Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_share_lending_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Share
															Lending Total Contract Amount In Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_share_lending_total_contract_amount_in_baht"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Account
															Term Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_account_term_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Currency
															: </label>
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
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Credit
															Line Assignment Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_line_assignment_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Contract
															Amount In Original Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_contract_amount_in_original_currency"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Number
															Of Principal Payment: </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_number_of_principal_payment"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Principal
															Payment Frequency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_principal_payment_frequency"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Principal
															Payment Frequency Unit : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_principal_payment_frequency_unit"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Number
															Of Interest Payment : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_number_of_interest_payment"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Interest
															Payment Frequency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_interest_payment_frequency"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Interest
															Payment Frequency Unit : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_interest_payment_frequency_unit"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Payment
															Frequency Condition : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_payment_frequency_condition"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Interbank 
															Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_interbank_flag"></span>
														</div>
													</div>																							
												</div>
											</div>
											
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Been
															Extended Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_been_extended_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-10">
													<div class="form-row" id="viewLKFieldsConfig">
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
											onclick="page.showData('section2');">
											Credit Account Detail <span id="section2-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section2" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Data
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Credit
															Line Id : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_credit_line_id"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Account
															Open Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_account_open_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Notional
															Contingent Amount in Original Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_notional_contingent_amount_in_original_currency"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Notional
															Contingent Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_notional_contingent_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">First
															Payment Amount in Original Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_first_payment_amount_in_original_currency"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Account
															Purpose : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_account_purpose"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Lending
															Business Type : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_lending_business_type"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Revolving
															Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_revolving_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Digital
															Loan Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_digital_loan_flag"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Bridge
															Loan Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_bridge_loan_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Refinance
															Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_refinance_flag"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">

												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Employee
															Loan Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_employee_loan_flag"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Related
															Lending Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_related_lending_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Product
															Loan Type Under Regulate : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_product_loan_type_under_regulate"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Original
															Effective Interest Rate : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_original_effective_interest_rate"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Total
															Interest and Fee Rate : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_total_interest_and_fee_rate"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Factor
															for Consideration : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_account_detail_factor_for_consideration"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Country
															to Invest : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_country_to_invest"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Portfolio
															Id : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_portfolio_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Product
															Program Id : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_account_detail_product_program_id"></span>
														</div>
													</div>
												</div>

											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-10">
													<div class="form-row" id="viewLKFieldsConfigCACD">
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
											onclick="page.showData('section3');">
											Credit Card <span id="section3-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section3" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Data
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_card_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Credit
															Card Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_card_credit_card_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Parent's Account Id : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_card_parent_account_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Card
															Holder Counterparty Id : </label>
														<div class="col-sm-7 col-form-label">
															<span
																id="txt_credit_card_card_holder_counterparty_id"></span>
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
											onclick="page.showData('section4');">
											Mortgage Loan <span id="section4-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section4" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Data Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_mortgage_loan_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Order of Housing Loan Contracts : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_mortgage_loan_order_of_housing_loan_contracts"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">LTV Ratio : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_mortgage_loan_ltv_ratio"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Date of Sale and Purchase Agreement : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_mortgage_loan_date_of_sale_and_purchase_agreement"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Burden Free Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_mortgage_loan_burden_free_flag"></span>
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
											onclick="page.showData('section5');">
											Project Finance <span id="section5-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section5" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Data Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_project_finance_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Project Name : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_project_finance_project_name"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Project Country : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_project_finance_project_country"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Project Location : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_project_finance_project_location"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Estimated Project Value in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_project_finance_estimated_project_value_in_baht"></span>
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
											onclick="page.showData('section52');">
											FX Loan <span id="section52-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>

										<form id="section52" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Data Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">ACCD Scheme : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_accd_scheme"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Loan Put Option Exercise Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_loan_put_option_exercise_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Loan Put Option Amount in Original Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_loan_put_option_amount_in_original_currency"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Loan Call Option Exercise Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_loan_call_option_exercise_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Loan Call Option Amount in Original Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_loan_call_option_amount_in_original_currency"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Put Option Whole or Partial Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_put_option_whole_or_partial_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Call Option Whole or Partial Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_call_option_whole_or_partial_flag"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Number of Disbursement : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_number_of_disbursement"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">First Disbursement Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_first_disbursement_date"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">First Payment Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_first_payment_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Primary Counterparty Id : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_fx_loan_primary_counterparty_id"></span>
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
											Share Lending Member <span id="section6-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section6"
											style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th>Share Lender Counterparty Id</th>
														<th>Lead Manager Flag</th>
													</tr>
												</thead>
												<tbody id="dataTableShareLendingMember">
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
											Account x Account <span id="section7-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section7"
											style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th>Previous Account Id</th>
														<th>Account Relationship Type</th>
													</tr>
												</thead>
												<tbody id="dataTableAccountxAccount">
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
											Policy Adoption <span id="section8-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section8"
											style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th>Effective Date</th>
														<th>End Date</th>
														<th>Policy</th>
														<th>Other Policy Description</th>
													</tr>
												</thead>
												<tbody id="dataTablePolicyAdoption">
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
											onclick="page.showData('section9');">
											Grace Period <span id="section9-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section9"
											style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th>Effective Date</th>
														<th>End Date</th>
														<th>Grace Period Type</th>
														<th>Other Grace Period Type Description</th>
														<th>Interest Charge Flag</th>
													</tr>
												</thead>
												<tbody id="dataTableGracePeriod">
												</tbody>
											</table>
										</div>

									</div>
								</div>
							</div>
						</div>
						<!-- <div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
										<h5 class="card-title pointer"
											onclick="page.showData('section10');">
											INTEREST PLAN <span id="section10-icon"><i
												class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="section10" style="display: '';">
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th width="140px">Interest Rate Effective Date </th>
														<th width="140px">Interest Rate End Date </th>
														<th>Tier by Balance Threshold </th>
														<th>Reference Rate Id </th>
														<th>Interest Calculation </th>
														<th>Other Interest Calculation Descript </th>
														<th>Margin or Interest Rate </th>
														<th>Whole Amount Interest Calculation Flag </th>
														<th>Fixed Rate Quoted from Reference Rate Id </th>
														<th>Fixed Rate Quoted from Reference Rate Margin </th>
														<th>Flat rate Flag </th>	
														<th>Billing Interest Flag</th>

													</tr>
												</thead>
												<tbody id="dataTableInterestPlan">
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
	<jsp:include page="function/mdCreditaccount/edit.jsp" />
	<jsp:include page="function/mdCreditaccount/delete.jsp" />
	<jsp:include page="function/mdCreditaccount/editInterestPlan.jsp" />
	<jsp:include page="function/entityId/selectEntityId.jsp" />
	<jsp:include page="function/mdCreditLine/selectCreditLine2.jsp" />
	<jsp:include page="function/mdPortfolio/selectPortfolio.jsp" />
	<jsp:include page="function/mdProductProgram/selectProductProgram.jsp" />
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