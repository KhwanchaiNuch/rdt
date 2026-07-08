<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New SLA of Provider</h5>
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
								<h5 class="card-title" style="text-align: center;">SLA of Provider</h5>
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
														data-target-input="nearest" onchange="management.getListSlaOfProvider($('#data_date').val())">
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
											
										</div>
									</div>
									
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Service Type by SLA<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_service_type_by_sla">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="service_type_by_sla"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Complaint Channel : </label>
												<div class="col-sm-7 col-form-label" id="form-group_complaint_channel">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="complaint_channel"></select>
												</div>
											</div>
										</div>
										
									</div> 
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Sla Limit<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label" id="form-group_banking_agent_type_description">
													<input type="text" class="form-control  form-control-sm"
														id="sla_limit">
												</div>
											</div>
										</div>
										<div class="col-md-5"> 
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">SLA Limit Time Unit<i class="fas fa-asterisk"></i> :
												</label>
										
												<div class="col-sm-7 col-form-label" id="form-group_sla_limit_time_unit">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="sla_limit_time_unit"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										
										<div class="col-md-5"> 
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Business Day Flag :
												</label>
										
												<div class="col-sm-7 col-form-label" id="form-group_business_day_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="business_day_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">SLA Time Limit :
												</label>
												<div class="col-sm-7 col-form-label" id="form-group_sla_time_limit">
													<input type="text" class="form-control  form-control-sm"
														id="sla_time_limit">
												</div>
											</div>
										</div>
									</div>	
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Effective Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_effective_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate" id="effective_date"
															name="data_date" />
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
												<label class="col-sm-5 col-form-label textRight">End Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_end_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_end_date" id="end_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_end_date"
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
										<div class="col-md-5"></div>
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
