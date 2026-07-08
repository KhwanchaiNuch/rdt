<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Credit Card Spending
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
								<h5 class="card-title" style="text-align: center;">Credit Card Spending</h5>
								<form role="form" id="reviewFinalForm"  autocomplete="off"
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
															data-target-input="nearest" onchange="management.getListCreditCardSpending($('#data_date').val())">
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
													class="col-sm-5 col-form-label textRight">Account Id 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="account_id" onclick="management.selectCreditAccount('account_id')" placeholder="Select Data">
													</div>
												</div>
											</div>
										</div>
										<div class="form-row">
											<div class="col-md-1"></div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label class="col-sm-5 col-form-label textRight">Currency <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label" id="form-group_currency">
															<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="currency" ></select>
													</div>
												</div>
											</div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Domestic Spending Amount in Original Currency 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="domestic_spending_amount_in_original_currency">
													</div>
												</div>
											</div>
										</div>
	
										<div class="form-row">
											<div class="col-md-1"></div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Domestic Spending Amount in Baht 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="domestic_spending_amount_in_baht">
													</div>
												</div>
											</div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Oversea Spending Amount in Original Currency 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="oversea_spending_amount_in_original_currency">
													</div>
												</div>
											</div>										
										</div>
										<div class="form-row">
											<div class="col-md-1"></div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Oversea Spending Amount in Baht 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="oversea_spending_amount_in_baht">
													</div>
												</div>
											</div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Cash Advance Amount in Original Currency 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="cash_advance_amount_in_original_currency">
													</div>
												</div>
											</div>										
										</div>
										<div class="form-row">
											<div class="col-md-1"></div>
											<div class="col-md-5">
												<div class="position-relative row form-group">
													<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Cash Advance Amount in Baht 
													 <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="cash_advance_amount_in_baht">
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
