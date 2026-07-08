<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Credit Line</h5>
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
								<h5 class="card-title" style="text-align: center;">Credit
									Line</h5>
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
														data-target-input="nearest" onchange="management.getListCreditLine($('#data_date').val())">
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
												<label class="col-sm-5 col-form-label textRight">Credit Line Id<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="credit_line_id">
												</div>
											</div>
											
										</div>
										<!-- <div class="col-md-1">
											<div class="position-relative row form-group">
												<button type="button" class="btn btn-success btn-add btn-sm"
													id="btn_add" onclick="">
													<span class="btn-icon-wrapper pr-2 opacity-7"> <i
														class="fa fa-plus fa-w-20"></i></span> New ID
												</button>
											</div>
										</div> -->
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Entity Id<i class="fas fa-asterisk"></i> : </label>
											<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="entity_id" onclick="management.selectEntityId('entity_id')" placeholder="Select Data">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Counterparty Name : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="counterparty_name">
												</div>
											</div>
										</div>
										

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Parent Credit Line Id : </label>
											<!-- 	<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="parent_credit_line_id">
												</div> -->
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="parent_credit_line_id" onclick="management.selectCreditLine('parent_credit_line_id')" placeholder="Select Data">
												</div>
										
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Root Credit Line Id<i class="fas fa-asterisk"></i> :
												</label>
												<!-- <div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="root_credit_line_id">
												</div> -->
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="root_credit_line_id" onclick="management.selectCreditLine('root_credit_line_id')" placeholder="Select Data">
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Level Number<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="level_number">
												</div>
											</div>
										</div>
									

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Credit Line Approval Branch Number<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="credit_line_approval_branch_number">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Credit Line Branch Number<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="credit_line_branch_number">
												</div>
											</div>
										</div>

									</div>
									
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Joint Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_joint_flage">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="joint_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Share Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label " id="form-group_share_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="share_flag"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Credit Line Revolving Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label " id="form-group_credit_line_revolving_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="credit_line_revolving_type"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Credit Line Committed Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label " id="form-group_credit_line_committed_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="credit_line_committed_type"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
									
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Application Id : </label>
												<!-- <div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="application_id">
												</div> -->
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="application_id" onclick="management.selectApplication('application_id')" placeholder="Select Data">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Credit Line Approve Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_credit_line_approve_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_credit_line_approve_date" id="credit_line_approve_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_credit_line_approve_date"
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
												<label class="col-sm-5 col-form-label textRight">Credit Line Effective Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_credit_line_effective_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_credit_line_effective_date" id="credit_line_effective_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_credit_line_effective_date"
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
												<label class="col-sm-5 col-form-label textRight">Delegation Level Authority : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="delegation_level_authority">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Currency<i class="fas fa-asterisk"></i>
													: </label>
												<div class="col-sm-7 col-form-label " id="form-group_currency">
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
												<label class="col-sm-5 col-form-label textRight">Credit Line Amount In Original Currency<i class="fas fa-asterisk"></i>: </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="credit_line_amount_in_original_currency">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Availability Period End Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_availability_period_end_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_availability_period_end_date" id="availability_period_end_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_availability_period_end_date"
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
				

				<div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Credit Line Loan Type</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddCreditLineLoanType"
											onclick="management.addCreditLineLoanType()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteCreditLineLoanType"
											onclick="management.deleteCreditLineLoanType()">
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
											<tbody id="dataTableEditCreditLineLoanType">

											</tbody>

											<tfoot id="dataTableAddCreditLineLoanType"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmCreditLineLoanType()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelCreditLineLoanType()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateCreditLineLoanType"
																name="reservationdateCreditLineLoanType"
																data-target-input="nearest"
																onchange="management.getListCLLT($('#CreditLineLoanType_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateCreditLineLoanType"
																	id="CreditLineLoanType_data_date"
																	name="CreditLineLoanType_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateCreditLineLoanType"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_CreditLineLoanType_loan_and_contingent_type">
															<select id="CreditLineLoanType_loan_and_contingent_type"
																name="CreditLineLoanType_identification_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="CreditLineLoanType_original_loan_and_contingent_type"
																name="CreditLineLoanType_original_loan_and_contingent_type"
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
								<h5 class="card-title" style="text-align: center;">Credit Line Protection</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddCreditLineProtection"
											onclick="management.addCreditLineProtection()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteCreditLineProtection"
											onclick="management.deleteCreditLineProtection()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12">
										<table class="mb-0 table table-bordered"
											id="tableAddDataCreditLineProtection"
											style="table-layout: fixed;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Pledge Or Endorsement Id <i class="fas fa-asterisk"></i></th>
													<th>Protection Amount In Baht</th>

												</tr>
											</thead>
											<tbody id="dataTableEditCreditLineProtection">

											</tbody>
											<tfoot id="dataTableAddCreditLineProtection"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmCreditLineProtection()"></i>
														<i class="fas fa-times" aria-hidden="true"
														onclick="management.cancelCreditLineProtection()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateCreditLineProtection"
																name="reservationdateCreditLineProtection"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateCreditLineProtection"
																	id="CreditLineProtection_data_date"
																	name="CreditLineProtection_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateCreditLineProtection"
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
																id="CreditLineProtection_pledge_or_endorsement_id"
																name="CreditLineProtection_pledge_or_endorsement_id"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="CreditLineProtection_protection_amount_in_baht"
																name="CreditLineProtection_protection_amount_in_baht"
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



 
				<%-- cut 2022.09.21 
				<div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Override Or Deviation</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddOverrideOrDeviation"
											onclick="management.addOverrideOrDeviation()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteOverrideOrDeviation"
											onclick="management.deleteOverrideOrDeviation()">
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
													<th>Override And Deviation Type <i class="fas fa-asterisk"></i></th>
													<th>Reason <i class="fas fa-asterisk"></i></th>
													<th>Reason Code </th>
												</tr>
											</thead>
											<tbody id="dataTableEditOverrideOrDeviation">

											</tbody>

											<tfoot id="dataTableAddOverrideOrDeviation"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmOverrideOrDeviation()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelOverrideOrDeviation()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateOverrideOrDeviation"
																name="reservationdateOverrideOrDeviation"
																data-target-input="nearest" onchange="management.getListOverrideOrDeviation($('#OverrideOrDeviation_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateOverrideOrDeviation"
																	id="OverrideOrDeviation_data_date"
																	name="OverrideOrDeviation_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateOverrideOrDeviation"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_OverrideOrDeviation_override_and_deviation_type">
															<select id="OverrideOrDeviation_override_and_deviation_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="OverrideOrDeviation_reason"
																class="form-control  form-control-sm">
														</div>
													</td>
													
													<td>
														<div class="form-group">
															<input type="text"
																id="OverrideOrDeviation_reason_code"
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
				</div>   ---%>  

			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				<button type="button" class="btn btn-success btn-add"
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>