
const authForm = document.getElementById("auth-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const formTitle = document.getElementById("form-title");
const formSubtitle = document.getElementById("form-subtitle");
const submitBtn = document.getElementById("submit-btn");
const switchBtn = document.getElementById("switch-btn");
const switchText = document.getElementById("switch-text");
const message = document.getElementById("message");

let isRegistering = false;

// SHA-256 password hashing
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

function showMessage(text, type = "error") {
    message.textContent = text;
    message.className = type;
}

// Switch between login and registration
switchBtn.addEventListener("click", function() {
    isRegistering = !isRegistering;

    authForm.reset();
    showMessage("");

    if (isRegistering) {
        formTitle.textContent = "Create Account";
        formSubtitle.textContent = "Register to get started";
        submitBtn.textContent = "Register";
        switchText.firstChild.textContent = "Already have an account? ";
        switchBtn.textContent = "Login";
    } else {
        formTitle.textContent = "Welcome Back!";
        formSubtitle.textContent = "Login to access your account";
        submitBtn.textContent = "Login";
        switchText.firstChild.textContent = "Don't have an account? ";
        switchBtn.textContent = "Register";
    }
});

// Registration and login
authForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (!email || !password) {
        showMessage("Please fill in all fields.");
        return;
    }

    if (isRegistering) {
        if (password.length < 8) {
            showMessage("Password must be at least 8 characters.");
            return;
        }

        if (!/[0-9]/.test(password)) {
            showMessage("Password must contain at least one number.");
            return;
        }

        const users = JSON.parse(localStorage.getItem("authUsers")) || [];

        if (users.some(user => user.email === email)) {
            showMessage("This email is already registered.");
            return;
        }

        const passwordHash = await hashPassword(password);

        users.push({
            email: email,
            passwordHash: passwordHash
        });

        localStorage.setItem("authUsers", JSON.stringify(users));

        showMessage("Registration successful! Please login.", "success");

        isRegistering = false;
        authForm.reset();

        formTitle.textContent = "Welcome Back!";
        formSubtitle.textContent = "Login to access your account";
        submitBtn.textContent = "Login";
        switchText.firstChild.textContent = "Don't have an account? ";
        switchBtn.textContent = "Register";

    } else {
        const users = JSON.parse(localStorage.getItem("authUsers")) || [];
        const passwordHash = await hashPassword(password);

        const user = users.find(
            item => item.email === email &&
                    item.passwordHash === passwordHash
        );

        if (!user) {
            showMessage("Invalid email or password.");
            return;
        }

        sessionStorage.setItem("loggedInUser", user.email);

        window.location.href = "dashboard.html";
    }
});
