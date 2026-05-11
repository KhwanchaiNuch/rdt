<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true"
	id="validationModal">
	<div class="modal-dialog modal-lg" style="max-width: 80% !important;">
		<div class="modal-content">
			<div class="modal-header">
				<h5 class="modal-title" id="modalLongTitle">LIST OF VALIDATION ERROR</h5>
				<button type="button" class="close" data-dismiss="modal"
					aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<table class="table table-bordered table-striped" id="tableValidation">
					<thead id="theadTableValidation">
						<tr>
							<th>Rule Id</th>
							<th>Error Message</th>
						</tr>
					</thead>
					<tbody id="dataTableValidation">

					</tbody>
				</table>
			</div>
			<div class="modal-footer">
				<button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>

			</div>
		</div>
	</div>
</div>