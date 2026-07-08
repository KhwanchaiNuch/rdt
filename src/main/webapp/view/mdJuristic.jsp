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
<title>RDT | Juristic Counterparty</title>

<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/jcp/mdJcp.js"></script>
<script src="../../resources/scripts/jcp/managementJcp.js"></script>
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
		                                <div><a href="" onclick="window.history.go(-1); return false;"><h4>Counterparty</h4> <div class="page-title-subheading">Data Model Management / Counterparty</div></a></div>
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
												<label class="mr-sm-2">Data Date : </label>
														<div class="form-group">
															<div class="input-group date" id="datetimesearch_data_date" name="datetimesearch_data_date" data-target-input="nearest">
																<input type="text" class="form-control flex-fill form-control-sm" data-inputmask-alias="datetime" data-inputmask-inputformat="dd/mm/yyyy" id="search_data_date" name = "datetimesearch_data_date"/>
																<div class="input-group-append" data-target="#datetimesearch_data_date" data-toggle="datetimepicker">
																	<div class="input-group-text"><i class="fa fa-calendar"></i></div>
																</div>
															</div>
														</div>
												<label class="mx-2">Counterparty ID : </label>
												<div class="form-group width-10">
													<input type="text" class="form-control flex-fill form-control-sm" id="search_counterparty_id">
												</div>
												<label class="mx-2">Counterparty Type :</label>
												<div class="form-group width-10">
													<select class="form-control flex-fill form-control-sm select2"  id="search_counterparty_type" style="max-width: 135px;"></select>											
													
												</div>
												<label class="mx-2">Counterparty Name :</label>
												<div class="form-group width-10">
													<input type="text" class="form-control flex-fill form-control-sm" id="search_customer_name">
												</div>
												
												<label class="mx-2">Dept Code :</label>
												<select class="form-control flex-fill form-control-sm select2"  id="search_dept_code" style="max-width: 100px;"></select>											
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
											<button type="button" class="btn btn-success btn-add" id="btn_addJuristic" onclick="management.addJuristic('Juristic');">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-plus fa-w-20"></i></span> Add Juristic
											</button>
										
											<button type="button" class="btn btn-success btn-add" id="btn_addOrdinary" onclick="management.addJuristic('Ordinary');">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-plus fa-w-20"></i></span> Add Ordinary
											</button>
											
											<button type="button" class="btn btn-success" onclick="management.removeJuristic();">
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
										<thead>
											<tr>
												<th width="20px"><input type="checkbox" id="selectAllRows" onclick="$('#table input[name=selectRow]').prop('checked', this.checked).trigger('change')" title="Select All"> Action</th>
												<th width="40px">Data Date</th>
												<th width="240px">Counterparty Name</th>
												<th width="20px">Counterparty ID</th>
												<th width="140px">Counterparty Type</th>
												<th width="120px">Registered Country Code</th>
												<th width="120px">Adjust Flag</th>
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
											<div class="data-title" id="data-title">Counterparty ID : </div>
										</div>
								
									
											<div class="page-title-actions">
												<button type="button" class="btn btn-warning" onclick="management.editJuristic('edit')" id="btn_editJuristic">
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
						<div class="row" id="rowJuristicCounterparty">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
								
										<h5 class="card-title pointer" onclick="page.showData('section1');">JURISTIC COUNTERPARTY <span id="section1-icon"><i class="fas fa-angle-up"></i></span></h5>
								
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
															class="col-sm-5 col-form-label textRight">Counterparty
															ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_counterparty_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Counterparty
															Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_counterparty_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Title
															Thai : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_title_thai"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Registered
															Business Name Thai : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_registered_business_name_thai"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Title English : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_title_english"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Registered Business Name English : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_registered_business_name_english"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Registered Country Code : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_registered_country"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Nationality Of Headquarter : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_nationality_of_headquarter"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Juristic
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_juristic_date"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Primary
															Business Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_primary_business_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">BOI
															Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_boi_flag"></span>
															<!-- <input type="text" class="form-control form-control-sm" disabled> -->
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Adjust Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="txt_adjust_flag"></span>
														</div>
													</div>
												</div>
											</div>
										</form>
									</div>
								</div>
							</div>
						</div>
						<div class="row" id="rowOrdinaryCounterparty">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
								
										<h5 class="card-title pointer" onclick="page.showData('dataOrdinaryCounterparty');">ORDINARY COUNTERPARTY <span id="dataOrdinaryCounterparty-icon"><i class="fas fa-angle-up"></i></span></h5>
								
										<form id="dataOrdinaryCounterparty" style="display: '';">
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Data
															Date : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_data_date"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Counterparty
															ID : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_counterparty_id"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Counterparty
															Type : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_counterparty_type"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Title
															Thai : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_title_thai"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">First Name Thai : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_first_name_thai"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Middle Name Thai : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_middle_name_thai"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Last Name Thai : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_last_name_thai"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Title English : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_title_english"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">First Name English : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_first_name_english"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Middle Name English : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_middle_name_english"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Last Name English : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_last_name_english"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Country Of Residence : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_country_of_residence"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Nationality : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_nationality"></span>
														</div>
													</div>
												</div>
											</div>
											<div class="form-row">
												<div class="col-md-1"></div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Birthdate : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_birthdate"></span>
														</div>
													</div>
												</div>
												<div class="col-md-5">
													<div class="position-relative row form-group">
														<label for="exampleEmail"
															class="col-sm-5 col-form-label textRight">Adjust Flag : </label>
														<div class="col-sm-7 col-form-label">
															<span id="ordinary_txt_adjust_flag"></span>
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
											<h5 class="card-title pointer" onclick="page.showData('dataCounterpartyXId');">COUNTERPARTY X ID <span id="dataCounterpartyXId-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataCounterpartyXId" style="display: '';">
												<table class="mb-0 table table-bordered">
													<thead>
														<tr>
															<th>Data Date</th>
															<th>Identification Type</th>
															<th>Identification Type Country</th>
															<th width="25%">Identification Number</th>
															<th>Branch FI Code</th>
															<th>Adjust Flag</th>
															<th width="100px">Dept Code</th>
														</tr>
													</thead>
													<tbody id="dataTableCounterpartyXId">
	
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
									
											<h5 class="card-title pointer" onclick="page.showData('dataPersonalLoanProfile');">PERSONAL LOAN PROFILE <span id="dataRelationshipToReporter-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataPersonalLoanProfile" style="display: '';">
												<table class="mb-0 table table-bordered" >
													<thead>
														<tr>
															<th>Data Date</th>
															<th>Employment Status</th>
															<th>Employment Characteristic</th>
															<th>Occupation</th>
															<th>Original Occupation</th>
															<th>Income In Baht</th>
															<th>Other Debt Burden In Baht</i></th>
															<th>Contact Location</i></th>
															<th width="100px">Dept Code</th>
	
														</tr>
													</thead>
													<tbody id="dataTablePersonalLoanProfile"></tbody>											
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
										
											<h5 class="card-title pointer" onclick="page.showData('dataBusinessLoanProfile');">BUSINESS LOAN PROFILE <span id="dataBusinessLoanProfile-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataBusinessLoanProfile" style="display: '';">
												<table class="mb-0 table table-bordered">
													<thead>
														<tr>
															<th>Data Date</th>
															<th>Main Factory Country</th>
															<th>Main Factory Location</th>
															<th>Labor</th>
															<th>Domestic Income In Baht</th>
															<th>Export Income In Baht</th>
															<th>Standardized Firm Size</th>
															<th width="100px">Dept Code</th>
														</tr>
													</thead>
													<tbody id="dataTableBusinessLoanProfile">
	
													</tbody>
												</table>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div class="row" id="rowRelationshipToReporter">
								<div class="col-lg-12">
									<div class="main-card mb-3 card">
										<div class="card-body">
									
											<h5 class="card-title pointer" onclick="page.showData('dataRelationshipToReporter');">RELATIONSHIP TO REPORTER <span id="dataRelationshipToReporter-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataRelationshipToReporter" style="display: '';">
												<table class="mb-0 table table-bordered">
													<thead>
														<tr>
															<th>Data Date</th>
															<th>Relationship To Reporter Type</th>
															<th width="100px">Dept Code</th>
	
														</tr>
													</thead>
													<tbody id="dataTableRelationshipToReporter"></tbody>											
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
									
											<h5 class="card-title pointer" onclick="page.showData('dataCounterpartyEntity');">COUNTERPARTY ENTITY <span id="dataCounterpartyEntity-icon"><i class="fas fa-angle-up"></i></span></h5>
											<div class="form-row" id="dataCounterpartyEntity" style="display: '';">
												<table class="mb-0 table table-bordered">
													<thead>
														<tr>
															<th>Data Date</th>
															<th>Entity Id</th>
															<th width="100px">Dept Code</th>
														</tr>
													</thead>
													<tbody id="dataTableCounterpartyEntity"></tbody>											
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
	<jsp:include page="function/mdJuristic/edit.jsp" />
	<jsp:include page="function/mdJuristic/delete.jsp" />
	<jsp:include page="function/mdJuristic/delete2.jsp" />
	<jsp:include page="function/mdJuristic/selectMainFactoryLocation.jsp" />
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