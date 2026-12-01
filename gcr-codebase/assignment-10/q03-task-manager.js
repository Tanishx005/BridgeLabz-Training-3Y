// Q3 - Task Manager With Filters using jQuery AJAX
// This page talks ONLY to the JSON Server running q03-tasks-db.json on port 3003
var API_URL = 'http://localhost:3003/tasks';

// Turn the dropdown choice into query parameters for GET /tasks
function buildQueryParams(choice) {
  switch (choice) {
    case 'low':       return { priority: 'Low' };
    case 'medium':    return { priority: 'Medium' };
    case 'high':      return { priority: 'High' };
    case 'completed': return { completed: true };
    default:          return {};   // "all" sends no filter
  }
}

// 1. Load tasks with query parameters; called on page load and on dropdown change
function loadTasks() {
  var choice = $('#sortSelect').val();
  $('#status').text('Loading tasks...').removeClass('error');

  $.ajax({
    url: API_URL,
    method: 'GET',
    data: buildQueryParams(choice),   // e.g. ?priority=High
    dataType: 'json'
  })
  .done(function (tasks) {
    renderTasks(tasks);
    $('#status').text(tasks.length + ' task(s) shown.');
  })
  .fail(function () {
    $('#status').text('Could not load tasks. Is JSON Server running on port 3003?').addClass('error');
  });
}

// Build the list items
function renderTasks(tasks) {
  var $list = $('#taskList').empty();
  if (tasks.length === 0) {
    $list.append('<li class="message">No tasks match this filter.</li>');
    return;
  }
  $.each(tasks, function (i, task) {
    var $li = $('<li class="task">').attr('data-id', task.id);
    if (task.completed) $li.addClass('done');

    // Checkbox reflects the completed state
    $('<input type="checkbox">').prop('checked', task.completed).appendTo($li);
    $('<span class="task-title">').text(task.title).appendTo($li);
    $('<span class="priority">').addClass('priority-' + task.priority).text(task.priority).appendTo($li);
    $list.append($li);
  });
}

$(function () {
  // Reload the list whenever the dropdown changes
  $('#sortSelect').on('change', loadTasks);

  // 2. Checkbox click: PATCH only the completed field for that task
  // Delegated handler, since the list items are created dynamically
  $('#taskList').on('change', 'input[type="checkbox"]', function () {
    var $checkbox = $(this);
    var $li = $checkbox.closest('li');
    var id = $li.data('id');
    var completed = $checkbox.is(':checked');

    $.ajax({
      url: API_URL + '/' + id,
      method: 'PATCH',
      contentType: 'application/json',
      data: JSON.stringify({ completed: completed }),
      dataType: 'json'
    })
    .done(function () {
      $li.toggleClass('done', completed);
      // If the view is filtered to completed tasks, refresh so the list stays accurate
      if ($('#sortSelect').val() === 'completed') loadTasks();
    })
    .fail(function () {
      // Revert the checkbox if the server rejected the change
      $checkbox.prop('checked', !completed);
      $('#status').text('Could not update task. Please try again.').addClass('error');
    });
  });

  loadTasks();
});
