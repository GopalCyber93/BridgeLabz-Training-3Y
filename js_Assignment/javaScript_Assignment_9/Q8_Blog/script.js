$(function () {
  let postNumber = 5;

  $("#addPost").on("click", function () {
    const title = $("#postTitle").val().trim();
    if (!title) { alert("Please enter a post title."); return; }
    postNumber++;
    // append() inserts the new article at the end of the post list.
    $("<article>").addClass("post").append($("<h3>").text(title),
      $("<p>").text("This is a newly added blog post.")).appendTo("#postList");
    $("#postTitle").val("");
  });

  $("#prependPost").on("click", function () {
    // prepend() places the featured post before all existing posts.
    const $post = $("<article>").addClass("post featured")
      .append("<h3>Featured: Editor's Choice</h3><p>Our highlighted story of the week.</p>");
    $("#postList").prepend($post);
  });

  $("#removeLast").on("click", function () {
    // Remove the final article only when the list is not empty.
    $("#postList").children(".post").last().remove();
  });

  $("#addTags").on("click", function () {
    const $first = $("#postList .post").first();
    // before() and after() position tag labels around the selected post.
    $first.before('<span class="tag">EDITOR PICK</span>');
    $first.after('<span class="tag">JQUERY</span><span class="tag">TUTORIAL</span>');
  });

  $("#highlightKeywords").on("click", function () {
    // Search post text dynamically and highlight posts containing chosen keywords.
    $(".post").each(function () {
      const text = $(this).text().toLowerCase();
      $(this).toggleClass("featured", ["jquery", "machine learning", "web development"].some(k => text.includes(k)));
    });
  });
});