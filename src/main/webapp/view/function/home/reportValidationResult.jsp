					<div class="row">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<table class="table table-bordered table-striped" id="tableValidation">
								      	<colgroup>
								        	<col span="1" style="width: 5%;">
								        	<col span="1" style="width: 15%;">
								        	<col span="1" style="width: 5%">
								        	<col span="1" style="width: 30%">
								        	<col span="1" style="width: 10%">
								        	<col span="1" style="width: 10%">
								        	<col span="1" style="width: 5%">
								        	<col span="1" style="width: 10%">
								        	<col span="1" style="width: 10%">
								        </colgroup>
										<thead>
											<tr>
												<th class="text-center rounded-left-10" >No</th>
												<th class="text-center">Entity Group</th>
												<th class="text-center">ABBR</th>
												<th class="text-center">Entity Name</th>
												<th class="text-center">Frequency</th>
												<th class="text-center">Pending Error on</th>
												<th class="text-center">Status</th>
												<th class="text-center" >Errors/Rows</th>
												<th class="text-center">Total Rows</th>
											</tr>
										</thead>
										<tbody id="dataTableValidation">
											<!-- <tr ng-repeat="r in resultsReportValidation">
												<td class="text-center">{{r.seq_No}} </td>
												<td class="text-left"><span style="padding-left:20px;">{{r.Entity_Group}} </span></td>
												<td class="text-center">{{r.ABBR}}</td>
												<td class="text-left"><span style="padding-left:20px;">{{r.Entity_name}}</span></td>
												<td class="text-center">{{r.Freq}}</td>
												<td class="text-center">{{r.DEPT_CODE}}</td>
												<td class="text-center">
														<span ng-show="{{r.Val_Status=='1'}}"  title="Error" ><img src="resources/assets/images/status_Failed.jpg" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Val_Status=='2'}}"  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:20px;height:20px"></span>
														<span ng-show="{{r.Val_Status=='3'}}"  title="Waiting"><img src="resources/assets/images/status_waiting.jpg" style="width:20px;height:20px"></span>


														<span ng-show="{{r.Val_Status=='W'}}"  title="Waiting"><img src="resources/assets/images/status_waiting.jpg" style="width:20px;height:20px"></span>
														<span ng-show="{{r.Val_Status=='F'}}"  title="Failed"><img src="resources/assets/images/status_Failed.jpg" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Val_Status=='P'}}"  title="Pending"><img src="resources/assets/images/status_Pending.png" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Val_Status=='S'}}"  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Val_Status=='I'}}"  title="In-Progress"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Val_Status=='R'}}"  title="Running"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Val_Status=='C'}}"  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>
												</td>
												<td class="text-center" ng-show="{{r.Val_Status=='1'}}" ng-dblclick="reportValidationErrorMessage(r.DATA_ENTITY)"><span style="text-decoration: underline;">{{r.No_Error}}</span></td>
												<td class="text-center" ng-hide="{{r.Val_Status=='1'}}">{{r.No_Error}}</td>
											</tr> -->
										</tbody>
									</table>
								</div>
							</div>
						</div>
					</div>
				<!-- </div> -->

				