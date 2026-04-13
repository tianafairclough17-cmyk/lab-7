( function( jQuery ){
    jQuery( document ).ready( function(){
      jQuery( '.job-listing-btn-get-started' ).on( 'click', function( e ) {
          e.preventDefault();
          jQuery( this ).html( 'Processing.. Please wait' ).addClass( 'updating-message' );
          jQuery.post( job_listing_ajax_object.ajax_url, { 'action' : 'install_act_plugin' }, function( response ){
              location.href = 'customize.php?job_listing_notice=dismiss-get-started';
          } );
      } );
    } );

    jQuery(document).ready(function ($) {
        // Notice dismiss
        $(document).on('click', '.notice-get-started-class .notice-dismiss', function () {
            var type = $(this).closest('.notice-get-started-class').data('notice');
            $.ajax({
                type: 'POST',
                url: job_listing_ajax_object.ajax_url,
                data: {
                    action: 'job_listing_dismissed_notice_handler',
                    type: type,
                    nonce: job_listing_ajax_object.dismiss_nonce
                },
                success: function (response) {
                    if (response.success) {
                        console.log('Notice dismissed');
                    }
                }
            });
        });
    });
}( jQuery ) )
