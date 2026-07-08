<%@ page language="java" contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>RDT | ข้อมูลพฤติกรรมที่ผิดปกติรายลูกค้า (DS_SBE)</title>
<jsp:include page="layout/stylesheet.jsp" />
<jsp:include page="layout/script.jsp" />
<script src="../../resources/scripts/SbeSbr/md.js"></script>
<script src="../../resources/scripts/SbeSbr/management.js"></script>
</head>
<body>
	<input id="management" style="display:none;" value="${management}">
	<div class="app-container app-theme-white body-tabs-shadow fixed-sidebar fixed-header">
		<jsp:include page="layout/header.jsp" />
		<div class="app-main">
			<div class="app-main__outer">
				<div class="app-main__inner">

					<%-- Page Title --%>
					<div class="row">
						<div class="col-lg-12">
							<div class="app-page-title">
								<div class="page-title-wrapper">
									<div class="page-title-heading">
										<div class="page-title-icon">
											<i class="fas fa-user-shield"></i>
										</div>
										<div>
											<a href="/rdt/home" onclick="window.history.go(-1); return false;">
												<h4>ข้อมูลพฤติกรรมที่ผิดปกติรายลูกค้า (DS_SBE)</h4>
												<div class="page-title-subheading">Data Model Management / ข้อมูลพฤติกรรมที่ผิดปกติรายลูกค้า</div>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<%-- Search Panel --%>
					<div class="row row_search">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<div class="row">
										<div class="col-lg-12">
											<form class="form-group" autocomplete="off">
												<div class="form-row align-items-center">
													<div class="col-auto">
														<label class="mr-1 mb-0">งวดข้อมูล :</label>
													</div>
													<div class="col-auto">
														<div class="input-group date" id="datetimesearch_data_date" data-target-input="nearest">
															<input type="text" class="form-control flex-fill form-control-sm"
																data-inputmask-alias="datetime" data-inputmask-inputformat="dd/mm/yyyy"
																id="search_data_date" name="datetimesearch_data_date"/>
															<div class="input-group-append" data-target="#datetimesearch_data_date" data-toggle="datetimepicker">
																<div class="input-group-text"><i class="fa fa-calendar"></i></div>
															</div>
														</div>
													</div>
													<div class="col-auto ml-2">
														<label class="mr-1 mb-0">เลขที่อ้างอิง :</label>
													</div>
													<div class="col-auto">
														<input type="text" class="form-control form-control-sm" id="search_reference_number">
													</div>
													<div class="col-auto ml-2">
														<label class="mr-1 mb-0">ประเภทของเลขที่อ้างอิงบุคคล/นิติบุคคล :</label>
													</div>
													<div class="col-auto">
														<select class="form-control form-control-sm select2" id="search_types_reference" style="min-width:220px;"></select>
													</div>
													<div class="col-auto ml-2">
														<label class="mr-1 mb-0">ประเทศที่ออกเลขที่อ้างอิงบุคคล/นิติบุคคล :</label>
													</div>
													<div class="col-auto">
														<select class="form-control form-control-sm select2" id="search_country_reference" style="min-width:200px;"></select>
													</div>
													<div class="col-auto ml-2">
														<label class="mr-1 mb-0">Dept Code :</label>
													</div>
													<div class="col-auto">
														<select class="form-control form-control-sm" id="search_dept_code" style="min-width:80px;"></select>
													</div>
												</div>
											</form>
										</div>
									</div>
									<div class="row">
										<div class="col-lg-12" style="text-align:center;">
											<button type="button" class="btn btn-success" onclick="page.nextPage('search');">
												<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-search fa-w-20"></i></span> SEARCH
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<%-- Table --%>
					<div class="row">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<div class="row">
										<div class="col-lg-12">
											<button type="button" class="btn btn-success btn-add" id="btn_add" onclick="management.add('add');">
												<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-plus fa-w-20"></i></span> Add SBE
											</button>
											<button type="button" class="btn btn-success" onclick="management.remove();">
												<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-times fa-w-20"></i></span> Remove
											</button>
											<span id="txtSelectRowDelete"></span>
											<span id="actionTable">
												<a id="actionPrevious" onclick="page.nextPage('Previous');">Previous <i class="fas fa-angle-double-left"></i></a>
												<span id="actionRemark">&nbsp;1000 shows at a time&nbsp;</span>
												<a id="actionNext" onclick="page.nextPage('Next');"><i class="fas fa-angle-double-right"></i> Next</a>
												<span>&nbsp;&nbsp;|&nbsp;</span>
											</span>
										</div>
									</div>
									<table class="table table-bordered table-striped" id="table">
										<thead>
											<tr>
												<th width="20px">
													<input type="checkbox" id="selectAllRows"
														onclick="$('#table input[name=selectRow]').prop('checked', this.checked).trigger('change')"
														title="Select All"> Action
												</th>
												<th>งวดข้อมูล</th>
												<th>เลขที่อ้างอิง</th>
												<th>ลักษณะพฤติกรรม</th>
												<th>ประเภทของเลขที่อ้างอิงบุคคล/นิติบุคคล</th>
												<th>ประเทศที่ออกเลขที่อ้างอิงบุคคล/นิติบุคคล</th>
												<th>เลขที่อ้างอิงบุคคล/นิติบุคคล</th>
												<th>Flag ประเภทบุคคล</th>
												<th>Dept Code</th>
											</tr>
										</thead>
										<tbody id="dataTable"></tbody>
									</table>
								</div>
							</div>
						</div>
					</div>

					<%-- Detail Panel --%>
					<div id="detail" style="display:none;">
						<div class="row" id="detailTitle">
							<div class="col-lg-12">
								<div class="app-page-title">
									<div class="page-title-wrapper">
										<div class="page-title-heading">
											<div class="page-title-icon">
												<i class="fa fa-database icon-gradient bg-ripe-malin"></i>
											</div>
											<div class="data-title" id="data-title">Reference : </div>
										</div>
										<div class="page-title-actions">
											<button type="button" class="btn btn-warning" onclick="management.edit('edit')" id="btn_edit">
												<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-edit fa-w-20"></i></span> Edit
											</button>
											<div class="d-inline-block dropdown">
												<button type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"
													class="btn-shadow dropdown-toggle btn btn-success" id="btn_history">
													<span class="btn-icon-wrapper pr-2 opacity-7"><i class="fa fa-business-time fa-w-20"></i></span> History
												</button>
												<div tabindex="-1" role="menu" aria-hidden="true" class="dropdown-menu dropdown-menu-right">
													<ul class="nav flex-column" id="listHistory"></ul>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>

						<%-- Common Header --%>
						<div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
										<h5 class="card-title pointer" onclick="page.showData('common-header');">
											COMMON HEADER <span id="common-header-icon"><i class="fas fa-angle-up"></i></span>
										</h5>
										<div class="form-row" id="common-header">
											<div class="row width-20"><label class="col-form-label">Create Date :&nbsp;</label><span id="txt_cre_dte_tme"></span></div>
											<div class="row width-20"><label class="col-form-label">Update Date :&nbsp;</label><span id="txt_upd_dte_tme"></span></div>
											<div class="row width-20"><label class="col-form-label">User ID :&nbsp;</label><span id="txt_user_id"></span></div>
											<div class="row width-20"><label class="col-form-label">Dept Code :&nbsp;</label><span id="txt_dept_code"></span></div>
											<div class="row width-20"><label class="col-form-label">System ID :&nbsp;</label><span id="txt_sys_id"></span></div>
										</div>
									</div>
								</div>
							</div>
						</div>

						<%-- SBE Detail --%>
						<div class="row">
							<div class="col-lg-12">
								<div class="main-card mb-3 card">
									<div class="card-body">
										<h5 class="card-title pointer" onclick="page.showData('section1');">
											ข้อมูลพฤติกรรมที่ผิดปกติรายลูกค้า <span id="section1-icon"><i class="fas fa-angle-up"></i></span>
										</h5>
										<form id="section1">
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-10">
															<div class="position-relative row form-group">
																<label class="col-sm-2 col-form-label textRight">งวดข้อมูล :</label>
																<div class="col-sm-10 col-form-label"><span id="txt_data_date"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">เลขที่อ้างอิง :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_reference_number"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ลักษณะพฤติกรรม :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_behavioral_nature"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">คำอธิบายพฤติกรรม และเหตุอันควรสงสัย :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_behavior_description"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ประเภทของเลขที่อ้างอิงบุคคล/นิติบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_types_reference_numbers_juristic_person"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ประเทศที่ออกเลขที่อ้างอิงบุคคล/นิติบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_country_reference_numbers_juristic_person"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">เลขที่อ้างอิงบุคคล/นิติบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_reference_number_juristic_person"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">Flag ประเภทบุคคล (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_flag_type_person"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">คำนำหน้าชื่อ (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_title"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ชื่อ (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_name"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ชื่อกลาง (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_middle_name"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">นามสกุล (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_last_name"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ที่อยู่ปัจจุบัน (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_address"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">รหัสไปรษณีย์ของที่อยู่ปัจจุบัน (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_zip_code"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">อาชีพ (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_occupation"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ประเภทธุรกิจหลัก (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_business_type_code"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">รายได้ต่อเดือน (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_monthly_income"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">ทุนจดทะเบียน (เจ้าของบัญชีที่พบความผิดปกติ) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_registered_capital"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">รายละเอียดบัญชีที่พบความผิดปกติ :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_account_detail"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">Flag บัญชีเงินฝากธนาคาร :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_flag_bank_deposit_account"></span></div>
															</div>
														</div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">Flag บัญชีเงินอิเล็กทรอนิกส์ (e-Money) :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_flag_electronic_money_account"></span></div>
															</div>
														</div>
													</div>
													<div class="form-row">
														<div class="col-md-1"></div>
														<div class="col-md-5">
															<div class="position-relative row form-group">
																<label class="col-sm-5 col-form-label textRight">วันที่พบความผิดปกติ :</label>
																<div class="col-sm-7 col-form-label"><span id="txt_date_abnormality_discovered"></span></div>
															</div>
														</div>
													</div>
											</form>
									</div>
								</div>
							</div>
						</div>
					</div>

				</div>
			</div>
		</div>
	</div>

	<jsp:include page="layout/loading.jsp" />
	<jsp:include page="function/mdSbeSbr/edit.jsp" />
	<jsp:include page="function/mdSbeSbr/delete.jsp" />
	<jsp:include page="layout/history.jsp" />

	<script>
	$(document).on('change', '#table input[name="selectRow"]', function() {
		var $all = $('#table input[name="selectRow"]');
		var $checked = $all.filter(':checked');
		$('#selectAllRows').prop('checked', $all.length > 0 && $checked.length === $all.length);
	});
	</script>
</body>
</html>
