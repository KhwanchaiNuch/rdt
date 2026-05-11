
<%@page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<div class="modal fade" id="modal-deleteTbChild">
    <div class="modal-dialog modal-delete">
        <div class="modal-content">
            <div class="modal-header">
                <h4 class="modal-title" id="modal_delete_titleTbChild">Confirm Delete </h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <div class="card-body">
                    <div class="row">
                        <spen> Do you want remove &nbsp;"</spen><spen id="modal_delete_dataTbChild"></spen><spen>" records</spen>
                    </div>                     
                </div>
            </div>
            <div class="modal-footer justify-content-between">
                <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
                <button id="modal_submitTbChild" type="submit" class="btn btn-primary" onclick="management.confirmRemoveTbChild();"> Delete </button>
            </div>
        </div>
        <!-- /.modal-content -->
    </div>
    <!-- /.modal-dialog -->
</div>
<!-- /.modal -->