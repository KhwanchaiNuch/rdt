<%@page contentType="text/html; charset=UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<!DOCTYPE html>


<script
	src="${pageContext.servletContext.contextPath}/resources/scripts/crossValidation.js"></script>

<div class="row">
	<div class="col-lg-12">
		<div class="app-page-title">
			<div class="page-title-wrapper">
				<div class="page-title-heading">
					<div class="page-title-icon">
						<i class="fas fa-map-marker-alt"></i>
					</div>
					<div>
						<h4>Cross Validation</h4>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>



<div class="row row_search">
	<div class="col-lg-12">
		<div class="main-card mb-3 card">
			<div class="card-body">
				<div class="row" style="z-index: 9999999;">

					<div class="col-lg-12">
						<form class="form-group form-inline form-inline-fill">
							<label class="mr-sm-2">Date : </label>
							<div class="input-group date" id="reservationdatecross"
								data-target-input="nearest">

								<input type="text"
									class="form-control datetimepicker-input form-control-sm"
									data-target="#reservationdatecross" id="data_date_cross"
									name="data_date_cross" />
								<div class="input-group-append"
									data-target="#reservationdatecross"
									data-toggle="datetimepicker">
									<div class="input-group-text">
										<i class="fa fa-calendar"></i>
									</div>
								</div>
							</div>
							&nbsp; <label class="mr-sm-2">Frequency : </label> <select
								class="form-control select2  form-control-sm"
								style="width: 100px;" id="data_frequency">

								<option value="D">Daily</option>
								<option value="M">Monthly</option>
							</select>&nbsp; <label class="mr-sm-2">Validation Type :</label> <select
								class="form-control select2  form-control-sm"
								style="width: 90px;" id="search_validation_type">
								<option value="">All</option>
								<option value="F">Failed</option>
								<option value="P">Passed</option>

							</select> &nbsp;&nbsp;
							<button type="button" class="btn btn-success"
								onclick="pageCrossValidation.loadingpagecross();">
								<span class="btn-icon-wrapper pr-2 opacity-7"> <i
									class="fa fa-search fa-w-20"></i>
								</span> SEARCH
							</button>
						</form>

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
				<div class="row" style="top: 5px;">
					<div class="col-lg-12">
						<button type="button" class="btn btn-success btn-add" id="btn_add"
							onclick="pageCrossValidation.reValidate();">
							<span class="btn-icon-wrapper pr-2 opacity-7"> <i
								class="fa fa-plus fa-w-20"></i></span> Execute Cross Validation
						</button>

					</div>
				</div>



				<table class="table table-bordered table-striped"
					id="tableCrossValidation">
					<thead>
						<tr>
							<th>No</th>
							<th>Rule No</th>
							<th>Entity</th>
							<th>Data Set</th>
							<th>Validation detail</th>
							<th>RDT Amount</th>
							<th>DMS Amount</th>
							<th>Diff Amount</th>
							<th>Status</th>


						</tr>
					</thead>
					<tbody id="dataTableCrossValidation">

					</tbody>
				</table>


			</div>
		</div>
	</div>
</div>
<jsp:include page="layout/loading.jsp" />


