// Q7 - Search Courses
$(function () {

  // Store each course title's original text so highlighting can be rebuilt
  $('.course-title').each(function () {
    $(this).data('orig', $(this).text());
  });

  // Rebuild a title with the matched part wrapped in a styled span.
  // The highlight colour is applied with .css().
  function highlightTitle($el, term) {
    var original = $el.data('orig');
    $el.empty();
    var index = term ? original.toLowerCase().indexOf(term) : -1;
    if (index < 0) {
      $el.text(original);   // no match: plain text
      return;
    }
    $el.append(document.createTextNode(original.slice(0, index)));
    $('<span>').text(original.substr(index, term.length))
      .css({ backgroundColor: 'yellow', fontWeight: 'bold' })
      .appendTo($el);
    $el.append(document.createTextNode(original.slice(index + term.length)));
  }

  // Main search logic, run on every keystroke
  function applySearch() {
    var term = $.trim($('#search').val()).toLowerCase();
    var matches = 0;

    $('.course').each(function () {
      var $course = $(this);
      var $title = $course.find('.course-title');
      var isMatch = term === '' || $title.data('orig').toLowerCase().indexOf(term) !== -1;

      // Show or hide non-matching courses; toggle(boolean) shows when true
      $course.toggle(isMatch);
      highlightTitle($title, term);
      if (isMatch) matches++;
    });

    // Update the live count of matched courses
    $('#count').text(matches);
  }

  // 1. Real-time filtering with .keyup()
  $('#search').on('keyup', applySearch);

  // 5. Clear: empty the input and re-run the search so all courses return
  $('#clearBtn').on('click', function () {
    $('#search').val('').trigger('keyup');
    $('#search').focus();
  });

  // Initial state: show all courses and the total count
  applySearch();
});
