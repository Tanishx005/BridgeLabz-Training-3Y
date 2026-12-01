// Q10 - Registration Form Validation
$(function () {

  // Simulated list of emails already registered (for the uniqueness check)
  var takenEmails = ['admin@example.com', 'test@example.com'];

  // 5. Mark a field invalid: red border via .css() plus an error message
  function markInvalid($input, message) {
    $input.css('border', '2px solid red');
    // .next() selects the error paragraph placed right after the input
    $input.next('.error').text(message);
    return false;
  }

  // Clear the invalid state from a field
  function markValid($input) {
    $input.css('border', '');
    $input.next('.error').text('');
    return true;
  }

  // Validation rules, each returns true or false
  function checkName() {
    var $f = $('#name');
    return $.trim($f.val()) === '' ? markInvalid($f, 'Name is required.') : markValid($f);
  }

  // 2. Email: valid format and not already registered
  function checkEmail() {
    var $f = $('#email');
    var value = $.trim($f.val()).toLowerCase();
    var validFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!validFormat) return markInvalid($f, 'Enter a valid email address.');
    if ($.inArray(value, takenEmails) !== -1) return markInvalid($f, 'This email is already registered.');
    return markValid($f);
  }

  // 3. Password: minimum 8 characters
  function checkPassword() {
    var $f = $('#password');
    return $f.val().length < 8 ? markInvalid($f, 'Password must be at least 8 characters.') : markValid($f);
  }

  // Live feedback when the user leaves a field (blur)
  $('#name').on('blur', checkName);
  $('#email').on('blur', checkEmail);
  $('#password').on('blur', checkPassword);

  // Validate everything on submit
  $('#regForm').on('submit', function (e) {
    e.preventDefault();  // stop the browser from submitting the form

    // Use & (not &&) so that all three checks run and show their errors
    var allValid = checkName() & checkEmail() & checkPassword();

    // 4. Show a success message only if every field is valid
    if (allValid) {
      var email = $.trim($('#email').val()).toLowerCase();
      takenEmails.push(email);   // remember the email for future uniqueness checks
      $('#success').text('Registration successful! Welcome, ' + $.trim($('#name').val()) + '.').show();
      this.reset();
      $('.error').text('');
      $('input').css('border', '');
    } else {
      $('#success').hide();
    }
  });
});
