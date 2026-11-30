$(function () {
  // Click a question to toggle only its matching answer.
  $(".faq-question").on("click", function () { $(this).next(".faq-answer").slideToggle(); });

  // Hover changes the question color; mouse leave restores it.
  $(".faq-question").hover(
    function () { $(this).css("color", "#d35400"); },
    function () { $(this).css("color", "#174778"); }
  );

  // Double-click collapses every answer in the FAQ section.
  $(".faq-question").on("dblclick", function () { $(".faq-answer").slideUp(); });

  // Focus/blur on any answer input styles its parent FAQ question.
  $(".faq-answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".faq-question").css("background", "#fff0c2");
  }).on("blur", function () {
    $(this).closest(".faq-item").find(".faq-question").css("background", "");
  });
});