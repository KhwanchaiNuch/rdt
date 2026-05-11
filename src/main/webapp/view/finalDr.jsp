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
<title>FINAL | Debt Restructuring</title>


<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/dr/finalDr.js"></script>
<script src="../../resources/scripts/refreshData.js"></script>
<script src="../../resources/scripts/debtRestructuring/managementDebtRestructuring.js"></script>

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
		                                	<div><a href="/rdt/home" onclick="window.history.go(-1); return false;"><h4>Credit Data</h4> <div class="page-title-subheading">Credit Account / Debt Restructuring</div></a></div>		                            			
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
													<label class="mx-2">Debt Restructuring Date :</label> 
														<div class="form-group">
															<div class="input-group date" id="datetimesearch_debt_restructuring_date" name="datetimesearch_debt_restructuring_date" data-target-input="nearest">
																<input type="text" class="form-control flex-fill form-control-sm" data-inputmask-alias="datetime" data-inputmask-inputformat="dd/mm/yyyy" id="search_debt_restructuring_date" name = "datetimesearch_debt_restructuring_date"/>
																<div class="input-group-append" data-target="#datetimesearch_debt_restructuring_date" data-toggle="datetimepicker">
																	<div class="input-group-text"><i class="fa fa-calendar"></i></div>
																</div>
															</div>
														</div>								
														<label class="mx-2">Account ID :</label> 
															<div class="form-group width-10">
																<input type="text" class="form-control flex-fill form-control-sm" id="search_account_id">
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
 											<button type="button" class="btn btn-success btn-add" id="btn_addDebtRestructuring" onclick="management.addDebt('add');">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-plus fa-w-20"></i></span> Add Debt Restructuring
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
												<th width="20px">Action</th>
												<th width="50px">Data Date</th>
												<th width="50px">Debt Restructuring Date</th>
												<th width="100px">Account ID</th>
												<th width="100px">Post-DR Principal Outstanding Amount in Baht</th>												
												<th width="100px">Post-DR interest Outstanding Amount in Baht</th>
												<th width="200px">Counterparty Name</th>
												<th width="50px">Dept Code</th>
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
											<button type="button" class="btn btn-warning" id="btn_editDebtRestructuring" onclick="management.editDebt('edit')">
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
								
										<h5 class="card-title pointer" onclick="page.showData('section1');">Debt Restructuring <span id="section1-icon"><i class="fas fa-angle-up"></i></span></h5>
								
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
															class="col-sm-5 col-form-label textRight">Debt Restructuring Date : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Post-DR Outstanding Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_post_dr_outstanding_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Post-DR Interest Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_post_dr_interest_amount_in_baht"></span>
														</div>
													</div>
												</div>												
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Days Past Due : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_days_past_due"></span>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Interest Hair Cut Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_interest_hair_cut_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Conditional Principal Hair Cut Amount in Baht : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Conditional Interest Hair Cut Amount in Baht : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_conditional_interest_hair_cut_amount_in_baht"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Modification Gain/Loss Amount in Baht : </label>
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
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">DR Policy Group : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_dr_policy_group"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail" class="col-sm-5 col-form-label textRight">New Money Date : </label>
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
 	<jsp:include page="function/mdDebtRestructuring/edit.jsp" />
	<jsp:include page="function/mdDebtRestructuring/delete.jsp" /> 
	<jsp:include page="function/mdDebtRestructuring/selectCreditAccount.jsp" />	
</body>
</html>