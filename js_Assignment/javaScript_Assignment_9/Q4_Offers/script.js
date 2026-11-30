$(function () {
  const $banners = $(".banner");
  let current = 0;

  // Hide only the banner whose own Hide button was clicked.
  $(".hide-banner").on("click", function () { $(this).closest(".banner").fadeOut(); });

  $("#showBanners").on("click", function () { $banners.stop(true, true).show(); });
  $("#slideUp").on("click", function () { $banners.stop(true, true).slideUp(); });
  $("#slideDown").on("click", function () { $banners.stop(true, true).slideDown(); });
  $("#fadeOut").on("click", function () { $banners.stop(true, true).fadeOut(500); });
  $("#fadeIn").on("click", function () { $banners.stop(true, true).fadeIn(500); });

  // Rotate one visible offer at a time using fadeOut() and fadeIn().
  $banners.hide().eq(0).show();
  setInterval(function () {
    $banners.eq(current).fadeOut(400);
    current = (current + 1) % $banners.length;
    $banners.eq(current).fadeIn(400);
  }, 5000);
});