// Q9 - Multi-jQuery Widgets
// jq1 = jQuery 1.12.4 (version 1 widgets), jq2 = jQuery 3.7.1 (version 2 widgets)
// Both were released from the global scope with noConflict(true) in the HTML,
// so they do not clash and can run at the same time.

// ---------- Version 1 (jq1) ----------

// 1. Carousel slider rotation
var $slides = jq1('#carousel .slide');
var slideIndex = 0;
function showSlide(i) {
  $slides.hide().eq(i).fadeIn(300);
}
showSlide(0);
// Rotate automatically every 3 seconds
setInterval(function () {
  slideIndex = (slideIndex + 1) % $slides.length;
  showSlide(slideIndex);
}, 3000);
jq1('#nextSlide').on('click', function () {
  slideIndex = (slideIndex + 1) % $slides.length;
  showSlide(slideIndex);
});

// 3. Highlight the active widget (click a widget to activate it)
jq1('.widget').on('click', function () {
  jq1('.widget').removeClass('active-widget');
  jq1(this).addClass('active-widget');
});

// ---------- Version 2 (jq2) ----------

// 2. Modal popup for notifications
jq2('#notifyBtn').on('click', function (e) {
  e.stopPropagation();   // keep the click from also activating the widget
  jq2('#modalOverlay, #modal').fadeIn(200);
});
jq2('#closeModal, #modalOverlay').on('click', function () {
  jq2('#modalOverlay, #modal').fadeOut(200);
});

// 4. Tooltips on hover: create a tooltip element and remove it on leave
jq2('[data-tip]').on('mouseenter', function () {
  var $tip = jq2('<div class="tooltip">').text(jq2(this).data('tip')).appendTo('body');
  var offset = jq2(this).offset();
  $tip.css({ top: offset.top - 30, left: offset.left });
}).on('mouseleave', function () {
  jq2('.tooltip').remove();
});

// 5. noConflict() ensures both versions run side by side:
// jq1 and jq2 are separate jQuery instances, so the calls above never interfere.
