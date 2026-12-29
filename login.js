const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("passwordInput");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "Hide" : "Show";
  togglePassword.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = new FormData(loginForm);
  localStorage.setItem("veloraProfile", JSON.stringify({
    name: profile.get("name"),
    email: profile.get("email"),
    phone: profile.get("phone"),
  }));
  const submitButton = loginForm.querySelector(".login-submit");
  submitButton.textContent = "Welcome back";
  submitButton.disabled = true;
  window.setTimeout(() => {
    window.location.href = "index.html";
  }, 900);
});
