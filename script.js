// Toggle dark/light mode
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent =
    themeToggle.textContent === "🌙" ? "☀️" : "🌙";
});

// Simple contact form interaction
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for contacting me! I’ll get back to you soon.");
  this.reset();
});
