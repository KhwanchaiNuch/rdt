<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div  id="mainDialog" ng-controller="homeDialogController">
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true"
	id="validationErrMsgModal">
 	<div class="modal-dialog modal-lg" style="max-width: 80% !important;">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="modalLongTitle">LIST OF VALIDATION ERROR</h5>
				<button type="button" class="close" data-dismiss="modal" aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<table class="table table-bordered table-striped" id="tableValidation">
			       	<colgroup>
			                    <col span="1" style="width: 10%;">
			                    <col span="1" style="width: 15%;">
			                    <col span="1" style="width: 15%">
			                    <col span="1" style="width: 10%">
			                    <col span="1" style="width: 40%">
			                    <col span="1" style="width: 10%">
			        </colgroup>
					<thead id="dataTableValidationMsgHD">
						<tr>
							<th class="text-center">Data Date</th>
							<th class="text-center">ID</th>
							<th class="text-center">Description ID</th>
							<th class="text-center">Rule ID</th>
							<th class="text-center">Message</th>
							<th class="text-center">Department</th>
						</tr>
					</thead>
					<tbody id="dataTableValidationMsg">
					<!-- 	<tr ng-repeat="r in resultValMsg">
							<td class="text-center">{{r.Data_Date}} </td>
							<td class="text-center">{{r.ID}} </td>
							<td class="text-center">{{r.Rule_ID}} </td>
							<td class="text-left">{{r.Message}} </td>
							<td class="text-center">{{r.Dept_Code}} </td>
						</tr> -->
					</tbody>
				</table>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
			</div>
		</div>
	</div>
</div>
</div>
