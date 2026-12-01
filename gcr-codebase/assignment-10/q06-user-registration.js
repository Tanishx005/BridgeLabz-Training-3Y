// Q6 - User Registration With Duplicate Check using Axios
// This page talks ONLY to the JSON Server running q06-users-db.json on port 3006
var API_URL = 'http://localhost:3006/users';

function showMessage(text, type) {
  var box = document.getElementById('message');
  box.textContent = text;
  box.className = type;   // "success" or "error"
}

document.getElementById('registerForm').addEventListener('submit', async function (e) {
  e.preventDefault();   // stop the page from reloading

  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim().toLowerCase();
  var password = document.getElementById('password').value;
  var submitBtn = document.getElementById('submitBtn');

  submitBtn.disabled = true;
  showMessage('Checking email...', 'success');

  try {
    // Step 1: check if the email already exists with GET /users?email=...
    // axios sends the params as a query string and encodes them safely
    var check = await axios.get(API_URL, { params: { email: email } });

    if (check.data.length > 0) {
      showMessage('Email already registered.', 'error');
      return;   // stop here: do not POST
    }

    // Step 2: email is free, so submit the new user with POST
    await axios.post(API_URL, { name: name, email: email, password: password });

    showMessage('Registration successful! Welcome, ' + name + '.', 'success');
    e.target.reset();
  } catch (err) {
    showMessage('Something went wrong. Is JSON Server running on port 3006?', 'error');
  } finally {
    submitBtn.disabled = false;
  }
});
