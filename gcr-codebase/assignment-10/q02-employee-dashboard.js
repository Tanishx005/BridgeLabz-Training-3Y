// Q2 - Employee Status Dashboard using XMLHttpRequest
// This page talks ONLY to the JSON Server running q02-employees-db.json on port 3002
var API_URL = 'http://localhost:3002/employees';

var employees = [];   // local copy of the employee data, keyed by position

// Show or clear the error message
function showError(message) {
  document.getElementById('errorMsg').textContent = message;
}

// Update one row's status text and button label to match a status value
function applyStatusToRow(row, status) {
  var statusCell = row.querySelector('.status');
  var button = row.querySelector('.toggle-btn');
  statusCell.textContent = status;
  statusCell.className = 'status status-' + status;
  button.textContent = status === 'active' ? 'Set Inactive' : 'Set Active';
}

// 1. GET all employees with XMLHttpRequest
function loadEmployees() {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', API_URL);
  xhr.onload = function () {
    document.getElementById('loadingMsg').style.display = 'none';
    if (xhr.status >= 200 && xhr.status < 300) {
      employees = JSON.parse(xhr.responseText);
      renderRows();
    } else {
      showError('Failed to load employees (status ' + xhr.status + ').');
    }
  };
  xhr.onerror = function () {
    document.getElementById('loadingMsg').style.display = 'none';
    showError('Network error while loading employees. Is JSON Server running on port 3002?');
  };
  xhr.send();
}

// Build one table row per employee
function renderRows() {
  var tbody = document.getElementById('employeeRows');
  tbody.innerHTML = '';
  employees.forEach(function (emp, index) {
    var row = document.createElement('tr');
    row.dataset.index = index;

    row.innerHTML =
      '<td>' + emp.id + '</td>' +
      '<td></td>' +                       // name set below with textContent (safe)
      '<td><span class="status"></span></td>' +
      '<td><button class="toggle-btn" type="button"></button></td>';

    row.children[1].textContent = emp.name;
    applyStatusToRow(row, emp.status);
    tbody.appendChild(row);
  });
}

// 2. Toggle active <-> inactive with a PATCH request
function toggleEmployee(index, row) {
  var employee = employees[index];
  var previousStatus = employee.status;
  var newStatus = previousStatus === 'active' ? 'inactive' : 'active';
  var button = row.querySelector('.toggle-btn');

  showError('');
  button.disabled = true;

  // Update the UI immediately (optimistic update)
  applyStatusToRow(row, newStatus);

  var xhr = new XMLHttpRequest();
  xhr.open('PATCH', API_URL + '/' + employee.id);   // PATCH only changes the status field
  xhr.setRequestHeader('Content-Type', 'application/json');

  xhr.onload = function () {
    button.disabled = false;
    if (xhr.status >= 200 && xhr.status < 300) {
      employee.status = newStatus;   // confirm the change locally after the server accepts it
    } else {
      revert(previousStatus, 'Could not update ' + employee.name + ' (status ' + xhr.status + ').');
    }
  };
  xhr.onerror = function () {
    button.disabled = false;
    revert(previousStatus, 'Network error. The change for ' + employee.name + ' was not saved.');
  };

  xhr.send(JSON.stringify({ status: newStatus }));

  // If the request fails, put the UI back and show the error message
  function revert(oldStatus, message) {
    applyStatusToRow(row, oldStatus);
    showError(message);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  // Event delegation: one click handler on the table body handles every toggle button
  document.getElementById('employeeRows').addEventListener('click', function (e) {
    if (e.target.classList.contains('toggle-btn')) {
      var row = e.target.closest('tr');
      toggleEmployee(Number(row.dataset.index), row);
    }
  });
  loadEmployees();
});
