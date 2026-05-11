
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<div class="modal fade" id="modal-refreshData">
    <div class="modal-dialog modal-refreshData">
        <div class="modal-content">
            <div class="modal-header">
                <h4 class="modal-title" id="modal_refreshData_title">Refresh Data </h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="card-body">
                    <div class="row">
                        <h3>This process is running by another users</h3>
                    </div>                     
                </div>
            </div>
            <div class="modal-footer justify-content-between">
                <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                <button id="modal_submit" type="submit" class="btn btn-primary" onclick="page.againRefreshData('Skip');"> Skip </button>
                <button id="modal_submit" type="submit" class="btn btn-primary" onclick="page.againRefreshData('Execute');"> Execute </button>
            </div>
        </div>
        <!-- /.modal-content -->
    </div>
    <!-- /.modal-dialog -->
</div>
<!-- /.modal -->