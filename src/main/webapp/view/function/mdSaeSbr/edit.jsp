<%@ page language="java" contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New SAE</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align:center;">ผลการตรวจสอบ EDD (SAE)</h5>
								<form role="form" id="saeForm" autocomplete="off" onsubmit="return false;">

									<%-- Row 1: Data Date + Reference Number --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">งวดข้อมูล <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate" data-target-input="nearest">
														<input type="text" class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate" id="data_date" name="data_date"/>
														<div class="input-group-append" data-target="#reservationdate" data-toggle="datetimepicker">
															<div class="input-group-text"><i class="fa fa-calendar"></i></div>
														</div>
													</div>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">เลขที่อ้างอิง <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="reference_number"/>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 2: Type Person + Date EDD Finish --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ประเภทบุคคล/นิติบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="type_person_juristic"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">วันที่ EDD เสร็จสิ้น <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_edd" data-target-input="nearest">
														<input type="text" class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_edd" id="date_EDD_finish"/>
														<div class="input-group-append" data-target="#reservationdate_edd" data-toggle="datetimepicker">
															<div class="input-group-text"><i class="fa fa-calendar"></i></div>
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 3: Inspection Result + Detail Observed Behaviors --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ผลการตรวจสอบ <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="inspection_result"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">คำอธิบายพฤติกรรมที่พบเพิ่มเติมภายหลัง EDD :</label>
												<div class="col-sm-7 col-form-label">
													<textarea class="form-control form-control-sm" id="detail_observed_behaviors_after_EDD" rows="2"></textarea>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 4: Dept Code --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Dept Code <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" id="dept_code" style="min-width:100px;"></select>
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
				<button type="button" class="btn btn-success btn-add" onclick="management.submit();">Save</button>
			</div>
		</div>
	</div>
</div>
