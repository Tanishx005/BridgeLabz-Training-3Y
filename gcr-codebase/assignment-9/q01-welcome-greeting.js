// Q1 - Welcome Page Greeting
$(function () {

  // 1. On page load: build a greeting based on the time of day
  var hour = new Date().getHours();
  var partOfDay = hour < 12 ? 'Morning' : (hour < 18 ? 'Afternoon' : 'Evening');
  $('#greeting').text('Good ' + partOfDay + ', welcome!');

  // 2. "Change Greeting" cycles through motivational quotes
  var quotes = [
    'Believe you can and you are halfway there.',
    'Small steps every day lead to big results.',
    'Your only limit is the one you set yourself.',
    'Success is the sum of small efforts repeated daily.',
    'Start where you are. Use what you have.'
  ];
  var quoteIndex = 0;
  $('#changeBtn').on('click', function () {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    // .text() replaces the greeting content with the next quote
    $('#greeting').text(quotes[quoteIndex]);
  });

  // 3. Toggle visibility of the welcome message with slide animation
  $('#toggleBtn').on('click', function () {
    $('#welcomeMsg').slideToggle(300);
  });

  // 4. Clicking the greeting shows an alert with its current text
  $('#greeting').on('click', function () {
    alert($(this).text());
  });
});
