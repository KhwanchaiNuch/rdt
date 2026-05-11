<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New Collateral</h5>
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
								<h5 class="card-title" style="text-align: center;">Collateral</h5>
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
														data-target-input="nearest">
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
												<label class="col-sm-5 col-form-label textRight">Collateral 
													ID<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="collateral_id">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Collateral Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_collateral_type">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="collateral_type"></select>
												</div>
											</div>
										</div>
										

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Collateral Registration Flag : </label>
												<div class="col-sm-7 col-form-label" id="form-group_collateral_registration_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="collateral_registration_flag"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Collateral Provision Flag<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_collateral_provision_flag">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="collateral_provision_flag"></select>
												</div>
											</div>
										</div>

									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Collateral Status<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label" id="form-group_collateral_status">
													<select class="form-control select2  form-control-sm"
														style="width: 100%;" id="collateral_status"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Remark : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="remark_1">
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
								<h5 class="card-title" style="text-align: center;">Collateral x Id</h5>
								<div class="row">
									<div class="col-lg-12">
										<button type="button" class="btn btn-success btn-sm btn-add"
											id="btnAddCollateralxId"
											onclick="management.addCollateralxId()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-plus"></i></span> Add
										</button>
										<button type="button" class="btn btn-danger btn-sm"
											id="btnDeleteCollateralxId"
											onclick="management.deleteCollateralxId()">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fas fa-trash-alt"></i></span> Delete
										</button>
									</div>
								</div>
								<div class="row">
									<div class="col-lg-12">
										<table class="mb-0 table table-bordered"
											id="tableAddDataCollateralxId"
											style="table-layout: fixed;">
											<thead>
												<tr>
													<th width="80px">Action</th>
													<th width="140px">Data Date <i class="fas fa-asterisk"></i></th>
													<th>Collateral Reference_type <i class="fas fa-asterisk"></i></th>
													<th>Collateral Reference <i class="fas fa-asterisk"></i></th>
													<th>DOPA Location</th>
													<th>DOL Location</th>

												</tr>
											</thead>
											<tbody id="dataTableEditCollateralxId">

											</tbody>
											<tfoot id="dataTableAddCollateralxId"
												style="display: none">
												<tr>
													<td class="action"><i class="fas fa-check"
														aria-hidden="true"
														onclick="management.confirmCollateralxId()"></i>
														<i class="fas fa-times" aria-hidden="true"
														onclick="management.cancelCollateralxId()"></i></td>
													<td>
														<div class="form-group">
															<div class="input-group date"
																id="reservationdateCollateralxId"
																name="reservationdateCollateralxId"
																data-target-input="nearest">
																<input type="text"
																	class="form-control datetimepicker-input form-control-sm"
																	data-target="#reservationdateCollateralxId"
																	id="CollateralxId_data_date"
																	name="CollateralxId_data_date" />
																<div class="input-group-append"
																	data-target="#reservationdateCollateralxId"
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
															id="form-group-CollateralxId_collateral_reference_type">
															<select id="CollateralxId_collateral_reference_type"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>													<td>
														<div class="form-group">
															<input type="text"
																id="CollateralxId_collateral_reference"
																class="form-control  form-control-sm">
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group-CollateralxId_dopa_location">
															<select id="CollateralxId_dopa_location"
																class="form-control select2  form-control-sm"
																style="width: 100%;"></select>
														</div>
													</td>
													<td>
														<div class="form-group"
															id="form-group-CollateralxId_dol_location">
															<select id="CollateralxId_dol_location"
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
				<div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align: center;">Land</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_Land_data_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_Land_data_date" id="Land_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_Land_data_date"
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
												<label class="col-sm-5 col-form-label textRight">Land Ownership Flag : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Land_land_ownership_flag"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Country<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Land_country"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Dopa  Location
													Scheme : </label>
												<div class="col-sm-7 col-form-label" id="form-group-CollateralxId_dol_location">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Land_dopa_location"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Dol Location : </label>
												<div class="col-sm-7 col-form-label" id="form-group-CollateralxId_dol_location">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Land_dol_location"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Land Area<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Land_land_area">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Latitude : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Land_latitude">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Longitude : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Land_longitude">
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
								<h5 class="card-title" style="text-align: center;">Building</h5>
								<form role="form" autocomplete="off" onsubmit="return false;"
									action="return false;">
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Data
													Date<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_Building_data_date"
														data-target-input="nearest">
														<input type="text"
															class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_Building_data_date" id="Building_data_date"
															name="data_date" />
														<div class="input-group-append"
															data-target="#reservationdate_Building_data_date"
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
												<label class="col-sm-5 col-form-label textRight">Property Type<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Building_property_type"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Country<i class="fas fa-asterisk"></i> : </label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Building_country"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Dopa  Location
													Scheme : </label>
												<div class="col-sm-7 col-form-label" id="form-group-CollateralxId_dol_location">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Building_dopa_location"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Dol Location : </label>
												<div class="col-sm-7 col-form-label" id="form-group-CollateralxId_dol_location">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Building_dol_location"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Developer Type : </label>
												<div class="col-sm-7 col-form-label" id="form-group-CollateralxId_dol_location">
													<select class="form-control select2  form-control-sm" style="width: 100%;"  id="Building_developer_type"></select>
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Project Name : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Building_project_name">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Building Completion Year : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Building_building_completion_year">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Number Of Floor : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Building_number_of_floor">
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Floor Number : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Building_floor_number">
												</div>
											</div>
										</div>
									</div>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Area Utilization : </label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control  form-control-sm"
														id="Building_area_utilization">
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