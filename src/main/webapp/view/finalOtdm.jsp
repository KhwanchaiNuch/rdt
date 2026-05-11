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
<title>FINAL | Credit Movement Outstanding Monthly</title>


<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/otdm/finalOtdm.js"></script>
<script src="../../resources/scripts/ostdMonthly/management.js"></script>
<script src="../../resources/scripts/refreshData.js"></script>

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
		                                    <i class="fas fa-map-marker-alt">
		                                    </i>
		                                    
		                                </div>		                          
		                                <div><a href="/rdt/home" onclick="window.history.go(-1); return false;"><h4>Credit Data</h4> <div class="page-title-subheading">Credit Movement / Outstanding Monthly</div></a></div>                  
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
										<%-- <c:if test="${management}">
											<div class="col-lg-12">
												<form class="form-inline">
													<div
														class="position-relative form-group">
														<label class="mr-sm-2">Counterparty
															ID :</label> <input    type="email"
															class="form-control form-control-sm">
													</div>
													<div
														class="position-relative form-group">
														<label for="examplePassword22" class="mr-sm-2">Identification
															Type :</label> <input name="password" id="examplePassword22"
															type="password" class="form-control form-control-sm">
													</div>
													<div
														class="position-relative form-group">
														<label for="examplePassword22" class="mr-sm-2">Identification
															Type Country :</label> <input name="password" id="examplePassword22"
															type="password" class="form-control form-control-sm">
													</div>
													<div
														class="position-relative form-group">
														<label class="mr-sm-2">Counterparty
															Name :</label> <input   
															type="email" class="form-control form-control-sm">
													</div>
													<div
														class="position-relative form-group">
														<label class="mr-sm-2">Identifacation
															Number :</label> <input   
															type="email" class="form-control form-control-sm">
													</div>
											</div>
										</c:if> --%> 
										<c:if test="${!management}">
											<div class="col-lg-12">
												<form class="form-group form-inline form-inline-fill">
													<label class="mr-sm-2">Data Date <i class="fas fa-asterisk"></i> :</label>
														<div class="form-group">
															<div class="input-group date" id="datetimesearch_data_date" name="datetimesearch_data_date" data-target-input="nearest">
																<input type="text" class="form-control flex-fill form-control-sm" data-inputmask-alias="datetime" data-inputmask-inputformat="dd/mm/yyyy" id="search_data_date" name = "datetimesearch_data_date"/>
																<div class="input-group-append" data-target="#datetimesearch_data_date" data-toggle="datetimepicker">
																	<div class="input-group-text"><i class="fa fa-calendar"></i></div>
																</div>
															</div>
														</div>
														<label class="mx-2">Account ID :</label> 
															<div class="form-group width-10">
																<input type="text" class="form-control flex-fill form-control-sm" id="search_account_id">
															</div>
												 		<label class="mx-2">Account Status:</label>
															<div class="form-group width-15"> 
																<div class="col-sm-7 col-form-label">
																<select class="form-control flex-fill form-control-sm select2" style="width: 180px;"
																id="search_account_status">
																</select>
																</div>												
															</div>	 						
														<label class="mx-2">Validation Status :</label>
														<div class="form-group">
															<select class="form-control flex-fill form-control-sm select2"  id="search_validation_status">
																<option value="all">All</option>
																<option value="success">Success</option>
																<option value="fixing">Fixing</option>
																<option value="error">Error</option>
															</select>
														</div>
														<label class="mx-2">Dept Code :</label>
														<select class="form-control flex-fill form-control-sm select2"  id="search_dept_code" style="width: 80px;"></select>
														<!-- <select class="form-control flex-fill form-control-sm select2"  id="search_dept_code" style="max-width: 200px;"></select> -->
												</form>
											</div>	
										</c:if>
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
												<button type="button" class="btn btn-success" id="btn_refreshData" onclick="page.refreshData();">
													<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-fw fa-w-20"" aria-hidden="true" ></i></span> Refresh Data
												</button>								
 											<button type="button" class="btn btn-success btn-add" id="btn_addCreditMovementOstm" onclick="management.add();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-plus fa-w-20"></i></span> Add Outstanding Monthly
											</button>											
											<span id="actionTable">
												<a id="actionPrevious" onclick="page.nextPage('Previous');">Previous <i class="fas fa-angle-double-left"></i></a> 
												<span id="actionRemark">&nbsp;1000 shows at a time &nbsp;</span>
												<a id="actionNext" onclick="page.nextPage('Next');"><i class="fas fa-angle-double-right"></i> Next</a>
												<span>&nbsp;&nbsp;|&nbsp;</span>
											</span>																						
										</div>
									</div>							
									<table class="table table-bordered table-striped" id="table">
										<thead>
											<tr >
												<th width="10px">Action</th>
												<th width="50px">Data Date</th>
												<th width="30px">Account ID</th>
												<th width="60px">Currency</th>
												<th width="100px">Outstanding Amount<br>in Baht</th>	
												<th width="100px">Account Status</th>							
												<th width="200px">Counterparty Name</th>
												<th width="40px">Dept Code</th>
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
											<div class="data-title" id="data-title">Application ID : </div>
										</div>						
										<div class="page-title-actions">
											<button type="button" class="btn btn-warning" id="btn_editCreditMovementOstm" onclick="management.edit('edit')">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-edit fa-w-20"></i></span> Edit
											</button>
										</div>																			
									</div>
								</div>
							</div>
						</div>
						<div class="row common-header">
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
						<div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
								
										<h5 class="card-title pointer" onclick="page.showData('section1');">Outstanding Monthly <span id="section1-icon"><i class="fas fa-angle-up"></i></span></h5>
								
										<form id="section1" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Data Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_data_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
 													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Account ID : </label>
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
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Asset and Contingent Class : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_asset_and_contingent_class"></span>
														</div>
													</div>													
												</div>													
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Asset and Contingent Class Reason : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_asset_and_contingent_class_reason"></span>
														</div>
													</div>
												</div>											
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_currency"></span>
														</div>
													</div>													
												</div>													
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Outstanding Amount in Original Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_outstanding_amount_in_original_currency"></span>
														</div>
													</div>
												</div>												
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Outstanding Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_outstanding_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Credit Equivalent Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_equivalent_amount_in_baht"></span>
														</div>
													</div>										
												</div>												
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Accrued Fee Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_accrued_fee_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Accrued Interest Receivables in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_accrued_interest_receivables_in_baht"></span>
														</div>
													</div>
												</div>											
											</div>	
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Undue Interest Receivables in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_undue_interest_receivables_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Contractual Interest Receivables in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_contractual_interest_receivables_in_baht"></span>
														</div>
													</div>
												</div>											
											</div>	
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Current Effective interest Rate : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_current_effective_interest_rate"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Unearned Revenue in Original Currency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_unearned_revenue_in_original_currency"></span>
														</div>
													</div>
												</div>											
											</div>	
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Unearned Revenue in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_unearned_revenue_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Total Interest and Fee Rate : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_total_interest_and_fee_rate"></span>
														</div>
													</div>
												</div>											
											</div>	
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Suspended Interest Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_suspended_interest_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Days Past Due : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_days_past_due"></span>
														</div>
													</div>
												</div>											
											</div>	
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Account Status : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_account_status"></span>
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
														<label class="col-sm-5 col-form-label textRight">Unamortized Modification Gain/Loss Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_unamortized_modification_gain_loss_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Unamortized Loan Related Fee Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_unamortized_loan_related_fee_amount_in_baht"></span>
														</div>
													</div>												 
												</div> 
											</div>	
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Unamortized Loan Related Cost Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_unamortized_loan_related_cost_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label class="col-sm-5 col-form-label textRight">Below Market Rate Loan Adjusted Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_below_market_rate_loan_adjusted_amount_in_baht"></span>
														</div>
													</div>												 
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
												
<%-- 						<c:if test="${management}">
							<div class="row">
								<div class="col-lg-12">
									<div class="main-card mb-3 card">
										<div class="card-body">
											<h5 class="card-title">COUNTERPARTY X ID</h5>
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th>Identification Type</th>
														<th>Identification Type Country</th>
														<th>Identification Number</th>
														<th>Branch FI Code</th>
													</tr>
												</thead>
												<tbody id="dataTableCounterpartyXId">

												</tbody>
											</table>

										</div>
									</div>
								</div>
							</div> --%>
<!-- 							<div class="row">
								<div class="col-lg-12">
									<div class="main-card mb-3 card">
										<div class="card-body">
											<h5 class="card-title">BUSINESS LOAN PROFILE</h5>
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th>Main Factory Country</th>
														<th>Main Factory Location</th>
														<th>Labor</th>
														<th>Domistic Income In Baht</th>
														<th>Export Income In Baht</th>
														<th>Standardized Firm Size</th>
													</tr>
												</thead>
												<tbody id="dataTableBusinessLoanProfile">

												</tbody>
											</table>
										</div>
									</div>
								</div>
							</div> -->
<%-- 							<div class="row">
								<div class="col-lg-12">
									<div class="main-card mb-3 card">
										<div class="card-body">
											<h5 class="card-title">COUNTERPARTY ENTITY</h5>
											<table class="mb-0 table table-bordered">
												<thead>
													<tr>
														<th>Data Date</th>
														<th>Entity Id</th>

													</tr>
												</thead>
												<tbody id="dataTableCounterpartyEntity">


												</tbody>
												
											</table>
										</div>
									</div>
								</div>
							</div>

						</c:if> --%>
					</div>
				</div>
			</div>
		</div>
	</div>

	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/refreshData/refreshData.jsp" />
	<jsp:include page="function/validation/validation.jsp" />
	<jsp:include page="function/mdOstdMonthly/edit.jsp" />
	<jsp:include page="function/mdOstdMonthly/delete.jsp" />
	<jsp:include page="function/finalCreditAccount/selectCreditAccount.jsp" />
 
</body>
</html>