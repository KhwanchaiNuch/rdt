
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<div class="modal fade" id="modalMainFactoryLocation">
    <div class="modal-dialog modal-lg" 	style="max-width: 70% !important;">
        <div class="modal-content">
            <div class="modal-header">
                <h4 class="modal-title" id="modalMainFactoryLocationTitle">Select Main Factory Location </h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="card-body">
                   <!--  <div class="row">
						<div class="col-lg-12">
							<form class="form-group form-inline form-inline-fill">
								<label class="mx-2">Counterparty Name :</label>
								<div class="form-group">
									<input type="text" class="form-control flex-fill form-control-sm" id="search_customer_name">
								</div>&nbsp;
								
								<button type="button" class="btn btn-success" nclick="management.searchMainFactoryLocation;">
									<span class="btn-icon-wrapper pr-2 opacity-7"> <iclass="fa fa-search fa-w-20"></i></span> SEARCH
								</button>
							</form>
						</div>
                    </div>  -->
                    <div class="row">
						<div class="col-lg-12">
							<table class="table table-bordered table-striped" id="tableMainFactoryLocation">
								<thead>
									<tr>
										<th width="20px">Code</th>
										<th width="40px">Description</th>
									</tr>
								</thead>
								<tbody id="dataTableMainFactoryLocation">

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