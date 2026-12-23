const loggedInUser = sessionStorage.getItem("loggedInUser");

// Protect dashboard from unauthorized access
if (!loggedInUser) {
    window.location.replace("index.html");
} else {
    document.getElementById("user-email").textContent =
        "Logged in as: " + loggedInUser;
}

// Logout functionality
document.getElementById("logout-btn").addEventListener("click", function() {
    sessionStorage.removeItem("loggedInUser");
    window.location.replace("index.html");
});
