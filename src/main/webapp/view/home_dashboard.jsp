<div class="main" id="main" ng-controller="homeController">
	<div class="row">
		<div class="col-md-12">
			<div class="main-card mb-3 card">
				<div class="card-body">
						<%--<h5 class="card-title" style="text-transfor ddm: uppercase; color: #1abc9c; font-weight: bold; font-size: 16px;">${m.name}</h5> --%>
						<!-- Tab links -->
						<div class="tab">
							<h5 class="card-title card-title-flat tablink tab_button JobExecution" id='btnJobExecution' onclick="openTabDashboard(event, 'JobExecution');jobExecutionSearch()">
								Job Execution Status
							</h5>
							<h5 class="card-title card-title-flat tablink tab_button ReportsValidation" id='btnReportValidation' onclick="openTabDashboard(event, 'ReportsValidation');reportValidationSearch()">
								Reports Validation Status
							</h5>
							<h5 class="card-title card-title-flat tablink tab_button ReportsSubmission" id='btnReportsSubmission' onclick="openTabDashboard(event, 'ReportsSubmission');reportSubmissionSearch()">
								Reports Submission Status
							</h5>
						</div>

						<div id="JobExecutionx" class="tabcontent JobExecution">
							<jsp:include page="function/home/jobExecutionSearch.jsp" />
						</div>
						<div id="JobExecutionx" class="tabcontent ReportsValidation">
							<jsp:include page="function/home/reportValidationSearch.jsp" />
						</div>
						<div id="JobExecutionx" class="tabcontent ReportsSubmission">
							<jsp:include page="function/home/reportSubmissionSearch.jsp" />
						</div>
				</div>
			</div>
		</div>
	</div>
	<!-- Tab links -->
	<div class="row">
		<div class="col-md-12">
			<div class="main-card mb-3 card">
				<div class="card-body">
					<!-- Tab content -->
					<div id="JobExecution" class="tabcontent JobExecution">
						<jsp:include page="function/home/jobExecutionResult.jsp" />
					</div>
					<div id="ReportsValidation" class="tabcontent ReportsValidation">
						<jsp:include page="function/home/reportValidationResult.jsp" />
					</div>
					<div id="ReportsSubmission" class="tabcontent ReportsSubmission">
						<jsp:include page="function/home/reportSubmissionResult.jsp" />
					</div>
					<%-- <jsp:include page="function/home/reportValidationErrorMsg.jsp" /> --%>
				</div>
			</div>
		</div>
	</div>
</div>

