<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Debt
					Restructuring</h5>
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
								<h5 class="card-title" style="text-align: center;">Debt
									Restructuring</h5>
								<form role="form" id="degtRestructuringMethodForm"
									autocomplete="off" onsubmit="return false;"
									action="return false;">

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
														data-target-input="nearest"  onchange="management.getListDebtMain()">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#datadate" id="data_date" name="data_date"  />
														<div class="input-group-append" data-target="#datadate"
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
													class="col-sm-5 col-form-label textRight">Debt
													Restructuring Date <i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="debtrestructuringdate"
														data-target-input="nearest" >
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#debtrestructuringdate"
															id="debt_restructuring_date"
															name="debt_restructuring_date" />
														<div class="input-group-append"
															data-target="#debtrestructuringdate"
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
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Account
													ID <i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="account_id"
														onclick="management.selectCreditAccount('account_id')"
														placeholder="Select Data">
												</div>
											</div>
										</div>



										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Pre-DR
													Asset and Contingent Class <i class="fas fa-asterisk"></i>
													:
												</label>
												<div class="col-sm-7 col-form-label"
													id="form-group_pre_dr_asset_and_contingent">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;"
														id="pre_dr_asset_and_contingent_class">
													</select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Days Past
													Due <i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="days_past_due">
												</div>
											</div>
										</div>



										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Post-DR
													Outstanding Amount in Baht <i
													class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="post_dr_outstanding_amount_in_baht">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Post-DR
													Interest Amount in Baht <i
													class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="post_dr_interest_amount_in_baht">
												</div>
											</div>
										</div>



										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Principal
													Hair Cut Amount in Baht <i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="principal_hair_cut_amount_in_baht">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Interest
													Hair Cut Amount in Baht <i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="interest_hair_cut_amount_in_baht">
												</div>
											</div>
										</div>



										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Conditional
													Principal Hair Cut in Baht : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="conditional_principal_hair_cut_amount_in_baht">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Conditional
													Interest Hair Cut Amount in Baht : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="conditional_interest_hair_cut_amount_in_baht">
												</div>
											</div>
										</div>


										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Modification Gain/Loss Amount in Baht <i
													class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="modification_gain_loss_amount_in_baht">
													<!-- <input type="text" class="form-control  form-control-sm" id="dept_code"> -->
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">DR Policy
													Group : </label>
												<div class="col-sm-7 col-form-label">
													<select
														class="form-control flex-fill form-control-sm select2"
														id="dr_policy_group" style="width: 100%;"></select>
													<!-- 													<input type="text" class="form-control  form-control-sm" id="dept_code"> -->
												</div>
											</div>
										</div>


										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">New Money
													Date : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="newmoneydate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#newmoneydate" id="new_money_date"
															name="new_money_date" />
														<div class="input-group-append"
															data-target="#newmoneydate" data-toggle="datetimepicker">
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
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Dept Code
													<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<select
														class="form-control flex-fill form-control-sm select2"
														id="dept_code" style="width: 80px;"></select>
													<!-- 													<input type="text" class="form-control  form-control-sm" id="dept_code"> -->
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
								<h5 class="card-title" style="text-align: center;">Debt
									Restructuring Method</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddCounterpartyDebtorGroup"
											onclick="management.addDebtRestructuringMethod()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteCounterpartyDebtorGroup"
											onclick="management.deleteDebtRestructuringMethod()">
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
													<th width="140px" >Data Date <i class="fas fa-asterisk"></i></th>
													<th width="210px">Debt Restructuring Date <i
														class="fas fa-asterisk"></i></th>
													<th >Account Id <i class="fas fa-asterisk"></i></th>
													<th>DR Method <i class="fas fa-asterisk"></i></th>
													<th>Other DR Method Description</th>
												</tr>
											</thead>
											<tbody id="dataTableEditDebtRestructuringMethod">

											</tbody>

											<tfoot id="dataTableAddDebtRestructuringMethod"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmDebtRestructuringMethod()"></i>
														<i class="fas fa-times" aria-hidden="true"
														onclick="management.cancelDebtRestructuringMethod()"></i>
														</td>
													<td >
														<div class="form-group">
															<div class="input-group date"
																id="reservationdatedrmdatadate"
																name="reservationdatedrmdatadate"
																data-target-input="nearest" onchange="management.getListDebtRestructuringMethod()">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdatedrmdatadate"
																	id="drm_data_date" name="drm_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdatedrmdatadate"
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
															<div class="input-group date" id="reservationdatedrm"
																name="reservationdatedrm" data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdatedrm" id="drm_date"
																	name="drm_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdatedrm"
																	data-toggle="datetimepicker">
																	<div class="input-group-text">
																		<i class="fa fa-calendar"></i>
																	</div>
																</div>
															</div>
														</div>
													</td>
													<td >
														<div class="form-group" >
															<input type="text" id="drm_account_id"
																name="drm_account_id"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group" id="form-group_drm_dr_medtod">
															<select id="drm_dr_medtod" name="drm_dr_medtod"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
														</td>
													<td>
														<div class="form-group">
															<input type="text" id="drm_other_dr_method_description"
																name="drm_other_dr_method_description"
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
				<button type="button" class="btn btn-success btn-add" id="btn_save"
					onclick="management.submit();">Save</button>
				<!--  -->
			</div>
		</div>
	</div>
</div>