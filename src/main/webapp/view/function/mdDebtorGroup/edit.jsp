<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Debtor Group</h5>
				<button type="button" class="close" data-dismiss="modal"
					aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="row" id="rowDebtorGroupForm">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Debtor Group</h5>
								<form role="form" id="degtorGroupForm" autocomplete="off"
									onsubmit="return false;" action="return false;">

									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Data Date<i
													class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate"
														data-target-input="nearest" onchange="management.getListDebtorGroup($('#data_date').val())">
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
													class="col-sm-5 col-form-label textRight">Debtor Group Id<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="debtor_group_id">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Debtor Group Name<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="debtor_group_name">
												</div>
											</div>
										</div>
										<div class="col-md-5" id="row_dept_code">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Dept Code
													<i class="fas fa-asterisk"></i> : </label>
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
								<h5 class="card-title" style="text-align: center;">Counterparty Debtor Group </h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddCounterpartyDebtorGroup"
											onclick="management.addCounterpartyDebtorGroup()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteCounterpartyDebtorGroup"
											onclick="management.deleteCounterpartyDebtorGroup()">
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
													<th>Debtor Group Id <i class="fas fa-asterisk"></i></th>
													<th>Counterparty Id <i
														class="fas fa-asterisk"></i></th>
													<th>Debtor Group Reason <i
														class="fas fa-asterisk"></i></th>
												</tr>
											</thead>
											<tbody id="dataTableEditCounterpartyDebtorGroup">

											</tbody>

											<tfoot id="dataTableAddCounterpartyDebtorGroup" style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmCounterpartyDebtorGroup()"></i> <i
														class="fas fa-times" aria-hidden="true"
														onclick="management.cancelCounterpartyDebtorGroup()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdatecounterparty"
																name="reservationdatecounterparty"
																data-target-input="nearest" onchange="management.getListCounterpartyDebtorGroup($('#counterparty_debtor_group_data_date').val())">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdatecounterparty"
																	id="counterparty_debtor_group_data_date"
																	name="counterpartydebtorgroup_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdatecounterparty"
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
															<input type="text" id="counterparty_debtor_group_debtor_group_id"
																name="counterparty_debtor_group_debtor_group_id"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group">
															<input type="text" id="counterparty_debtor_group_counterparty_id"
																name="counterparty_debtor_group_counterparty_id"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group_counterparty_debtor_group_reason">
															<select id="counterparty_debtor_group_reason"
																name="counterparty_debtor_group_reason"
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
				</div>
				
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
				<button type="button" class="btn btn-success btn-add"
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>
