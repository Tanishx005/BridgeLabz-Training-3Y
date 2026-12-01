// Q6 - Event Subscription Panel
$(function () {

  // Helper: insert a success message dynamically into the DOM, then fade it out
  function showMessage(text) {
    $('<p class="success">').text(text).appendTo('#messages')
      .delay(2000).fadeOut(400, function () { $(this).remove(); });
  }

  // Helper: create a topic <li> and attach its own click handler with .on()
  function addTopic(name) {
    var $li = $('<li class="topic">').text(name);
    // Clicking a topic toggles its subscribed state
    $li.on('click', function () {
      $(this).toggleClass('subscribed');
      showMessage($(this).hasClass('subscribed')
        ? 'Subscribed to ' + name
        : 'Unsubscribed from ' + name);
    });
    // Remove button for this specific subscription
    var $remove = $('<button type="button">Remove</button>');
    $remove.on('click', function (e) {
      e.stopPropagation();
      // .off() detaches the topic's click handler before removing the element
      $li.off('click');
      $li.remove();
      showMessage('Removed topic: ' + name);
    });
    $li.append(' ').append($remove).appendTo('#topics');
  }

  // Attach handlers to the initial topics already in the HTML
  $('#topics .topic').each(function () {
    var name = $(this).text();
    $(this).remove();
    addTopic(name);
  });

  // 1. Subscribe: enable notifications
  $('#subscribeBtn').on('click', function () {
    $('#status').text('Enabled').css('color', '#27ae60');
    showMessage('Notifications enabled.');
  });

  // 2. Unsubscribe: disable notifications
  $('#unsubscribeBtn').on('click', function () {
    $('#status').text('Disabled').css('color', '#c0392b');
    showMessage('Notifications disabled.');
  });

  // 3. Dynamically add a new subscription topic
  $('#topicForm').on('submit', function (e) {
    e.preventDefault();   // stop the page from reloading
    var name = $.trim($('#topicInput').val());
    if (!name) { showMessage('Please enter a topic name.'); return; }
    addTopic(name);
    $('#topicInput').val('');
    showMessage('Added topic: ' + name);
  });
});
