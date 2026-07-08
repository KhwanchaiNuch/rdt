<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Risk Assessment
				</h5>
				<button type="button" class="close" data-dismiss="modal"
					aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="row" id="rowJusticCounterpartyForm">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Risk Assessment</h5>
								<form role="form" id="justicCounterpartyForm" autocomplete="off"
									onsubmit="return false;" action="return false;">

										<div class="form-row">
											<div class="col-md-1"></div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
														class="col-sm-5 col-form-label textRight">Data Date
														<i class="fas fa-asterisk"></i> :
													</label>
													<div class="col-sm-7 col-form-label">
														<div class="input-group date" id="reservationdate"
															data-target-input="nearest" onchange="management.getListRiskAssessment($('#data_date').val())">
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
													class="col-sm-5 col-form-label textRight">Risk Assessment Date
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationriskdate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationriskdate" id="risk_assessment_date"
															name="review_date" />
														<div class="input-group-append"
															data-target="#reservationriskdate"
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
													<label class="col-sm-5 col-form-label textRight">Reference Type <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label" id="form-group_reference_type">
															<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="reference_type"></select>
													</div>
												</div>
											</div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Reference Id 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="reference_id">
													</div>
												</div>
											</div>
										</div>
	
										<div class="form-row">
											<div class="col-md-1"></div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label class="col-sm-5 col-form-label textRight">Risk Measurement <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label" id="form-group_risk_measurement">
															<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="risk_measurement"></select>
													</div>
												</div>
											</div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Risk Value 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="risk_value">
													</div>
												</div>
											</div>
										</div>
										<div class="form-row">
											<div class="col-md-1"></div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight"> Model Reference : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="model_reference">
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