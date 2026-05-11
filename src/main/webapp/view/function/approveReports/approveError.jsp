
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<div class="modal fade bd-example-modal-lg" id="modalApproveError">
    <div class="modal-dialog modal-l modalApproveError" style="max-width: 70% !important;">
        <div class="modal-content">
            <div class="modal-header">
                <h4 class="modal-title" id="modal_approveError_title">Run Graph</h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="card-body">
                    <div class="row" id="modal_approveError_detail">
                     
                    </div>                     
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                <button id="modal_submit" type="submit" class="btn btn-primary" onclick="pageApproveReports.againApproveError('Skip');"> Skip </button>
                <button id="modal_submit" type="submit" class="btn btn-primary" onclick="pageApproveReports.againApproveError('Execute');"> Execute </button>
            </div>
        </div>
        <!-- /.modal-content -->
    </div>
    <!-- /.modal-dialog -->
</div>
<!-- /.modal -->