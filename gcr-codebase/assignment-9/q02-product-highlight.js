// Q2 - Product Highlight
$(function () {

  // 4. Attribute selectors: style discounted products
  $('.product[data-discount]:not([data-discount="0"])')
    .addClass('discounted')
    .find('.price')
    .append(' <span class="badge">SALE</span>');

  // Attribute selector for a specific discount level (extra styling in CSS)
  $('.product[data-discount="30"]').find('.name').append(' (Best Deal)');

  // Mark out-of-stock products using the data-stock attribute
  $('.product[data-stock="0"]').addClass('out-of-stock');

  // 1 & 5. Click a product: highlight it, or alert if out of stock
  $('.product').on('click', function (e) {
    // Ignore clicks coming from the favorite button (handled separately)
    if ($(e.target).is('.fav')) return;

    // 5. Read the data-stock attribute to detect out-of-stock items
    if ($(this).attr('data-stock') === '0') {
      alert($(this).find('.name').text() + ' is out of stock.');
      return;
    }

    // 1. Highlight the clicked product, removing highlight from others
    $('.product').removeClass('highlight');
    $(this).addClass('highlight');
  });

  // 2. Hover over a product: fade in extra details, fade out on leave
  $('.product').hover(
    function () { $(this).find('.details').stop(true, true).fadeIn(200); },
    function () { $(this).find('.details').stop(true, true).fadeOut(200); }
  );

  // 3. Favorite icon: toggle the "selected" class
  $('.fav').on('click', function (e) {
    // stopPropagation stops the product click handler from also firing
    e.stopPropagation();
    $(this).toggleClass('selected');
    $(this).html($(this).hasClass('selected') ? '&#9829;' : '&#9825;');
  });
});
