<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<div class="modal fade bd-example-modal-lg" tabindex="-1" role="dialog"
	aria-labelledby="myLargeModalLabel" aria-hidden="true"
	id="historyModal">
	<div class="modal-dialog modal-lg" style="max-width: 95% !important;">

		<div class="modal-content">

			<div class="modal-header">
				<h5 class="modal-title" id="modaltitleHistory">History</h5>
				<button type="button" class="close" data-dismiss="modal"
					aria-label="Close">
					<span aria-hidden="true">&times;</span>
				</button>
			</div>
			<div class="modal-body">
				<div class="row" id="rowHistory">
					<div class="col-lg-12">
						<table class="mb-0 table table-bordered" id="tableHistory">
							<thead>
								<tr>
									<th width="30%"></th>
									<th width="30%" id="versionN" style="text-align: center">Version 1</th>
									<th width="30%" id="versionO" style="text-align: center">Version 0</th>

								</tr>
							</thead>
							<tbody id="dataTableHistory">

							</tbody>
						</table>
					</div>

				</div>
				<div class="modal-footer">
					<button type="button" class="btn btn-secondary"
						data-dismiss="modal">Close</button>

				</div>
			</div>
		</div>
	</div>