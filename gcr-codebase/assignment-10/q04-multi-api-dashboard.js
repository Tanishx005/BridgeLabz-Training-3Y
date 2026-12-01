// Q4 - Multi-API Dashboard using Fetch + Promise.all
// All three endpoints live in q04-dashboard-db.json, served on port 3004
var BASE_URL = 'http://localhost:3004';

// Fetch one endpoint and return its parsed JSON (rejects on HTTP errors)
function fetchJson(path) {
  return fetch(BASE_URL + path).then(function (response) {
    if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + path);
    return response.json();
  });
}

// Wrap a request so one failure does not reject Promise.all.
// Failed requests resolve to null, and a flag records that something went wrong.
var anyFailed = false;
function withFallback(promise) {
  return promise.catch(function (err) {
    anyFailed = true;
    console.warn(err.message);
    return null;
  });
}

// Fill one card with its count (or a dash if that request failed) and stop the skeleton
function showValue(elementId, data) {
  var el = document.getElementById(elementId);
  el.textContent = data ? data.length : '—';
}

document.addEventListener('DOMContentLoaded', function () {
  // Start all three requests at the same time and wait for all of them
  Promise.all([
    withFallback(fetchJson('/users')),
    withFallback(fetchJson('/orders')),
    withFallback(fetchJson('/products'))
  ])
  .then(function (results) {
    var users = results[0], orders = results[1], products = results[2];

    // Replace the skeletons with the real counts
    showValue('usersValue', users);
    showValue('ordersValue', orders);
    showValue('productsValue', products);

    // Show the warning if any request failed, but keep the dashboard visible
    if (anyFailed) {
      document.getElementById('warning').style.display = 'block';
    }
  });
});
