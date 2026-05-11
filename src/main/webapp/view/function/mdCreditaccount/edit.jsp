<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Credit Account</h5>
				<button type="button" class="close" data-dismiss="modal"
					aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="row" id="perm_CAC">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Credit
									Account</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">

									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate"
														data-target-input="nearest" onchange="management.getListCAC($('#data_date').val())">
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
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Account
													ID<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="account_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Entity
													ID<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="entity_id" onclick="management.selectEntityId('entity_id')" placeholder="Select Data">
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Original
													Contract Number<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="original_contract_number">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Original
													Account Number<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="original_account_number">
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Branch
													Number<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="branch_number">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Contract
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date"
														id="reservationdate_contract_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_contract_date"
															id="contract_date" name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_contract_date"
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
												<label class="col-sm-5 col-form-label textRight">Effective
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date"
														id="reservationdate_effective_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_effective_date"
															id="effective_date" name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_effective_date"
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
												<label class="col-sm-5 col-form-label textRight">Maturity
													Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date"
														id="reservationdate_maturity_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_maturity_date"
															id="maturity_date" name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_maturity_date"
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
												<label class="col-sm-5 col-form-label textRight">Loan
													And Contingent Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group_loan_and_contingent_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="loan_and_contingent_type"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Original
													Loan And Contingent Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="original_loan_and_contingent_type">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Share
													Lending Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group_share_lending_type" >
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="share_lending_type"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Share
													Lending Total Contract Amount In Baht : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="share_lending_total_contract_amount_in_baht">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Account
													Term Type : </label>
												<div class="col-sm-7 col-form-label form-group_account_term_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="account_term_type"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Currency<i class="fas fa-asterisk"></i>
													: </label>
												<div class="col-sm-7 col-form-label form-group_currency">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="currency"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Credit
													Line Assignment Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group_credit_line_assignment_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="credit_line_assignment_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Contract
													Amount In Original Currency<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="contract_amount_in_original_currency">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Number
													Of Principal Payment: </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="number_of_principal_payment">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Principal
													Payment Frequency : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="principal_payment_frequency">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Principal
													Payment Frequency Unit : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="principal_payment_frequency_unit"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Number
													Of Interest Payment : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="number_of_interest_payment">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest
													Payment Frequency : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="interest_payment_frequency">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest
													Payment Frequency Unit : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="interest_payment_frequency_unit"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Payment
													Frequency Condition : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="payment_frequency_condition">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interbank 
													Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="interbank_flag"></select>
												</div>
											</div>											
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Been
													Extended Flag : </label>
												<div class="col-sm-7 col-form-label form-group_been_extended_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="been_extended_flag"></select>
												</div>
											</div>								
										</div>
										<div class="col-md-5" >
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Dept Code<i class="fas fa-asterisk"></i>
													: </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm"
														id="dept_code" style="min-width: 100px;"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-10">
											<div class="form-row" id="editLKFieldsConfig">
											</div>
										</div>
									</div>	
								</form>
							</div>
						</div>
					</div>
				</div>
				<div class="row" id="perm_CACD">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Credit
									Account Detail</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_credit_account_detail_data_date"
														data-target-input="nearest" onchange="management.getListCACD($('#credit_account_detail_data_date').val())">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_credit_account_detail_data_date" id="credit_account_detail_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_credit_account_detail_data_date"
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
												<label class="col-sm-5 col-form-label textRight">Credit
													Line Id : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="credit_account_detail_credit_line_id" onclick="management.selectCreditLine('credit_account_detail_credit_line_id')" placeholder="Select Data">
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Account
													Open Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_credit_account_detail_account_open_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_credit_account_detail_account_open_date" id="credit_account_detail_account_open_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_credit_account_detail_account_open_date"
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
												<label class="col-sm-5 col-form-label textRight">Notional
													Contingent Amount in Original Currency : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="credit_account_detail_notional_contingent_amount_in_original_currency">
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
													<input type="text" class="form-control  form-control-sm"
														id="credit_account_detail_notional_contingent_amount_in_baht">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">First
													Payment Amount in Original Currency : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="credit_account_detail_first_payment_amount_in_original_currency">
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Account
													Purpose<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group_credit_account_detail_account_purpose">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_account_purpose"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Lending
													Business Type : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_lending_business_type"></select>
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
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_revolving_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Digital
													Loan Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_digital_loan_flag"></select>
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
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_bridge_loan_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Refinance
													Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_refinance_flag"></select>
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<!-- <div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interbank
													Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_interbank_flag"></select>
												</div>
											</div>
										</div> -->
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Employee
													Loan Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_employee_loan_flag"></select>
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
												<label class="col-sm-5 col-form-label textRight">Related
													Lending Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="credit_account_detail_related_lending_flag"></select>
												</div>
											</div>	
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Product
													Loan Type Under Regulate : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" 
														id="credit_account_detail_product_loan_type_under_regulate"></select>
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
													<input type="text" class="form-control  form-control-sm"
														id="credit_account_detail_original_effective_interest_rate">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Total
													Interest and Fee Rate : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="credit_account_detail_total_interest_and_fee_rate">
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
													<select class="form-control select2  form-control-sm" style="width: 100%;" 
														id="credit_account_detail_factor_for_consideration"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Country
													to Invest : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_account_detail_country_to_invest"></select>
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Portfolio
													Id<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="credit_account_detail_portfolio_id" onclick="management.selectPortfolio('credit_account_detail_portfolio_id')" placeholder="Select Data">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Product
													Program Id : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="credit_account_detail_product_program_id" onclick="management.selectProductProgram('credit_account_detail_product_program_id')" placeholder="Select Data">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-10">
											<div class="form-row" id="editLKFieldsConfigCACD">
											</div>
										</div>
									</div>	
								</form>
							</div>
						</div>
					</div>
				</div>
				<div class="row" id="perm_CC">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Credit
									Card</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_credit_card_data_date"
														data-target-input="nearest" onchange="management.getListCreditCard($('#credit_card_data_date').val())">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_credit_card_data_date" id="credit_card_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_credit_card_data_date"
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
												<label class="col-sm-5 col-form-label textRight">Credit
													Card Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group_credit_card_credit_card_type">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="credit_card_credit_card_type"></select>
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
													<input type="text" class="form-control  form-control-sm" id="credit_card_parent_account_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Card
													Holder Counterparty Id<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group_credit_card_card_holder_counterparty_id">
													<input type="text" class="form-control  form-control-sm" id="credit_card_card_holder_counterparty_id">
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
				<div class="row" id="perm_MGL">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Mortgage
									Loan</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_mortgage_loan_data_date"
														data-target-input="nearest" onchange="management.getListMortgageLoan($('#mortgage_loan_data_date').val())">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_mortgage_loan_data_date" id="mortgage_loan_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_mortgage_loan_data_date"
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
												<label class="col-sm-5 col-form-label textRight">Order
													of Housing Loan Contracts : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="mortgage_loan_order_of_housing_loan_contracts">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">LTV
													Ratio : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="mortgage_loan_ltv_ratio">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Date
													of Sale and Purchase Agreement : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_mortgage_loan_date_of_sale_and_purchase_agreement"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_mortgage_loan_date_of_sale_and_purchase_agreement" id="mortgage_loan_date_of_sale_and_purchase_agreement"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_mortgage_loan_date_of_sale_and_purchase_agreement"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div>
												<!-- <div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="mortgage_loan_date_of_sale_and_purchase_agreement">
												</div> -->
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Burden
													Free Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="mortgage_loan_burden_free_flag"></select>
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
				<div class="row" id="perm_PJF">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Project
									Finance</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_project_finance_data_date"
														data-target-input="nearest" onchange="management.getListProjectFinance($('#project_finance_data_date').val())">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_project_finance_data_date" id="project_finance_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_project_finance_data_date"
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
												<label class="col-sm-5 col-form-label textRight">Project
													Name<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="project_finance_project_name">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Project
													Country<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label form-group_project_finance_project_country">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="project_finance_project_country"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Project
													Location : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="project_finance_project_location"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Estimated
													Project Value in Baht<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="project_finance_estimated_project_value_in_baht">
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
				<div class="row" id="perm_FXL">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">FX Loan</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_fx_loan_data_date"
														data-target-input="nearest" onchange="management.getListFXLoan($('#fx_loan_data_date').val())">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_fx_loan_data_date" id="fx_loan_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_fx_loan_data_date"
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
												<label class="col-sm-5 col-form-label textRight">ACCD
													Scheme : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="fx_loan_accd_scheme"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Loan
													Put Option Exercise Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_fx_loan_loan_put_option_exercise_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_fx_loan_loan_put_option_exercise_date" id="fx_loan_loan_put_option_exercise_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_fx_loan_loan_put_option_exercise_date"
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
												<label class="col-sm-5 col-form-label textRight">Loan
													Put Option Amount in Original Currency : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="fx_loan_loan_put_option_amount_in_original_currency">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Loan
													Call Option Exercise Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_fx_loan_loan_call_option_exercise_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_fx_loan_loan_call_option_exercise_date" id="fx_loan_loan_call_option_exercise_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_fx_loan_loan_call_option_exercise_date"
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
												<label class="col-sm-5 col-form-label textRight">Loan
													Call Option Amount in Original Currency : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="fx_loan_loan_call_option_amount_in_original_currency">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Put
													Option Whole or Partial Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="fx_loan_put_option_whole_or_partial_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Call
													Option Whole or Partial Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;" id="fx_loan_call_option_whole_or_partial_flag"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Number
													of Disbursement : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="fx_loan_number_of_disbursement">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">First
													Disbursement Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_fx_loan_first_disbursement_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_fx_loan_loan_call_option_exercise_date" id="fx_loan_first_disbursement_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_fx_loan_first_disbursement_date"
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
												<label class="col-sm-5 col-form-label textRight">First
													Payment Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_fx_loan_first_payment_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_fx_loan_first_payment_date" id="fx_loan_first_payment_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_fx_loan_first_payment_date"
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
												<label class="col-sm-5 col-form-label textRight">Primary
													Counterparty Id<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="fx_loan_primary_counterparty_id" onclick="management.selectEntityId('fx_loan_primary_counterparty_id')" placeholder="Select Data">
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>



				<div class="row" id="perm_SHM">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Share Lending Member</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddShareLendingMember"
											onclick="management.addShareLendingMember()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteShareLendingMember"
											onclick="management.deleteShareLendingMember()">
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
													<th>Share Lender Counterparty Id <i class="fas fa-asterisk"></i></th>
													<th>Lead Manager Flag <i class="fas fa-asterisk"></i></th>

												</tr>
											</thead>
											<tbody id="dataTableEditShareLendingMember">

											</tbody>

											<tfoot id="dataTableAddShareLendingMember"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmShareLendingMember()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelShareLendingMember()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateShareLendingMember"
																name="reservationdateShareLendingMember"
																data-target-input="nearest"
																onchange="management.getListShareLendingMember($('#ShareLendingMember_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateShareLendingMember"
																	id="ShareLendingMember_data_date"
																	name="ShareLendingMember_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateShareLendingMember"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="ShareLendingMember_share_lender_counterparty_id"
																name="ShareLendingMember_share_lender_counterparty_id"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group form-group_ShareLendingMember_lead_manager_flag">
															<select id="ShareLendingMember_lead_manager_flag"
																name="ShareLendingMember_identification_type"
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
				<div class="row" id="perm_ACXAC">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Account x Account</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddAccountxAccount"
											onclick="management.addAccountxAccount()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteAccountxAccount"
											onclick="management.deleteAccountxAccount()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12">
										<table class="mb-0 table table-bordered"
											id="tableAddDataAccountxAccount"
											style="table-layout: fixed;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Previous Account Id <i class="fas fa-asterisk"></i></th>
													<th>Account Relationship Type <i class="fas fa-asterisk"></i></th>

												</tr>
											</thead>
											<tbody id="dataTableEditAccountxAccount">

											</tbody>
											<tfoot id="dataTableAddAccountxAccount"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmAccountxAccount()"></i>
														<i class="fas fa-times" aria-hidden="true"
														onclick="management.cancelAccountxAccount()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateAccountxAccount"
																name="reservationdateAccountxAccount"
																data-target-input="nearest"
																onchange="management.getListAccountxAccount($('#AccountxAccount_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateAccountxAccount"
																	id="AccountxAccount_data_date"
																	name="AccountxAccount_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateAccountxAccount"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="AccountxAccount_previous_account_id"
																name="AccountxAccount_previous_account_id"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group-AccountxAccount_account_relationship_type"
															class="form-group-AccountxAccount_account_relationship_type">
															<select
																id="AccountxAccount_account_relationship_type"
																name="AccountxAccount_account_relationship_type"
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




				<div class="row" id="perm_PLC">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Policy Adoption</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddPolicyAdoption"
											onclick="management.addPolicyAdoption()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeletePolicyAdoption"
											onclick="management.deletePolicyAdoption()">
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
													<th width="140px">Effective Date <i class="fas fa-asterisk"></i></th>
													<th width="140px">End Date <i class="fas fa-asterisk"></i></th>
													<th>Policy <i class="fas fa-asterisk"></i></th>
													<th>Other Policy Description</th>
												</tr>
											</thead>
											<tbody id="dataTableEditPolicyAdoption">

											</tbody>
											<tfoot id="dataTableAddPolicyAdoption"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmPolicyAdoption()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelPolicyAdoption()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdatePolicyAdoption"
																name="reservationdatePolicyAdoption"
																data-target-input="nearest"
																onchange="management.getListPolicyAdoption($('#PolicyAdoption_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdatePolicyAdoption"
																	id="PolicyAdoption_data_date"
																	name="PolicyAdoption_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdatePolicyAdoption"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdatePolicyAdoption_effective_date"
																name="reservationdatePolicyAdoption_effective_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdatePolicyAdoption_effective_date"
																	id="PolicyAdoption_effective_date"
																	name="PolicyAdoption_effective_date" />
																<div class="input-group-append"
																	data-target="#reservationdatePolicyAdoption_effective_date"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdatePolicyAdoption_end_date"
																name="reservationdatePolicyAdoption_end_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdatePolicyAdoption_end_date"
																	id="PolicyAdoption_end_date"
																	name="PolicyAdoption_end_date" />
																<div class="input-group-append"
																	data-target="#reservationdatePolicyAdoption_end_date"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>

													<td>
														<div class="form-group" id="form-group-PolicyAdoption_policy"
															class="form-group-PolicyAdoption_policy">
															<select id="PolicyAdoption_policy"
																name="PolicyAdoption_policy"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="PolicyAdoption_other_policy_description"
																name="PolicyAdoption_other_policy_description"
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

				<div class="row" id="perm_GRPD">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Grace Period</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddGracePeriod"
											onclick="management.addGracePeriod()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteGracePeriod"
											onclick="management.deleteGracePeriod()">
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
													<th width="140px">Effective Date <i	class="fas fa-asterisk"></i></th>
													<th width="140px">End Date <i class="fas fa-asterisk"></i></th>
													<th>Grace Period Type <i class="fas fa-asterisk"></i></th>
													<th>Other Grace Period Type Description</th>
													<th>Interest Charge Flag <i class="fas fa-asterisk"></i></th>
												</tr>
											</thead>
											<tbody id="dataTableEditGracePeriod">

											</tbody>
											<tfoot id="dataTableAddGracePeriod"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmGracePeriod()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelGracePeriod()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateGracePeriod"
																name="reservationdateGracePeriod"
																data-target-input="nearest"
																onchange="management.getListGracePeriod($('#GracePeriod_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateGracePeriod"
																	id="GracePeriod_data_date"
																	name="GracePeriod_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateGracePeriod"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateGracePeriod_effective_date"
																name="reservationdateGracePeriod_effective_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateGracePeriod_effective_date"
																	id="GracePeriod_effective_date"
																	name="GracePeriod_effective_date" />
																<div class="input-group-append"
																	data-target="#reservationdateGracePeriod_effective_date"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>

													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateGracePeriod_end_date"
																name="reservationdateGracePeriod_end_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateGracePeriod_end_date"
																	id="GracePeriod_end_date"
																	name="GracePeriod_end_date" />
																<div class="input-group-append"
																	data-target="#reservationdateGracePeriod_end_date"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group-GracePeriod_grace_period_type"
															class="form-group-GracePeriod_grace_period_type">
															<select id="GracePeriod_grace_period_type"
																name="GracePeriod_grace_period_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>

													<td>
														<div class="form-group">
															<input type="text"
																id="GracePeriod_other_grace_period_type_description"
																name="GracePeriod_other_grace_period_type_description"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group-GracePeriod_interest_charge_flag"
															class="form-group-GracePeriod_interest_charge_flag">
															<select id="GracePeriod_interest_charge_flag"
																name="GracePeriod_interest_charge_flag"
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
				<!-- <div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Interest Plan</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddInterestPlan"
											onclick="management.addInterestPlan()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteInterestPlan"
											onclick="management.deleteInterestPlan()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12"  style="overflow-x: scroll;">
										<table class="mb-0 table table-bordered" style="table-layout: fixed; fixed;width: 2500px; z-index: 99999;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th width="140px">Interest Rate Effective Date <i class="fas fa-asterisk"></i></th>
													<th width="140px">Interest Rate End Date </th>
													<th>Tier by Balance Threshold <i class="fas fa-asterisk"></i></th>
													<th>Reference Rate Id <i class="fas fa-asterisk"></i></th>
													<th>Interest Calculation </th>
													<th>Other Interest Calculation Descript </th>
													<th>Margin or Interest Rate <i class="fas fa-asterisk"></i></th>
													<th width="300px">Whole Amount Interest Calculation Flag <i class="fas fa-asterisk"></i></th>
													<th>Fixed Rate Quoted from Reference Rate Id </th>
													<th>Fixed Rate Quoted from Reference Rate Margin </th>
													<th width="300px">Flat rate Flag <i class="fas fa-asterisk"></i></th>
													<th width="300px">Billing Interest Flag<i class="fas fa-asterisk"></i></th>
												</tr>
											</thead>
											<tbody id="dataTableEditInterestPlan">

											</tbody>
										</table>

									</div>
								</div>
							</div>
						</div>
					</div>
				</div> -->

			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				<button type="button" class="btn btn-success btn-add" id="btn-save"
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>