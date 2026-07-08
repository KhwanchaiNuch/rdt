<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Transaction Flow</h5>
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
								<h5 class="card-title" style="text-align: center;">Transaction Flow</h5>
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
														data-target-input="nearest" onchange="management.getListTransactionFlow($('#data_date').val())">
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
												<label class="col-sm-5 col-form-label textRight">Transaction Id
													ID<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="transaction_id">
												</div>
											</div>
											
										</div>
										
										
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Account Id<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
										
													<input type="text" class="form-control  form-control-sm" id="account_id" onclick="management.selectCreditAccount('account_id')" placeholder="Select Data">
														
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Movement Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_movement_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="movement_type"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Transaction Purpose : </label>
												<div class="col-sm-7 col-form-label" id="form-group_transaction_purpose">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="transaction_purpose"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Other Transaction Purpose Description :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="other_transaction_purpose_description">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Installment Number :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="installment_number">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Currency<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_currency">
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
												<label class="col-sm-5 col-form-label textRight">Transaction Amount in Original Currency<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="transaction_amount_in_original_currency">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">From or To Transaction Type : </label>
												<div class="col-sm-7 col-form-label" id="form-group_from_or_to_transaction_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="from_or_to_transaction_type"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Beneficiary or Sender Name :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="beneficiary_or_sender_name">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Country of Beneficiary or Sender : </label>
												<div class="col-sm-7 col-form-label" id="form-group_country_of_beneficiary_or_sender">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="country_of_beneficiary_or_sender"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Relationship with Beneficiary or Sender : </label>
												<div class="col-sm-7 col-form-label" id="form-group_relationship_with_beneficiary_or_sender">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="relationship_with_beneficiary_or_sender"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Underlying Owner Name :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="underlying_owner_name">
												</div>
											</div>
										</div>
										
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5"></div>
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
				

				<div class="row">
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
										<table class="mb-0 table table-bordered" id="tableAddDataRelatedLoanorInvestment" style="table-layout: fixed; fixed;width: 2500px; z-index: 99999;">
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
																data-target-input="nearest" onchange="management.getListBOTReferenceDocument($('#BOTReferenceDocument_data_date').val())">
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
				</div>

				<div class="row">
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
																data-target-input="nearest" onchange="management.getListRelatedDepositAccount($('#RelatedDepositAccount_data_date').val())">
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
