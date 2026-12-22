const expectedUser = "admin";
const expectedPass = "admin123";

const signinFormEl = document.getElementById("signin-form");

signinFormEl.addEventListener("submit", function (evt) {
    evt.preventDefault();

    const typedUser = document.getElementById("user-field").value.trim();
    const typedPass = document.getElementById("pass-field").value.trim();

    if (typedUser === expectedUser && typedPass === expectedPass) {
        alert("Sign in successful!");
        window.location.href = "main.html";
    } else {
        alert("Wrong username or password. Please try again.");
    }
});