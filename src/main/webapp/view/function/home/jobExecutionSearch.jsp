					<div class="row">
						<div class="col-lg-12">
							<div class="app-page-title">
		                        <div class="page-title-wrapper">
		                            <div class="page-title-heading">
		                                	<div>
												<h4>Job Execution Status</h4>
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
							<div class="" style="left: 0;  ">
								<form class="form-inline">
									<div class="position-relative form-group margin-right-10">
										<input type="checkbox" id="sysBatJob"  
											
											value ="false"
											class="fo rm-control form-control-sm margin-right-5">
										<label class="mr-sm-2" for="sysBatJob">
											Show System Batch Job
										</label>
									</div>
									<div class="position-relative form-group margin-right-10">
									 <label class="mr-sm-2">Date : </label>
							<div class="input-group date" id="reservationdateE"
								data-target-input="nearest">

								<input type="text"
									class="form-control datetimepicker-input form-control-sm"
									data-target="#reservationdateE" id="jobExeDate"
									name="data_date_cross" />
								<div class="input-group-append"
									data-target="#reservationdateE"
									data-toggle="datetimepicker">
									<div class="input-group-text">
										<i class="fa fa-calendar"></i>
									</div>
								</div>
							</div> 
									<!-- <label for="examplePassword22" class="mr-sm-2">
											Date:
										</label>
										<input name="text" id="jobExeDate" ng-model="inpJobExeDate" type="text" class="form-control  form-control-sm" style="width:120px">
										<div style="position:absolute;right:2px;" class="input-group-append" data-target="#reservationdate" data-toggle="datetimepicker">
											<div class="input-group-text"><i class="fa fa-calendar"></i></div>
										</div>  -->
										
										
									</div>

									<div class="position-relative form-group">
										<button type="button" class="btn btn-success"
													onclick="home.searchJobExecution();">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fa fa-search fa-w-20"></i>
											</span> SEARCH
										</button>
									</div>
									&nbsp;
									<div class="position-relative form-group">
										<button type="button" class="btn btn-success"
													onclick="home.exportTableToExcel()();">
											<span class="btn-icon-wrapper pr-2 opacity-7"> <i
												class="fa fa-file-export fa-w-20"></i>
											</span> Export
										</button>
									</div>
								</form>
							</div>
						</div>
					</div>
					