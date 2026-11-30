$(function () {
  let notificationsEnabled = true;

  // Attach delegated click handling so newly added topic buttons work as well.
  $("#topics").on("click", ".topic", function () {
    $(this).toggleClass("active");
    const topic = $(this).text();
    $("#subscriptionStatus").text($(this).hasClass("active")
      ? "Subscribed to " + topic + "."
      : "Unsubscribed from " + topic + ".");
  });

  function refreshRemoveOptions() {
    const $select = $("#removeTopic").empty().append('<option value="">Choose a topic</option>');
    $(".topic").each(function () {
      $select.append($("<option>").val($(this).text()).text($(this).text()));
    });
  }
  refreshRemoveOptions();

  $("#addTopic").on("click", function () {
    const name = $("#newTopic").val().trim();
    if (!name) { alert("Please enter a topic name."); return; }
    if ($(".topic").filter(function () { return $(this).text().toLowerCase() === name.toLowerCase(); }).length) {
      alert("This topic already exists."); return;
    }
    // Dynamically added topics inherit the delegated .on() event handler.
    $("<button>").addClass("topic active").text(name).appendTo("#topics");
    $("#newTopic").val("");
    refreshRemoveOptions();
    $("#subscriptionStatus").text("Successfully added and subscribed to " + name + ".");
  });

  $("#removeSelected").on("click", function () {
    const name = $("#removeTopic").val();
    if (!name) { alert("Choose a topic to remove."); return; }
    // Detach the click event with .off() before removing the selected topic.
    $(".topic").filter(function () { return $(this).text() === name; }).off("click").remove();
    refreshRemoveOptions();
    $("#subscriptionStatus").text(name + " was removed from your subscriptions.");
  });

  // Subscribe/unsubscribe all topics to enable or disable notifications.
  $("<button id='subscribeAll'>Subscribe to all</button><button id='unsubscribeAll'>Unsubscribe from all</button>").insertBefore("#subscriptionStatus");
  $("#subscribeAll").on("click", function () {
    notificationsEnabled = true; $(".topic").addClass("active");
    $("#subscriptionStatus").text("Success! Notifications are enabled for all topics.");
  });
  $("#unsubscribeAll").on("click", function () {
    notificationsEnabled = false; $(".topic").removeClass("active");
    $("#subscriptionStatus").text("Notifications have been disabled for all topics.");
  });
});