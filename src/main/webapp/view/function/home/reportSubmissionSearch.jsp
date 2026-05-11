
<!-- <div class="app-main__inner"> -->
<div class="row">
	<div class="col-lg-12">
		<div class="app-page-title">
			<div class="page-title-wrapper">
				<div class="page-title-heading">
					<div>
						<h4>Reports Submission Status</h4>
						<div class="page-title-subheading"></div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<div class="row">
	<div class="col-lg-12">
		<div class="" style="">
			<form class="form-inline">
				<label class="mr-sm-2">Entity Group: </label>
				<div class="position-relative form-group margin-right-5">
					<select class="form-control select2  form-control-sm"
						onchange="home.setReportSubEntity();" style="width: 150px;"
						id="data_type_sub">


					</select>
				</div>
				<div class="position-relative form-group margin-right-5">
					<input type="checkbox" id="inpReportSubmissionShowAll"
						value="false" class="fo rm-control form-control-sm margin-right-5">
					<label class="mr-sm-2" for="inpReportSubmissionShowAll">
						Show All Reports </label>
				</div>
				<div class="position-relative form-group margin-right-5">

					<label for="examplePassword22" class="mr-sm-2"> Frequency :
					</label> <select class="form-control flex-fill form-control-sm select2"
						id="searc_report_sub" style="width: 100px;">
						<option value="ALL">All</option>
						<option value="D">Daily</option>
						<option value="M">Monthly</option>
						<option value="Q">Quarterly</option>
						<option value="Y">Yearly</option>
					</select>
				</div>
				<div class="position-relative form-group margin-right-5">
					<label for="examplePassword22" class="mr-sm-2"> Report Status : </label> <select
						class="form-control flex-fill form-control-sm select2"
						id="searc_status_sub" style="width: 200px;">
						<option value="ALL">All</option>
						<option value="0">0-Waiting Data</option>
						<option value="1">1-Pending correction</option>
						<option value="2">2-Failed validation</option>
						<option value="3">3-Passed validation</option>
						<option value="4">4-Failed cross validation</option>
						<option value="5">5-Passed cross validation</option>
						<option value="6">6-Approved</option>
						<option value="7">7-Submit BOT</option>
						<option value="8">8-Failed BOT Validation</option>
						<option value="9">9-Completed</option>

					</select>
				</div>
				<div class="position-relative form-group">

					<label class="mr-sm-2">Data Date : </label>
					<div class="input-group date" id="reservationdatereportS"
						data-target-input="nearest">

						<input type="text"
							class="form-control datetimepicker-input form-control-sm"
							data-target="#reservationdatereportS" id="reportSubmissionDate"
							name="data_date_cross" />
						<div class="input-group-append"
							data-target="#reservationdatereportS"
							data-toggle="datetimepicker">
							<div class="input-group-text">
								<i class="fa fa-calendar"></i>
							</div>
						</div>
					</div>

					<!-- <label class="mr-sm-2">
											Date:
										</label>
										<input name="text" id="reportSubmissionDate" ng-model="inpReportSubmissionDate" type="text" class="form-control  form-control-sm" style="width:120px">
										<div style="position:absolute;right:2px;" class="input-group-append" data-target="#reservationdate" data-toggle="datetimepicker">
											<div class="input-group-text"><i class="fa fa-calendar"></i></div>
										</div> -->
				</div>
				&nbsp;&nbsp;
				<div class="position-relative form-group">
					<button type="button" class="btn btn-success"
						onclick="home.searchReportSubmission();">
						<span class="btn-icon-wrapper pr-2 opacity-7"> <i
							class="fa fa-search fa-w-20"></i>
						</span> SEARCH
					</button>
				</div>
				&nbsp;
				<div class="position-relative form-group">
					<button type="button" class="btn btn-success"
								onclick="home.exportReportSubmission();">
						<span class="btn-icon-wrapper pr-2 opacity-7"> <i
							class="fa fa-file-export fa-w-20"></i>
						</span> Export
					</button>
				</div>
			</form>
		</div>
	</div>
</div>



<!-- 					<div class="row">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<table class="table table-bordered table-striped" id="table">
										<thead
											<tr>
												<th width="80px" class="text-center rounded-left-10" >Item</th>
												<th width="240px" class="text-center">Entity Name</th>
												<th width="40px" class="text-center">ABBR</th>
												<th width="40px" class="text-center">Status</th>
												<th width="100px" class="text-center">Pending Info</th>
											</tr>
										</thead>
										<tbody id="dataTable">

										</tbody>
									</table>

								</div>
							</div>
						</div>
					</div> -->
<!-- </div> -->
