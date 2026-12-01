// Q5 - College Timetable Viewer using Fetch + dynamic rendering
// This page talks ONLY to the JSON Server running q05-timetable-db.json on port 3005
var BASE_URL = 'http://localhost:3005';

// Fetch the timetable for the selected weekday: GET /timetable?day=Monday
async function loadTimetable(day) {
  var list = document.getElementById('classList');
  var status = document.getElementById('status');
  list.innerHTML = '';
  status.textContent = 'Loading...';
  status.className = '';

  try {
    var response = await fetch(BASE_URL + '/timetable?day=' + encodeURIComponent(day));
    if (!response.ok) throw new Error('HTTP ' + response.status);
    var classes = await response.json();

    status.textContent = '';
    // Empty result: show the required message instead of an empty list
    if (classes.length === 0) {
      status.innerHTML = '<span class="message">No classes today.</span>';
      return;
    }
    renderClasses(classes);
  } catch (err) {
    status.textContent = 'Could not load timetable. Is JSON Server running on port 3005?';
    status.className = 'error';
  }
}

// Create one card per class using DOM methods (textContent keeps values safe)
function renderClasses(classes) {
  var list = document.getElementById('classList');
  classes.forEach(function (cls) {
    var item = document.createElement('li');
    item.className = 'class-card';

    var title = document.createElement('h2');
    title.textContent = cls.subject;

    var faculty = document.createElement('p');
    faculty.textContent = 'Faculty: ' + cls.faculty;

    var time = document.createElement('p');
    time.textContent = 'Time: ' + cls.time;

    item.appendChild(title);
    item.appendChild(faculty);
    item.appendChild(time);
    list.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  var select = document.getElementById('daySelect');
  // Fetch again whenever the user picks a different weekday
  select.addEventListener('change', function () {
    loadTimetable(select.value);
  });
  loadTimetable(select.value);   // load the default day on page open
});
