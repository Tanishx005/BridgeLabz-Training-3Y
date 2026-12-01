// Q3 - Interactive FAQ
$(function () {

  // 1. Click a question: toggle its answer using slideToggle
  $('.question').on('click', function () {
    // .next() selects the answer div directly after the question heading
    $(this).next('.answer').slideToggle(250);
  });

  // 2. Hover over a question: change its text colour, reset on leave
  $('.question').on('mouseenter', function () {
    $(this).css('color', '#c0392b');
  }).on('mouseleave', function () {
    $(this).css('color', '');
  });

  // 3. Double-click a question: collapse ALL answers
  // (the two preceding click events cancel out, so the net result is collapsed)
  $('.question').on('dblclick', function () {
    $('.answer').slideUp(250);
  });

  // 4. Focus on an answer input: highlight its parent FAQ item's question
  $('.note').on('focus', function () {
    // .closest() climbs to the .faq-item, then .find() locates its question
    $(this).closest('.faq-item').find('.question').addClass('focus-highlight');
  });

  // 5. Blur from the input: remove the highlight and reset background colour
  $('.note').on('blur', function () {
    $(this).closest('.faq-item').find('.question')
      .removeClass('focus-highlight')
      .css('background-color', '');
  });
});
