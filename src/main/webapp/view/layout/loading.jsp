<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<style>
#loadingModal {
    z-index: 200000 !important;
}

#loadingModal .modal-dialog {
    z-index: 200001 !important;
    pointer-events: none;
}

#loadingModal .modal-content {
    border: 0;
    background: transparent;
    box-shadow: none;
}

#loadingModal .modal-body {
    background: #fff;
    border-radius: 8px;
    display: inline-block;
    padding: 18px 28px;
    box-shadow: 0 4px 18px rgba(0,0,0,0.25);
}
</style>

<div class="modal fade" id="loadingModal"  tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" >
     <div class="modal-dialog modal-sm" style="position: fixed; top: 50%; left: 50%; margin-top: -50px; margin-left: -100px;">
         <div class="modal-content">
             <div class="modal-body text-center">
                 <h3><i class="fa fa-spinner fa-spin"></i> Loading...</h3>
             </div>
         </div>
     </div>
 </div>
 
