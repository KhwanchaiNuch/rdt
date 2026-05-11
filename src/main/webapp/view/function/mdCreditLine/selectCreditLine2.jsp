
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<div class="modal fade" id="modalCreditLine">
    <div class="modal-dialog modal-lg" 	style="max-width: 70% !important;">
        <div class="modal-content">
            <div class="modal-header">
                <h4 class="modal-title" id="modalCreditLineTitle">Select Credit Line Id </h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="card-body">
                	<div class="row">

						<div class="col-lg-12">
							<form class="form-group form-inline form-inline-fill">
								
								
								<label class="mx-2">Search :</label>
								<div class="form-group">
									<input type="text" class="form-control flex-fill form-control-sm" id="search_select_creditLine">
								</div>&nbsp;
								<button type="button" class="btn btn-success" onclick="management.searchCreditLine();" id="btnSearchCreditLine">
									<span class="btn-icon-wrapper pr-2 opacity-7"> <i class="fa fa-search fa-w-20"></i></span> SEARCH
								</button>
								
							</form>
						</div>


					</div>
                    <div class="row">
						<div class="col-lg-12">
							<table class="table table-bordered table-striped" id="tableCreditLine">
								<thead>
									<tr>
										<th>Data Date</th>
										<th>Credit Line Id</th>
										<th>Parent Credit Line Id</th>
										<th>Root Credit Line Id</th>
										<th>Level Number</th>	
										<th>Currency</th>
										<th>Credit Line Amount in Original Currency</th>							
									</tr>
								</thead>
								<tbody id="dataTableCreditLine">

								</tbody>
							</table>
						</div>
					</div>                    
                </div>
            </div>
            <div class="modal-footer justify-content-between">
                <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
            </div>
        </div>
        <!-- /.modal-content -->
    </div>
    <!-- /.modal-dialog -->
</div>
<!-- /.modal -->