<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true"
	id="RelatedLoanorInvestment_editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="RelatedLoanorInvestment_modaltitle">Add
					New Interest Plan</h5>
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
								<h5 class="card-title" style="text-align: center;">Related Loanor Investment</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">

									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date"
														id="reservationdateRelatedLoanorInvestment"
														name="reservationdateRelatedLoanorInvestment"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdateRelatedLoanorInvestment"
															id="RelatedLoanorInvestment_data_date"
															name="RelatedLoanorInvestment_data_date" />
														<div class="input-group-append"
															data-target="#reservationdateRelatedLoanorInvestment"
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
												<label class="col-sm-5 col-form-label textRight">Investment
													Type : </label>
												<div class="col-sm-7 col-form-label"
													id="form-group_RelatedLoanorInvestment_investment_type">
													<select id="RelatedLoanorInvestment_investment_type"
														class="form-control select2  form-control-sm"
														style="width: 100%;"></select>
												</div>
											</div>

										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Financial
													Market Instrument Type : </label>
												<div class="col-sm-7 col-form-label"
													id="form-group_RelatedLoanorInvestment_financial_market_instrument_type">
													<select
														id="RelatedLoanorInvestment_financial_market_instrument_type"
														class="form-control select2  form-control-sm"
														style="width: 100%;"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Term
													Range : </label>
												<div class="col-sm-7 col-form-label"
													id="form-group_RelatedLoanorInvestment_term_range">
													<select id="RelatedLoanorInvestment_term_range"
														class="form-control select2  form-control-sm"
														style="width: 100%;"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest
													Rate Type : </label>
												<div class="col-sm-7 col-form-label"
													id="form-group_RelatedLoanorInvestment_interest_rate_type">
													<select id="RelatedLoanorInvestment_interest_rate_type"
														class="form-control select2  form-control-sm"
														style="width: 100%;"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest
													Rate : </label>
												<div class="col-sm-7 col-form-label">
													<input type="number"
														id="RelatedLoanorInvestment_interest_rate"
														class="form-control  form-control-sm">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest
													Rate Margin : </label>
												<div class="col-sm-7 col-form-label">
													<input type="number"
														id="RelatedLoanorInvestment_interest_rate_margin"
														class="form-control  form-control-sm">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">First
													Installment Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date"
														id="reservationdateRelatedLoanorInvestment_first_installment_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdateRelatedLoanorInvestment_first_installment_date"
															id="RelatedLoanorInvestment_first_installment_date" />
														<div class="input-group-append"
															data-target="#reservationdateRelatedLoanorInvestment_first_installment_date"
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
													Disbursement Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date"
														id="reservationdateRelatedLoanorInvestment_first_disbursement_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdateRelatedLoanorInvestment_first_disbursement_date"
															id="RelatedLoanorInvestment_first_disbursement_date" />
														<div class="input-group-append"
															data-target="#reservationdateRelatedLoanorInvestment_first_disbursement_date"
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
														id="reservationdateRelatedLoanorInvestment_maturity_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdateRelatedLoanorInvestment_maturity_date"
															id="RelatedLoanorInvestment_maturity_date" />
														<div class="input-group-append"
															data-target="#reservationdateRelatedLoanorInvestment_maturity_date"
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
													Declaration Type : </label>
												<div class="col-sm-7 col-form-label"
													id="form-group_RelatedLoanorInvestment_loan_declaration_typee">
													<select id="RelatedLoanorInvestment_loan_declaration_type"
														class="form-control select2  form-control-sm"
														style="width: 100%;"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Repayment
													Due Indicator : </label>
												<div class="col-sm-7 col-form-label"
													id="form-group_RelatedLoanorInvestment_repayment_due_indicator">
													<select
														id="RelatedLoanorInvestment_repayment_due_indicator"
														class="form-control select2  form-control-sm"
														style="width: 100%;"></select>
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				<button type="button" class="btn btn-success btn-add"
					onclick="management.confirmRelatedLoanorInvestment();">Save</button>
			</div>
		</div>
	</div>
</div>