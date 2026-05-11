<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editMethodModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Debt Restructuring</h5>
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
								<h5 class="card-title" style="text-align: center;">Debt Restructuring</h5>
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
														<input type="text" class="form-control  form-control-sm" id="method_data_date" readonly>
												</div>
												<!-- <div class="col-sm-7 col-form-label">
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
												</div> -->
											</div>
										</div>
										<div class="col-md-5">

											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Debt Restructuring Date
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
														<input type="text" class="form-control  form-control-sm" id="method_debt_restructuring_date" readonly>
												</div>
												<!-- <div class="col-sm-7 col-form-label">
													<div class="input-group date" id="debtrestructuringdate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#debtrestructuringdate" id="debt_restructuring_date"
															name="debt_restructuring_date" />
														<div class="input-group-append"
															data-target="#debtrestructuringdate"
															data-toggle="datetimepicker">
															<div class="input-group-text">
																<i class="fa fa-calendar"></i>
															</div>
														</div>
													</div>
												</div> -->
											</div>
										</div>
									</div>

									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Account ID
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
														<input type="text" class="form-control  form-control-sm" id="method_account_id" readonly>
												</div>
											</div>
										</div>
									</div>

									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">DR Method
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;"
														id="method_dr_method">
													</select>
												</div>
												<!-- <div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="organization_id">
												</div> -->
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Other DR Method Description
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
														<input type="text" class="form-control  form-control-sm" id="method_other_dr_method_description">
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
				<button type="button" class="btn btn-success btn-add" id="btn_save_method">Save</button>
				<!-- onclick="management.submit();" -->
			</div>
		</div>
	</div>
</div>