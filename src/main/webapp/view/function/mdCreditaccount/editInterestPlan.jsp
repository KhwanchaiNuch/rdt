<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="Interest_Plan_editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="Interest_Plan_modaltitle">Add New Interest Plan</h5>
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
							<h5 class="card-title" style="text-align: center;">Interest Plan</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
	
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_Interest_Plan_data_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_Interest_Plan_data_date" id="Interest_Plan_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_Interest_Plan_data_date"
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
												<label class="col-sm-5 col-form-label textRight">Interest Rate Effective Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_Interest_Plan_interest_rate_effective_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_Interest_Plan_interest_rate_effective_date" id="Interest_Plan_interest_rate_effective_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_Interest_Plan_interest_rate_effective_date"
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
												<label class="col-sm-5 col-form-label textRight">Interest Rate End Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_Interest_Plan_interest_rate_end_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_Interest_Plan_interest_rate_end_date" id="Interest_Plan_interest_rate_end_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_Interest_Plan_interest_rate_end_date"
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
												<label class="col-sm-5 col-form-label textRight">Tier By Balance Threshold<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Interest_Plan_tier_by_balance_threshold">
												</div>
											</div>
										</div>
										

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Reference Rate Id<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Interest_Plan_reference_rate_id">
												</div>
										
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest Calculation :
												</label>
												<div class="col-sm-7 col-form-label" id="Interest_Plan_form-group_interest_calculation">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="Interest_Plan_interest_calculation"></select>
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Other Interest Calculation Description : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Interest_Plan_other_interest_calculation_description">
												</div>
											</div>
										</div>
									

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Margin or Interest Rate<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Interest_Plan_margin_or_interest_rate">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Whole Amount Interest Calculation Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="Interest_Plan_form-group_whole_amount_interest_calculation_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="Interest_Plan_whole_amount_interest_calculation_flag"></select>
												</div>
											</div>
										</div>
										
									</div>
									
									<div class="form-row">
										<div class="col-md-1"></div>
										
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Fixed Rate Quoted from Reference Rate Id : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="Interest_Plan_fixed_rate_quoted_from_reference_rate_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Fixed Rate Quoted from Reference Rate Margin : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="Interest_Plan_fixed_rate_quoted_from_reference_rate_margin">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
									
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Flat Rate Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label " id="Interest_Plan_form-group_flat_rate_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="Interest_Plan_flat_rate_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Billing Interest Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label " id="Interest_Plan_form-group_billing_interest_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="Interest_Plan_billing_interest_flag"></select>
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
					onclick="management.confirmInterestPlan();">Save</button>
			</div>
		</div>
	</div>
</div>