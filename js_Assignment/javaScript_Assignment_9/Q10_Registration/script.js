$(function () {
  const storageKey = "assignment9RegisteredEmails";

  function markInvalid($field, message) {
    // .css() dynamically highlights invalid fields with a red border.
    $field.css("border", "2px solid #d92d20");
    $field.attr("aria-invalid", "true");
    return message;
  }
  function markValid($field) {
    $field.css("border", "1px solid #cbd5e1").attr("aria-invalid", "false");
  }

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    const $name = $("#name"), $email = $("#email"), $password = $("#password");
    const $confirm = $("#confirmPassword");
    const name = $name.val().trim(), email = $email.val().trim().toLowerCase();
    const password = $password.val(), confirm = $confirm.val();
    const errors = [];

    [$name, $email, $password, $confirm].forEach(markValid);

    if (!name) errors.push(markInvalid($name, "Name is required."));
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) errors.push(markInvalid($email, "Email is required."));
    else if (!emailPattern.test(email)) errors.push(markInvalid($email, "Enter a valid email address."));

    let registered = [];
    try { registered = JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch (e) { registered = []; }
    if (email && emailPattern.test(email) && registered.includes(email)) {
      errors.push(markInvalid($email, "This email is already registered."));
    }

    if (password.length < 8) errors.push(markInvalid($password, "Password must contain at least 8 characters."));
    if (confirm !== password || !confirm) errors.push(markInvalid($confirm, "Passwords must match."));

    if (errors.length) {
      $("#formMessage").removeClass("success").addClass("error").html(errors.join("<br>"));
      return;
    }

    // Store only the email for this local uniqueness demonstration; never store passwords.
    registered.push(email);
    localStorage.setItem(storageKey, JSON.stringify(registered));
    $("#formMessage").removeClass("error").addClass("success").text("Registration successful! Your details passed validation.");
    this.reset();
    [$name, $email, $password, $confirm].forEach(markValid);
  });

  // Clear an invalid style as the user edits the corresponding field.
  $("#registrationForm input").on("input", function () { markValid($(this)); });
});