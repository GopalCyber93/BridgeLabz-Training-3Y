$(function () {
  const $courses = $(".course");
  const originalText = $courses.map(function () { return $(this).text(); }).get();

  function filterCourses() {
    const query = $("#courseSearch").val().trim().toLowerCase();
    let count = 0;

    $courses.each(function (index) {
      const $course = $(this);
      const title = $course.find("h3").text();
      const description = $course.find("p").text();
      const match = !query || (title + " " + description).toLowerCase().includes(query);

      // Toggle unmatched cards and restore original content before highlighting.
      $course.toggle(match);
      $course.find("h3, p").css({ background: "", color: "" }).each(function () {
        $(this).text($(this).text());
      });

      if (match) {
        count++;
        if (query) {
          // Highlight matching text with .css(); preserve the original course wording.
          $course.find("h3, p").each(function () {
            const text = $(this).text();
            const position = text.toLowerCase().indexOf(query);
            if (position >= 0) {
              $(this).css({ background: "#fff0a8", color: "#7a4300" });
            }
          });
        }
      }
    });
    $("#courseCount").text("Showing " + count + " of " + $courses.length + " courses.");
  }

  // keyup filters immediately as the visitor types.
  $("#courseSearch").on("keyup", filterCourses);
  $("#clearSearch").on("click", function () {
    $("#courseSearch").val("");
    filterCourses();
    $("#courseSearch").focus();
  });
  filterCourses();
});