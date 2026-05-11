
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<div class="modal fade" id="modal-delete">
    <div class="modal-dialog modal-delete">
        <div class="modal-content">
            <div class="modal-header">
                <h4 class="modal-title" id="modal_delete_title">Delete </h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="card-body">
                    <div class="row">
                        <h3>Confirm delete&nbsp;"</h3><h3 id="modal_delete_data"></h3><h3>" ?</h3>
                    </div>                     
                </div>
            </div>
            <div class="modal-footer justify-content-between">
                <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                <button id="modal_submit" type="submit" class="btn btn-primary" onclick="page.ConfirmDelete();"> Delete </button>
            </div>
        </div>
        <!-- /.modal-content -->
    </div>
    <!-- /.modal-dialog -->
</div>
<!-- /.modal -->