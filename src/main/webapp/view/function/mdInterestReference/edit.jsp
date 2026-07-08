<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add Interest Reference</h5>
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
								<h5 class="card-title" style="text-align: center;">Interest Reference</h5>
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
														data-target-input="nearest" onchange="management.getListInterestReference($('#data_date').val())">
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
												<label class="col-sm-5 col-form-label textRight">Reference Rate Id<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="reference_rate_id">
												</div>
											</div>																															
										</div>	
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
												<div class="position-relative row form-group">
													<label class="col-sm-5 col-form-label textRight">Reference Rate Type <i class="fas fa-asterisk"></i> : </label>
													<div class="col-sm-7 col-form-label" id="form-group_interest_rate_type">
															<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="interest_rate_type"></select>
													</div>
												</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Interest Rate Type Description : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="interest_rate_type_description">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Tenor of Reference Rate : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="tenor_of_reference_rate">
												</div>
											</div>
										</div>
										<div class="col-md-5">
												<div class="position-relative row form-group">
													<label class="col-sm-5 col-form-label textRight">Tenor of Reference Rate Term Unit : </label>
													<div class="col-sm-7 col-form-label" id="form-group_tenor_of_reference_rate_term_unit">
															<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="tenor_of_reference_rate_term_unit"></select>
													</div>
												</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail" class="col-sm-5 col-form-label textRight">Frequency : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm"  id="freq" style="min-width: 100px;">
														<option value="D">Daily</option>
														<option value="M">Monthly</option>
													</select>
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
				

				<!-- <div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Related Loan or Investment</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddRelatedLoanorInvestment"
											onclick="management.addRelatedLoanorInvestment()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteRelatedLoanorInvestment"
											onclick="management.deleteRelatedLoanorInvestment()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12"  style="overflow-x: scroll;">
										<table class="mb-0 table table-bordered" id="tableAddDataRelatedLoanorInvestment" style="table-layout: fixed; fixed;width: 2500px;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Investment Type</th>
													<th>Financial Market Instrument Type</th>
													<th>Term Range</th>
													<th>Interest Rate Type</th>
													<th>Interest Rate</th>
													<th>Interest Rate Margin</th>
													<th width="140px">First Installment Date</th>
													<th width="140px">First Disbursement Date</th>
													<th width="140px">Maturity Date</th>
													<th>Loan Declaration Type</th>
													<th>Repayment Due Indicator</th>

												</tr>
											</thead>
											<tbody id="dataTableEditRelatedLoanorInvestment">

											</tbody>

											<tfoot id="dataTableAddRelatedLoanorInvestment"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmRelatedLoanorInvestment()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelRelatedLoanorInvestment()"></i></td>
													<td>
														<div class="form-group">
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
													</td>
													<td>
														<div class="form-group" id="form-group_RelatedLoanorInvestment_investment_type">
															<select id="RelatedLoanorInvestment_investment_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_RelatedLoanorInvestment_financial_market_instrument_type">
															<select id="RelatedLoanorInvestment_financial_market_instrument_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_RelatedLoanorInvestment_term_range">
															<select id="RelatedLoanorInvestment_term_range"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_RelatedLoanorInvestment_interest_rate_type">
															<select id="RelatedLoanorInvestment_interest_rate_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="number"
																id="RelatedLoanorInvestment_interest_rate"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="number"
																id="RelatedLoanorInvestment_interest_rate_margin"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateRelatedLoanorInvestment_first_installment_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateRelatedLoanorInvestment_first_installment_date"
																	id="RelatedLoanorInvestment_first_installment_date"/>
																<div class="input-group-append"
																	data-target="#reservationdateRelatedLoanorInvestment_first_installment_date"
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
																id="reservationdateRelatedLoanorInvestment_first_disbursement_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateRelatedLoanorInvestment_first_disbursement_date"
																	id="RelatedLoanorInvestment_first_disbursement_date"/>
																<div class="input-group-append"
																	data-target="#reservationdateRelatedLoanorInvestment_first_disbursement_date"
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
													</td>
													<td>
														<div class="form-group" id="form-group_RelatedLoanorInvestment_loan_declaration_typee">
															<select id="RelatedLoanorInvestment_loan_declaration_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_RelatedLoanorInvestment_repayment_due_indicator">
															<select id="RelatedLoanorInvestment_repayment_due_indicator"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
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
				</div> -->
				<!-- <div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">BOT Reference Document</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddBOTReferenceDocument"
											onclick="management.addBOTReferenceDocument()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteBOTReferenceDocument"
											onclick="management.deleteBOTReferenceDocument()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12">
										<table class="mb-0 table table-bordered"
											id="tableAddDataBOTReferenceDocument"
											style="table-layout: fixed;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>BOT Document Type <i class="fas fa-asterisk"></i></th>
													<th>BOT Document Number <i class="fas fa-asterisk"></i></th>
													<th width="140px">BOT Document Date </th>
												</tr>
											</thead>
											<tbody id="dataTableEditBOTReferenceDocument">

											</tbody>
											<tfoot id="dataTableAddBOTReferenceDocument" style="display: none">
												<tr>
													<td class="action">
														<i class="fas fa-check" aria-hidden="true"
														onclick="management.confirmBOTReferenceDocument()"></i>
														<i class="fas fa-times" aria-hidden="true"
														onclick="management.cancelBOTReferenceDocument()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateBOTReferenceDocument"
																name="reservationdateBOTReferenceDocument"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateBOTReferenceDocument"
																	id="BOTReferenceDocument_data_date"
																	name="BOTReferenceDocument_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateBOTReferenceDocument"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_BOTReferenceDocument_bot_document_type">
															<select id="BOTReferenceDocument_bot_document_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text"
																id="BOTReferenceDocument_bot_document_number"
																class="form-control  form-control-sm">
														</div>
													</td>
													
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateBOTReferenceDocument_bot_document_date"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateBOTReferenceDocument_bot_document_date"
																	id="BOTReferenceDocument_bot_document_date"/>
																<div class="input-group-append"
																	data-target="#reservationdateBOTReferenceDocument_bot_document_date"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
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
				</div> -->

				<!-- <div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Related Deposit Account</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddRelatedDepositAccount"
											onclick="management.addRelatedDepositAccount()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteRelatedDepositAccount"
											onclick="management.deleteRelatedDepositAccount()">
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
													<th>Deposit FI Code<i class="fas fa-asterisk"></i></th>
													<th>Deposit Account Number </th>
												</tr>
											</thead>
											<tbody id="dataTableEditRelatedDepositAccount">

											</tbody>

											<tfoot id="dataTableAddRelatedDepositAccount"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmRelatedDepositAccount()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelRelatedDepositAccount()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateRelatedDepositAccount"
																name="reservationdateRelatedDepositAccount"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateRelatedDepositAccount"
																	id="RelatedDepositAccount_data_date"
																	name="RelatedDepositAccount_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateRelatedDepositAccount"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_RelatedDepositAccount_deposit_fi_code">
															<select id="RelatedDepositAccount_deposit_fi_code"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
												
													
													<td>
														<div class="form-group">
															<input type="text"
																id="RelatedDepositAccount_deposit_account_number"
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
				</div> -->

			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				<button type="button" class="btn btn-success btn-add"
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>