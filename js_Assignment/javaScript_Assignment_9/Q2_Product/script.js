$(function () {
  // Click the card to highlight it; clicking another card removes the old highlight.
  $(".product").on("click", function (event) {
    if ($(event.target).hasClass("favorite")) return;
    $(".product").removeClass("selected");
    $(this).addClass("selected");
    if ($(this).data("stock") === "out") alert("Sorry, this product is currently out of stock.");
  });

  // Reveal extra information while the pointer is over a product.
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // Favorite icon toggles its own selected state.
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected").text($(this).hasClass("selected") ? "♥" : "♡");
  });

  // Attribute selector gives discounted products a distinct visual treatment.
  $('[data-discount]').addClass("discounted");
});