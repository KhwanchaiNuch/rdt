<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Legal Operation</h5>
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
								<h5 class="card-title" style="text-align: center;">LEGAL OPERATION</h5>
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
													<div class="input-group date" id="datadate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#datadate" id="data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#datadate"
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
													class="col-sm-5 col-form-label textRight">Account ID
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
<!-- 														<input type="text" class="form-control  form-control-sm" id="account_id"> -->
														<input type="text" class="form-control  form-control-sm" id="account_id" onclick="management.selectCreditAccount('account_id')" placeholder="Select Data">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Legal Operation Date
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="legaloperationdate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#legaloperationdate" id="legal_operation_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#legaloperationdate"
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
													class="col-sm-5 col-form-label textRight">Legal Operation Status
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label" id="form-group_legal_operation_status">
													<select class="form-control flex-fill form-control-sm select2" style="width: 100%;"
														id="legal_operation_status">
													</select>
<!-- 													<input type="text" class="form-control  form-control-sm" id="legal_operation_status"> -->
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Dept Code
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control flex-fill form-control-sm select2"  id="dept_code" stylex="width: 80px;"></select>
<!-- 													<input type="text" class="form-control  form-control-sm" id="dept_code"> -->
												</div>
											</div>
										</div>
										<div class="col-md-5">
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
				<button type="button" class="btn btn-success btn-add" id="btn_save" 
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>