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
<title>FINAL | Credit Account</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/cac/finalCac.js"></script>
<script src="../../resources/scripts/refreshData.js"></script>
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
		                                    <i class="fas fa-map-marker-alt">
		                                    </i>
		                                    
		                                </div>		                          
		                                <div><a href="/rdt/home" onclick="window.history.go(-1); return false;"><h4>Credit Data</h4> <div class="page-title-subheading">Credit Account / Credit Account</div></a></div> 	                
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
														<label class="mx-2">Entity ID :</label>
															<div class="form-group width-10">
																	<input type="text" class="form-control flex-fill form-control-sm" id="search_entity_id">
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
														<div class="form-group">
														<select class="form-control flex-fill form-control-sm select2"  id="search_dept_code" style="width: 80px;"></select>
													    </div> 														
														<label class="mx-2">Frequency :</label>
														<div class="form-group">
															<select class="form-control flex-fill form-control-sm select2"  id="search_Frequency" >
																<option value="D">Daily</option>
																<option value="M">Monthly</option> 
															</select>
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
										<div class="col-lg-12">																			
											<button type="button" class="btn btn-success" id="btn_refreshData" onclick="page.refreshData();">
												<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-fw fa-w-20"" aria-hidden="true" ></i></span> Refresh Data
											</button>
 											<button type="button" class="btn btn-success btn-add" id="btn_add" onclick="management.add();">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-plus fa-w-20"></i></span> Add Credit Account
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
												<!-- <th width="20px" style="text-align: center;">Action</th> -->
												<th width="20px">Action</th>
												<th width="40px">Data Date</th>
												<th width="80px">Account ID</th>
												<th width="40px">Effective Date</th>												
												<th width="30px">Currency</th>
												<th width="100px">Contract Amount in Original Currency</th>
												<th width="200px">Counterparty Name</th>
												<th width="20px">Dept Code</th>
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
											<div class="data-title" id="data-title">Account ID : </div>
										</div>						
										<div class="page-title-actions">
											<button type="button" class="btn btn-warning" id="btn_editCreditAccount" onclick="management.edit('edit')">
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
								
										<h5 class="card-title pointer" onclick="page.showData('section1');">Credit Account <span id="section1-icon"><i class="fas fa-angle-up"></i></span></h5>
								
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Entity ID : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Original Contract Number : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_original_contract_number"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Original Account Number : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Branch Number : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_branch_number"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Contract Date : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Effective Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_effective_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Maturity Date : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Loan and Contingent Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_loan_and_contingent_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Original Loan and Contingent Type : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Share Lending Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_share_lending_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Share Lending Total Contract Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_share_lending_total_contract_amount_in_baht"></span>
														</div>
													</div>
												</div>												
											</div>											
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Account Term Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_account_term_type"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Currency : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Credit Line Assignment Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_credit_line_assignment_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Contract Amount in Original Currency : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Number of Principal Payment : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_number_of_principal_payment"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Principal Payment Frequency : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Principal Payment Frequency Unit : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_principal_payment_frequency_unit"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Number of Interest Payment : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Interest Payment Frequency : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_interest_payment_frequency"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Interest Payment Frequency Unit : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Payment Frequency Condition : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_payment_frequency_condition"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Interbank Flag : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Been Extended Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_been_extended_flag"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">			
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
	<jsp:include page="function/mdCreditaccount/edit.jsp" />
	<jsp:include page="function/mdCreditaccount/delete.jsp" />
	<jsp:include page="function/validation/validation.jsp" />		
 	<jsp:include page="function/mdCreditaccount/editInterestPlan.jsp" />	
	<jsp:include page="function/entityId/selectEntityId.jsp" />
	<jsp:include page="function/mdCreditLine/selectCreditLine2.jsp" />
	<jsp:include page="function/mdPortfolio/selectPortfolio.jsp" />
	<jsp:include page="function/mdProductProgram/selectProductProgram.jsp" />

</body>
</html>