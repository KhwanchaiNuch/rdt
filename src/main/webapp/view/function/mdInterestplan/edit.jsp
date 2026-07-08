<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Interest Plan</h5>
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
													<div class="input-group date" id="reservationdate_data_date"
														data-target-input="nearest" onchange="management.getListInterestplan($('#data_date').val())">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_data_date" id="data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_data_date"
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
													<div class="input-group date" id="reservationdate_interest_rate_effective_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_interest_rate_effective_date" id="interest_rate_effective_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_interest_rate_effective_date"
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
													class="col-sm-5 col-form-label textRight">Account
													ID <i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="account_id"
														onclick="management.selectCreditAccount('account_id')"
														placeholder="Select Data">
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
													<div class="input-group date" id="reservationdate_interest_rate_end_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_interest_rate_end_date" id="interest_rate_end_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_interest_rate_end_date"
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
														id="tier_by_balance_threshold">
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
														id="reference_rate_id">
												</div>
										
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest Calculation :
												</label>
												<div class="col-sm-7 col-form-label" id="form-group_interest_calculation">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="interest_calculation"></select>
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
														id="other_interest_calculation_description">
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
														id="margin_or_interest_rate">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Whole Amount Interest Calculation Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_whole_amount_interest_calculation_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="whole_amount_interest_calculation_flag"></select>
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
													<input type="text" class="form-control  form-control-sm" id="fixed_rate_quoted_from_reference_rate_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Fixed Rate Quoted from Reference Rate Margin : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="fixed_rate_quoted_from_reference_rate_margin">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
									
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Flat Rate Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label " id="form-group_flat_rate_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="flat_rate_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Billing Interest Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label " id="form-group_billing_interest_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="billing_interest_flag"></select>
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
									
									
							
								</form>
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