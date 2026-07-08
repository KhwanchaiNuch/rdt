<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Complaint</h5>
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
								<h5 class="card-title" style="text-align: center;">Complaint</h5>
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
														data-target-input="nearest" onchange="management.getListComplaint($('#data_date').val())">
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
												<label class="col-sm-5 col-form-label textRight">Complaint ID<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" >
													<input type="text" class="form-control  form-control-sm"
														id="complaint_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Complaint Date<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label" >
													<div class="input-group date" id="reservationdate_complaint_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_complaint_date" id="complaint_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_complaint_date"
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
												<label class="col-sm-5 col-form-label textRight">Customer Counterparty ID : </label>
												<div class="col-sm-7 col-form-label" >
													<input type="text" class="form-control  form-control-sm"
														id="customer_counterparty_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Complainant Counterparty ID :
												</label>
												<div class="col-sm-7 col-form-label" >
													<input type="text" class="form-control  form-control-sm"
														id="complaint_counterparty_id">
												</div>
											</div>
										</div>
									</div> 
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5"> 
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Product or Service Type<i class="fas fa-asterisk"></i> :
												</label>
										
												<div class="col-sm-7 col-form-label" id="form-group_product_or_service_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="product_or_service_type"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Service Channel Type
													: </label>
												<div class="col-sm-7 col-form-label" id="form-group_service_channel_type">
													<select class="form-control select2  form-control-sm"
														id="service_channel_type" style="min-width: 100px;"></select>
												</div>
											</div>
										</div>
									</div>	
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5"> 
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Complaint Type<i class="fas fa-asterisk"></i> :
												</label>
										
												<div class="col-sm-7 col-form-label" id="form-group_complaint_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="complaint_type"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Original Complaint Type<i class="fas fa-asterisk"></i>
													: </label>
												<div class="col-sm-7 col-form-label" >
													<input type="text" class="form-control  form-control-sm"
														id="original_complaint_type">
												</div>
											</div>
										</div>
									</div>	
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5"> 
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Complaint Channel<i class="fas fa-asterisk"></i> :
												</label>
										
												<div class="col-sm-7 col-form-label" id="form-group_complaint_channel">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="complaint_channel"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Other Complaint Channel Description
													: </label>
												<div class="col-sm-7 col-form-label" >
													<input type="text" class="form-control  form-control-sm"
														id="other_complaint_channel_description">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5"> 
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Service Type by SLA :
												</label>
										
												<div class="col-sm-7 col-form-label" id="form-group_service_type_by_sla">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="service_type_by_sla"></select>
												</div>
											</div>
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
				<div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Complaint Status</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddComplaintStatus"
											onclick="management.addComplaintStatus()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteComplaintStatus"
											onclick="management.deleteComplaintStatus()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12"  style="overflow-x: scroll;">
										<table class="mb-0 table table-bordered" id="tableAddDataRelatedLoanorInvestment" style="table-layout: fixed; fixed;width: 2000px;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th width="140px">Status Date<i class="fas fa-asterisk"></i></th>
													<th>Complaint Status <i class="fas fa-asterisk"></i></th>
													<th>Action Description</th>
													<th width="200px">Cause from Provider Flag</th>
													<th>Processing Period</th>
													<th>Processing Period Time Unit</th>
													<th>Business Day Flag</th>
													<th>Solved Time</th>

												</tr>
											</thead>
											<tbody id="dataTableEditComplaintStatus">

											</tbody>

											<tfoot id="dataTableAddComplaintStatus"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmComplaintStatus()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelComplaintStatus()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateComplaintStatus"
																name="reservationdateComplaintStatus"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateComplaintStatus"
																	id="ComplaintStatus_data_date"
																	name="ComplaintStatus_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateComplaintStatus"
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
																id="reservationdateComplaintStatus_status_date"
																name="reservationdateComplaintStatus_status_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateComplaintStatus_status_date"
																	id="ComplaintStatus_status_date"
																	name="ComplaintStatus_status_date" />
																<div class="input-group-append"
																	data-target="#reservationdateComplaintStatus_status_date"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_ComplaintStatus_complaint_status">
															<select id="ComplaintStatus_complaint_status"
																name="ComplaintStatus_complaint_status"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="ComplaintStatus_action_description"
																name="ComplaintStatus_action_description"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_ComplaintStatus_cause_from_provider_flag">
															<select id="ComplaintStatus_cause_from_provider_flag"
																name="ComplaintStatus_cause_from_provider_flag"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="ComplaintStatus_processing_period"
																name="ComplaintStatus_processing_period"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_ComplaintStatus_processing_period_time_unit">
															<select id="ComplaintStatus_processing_period_time_unit"
																name="ComplaintStatus_processing_period_time_unit"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_ComplaintStatus_business_day_flag">
															<select id="ComplaintStatus_business_day_flag"
																name="ComplaintStatus_business_day_flag"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="ComplaintStatus_solved_time"
																name="ComplaintStatus_solved_time"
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
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				<button type="button" class="btn btn-success btn-add"
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>
