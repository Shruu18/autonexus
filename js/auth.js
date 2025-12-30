// LOGIN
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Login successful (backend will be added later)");
    window.location.href = "template/index.html";
});

// REGISTER
document.getElementById("registerForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Registration successful. Please login.");
    window.location.href = "login.html";
});
