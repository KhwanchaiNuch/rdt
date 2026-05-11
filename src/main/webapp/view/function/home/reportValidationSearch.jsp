
<!-- <div class="app-main__inner"> -->
<div class="row">
	<div class="col-lg-12">
		<div class="app-page-title">
			<div class="page-title-wrapper">
				<div class="page-title-heading">
					<div>
						<h4>Reports Validation Status</h4>
						<div class="page-title-subheading"></div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>


<!-- SEARCH   -->
<div class="row">
	<div class="col-lg-12">
		<div class="" styleX="position: absolute;right: 0;  ">
			<form class="form-inline">
				<div class="position-relative form-group margin-right-10"
					>
					<label class="mr-sm-2">Entity Group: </label> <select
						class="form-control select2  form-control-sm"
						onchange="home.setReportValSetEntity();" style="width: 150px;"
						id="data_type">


					</select>
				</div>
				<div class="position-relative form-group margin-right-10"
				>
					<input type="checkbox" id="inpReportValShowAll"
						class="fo rm-control form-control-sm margin-right-5"> <label
						class="mr-sm-2  margin-right-20" for="inpReportValShowAll">
						Show All Reports </label>

				</div>
				<div class="position-relative form-group margin-right-10"
					>
					<label for="examplePassword22" class="mr-sm-2"> Frequency :
					</label> <select class="form-control flex-fill form-control-sm select2"
						id="searc_frequency_val" style="width: 100px;">
						<option value="ALL">All</option>
						<option value="Daily">Daily</option>
						<option value="Monthly">Monthly</option>
						<option value="Quarterly">Quarterly</option>
						<option value="Yearly">Yearly</option>
					</select>
				</div>
				<div class="position-relative form-group margin-right-10"
			>
					<label for="examplePassword22" class="mr-sm-2"> Status : </label> <select
						class="form-control flex-fill form-control-sm select2"
						id="searc_status_val" style="width: 100px;">
						<option value="ALL">All</option>
						<option value="1">Failed</option>
						<option value="2">Completed</option>
						<option value="3">Waiting</option>

					</select>
				</div>

				<div class="position-relative form-group margin-right-10">

					<label class="mr-sm-2">Data Date : </label>
					<div class="input-group date" id="reservationdatereportV"
						data-target-input="nearest">

						<input type="text"
							class="form-control datetimepicker-input form-control-sm"
							data-target="#reservationdatereportV" id="reportValidationDate"
							name="data_date_cross" />
						<div class="input-group-append"
							data-target="#reservationdatereportV"
							data-toggle="datetimepicker">
							<div class="input-group-text">
								<i class="fa fa-calendar"></i>
							</div>
						</div>
					</div>

				</div>
				<div class="position-relative form-group">
					<button type="button" class="btn btn-success"
						onclick="home.searchReportValidation()">
						<span class="btn-icon-wrapper pr-2 opacity-7"> <i
							class="fa fa-search fa-w-20"></i>
						</span> SEARCH
					</button>
				</div>
				&nbsp;
				<div class="position-relative form-group">
					<button type="button" class="btn btn-success"
								onclick="home.exportReportValidation();">
						<span class="btn-icon-wrapper pr-2 opacity-7"> <i
							class="fa fa-file-export fa-w-20"></i>
						</span> Export
					</button>
				</div>
			</form>
		</div>
	</div>
</div>


