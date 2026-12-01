// Q8 - Dynamic Blog Posts
$(function () {
  var postCount = $('#posts .post').length;

  // Build a new post element (used by Add and Featured)
  function createPost(title, featured) {
    postCount++;
    var $post = $('<li class="post">');
    $('<h2 class="post-title">').text(title).appendTo($post);
    $('<p class="post-body">').text('Content of ' + title + '.').appendTo($post);
    $('<button type="button" class="tag-btn">Add Tag</button>').appendTo($post);
    if (featured) {
      // .before() places the featured label just before the title
      $post.find('.post-title').before('<span class="featured-label">Featured</span>');
    }
    return $post;
  }

  // Attach the tag handler to a post's button using .on()
  function bindTagButton($post) {
    $post.on('click', '.tag-btn', function () {
      var tagName = prompt('Enter a tag name:');
      if (!tagName) return;
      var $tag = $('<span class="tag">').text(tagName);
      // .after() places the tag right after the title;
      // the tag button also sits after the title so new tags follow it in order
      $(this).closest('.post').find('.post-title').after($tag);
    });
  }

  // Bind tag buttons on the initial posts
  $('#posts .post').each(function () { bindTagButton($(this)); });

  // 1. Add New Post: append to the end of the list
  $('#addBtn').on('click', function () {
    var $post = createPost('New Post #' + postCount, false);
    bindTagButton($post);
    $('#posts').append($post);
  });

  // 2. Prepend Featured Post: add at the top of the list
  $('#featuredBtn').on('click', function () {
    var $post = createPost('Featured Post #' + postCount, true);
    bindTagButton($post);
    $('#posts').prepend($post);
  });

  // 3. Remove Last Post: delete the last element in the list
  $('#removeBtn').on('click', function () {
    $('#posts .post').last().remove();
  });

  // 5. Highlight posts that contain the keyword, updated on each keystroke
  $('#keyword').on('keyup', function () {
    var kw = $.trim($(this).val()).toLowerCase();
    $('#posts .post').removeClass('keyword-hit');
    if (!kw) return;
    // .filter() keeps only posts whose text includes the keyword
    $('#posts .post').filter(function () {
      return $(this).text().toLowerCase().indexOf(kw) !== -1;
    }).addClass('keyword-hit');
  });
});
