// Q1 - Real-Time Live Search using jQuery AJAX
// This page talks ONLY to the JSON Server running q01-products-db.json on port 3001
var API_URL = 'http://localhost:3001/products';

var currentRequest = null;   // holds the latest AJAX request so older ones can be cancelled
var debounceTimer = null;    // waits briefly after typing stops before sending a request

// Send GET /products?q=value and update the results
function searchProducts(query) {
  // Cancel the previous request so slow old responses cannot overwrite newer results
  if (currentRequest) currentRequest.abort();

  $('#loading').show();   // loading indicator while waiting

  currentRequest = $.ajax({
    url: API_URL,
    method: 'GET',
    data: { q: query },   // jQuery turns this into ?q=value
    dataType: 'json'
  })
  .done(renderResults)
  .fail(function (xhr, status) {
    // An "abort" happens on purpose when a newer search starts, so ignore it
    if (status !== 'abort') {
      $('#results').html('<li class="error">Could not load products. Is JSON Server running on port 3001?</li>');
    }
  })
  .always(function () {
    $('#loading').hide();
  });
}

// Build the product cards from the response
function renderResults(products) {
  var $list = $('#results').empty();

  if (!products || products.length === 0) {
    $list.append('<li class="empty">No products found</li>');
    return;
  }

  $.each(products, function (i, product) {
    // Use .text() for user-facing values so content is escaped
    var $item = $('<li class="product-card">');
    $('<img>').attr({ src: product.image, alt: product.name }).appendTo($item);

    var $info = $('<div>').appendTo($item);
    $('<p class="product-name">').text(product.name).appendTo($info);
    $('<p class="product-price">').text('$' + product.price).appendTo($info);

    $list.append($item);
  });
}

$(function () {
  // Run a search as the user types, with a short pause after each keystroke
  $('#searchInput').on('input', function () {
    var query = $.trim($(this).val());
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      searchProducts(query);
    }, 200);
  });

  // Load the full product list when the page opens
  searchProducts('');
});
