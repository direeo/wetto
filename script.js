// Toggle Navbar on Mobile
document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('nav').classList.toggle('active');
});

// Toggle Password Visibility
function togglePassword(id) {
    const input = document.getElementById(id);
    const icon = document.querySelector(`#${id} + .toggle-password`);
    if (input.type === "password") {
        input.type = "text";
        icon.textContent = "🙈"; // Closed eye icon
    } else {
        input.type = "password";
        icon.textContent = "👁️"; // Open eye icon
    }
}

// Live Validation Border Colors
document.addEventListener("input", (e) => {
    if (e.target.tagName === "INPUT" && e.target.type !== "checkbox") {
        if (e.target.checkValidity()) {
            e.target.style.border = "2px solid green";
        } else {
            e.target.style.border = "2px solid red";
        }
    }
});

// Password Strength Meter (Only for Sign Up)
const passwordField = document.getElementById("password");
if (passwordField) {
    passwordField.addEventListener("input", () => {
        const strengthBar = passwordField.parentElement.querySelector(".strength");
        const value = passwordField.value;
        let strength = 0;

        if (value.length >= 8) strength++;
        if (/[A-Z]/.test(value)) strength++;
        if (/[0-9]/.test(value)) strength++;
        if (/[^A-Za-z0-9]/.test(value)) strength++;

        strengthBar.style.width = (strength * 25) + "%";

        if (strength === 0) {
            strengthBar.style.background = "transparent";
        } else if (strength === 1) {
            strengthBar.style.background = "red";
        } else if (strength === 2) {
            strengthBar.style.background = "orange";
        } else if (strength >= 3) {
            strengthBar.style.background = "green";
        }
    });
}