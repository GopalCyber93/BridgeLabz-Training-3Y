// This script intentionally uses the two separately named jQuery objects.
(function () {
  // jQuery 3.7.1 was loaded first; release both global names and keep its reference.
  const jqV1 = jQuery.noConflict(true);

  // Load the second version dynamically, then restore globals and keep its reference.
  const script = document.createElement("script");
  script.src = "https://code.jquery.com/jquery-2.2.4.min.js";
  script.onload = function () {
    const jqV2 = jQuery.noConflict(true);

    jqV1(function () {
      const slides = [
        "Slide 1 — Welcome to the dashboard",
        "Slide 2 — Track your latest activity",
        "Slide 3 — Explore useful tools",
        "Slide 4 — Stay updated with notifications",
        "Slide 5 — Have a productive day"
      ];
      let current = 0;

      // Version 1 handles carousel rotation and active widget highlighting.
      jqV1("#nextSlide").on("click", function () {
        current = (current + 1) % slides.length;
        jqV1("#slideText").fadeOut(150, function () {
          jqV1(this).text(slides[current]).fadeIn(150);
        });
      });
      setInterval(function () {
        current = (current + 1) % slides.length;
        jqV1("#slideText").text(slides[current]);
      }, 5000);
      jqV1("#activeWidget").on("click", function () {
        jqV1(".demo-card").css("border", "1px solid #dbe3ee");
        jqV1(this).css("border", "3px solid #2563a6");
      });

      // Version 2 independently controls the notification modal and tooltip.
      jqV2(function () {
        jqV2("#openModal").on("click", function () { jqV2("#notificationModal").fadeIn(200); });
        jqV2("#closeModal").on("click", function () { jqV2("#notificationModal").fadeOut(200); });
        jqV2("#tooltipWidget").hover(
          function () { jqV2(this).attr("data-tip", "Helpful dashboard widget").css("background", "#fff5d9"); },
          function () { jqV2(this).removeAttr("data-tip").css("background", ""); }
        );
        jqV2("#tooltipWidget").on("mouseenter", function () {
          jqV2(this).attr("title", "Helpful dashboard widget");
        });
      });
      jqV1("#versionStatus").text("Both jQuery versions are active: v" + jqV1.fn.jquery + " and v" + jqV2.fn.jquery + ".");
    });
  };
  document.head.appendChild(script);
})();