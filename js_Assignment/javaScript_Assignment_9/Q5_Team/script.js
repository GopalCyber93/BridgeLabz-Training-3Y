$(function () {
  // Clicking a manager highlights direct reports in that manager's department.
  $(".manager").on("click", function () {
    const $team = $(this).closest(".team-members");
    $team.find(".employee").removeClass("highlight");
    $(this).closest(".employee").nextAll(".employee").addClass("highlight");
  });

  // .next() finds the contact information immediately after an employee's name.
  $(".employee").hover(
    function () { $(this).children(".contact").stop(true, true).slideDown(120); },
    function () { $(this).children(".contact").stop(true, true).slideUp(120); }
  );

  // .children() targets the direct team-members container of the chosen department.
  $(".department-title").on("click", function () {
    $(this).parent(".department").children(".team-members").css("background", "#f0f7ff");
  });

  // Choose one employee at random and highlight their siblings in the same team.
  $("#randomEmployee").on("click", function () {
    $(".employee").removeClass("random-highlight");
    const $employees = $(".employee");
    const $chosen = $employees.eq(Math.floor(Math.random() * $employees.length));
    $chosen.siblings(".employee").addClass("random-highlight");
    $chosen.addClass("highlight");
  });

  // Use .parent() and .find() to locate and toggle the whole team section.
  $("#collapseTeam").on("click", function () {
    $(".department-title").each(function () {
      $(this).parent(".department").find(".team-members").slideToggle();
    });
  });
});