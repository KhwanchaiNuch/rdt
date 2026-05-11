<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Application</h5>
				<button type="button" class="close" data-dismiss="modal"
					aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Application</h5>
								<form role="form" autocomplete="off" onsubmit="return false;" action="return false;">

									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Data Date<i
													class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate"
														data-target-input="nearest" onchange="management.getListApplication()">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate" id="data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Application Id
													ID<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="application_id">
												</div>
											</div>
										</div>
										
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Currency<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label form-group-currency">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="currency">
													</select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Application Date<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationapplicationdate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationapplicationdate" id="application_date"
															name="application_date" />
														<div class="input-group-append"
															data-target="#reservationapplicationdate"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
										
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Branch Number<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="branch_number">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Application Amount In Original Currency<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="application_amount_in_original_currency">
												</div>
											</div>
										</div>
									</div>
									
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Online Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group-online_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="online_flag">

													</select>
												</div>
											</div>
										</div>
										<div class="col-md-5" id="row_dept_code">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Dept Code<i class="fas fa-asterisk"></i> 
													: </label>
												<div class="col-sm-7 col-form-label  form-group-dept_code">
													<select class="form-control select2  form-control-sm"
														id="dept_code" style="min-width: 100px;"></select>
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
								<h5 class="card-title" style="text-align: center;">Application Customer</h5>
								<form role="form" autocomplete="off" onsubmit="return false;" action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Customer Identification Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group-customer_identification_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="customer_identification_type">

													</select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Customer Identification Type Country<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group-customer_identification_type_country">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="customer_identification_type_country">

													</select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Customer Identification Number<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="customer_identification_number">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Counterparty Name : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="counterparty_name">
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
								<h5 class="card-title" style="text-align: center;">Application Purpose</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddApplicationPurpose"
											onclick="management.addApplicationPurpose()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteApplicationPurpose"
											onclick="management.deleteApplicationPurpose()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12">


										<table class="mb-0 table table-bordered">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Application Purpose <i class="fas fa-asterisk"></i></th>
													
												</tr>
											</thead>
											<tbody id="dataTableEditApplicationPurpose">

											</tbody>

											<tfoot id="dataTableAddApplicationPurpose" style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmApplicationPurpose()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelApplicationPurpose()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date" id="reservationdateApplicationPurpose"
																name="reservationdateApplicationPurpose" data-target-input="nearest" 
																onchange="management.getListApplicationPurpose($('#ApplicationPurpose_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm" data-target="#reservationdateApplicationPurpose"
																	id="ApplicationPurpose_data_date" name="ApplicationPurpose_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateApplicationPurpose"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group_ApplicationPurpose_application_purpose">
															<select id="ApplicationPurpose_application_purpose"
																name="ApplicationPurpose_identification_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													
												</tr>

											</tfoot>

										</table>

									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="row" >
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Application Lending Busines</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddApplicationLendingBusiness"
											onclick="management.addApplicationLendingBusiness()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteApplicationLendingBusiness"
											onclick="management.deleteApplicationLendingBusiness()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12">
										<table class="mb-0 table table-bordered" id="tableAddDataApplicationLendingBusiness" style="table-layout: fixed;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Lending Business Type <i class="fas fa-asterisk"></i></th>
												
												</tr>
											</thead>
											<tbody id="dataTableEditApplicationLendingBusiness">

											</tbody>
											<tfoot id="dataTableAddApplicationLendingBusiness"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmApplicationLendingBusiness()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelApplicationLendingBusiness()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateApplicationLendingBusiness"
																name="reservationdateApplicationLendingBusiness"
																data-target-input="nearest"
																onchange="management.getListApplicationLendingBusiness($('#ApplicationLendingBusiness_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateApplicationLendingBusiness"
																	id="ApplicationLendingBusiness_data_date"
																	name="ApplicationLendingBusiness_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateApplicationLendingBusiness"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group-ApplicationLendingBusiness_lending_business_type">
															<select id="ApplicationLendingBusiness_lending_business_type"
																name="ApplicationLendingBusiness_lending_business_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
												
									
												</tr>

											</tfoot>
										</table>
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
								<h5 class="card-title" style="text-align: center;">Application Loan Type</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddApplicationLoanType"
											onclick="management.addApplicationLoanType()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteApplicationLoanType"
											onclick="management.deleteApplicationLoanType()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>

								<div class="row">
									<div class="col-lg-12">
										<table class="mb-0 table table-bordered">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Loan And Contingent Type <i class="fas fa-asterisk"></i></th>
													<th>Original Loan And Contingent Type <i class="fas fa-asterisk"></i></th>
												</tr>
											</thead>
											<tbody id="dataTableEditApplicationLoanType">

											</tbody>
											<tfoot id="dataTableAddApplicationLoanType"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmApplicationLoanType()"></i>
														<i class="fas fa-times" aria-hidden="true"
														onclick="management.cancelApplicationLoanType()"></i>
													</td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateApplicationLoanType"
																name="reservationdateApplicationLoanType"
																data-target-input="nearest"
																onchange="management.getListApplicationLoanType($('#ApplicationLoanType_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateApplicationLoanType"
																	id="ApplicationLoanType_data_date"
																	name="ApplicationLoanType_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateApplicationLoanType"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>

													<td>
														<div class="form-group"
															id="form-group-ApplicationLoanType_loan_and_contingent_type">
															<select id="ApplicationLoanType_loan_and_contingent_type"
																name="ApplicationLoanType_loan_and_contingent_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text" id="ApplicationLoanType_original_loan_and_contingent_type"
																name="ApplicationLoanType_original_loan_and_contingent_type"
																class="form-control  form-control-sm">
														</div>
													</td>

												</tr>

											</tfoot>

										</table>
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
								<h5 class="card-title" style="text-align: center;">Application Status</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddApplicationStatus"
											onclick="management.addApplicationStatus()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteApplicationStatus"
											onclick="management.deleteApplicationStatus()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>

								<div class="row">
									<div class="col-lg-12">
										<table class="mb-0 table table-bordered">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Loan And Contingent Type <i class="fas fa-asterisk"></i></th>
													<th>Original Loan And Contingent Type <i class="fas fa-asterisk"></i></th>
													<th>Application Status</th>
													<th>Approval Amount In Original Currency</th>
													<th>Group Approval Flag</th>
												</tr>
											</thead>
											<tbody id="dataTableEditApplicationStatus">

											</tbody>
											<tfoot id="dataTableAddApplicationStatus"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmApplicationStatus()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelApplicationStatus()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateApplicationStatus"
																name="reservationdateApplicationStatus"
																data-target-input="nearest"
																onchange="management.getListApplicationStatus($('#ApplicationStatus_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateApplicationStatus"
																	id="ApplicationStatus_data_date"
																	name="ApplicationStatus_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateApplicationStatus"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group-ApplicationStatus_loan_and_contingent_type">
															<select id="ApplicationStatus_loan_and_contingent_type"
																name="ApplicationStatus_loan_and_contingent_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>

													<td>
														<div class="form-group">
															<input type="text" id="ApplicationStatus_original_loan_and_contingent_type"
																name="ApplicationStatus_original_loan_and_contingent_type"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group-ApplicationStatus_application_status">
															<select id="ApplicationStatus_application_status"
																name="ApplicationStatus_application_status"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>

													<td>
														<div class="form-group">
															<input type="text" id="ApplicationStatus_approval_amount_in_original_currency""
																name="ApplicationStatus_approval_amount_in_original_currency"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group-ApplicationStatus_group_approval_flag">
															<select id="ApplicationStatus_group_approval_flag"
																name="ApplicationStatus_group_approval_flag"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>

												</tr>

											</tfoot>

										</table>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				<button type="button" class="btn btn-success btn-add"
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>