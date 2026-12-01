// Q5 - Team Members Directory
$(function () {

  // 1. Click a manager: highlight all direct reports
  // .siblings()/.children() navigate the hierarchy: manager -> its reports list
  $('.manager > .name').on('click', function () {
    $('.reports .employee').removeClass('report-highlight');
    $(this).parent().children('.reports').children('li').addClass('report-highlight');
  });

  // 2. Hover on an employee: show contact info found with .next()
  // The contact span sits directly after the name span, so .next() reaches it
  $('.employee').hover(
    function () { $(this).children('.name').next('.contact').show(); },
    function () { $(this).children('.name').next('.contact').hide(); }
  );

  // 3. Click a department title: recolour every member in that department
  $('.dept-title').on('click', function () {
    var $team = $(this).parent().children('.team');
    // .children() steps through the first level, then .find() reaches nested employees
    $team.children('.org').children('li').css('background-color', '#d5f5e3');
    $team.find('.employee').css('background-color', '#d5f5e3');
  });

  // 4. Random employee: highlight their siblings (others in the same reports list)
  $('#randomBtn').on('click', function () {
    $('.sibling, .random-pick').removeClass('sibling random-pick');
    var $employees = $('.employee');
    var $pick = $employees.eq(Math.floor(Math.random() * $employees.length));
    $pick.addClass('random-pick');
    $pick.siblings('.employee').addClass('sibling');
  });

  // 5. Collapse / expand a department team using .parent() and .find()
  $('.collapse-btn').on('click', function () {
    // The button's parent is the .dept section; .find() locates its team block
    $(this).parent().find('.team').slideToggle(300);
  });
});
