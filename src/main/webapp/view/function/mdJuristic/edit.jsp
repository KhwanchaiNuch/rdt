<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Juristic
					Counterparty</h5>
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
								<h5 class="card-title" style="text-align: center;">JURISTIC
									COUNTERPARTY</h5>
								<form role="form" id="justicCounterpartyForm" autocomplete="off"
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
														data-target-input="nearest" onchange="management.getListJuristic($('#data_date').val())">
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
												<label class="col-sm-5 col-form-label textRight">Display
													Name : </label>
												<div class="col-sm-7 col-form-label">

													<input type="radio" id="radio_thai" name="display_name"
														value="Thai">   <label for="html">Thai</label>  
													<input type="radio" id="radio_english" name="display_name"
														value="English" checked="checked">   <label
														for="css">English</label>

												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Counterparty
													ID<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="counterparty_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Counterparty
													Type : </label>
												<div class="col-sm-7 col-form-label">
													<!-- 	<input type="text" class="form-control  form-control-sm" id="counterparty_type"> -->
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="counterparty_type">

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
													class="col-sm-5 col-form-label textRight">Title
													Thai : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="title_thai">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Registered
													Business Name Thai : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="registered_business_name_thai">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Title
													English : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="title_english">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Registered
													Business Name English : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="registered_business_name_english">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Registered
													Country Code : </label>
												<div class="col-sm-7 col-form-label">

													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="registered_country">

													</select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Nationality
													Of Headquarter : </label>
												<div class="col-sm-7 col-form-label">

													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="nationality_of_headquarter">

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
													class="col-sm-5 col-form-label textRight">JuristicDate
													: </label>
												<!-- <div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm" id="juristic_date">
												</div> -->
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationjuristicdate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationjuristicdate" id="juristic_date"
															name="juristic_date" />
														<div class="input-group-append"
															data-target="#reservationjuristicdate"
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
													class="col-sm-5 col-form-label textRight">Primary
													Business Type : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="primary_business_type">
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
													class="col-sm-5 col-form-label textRight">BOI Flag
													: </label>
												<div class="col-sm-7 col-form-label">
													<!-- <input type="number" class="form-control  form-control-sm" id="boi_flag"> -->
													<select class="form-control select2  form-control-sm"
														id="boi_flag" style="width: 100%;">
														<!-- <option value="0">0</option>
														<option value="1">1</option> -->
													</select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Adjust Flag : </label>
												<div class="col-sm-7 col-form-label">
													<!-- <input type="text" class="form-control  form-control-sm"
														id="adjust_flag"> -->
													<select class="form-control select2  form-control-sm"
														id="adjust_flag" style="width: 100%;">
													
													</select>
												</div>
											</div>
										</div>										
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5" id="row_dept_code">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Dept Code : </label>
												<div class="col-sm-7 col-form-label" id="div_dept_code">
													<select class="form-control select2  form-control-sm" id="dept_code" style="width: 100%;"></select>
												</div>
												<div class="col-sm-7 col-form-label" id="div_txtshow_dept_code" style="display: none;">
													<input type="text" class="form-control  form-control-sm" id="txtshow_dept_code" >
												</div>
											</div>
										</div>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>

				<div class="row" id="rowOrdinaryCounterpartyForm">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">ORDINARY
									COUNTERPARTY</h5>
								<form role="form" id="ordinaryCounterpartyForm"
									autocomplete="off" onsubmit="return false;"
									action="return false;">

									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Data Date<i
													class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="ordinary_reservationdate"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#ordinary_reservationdate"
															id="ordinary_data_date" name="data_date" />
														<div class="input-group-append"
															data-target="#ordinary_reservationdate"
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
												<label class="col-sm-5 col-form-label textRight">Display
													Name : </label>
												<div class="col-sm-7 col-form-label">
													<input type="radio" id="ordinary_radio_thai"
														name="ordinary_display_name" value="Thai">
													  <label for="html">Thai</label>   <input type="radio"
														id="ordinary_radio_english" name="ordinary_display_name"
														value="English" checked="checked">   <label
														for="css">English</label>

												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Counterparty
													ID<i class="fas fa-asterisk"></i> :
												</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_counterparty_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Counterparty
													Type : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="ordinary_counterparty_type"></select>
												</div>

											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Title
													Thai : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_title_thai">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">First
													Name Thai : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_first_name_thai">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Middle
													Name Thai : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_middle_name_thai">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Last Name
													Thai : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_last_name_thai">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Title
													English : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_title_english">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">First
													Name English : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_first_name_english">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Middle
													Name English : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_middle_name_english">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Last Name
													English : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="ordinary_last_name_english">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>

										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Country
													Of Residence : </label>
												<div class="col-sm-7 col-form-label">

													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="ordinary_country_of_residence">

													</select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Nationality
													: </label>
												<div class="col-sm-7 col-form-label">

													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="ordinary_nationality">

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
													class="col-sm-5 col-form-label textRight">Birthdate
													: </label>
												<div class="col-sm-7 col-form-label">

													<div class="input-group date"
														id="ordinary_reservationbirthdate"
														name="ordinary_reservationbirthdate"
														data-target-input="nearest">
														<input type="text"
															class="form-control flex-fill form-control-sm"
															data-inputmask-alias="datetime"
															data-inputmask-inputformat="dd/mm/yyyy"
															id="ordinary_birthdate" name="ordinary_birthdate" />
														<div class="input-group-append"
															data-target="#ordinary_reservationbirthdate"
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
													class="col-sm-5 col-form-label textRight">Adjust Flag : </label>
												<div class="col-sm-7 col-form-label">
													<!-- <input type="text" class="form-control  form-control-sm"
														id="ordinary_adjust_flag"> -->
													<select class="form-control select2  form-control-sm"
														id="ordinary_adjust_flag" style="width: 100%;">
													
													</select>
												</div>
											</div>
										</div>										
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5" id="row_dept_code">
											<div class="position-relative row form-group">
												<label for="exampleEmail"
													class="col-sm-5 col-form-label textRight">Dept Code
													: </label>
												<div class="col-sm-7 col-form-label" id="div_ordinary_dept_code">
													<select class="form-control select2  form-control-sm" id="ordinary_dept_code" style="width: 100%;"></select>													
												</div>
												
												<div class="col-sm-7 col-form-label" id="div_txtshow_ordinary_dept_code" style="display: none;">
													<input type="text" class="form-control  form-control-sm" id="txtshow_ordinary_dept_code" >
												</div>
											</div>
										</div>

									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
				<div id="tbChild">
					<div class="row">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<h5 class="card-title" style="text-align: center;">COUNTERPARTY
										X ID</h5>
									<div class="row">
										<div class="col-lg-12">
											<button type="button" class="btn btn-success btn-sm btn-add"
												id="btnAddCounterpartyXId"
												onclick="management.addCounterpartyXId()">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fas fa-plus"></i></span> Add
											</button>
											<button type="button" class="btn btn-danger btn-sm"
												id="btnDeleteCounterpartyXId"
												onclick="management.deleteCounterpartyXId()">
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
														<th width="140px">Data Date <i
															class="fas fa-asterisk"></i></th>
														<th>Identification Type <i class="fas fa-asterisk"></i></th>
														<th>Identification Type Country <i
															class="fas fa-asterisk"></i></th>
														<th>Identification Number</th>
														<th>Branch FI Code</th>
														<th>Adjust Flag</th>
														<th width="100px">Dept Code</th>
													</tr>
												</thead>
												<tbody id="dataTableEditCounterpartyXId">

												</tbody>

												<tfoot id="dataTableAddCounterpartyXId"
													style="display: none">
													<tr>
														<td class="action"><i class="fas fa-check"
															aria-hidden="true"
															onclick="management.confirmCounterpartyXId()"></i> <i
															class="fas fa-times" aria-hidden="true"
															onclick="management.cancelCounterpartyXId()"></i></td>
														<td>
															<div class="form-group">
																<div class="input-group date"
																	id="reservationdatecounterpartyxid"
																	name="reservationdatecounterpartyxid"
																	data-target-input="nearest" onchange="management.getListCounterpartyxId($('#counterpartyxid_data_date').val())">
																	<input type="text"
																		class="form-control datetimepicker-input form-control-sm"
																		data-target="#reservationdatecounterpartyxid"
																		id="counterpartyxid_data_date"
																		name="counterpartyxid_data_date" />
																	<div class="input-group-append"
																		data-target="#reservationdatecounterpartyxid"
																		data-toggle="datetimepicker">
																		<div class="input-group-text">
																			<i class="fa fa-calendar"></i>
																		</div>
																	</div>
																</div>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group_counterpartyxid_identification_type">
																<select id="counterpartyxid_identification_type"
																	name="counterpartyxid_identification_type"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group_counterpartyxid_identification_type_country">
																<select id="counterpartyxid_identification_type_country"
																	name="counterpartyxid_identification_type_country"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>

															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="text"
																	id="counterpartyxid_identification_number"
																	name="counterpartyxid_identification_number"
																	class="form-control  form-control-sm">
															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="text" id="counterpartyxid_branch_fi_code"
																	name="counterpartyxid_branch_fi_code"
																	class="form-control  form-control-sm">
															</div>
														</td>
														<td>
															<div class="form-group">
															<!-- 	<input type="text" id="counterpartyxid_adjust_flag"
																	name="counterpartyxid_adjust_flag"
																	class="form-control  form-control-sm"> -->
																<select id="counterpartyxid_adjust_flag"
																	name="counterpartyxid_adjust_flag"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group_counterpartyxid_dept_code">
																<select class="form-control select2  form-control-sm"
																	id="counterpartyxid_dept_code"
																	style="min-width: 100px;"></select>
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
					<div class="row" id="rowPersonalLoanProfileForm">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<h5 class="card-title" style="text-align: center;">PERSONAL
										LOAN PROFILE</h5>
									<div class="row">
										<div class="col-lg-12">
											<button type="button" class="btn btn-success btn-sm btn-add"
												id="btnAddPersonalLoanProfile"
												onclick="management.addPersonalLoanProfile()">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fas fa-plus"></i></span> Add
											</button>
											<button type="button" class="btn btn-danger btn-sm"
												id="btnDeletePersonalLoanProfile"
												onclick="management.deletePersonalLoanProfile()">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fas fa-trash-alt"></i></span> Delete
											</button>
										</div>
									</div>
									<div class="row">
										<div class="col-lg-12" style="overflow-x: scroll;">
											<table class="mb-0 table table-bordered"
												id="tableAddDataPersonalLoanProfile"
												style="table-layout: fixed; fixed; width: 1600px;">
												<thead>
													<tr>
														<th width="80px">Action</th>
														<th width="140px">Data Date <i
															class="fas fa-asterisk"></i></th>
														<th>Employment Status <i class="fas fa-asterisk"></i></th>
														<th>Employment Characteristic</th>
														<th>Occupation</th>
														<th>Original Occupation</th>
														<th>Income In Baht</th>
														<th>Other Debt Burden In Baht</i></th>
														<th>Contact Location</i></th>
														<th width="100px">Dept Code</th>

													</tr>
												</thead>
												<tbody id="dataTableEditPersonalLoanProfile">

												</tbody>
												<tfoot id="dataTableAddPersonalLoanProfile"
													style="display: none">
													<tr>
														<td class="action"><i class="fas fa-check"
															aria-hidden="true"
															onclick="management.confirmPersonalLoanProfile()"></i> <i
															class="fas fa-times" aria-hidden="true"
															onclick="management.cancelPersonalLoanProfile()"></i></td>
														<td>
															<div class="form-group">
																<div class="input-group date"
																	id="reservationdatecancelPersonalLoanProfile"
																	name="reservationdatecancelPersonalLoanProfile"
																	data-target-input="nearest" onchange="management.getListPersonalLoanProfile($('#personalloanprofile_data_date').val())">
																	<input type="text"
																		class="form-control datetimepicker-input form-control-sm"
																		data-target="#reservationdatecancelPersonalLoanProfile"
																		id="personalloanprofile_data_date"
																		name="personalloanprofile_data_date" />
																	<div class="input-group-append"
																		data-target="#reservationdatecancelPersonalLoanProfile"
																		data-toggle="datetimepicker">
																		<div class="input-group-text">
																			<i class="fa fa-calendar"></i>
																		</div>
																	</div>
																</div>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group-personalloanprofile_employment_status">
																<select id="personalloanprofile_employment_status"
																	name="personalloanprofile_employment_status"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group-personalloanprofile_employment_characteristicy">
																<select
																	id="personalloanprofile_employment_characteristic"
																	name="personalloanprofile_employment_characteristic"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group-personalloanprofile_occupation">
																<select id="personalloanprofile_occupation"
																	name="personalloanprofile_occupation"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="text"
																	id="personalloanprofile_original_occupation"
																	name="personalloanprofile_original_occupation"
																	class="form-control  form-control-sm"">

															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="text"
																	id="personalloanprofile_income_in_baht"
																	name="personalloanprofile_income_in_baht"
																	class="form-control  form-control-sm">

															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="text"
																	id="personalloanprofile_other_debt_burden_in_baht"
																	name="personalloanprofile_other_debt_burden_in_baht"
																	class="form-control  form-control-sm">

															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group-personalloanprofile_contact_location">
																<!-- <select id="personalloanprofile_contact_location" name="personalloanprofile_contact_location" class="form-control select2  form-control-sm" style="width: 100%;"></select> -->
																<input type="text"
																	id="personalloanprofile_contact_location"
																	name="personalloanprofile_contact_location"
																	class="form-control  form-control-sm"
																	onclick="management.selectMainFactoryLocation('personalloanprofile_contact_location')">

															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group_personalloanprofile_dept_code">
																<select class="form-control select2  form-control-sm"
																	id="personalloanprofile_dept_code"
																	style="min-width: 100px;"></select>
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
									<h5 class="card-title" style="text-align: center;">BUSINESS
										LOAN PROFILE</h5>
									<div class="row">
										<div class="col-lg-12">
											<button type="button" class="btn btn-success btn-sm btn-add"
												id="btnAddBusinessLoanProfile"
												onclick="management.addBusinessLoanProfile()">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fas fa-plus"></i></span> Add
											</button>
											<button type="button" class="btn btn-danger btn-sm"
												id="btnDeleteBusinessLoanProfile"
												onclick="management.deleteBusinessLoanProfile()">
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
														<th width="140px">Data Date <i
															class="fas fa-asterisk"></i></th>
														<th>Main Factory Country <i class="fas fa-asterisk"></i></th>
														<th>Main Factory Location</th>
														<th>Labor</th>
														<th>Domestic Income In Baht</th>
														<th>Export Income In Baht</th>
														<th>Standardized Firm Size <i class="fas fa-asterisk"></i></th>
														<th width="100px">Dept Code</th>

													</tr>
												</thead>
												<tbody id="dataTableEditBusinessLoanProfile">

												</tbody>
												<tfoot id="dataTableAddBusinessLoanProfile"
													style="display: none">
													<tr>
														<td class="action"><i class="fas fa-check"
															aria-hidden="true"
															onclick="management.confirmBusinessLoanProfile()"></i> <i
															class="fas fa-times" aria-hidden="true"
															onclick="management.cancelBusinessLoanProfile()"></i></td>
														<td>
															<div class="form-group">
																<div class="input-group date"
																	id="reservationdatecancelBusinessLoanProfile"
																	name="reservationdatecancelBusinessLoanProfile"
																	data-target-input="nearest" onchange="management.getListBusinessLoanProfile($('#businessloanprofile_data_date').val())">
																	<input type="text"
																		class="form-control datetimepicker-input form-control-sm"
																		data-target="#reservationdatecancelBusinessLoanProfile"
																		id="businessloanprofile_data_date"
																		name="businessloanprofile_data_date" />
																	<div class="input-group-append"
																		data-target="#reservationdatecancelBusinessLoanProfile"
																		data-toggle="datetimepicker">
																		<div class="input-group-text">
																			<i class="fa fa-calendar"></i>
																		</div>
																	</div>
																</div>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group-businessloanprofile_main_factory_country">
																<select id="businessloanprofile_main_factory_country"
																	name="businessloanprofile_main_factory_country"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group">
																<!-- 
															<select id="businessloanprofile_main_factory_location" name="businessloanprofile_main_factory_location" class="form-control select2  form-control-sm" style="width: 100%;"></select>
														 -->
																<input type="text"
																	id="businessloanprofile_main_factory_location"
																	name="businessloanprofile_main_factory_location"
																	class="form-control  form-control-sm"
																	onclick="management.selectMainFactoryLocation('businessloanprofile_main_factory_location')">

															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="text" id="businessloanprofile_labor"
																	name="businessloanprofile_labor"
																	class="form-control  form-control-sm">
															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="number"
																	id="businessloanprofile_domestic_income_in_baht"
																	name="businessloanprofile_domestic_income_in_baht"
																	class="form-control  form-control-sm">
															</div>
														</td>
														<td>
															<div class="form-group">
																<input type="number"
																	id="businessloanprofile_export_income_in_baht"
																	name="businessloanprofile_export_income_in_baht"
																	class="form-control  form-control-sm">
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group-businessloanprofile_standardized_firm_size">
																<select id="businessloanprofile_standardized_firm_size"
																	name="businessloanprofile_standardized_firm_size"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group_businessloanprofile_dept_code">
																<select class="form-control select2  form-control-sm"
																	id="businessloanprofile_dept_code"
																	style="min-width: 100px;"></select>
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

					<div class="row" id="rowRelationshipToReporterForm">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<h5 class="card-title" style="text-align: center;">Relationship
										To Reporter</h5>
									<div class="row">
										<div class="col-lg-12">
											<button type="button" class="btn btn-success btn-sm btn-add"
												id="btnAddRelationshipToReporter"
												onclick="management.addRelationshipToReporter()">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fas fa-plus"></i></span> Add
											</button>
											<button type="button" class="btn btn-danger btn-sm"
												id="btnDeleteRelationshipToReporter"
												onclick="management.deleteRelationshipToReporter()">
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
														<th width="140px">Data Date <i
															class="fas fa-asterisk"></i></th>
														<th>Relationship To Reporter Type <i
															class="fas fa-asterisk"></i></th>
														<th width="100px">Dept Code</th>

													</tr>
												</thead>
												<tbody id="dataTableEditRelationshipToReporter">

												</tbody>
												<tfoot id="dataTableAddRelationshipToReporter"
													style="display: none">
													<tr>
														<td class="action"><i class="fas fa-check"
															aria-hidden="true"
															onclick="management.confirmRelationshipToReporter()"></i>
															<i class="fas fa-times" aria-hidden="true"
															onclick="management.cancelRelationshipToReporter()"></i>
														</td>
														<td>
															<div class="form-group">
																<div class="input-group date"
																	id="reservationdateRelationshipToReporter"
																	name="reservationdateRelationshipToReporter"
																	data-target-input="nearest" onchange="management.getListRelationshipToReporter($('#relationshipToReporter_data_date').val())">
																	<input type="text"
																		class="form-control datetimepicker-input form-control-sm"
																		data-target="#reservationdateRelationshipToReporter"
																		id="relationshipToReporter_data_date"
																		name="relationshipToReporter_data_date" />
																	<div class="input-group-append"
																		data-target="#reservationdateRelationshipToReporter"
																		data-toggle="datetimepicker">
																		<div class="input-group-text">
																			<i class="fa fa-calendar"></i>
																		</div>
																	</div>
																</div>
															</div>
														</td>

														<td>
															<div class="form-group"
																id="form-group-relationship_to_reporter_type">
																<select id="relationship_to_reporter_type"
																	name="relationship_to_reporter_type"
																	class="form-control select2  form-control-sm"
																	style="width: 100%;"></select>
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group_relationshipToReporter_dept_code">
																<select class="form-control select2  form-control-sm"
																	id="relationshipToReporter_dept_code"
																	style="min-width: 100px;"></select>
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
									<h5 class="card-title" style="text-align: center;">COUNTERPARTY
										ENTITY</h5>
									<div class="row">
										<div class="col-lg-12">
											<button type="button" class="btn btn-success btn-sm btn-add"
												id="btnAddCounterpartyEntity"
												onclick="management.addCounterpartyEntity()">
												<span class="btn-icon-wrapper pr-2 opacity-7"> <i
													class="fas fa-plus"></i></span> Add
											</button>
											<button type="button" class="btn btn-danger btn-sm"
												id="btnDeleteCounterpartyEntity"
												onclick="management.deleteCounterpartyEntity()">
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
														<th width="140px">Data Date <i
															class="fas fa-asterisk"></i></th>
														<th>Entity Id <i class="fas fa-asterisk"></i></th>
														<th width="100px">Dept Code</th>

													</tr>
												</thead>
												<tbody id="dataTableEditCounterpartyEntity">

												</tbody>
												<tfoot id="dataTableAddCounterpartyEntity"
													style="display: none">
													<tr>
														<td class="action"><i class="fas fa-check"
															aria-hidden="true"
															onclick="management.confirmCounterpartyEntity()"></i> <i
															class="fas fa-times" aria-hidden="true"
															onclick="management.cancelCounterpartyEntity()"></i></td>
														<td>
															<div class="form-group">
																<div class="input-group date"
																	id="reservationdatecounterpartyEntity"
																	name="reservationdatecounterpartyEntity"
																	data-target-input="nearest">
																	<input type="text"
																		class="form-control datetimepicker-input form-control-sm"
																		data-target="#reservationdatecounterpartyEntity"
																		id="counterpartyentity_data_date"
																		name="counterpartyentity_data_date" />
																	<div class="input-group-append"
																		data-target="#reservationdatecounterpartyEntity"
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
																<input type="text" id="counterpartyentity_entity_id"
																	name="counterpartyentity_entity_id"
																	class="form-control  form-control-sm">
															</div>
														</td>
														<td>
															<div class="form-group"
																id="form-group_counterpartyentity_dept_code">
																<select class="form-control select2  form-control-sm"
																	id="counterpartyentity_dept_code"
																	style="min-width: 100px;"></select>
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
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal" id="btnCloseData" >Close</button>
				<button type="button" class="btn btn-success btn-add" id="btnSaveData"
					onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>