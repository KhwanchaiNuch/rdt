
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<div class="modal fade" id="confirmmodal">
    <div class="modal-dialog modal-confirm">
        <div class="modal-content">
            <div class="modal-header">
                <h4 class="modal-title" id="modal_confirm_title">Confirm Lock/Unlock </h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="card-body">
                    <div class="row">
                   
						
							<div class="col-md-12">
								<div class="form-group">
		                        <label>Remark</label>
		                        <textarea id="data_remark" class="form-control" rows="3" placeholder="Enter ..."></textarea>
		                      </div>
							</div>
							

			
                    </div>                     
                </div>
            </div>
            <div class="modal-footer justify-content-between">
                <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                <button id="modal_submit" type="submit" class="btn btn-primary" onclick="pageApproveReports.confirmSubmit('new','');"> Confirm </button>
            </div>
        </div>
        <!-- /.modal-content -->
    </div>
    <!-- /.modal-dialog -->
</div>
<!-- /.modal -->