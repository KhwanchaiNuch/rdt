<%@ page language="java" contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true" id="editModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="modaltitle">Add New SBE</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="row">
					<div class="col-lg-12">
						<div class="main-card mb-3 card">
							<div class="card-body">
								<h5 class="card-title" style="text-align:center;">ข้อมูลพฤติกรรมที่ผิดปกติรายลูกค้า (SBE)</h5>
								<form role="form" id="sbeForm" autocomplete="off" onsubmit="return false;">

									<%-- Row 1: Data Date --%>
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
									</div>

									<%-- Row 2: Reference Number | Behavioral Nature --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">เลขที่อ้างอิง <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="reference_number"/>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ลักษณะพฤติกรรม <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="behavioral_nature"/>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 3: Behavior Description | ID Type --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">คำอธิบายพฤติกรรม และเหตุอันควรสงสัย :</label>
												<div class="col-sm-7 col-form-label">
													<textarea class="form-control form-control-sm" id="behavior_description" rows="2"></textarea>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ประเภทของเลขที่อ้างอิงบุคคล/นิติบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="types_reference_numbers_juristic_person"></select>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 4: Country | Reference Number Juristic --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ประเทศที่ออกเลขที่อ้างอิงบุคคล/นิติบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="country_reference_numbers_juristic_person"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">เลขที่อ้างอิงบุคคล/นิติบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="reference_number_juristic_person"/>
												</div>
											</div>
										</div>
									</div>

									<%-- Person Search Panel --%>
									<div class="form-row" id="sbe-person-search-bar">
										<div class="col-md-1"></div>
										<div class="col-md-10">
											<div style="background:#f0faf8;border:1px solid #80cbc4;border-radius:6px;padding:8px 12px;margin-bottom:8px;">
												<span style="font-size:13px;color:#2e7d6e;">ค้นหาบุคคลอ้างอิง :</span>
												<a href="javascript:void(0)" onclick="management.togglePersonSearch()" id="sbe-person-search-link"
													style="margin-left:8px;font-size:13px;color:#1a5c52;text-decoration:underline;">
													<i class="fas fa-search"></i> click to select
												</a>
												<a href="javascript:void(0)" onclick="management.clearPersonSearch()"
													style="margin-left:8px;font-size:13px;color:#cc3333;" title="ล้างข้อมูล">&#10005;</a>
											</div>
											<div id="sbe-person-search-panel" style="display:none;border:1px solid #80cbc4;border-radius:6px;padding:10px;background:#f0faf8;margin-bottom:8px;">
												<div style="display:flex;gap:8px;margin-bottom:8px;align-items:center;">
													<input type="text" id="sbe-person-keyword" class="form-control form-control-sm" placeholder="ค้นหาด้วยเลขที่อ้างอิง หรือ ชื่อ" style="max-width:320px;" onkeydown="if(event.key===\'Enter\')management.searchSbePerson();"/>
													<button type="button" class="btn btn-sm" id="sbe-person-search-btn" onclick="management.searchSbePerson()" style="background:#5aab9b;color:#fff;border:none;">
														<i class="fas fa-search"></i> ค้นหา
													</button>
												</div>
												<div style="max-height:200px;overflow-y:auto;">
													<table class="table table-bordered table-sm table-hover" style="font-size:12px;margin-bottom:0;">
														<thead style="background:#5aab9b;color:#fff;">
															<tr>
																<th>เลขที่อ้างอิง</th>
																<th>ชื่อ-นามสกุล</th>
																<th>Data Date</th>
															</tr>
														</thead>
														<tbody id="sbe-person-result">
															<tr><td colspan="3" style="text-align:center;color:#aaa;">กรุณาค้นหา</td></tr>
														</tbody>
													</table>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 5: Flag Type Person | Title --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Flag ประเภทบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="flag_type_person"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">คำนำหน้าชื่อ (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="title"/>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 6: Name | Middle Name --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ชื่อ (เจ้าของบัญชีที่พบความผิดปกติ) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="name"/>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ชื่อกลาง (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="middle_name"/>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 7: Last Name | Address --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">นามสกุล (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="last_name"/>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ที่อยู่ปัจจุบัน (เจ้าของบัญชีที่พบความผิดปกติ) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<textarea class="form-control form-control-sm" id="address" rows="2"></textarea>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 8: Zip Code | Occupation --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">รหัสไปรษณีย์ของที่อยู่ปัจจุบัน (เจ้าของบัญชีที่พบความผิดปกติ) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="zip_code"/>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">อาชีพ (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="occupation"></select>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 9: Business Type | Monthly Income --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ประเภทธุรกิจหลัก (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="business_type_code"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">รายได้ต่อเดือน (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="monthly_income"/>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 10: Registered Capital | Account Detail --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">ทุนจดทะเบียน (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
												<div class="col-sm-7 col-form-label">
													<input type="text" class="form-control form-control-sm" id="registered_capital"/>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">รายละเอียดบัญชีที่พบความผิดปกติ :</label>
												<div class="col-sm-7 col-form-label">
													<textarea class="form-control form-control-sm" id="account_detail" rows="2"></textarea>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 11: Flag Bank | Flag e-Money --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Flag บัญชีเงินฝากธนาคาร <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="flag_bank_deposit_account"></select>
												</div>
											</div>
										</div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">Flag บัญชีเงินอิเล็กทรอนิกส์ (e-Money) <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<select class="form-control form-control-sm select2" style="width:100%;" id="flag_electronic_money_account"></select>
												</div>
											</div>
										</div>
									</div>

									<%-- Row 12: Date Abnormality | Dept Code --%>
									<div class="form-row">
										<div class="col-md-1"></div>
										<div class="col-md-5">
											<div class="position-relative row form-group">
												<label class="col-sm-5 col-form-label textRight">วันที่พบความผิดปกติ <i class="fas fa-asterisk"></i> :</label>
												<div class="col-sm-7 col-form-label">
													<div class="input-group date" id="reservationdate_abnormality" data-target-input="nearest">
														<input type="text" class="form-control datetimepicker-input form-control-sm"
															data-target="#reservationdate_abnormality" id="date_abnormality_discovered"/>
														<div class="input-group-append" data-target="#reservationdate_abnormality" data-toggle="datetimepicker">
															<div class="input-group-text"><i class="fa fa-calendar"></i></div>
														</div>
													</div>
												</div>
											</div>
										</div>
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
