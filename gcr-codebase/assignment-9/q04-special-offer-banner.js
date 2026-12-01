// Q4 - Special Offer Banner
$(function () {

  // 1. "Hide" button inside each banner: hide only that banner
  $('#banners .hide-btn').on('click', function () {
    $(this).closest('.banner').hide();
  });

  // 2. "Show Hidden Banners": reveal every banner again
  $('#showBtn').on('click', function () {
    $('#banners .banner').show();
  });

  // 3. Slide Up / Slide Down: animate banner height
  $('#slideUpBtn').on('click', function () {
    $('#banners .banner:visible').slideUp(400);
  });
  $('#slideDownBtn').on('click', function () {
    $('#banners .banner').slideDown(400);
  });

  // 4. Fade In / Fade Out: gradual opacity change
  $('#fadeOutBtn').on('click', function () {
    $('#banners .banner:visible').fadeOut(400);
  });
  $('#fadeInBtn').on('click', function () {
    $('#banners .banner').fadeIn(400);
  });

  // 5. Automatic rotation every 5 seconds using fadeIn()/fadeOut()
  var $slides = $('#rotator .slide');
  var current = 0;
  $slides.hide().eq(0).show();   // show only the first slide initially

  setInterval(function () {
    var next = (current + 1) % $slides.length;
    // Fade out the current slide, then fade in the next one when done
    $slides.eq(current).fadeOut(500, function () {
      $slides.eq(next).fadeIn(500);
    });
    current = next;
  }, 5000);
});
