					<div class="row">
						<div class="col-lg-12">
							<div class="main-card mb-3 card">
								<div class="card-body">
									<table class="table table-bordered table-striped" id="tableSub">
									<colgroup>
											<col width="7%" /><!-- width="15px"  -->
											<col width="15%" /><!-- width="140px"  -->
											<col width="30%" /><!-- width="40px"  -->
											<col width="15%" /><!-- width="40px"  -->
											<col width="8%" /><!-- width="24"  -->
											<col width="25%" /><!-- width="100"  -->
										</colgroup>
										<thead>
											<tr>
												<th class="text-center rounded-left-10" >Item</th>
												<th class="text-center">ABBR</th>
												<th class="text-center">Entity Name</th>
												<th class="text-center">Frequency</th>
												<th class="text-center">Status</th>
												<th class="text-center rounded-right-10">Current Report Status</th>
											</tr>
										</thead>
										<tbody id="dataTableSub">
											<!-- <tr ng-repeat="r in resultsReportSubmission">
												<td class="text-center">{{r.seq_No}} </td>
												<td class="text-center">{{r.ABBR}}</td>
												<td class="text-left"><span style="padding-left:20px;">{{r.Entity_name}}</span></td>
												<td class="text-center">{{r.Freq}}</td>
												<td class="text-center">{{r.Submit_Status}}
														<span ng-show="{{r.Submit_Status=='W'}}"  title="Waiting"><img src="resources/assets/images/status_waiting.jpg" style="width:20px;height:20px"></span>
														<span ng-show="{{r.Submit_Status=='F'}}"  title="Failed"><img src="resources/assets/images/status_Failed.jpg" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Submit_Status=='P'}}"  title="Pending"><img src="resources/assets/images/status_Pending.png" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Submit_Status=='S'}}"  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Submit_Status=='I'}}"  title="In-Progress"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Submit_Status=='R'}}"  title="Running"><img src="resources/assets/images/status_in-progress.jpg" style="width:17px;height:17px"></span>
														<span ng-show="{{r.Submit_Status=='C'}}"  title="Completed"><img src="resources/assets/images/status_completed.png" style="width:17px;height:17px"></span>
												</td>
												<td class="text-center">{{r.Current_Stage}}  {{r.Pending_info}}</td>
											</tr> -->
										</tbody>
									</table>
								</div>
							</div>
						</div>
					</div>