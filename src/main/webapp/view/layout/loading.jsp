<%@ page language="java" contentType="text/html; charset=utf-8"
	pageEncoding="utf-8"%>
<script>
/* Global CSS-overlay loading — replaces Bootstrap #loadingModal */
var _loadingCount = 0;
var _loadingTimer = null;

function _showLoading() {
    _loadingCount++;
    if (_loadingCount === 1) {
        if (!$('#_mgmt_loading_overlay').length) {
            $('body').append('<div id="_mgmt_loading_overlay" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.4);z-index:99999;display:flex;align-items:center;justify-content:center;"><div style="background:#fff;padding:24px 48px;border-radius:8px;font-size:16px;box-shadow:0 4px 16px rgba(0,0,0,0.2);"><i class=\"fa fa-spinner fa-spin\" style=\"margin-right:10px;\"></i>Loading...</div></div>');
        } else {
            $('#_mgmt_loading_overlay').show();
        }
        clearTimeout(_loadingTimer);
        _loadingTimer = setTimeout(function() {
            _loadingCount = 0;
            $('#_mgmt_loading_overlay').hide();
        }, 30000);
    }
}

function _hideLoading() {
    _loadingCount--;
    if (_loadingCount <= 0) {
        _loadingCount = 0;
        clearTimeout(_loadingTimer);
        setTimeout(function() { $('#_mgmt_loading_overlay').hide(); }, 300);
    }
}
</script>

