$(function () {
  // Choose a greeting from the visitor's local time.
  const hour = new Date().getHours();
  let greeting = hour < 12 ? "Good morning" : (hour < 17 ? "Good afternoon" : "Good evening");
  $("#greeting").text(greeting + "! Welcome to our website.");

  // Replace the greeting with a motivational quote.
  $("#changeGreeting").on("click", function () {
    const quotes = [
      "Believe you can and you're halfway there.",
      "Small steps every day lead to big results.",
      "Your future is created by what you do today.",
      "Stay curious, keep learning and keep growing.",
      "Great things begin outside your comfort zone."
    ];
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    $("#greeting").text("“" + quote + "”");
  });

  // Toggle the welcome message without removing it from the page.
  $("#toggleWelcome").on("click", function () { $("#welcomeMessage").toggle(); });

  // A click on the greeting displays a browser alert.
  $("#greeting").on("click", function () { alert("Thanks for visiting our website!"); });
});