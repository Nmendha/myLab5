// Get stored theme (if user selected before)
const savedTheme = localStorage.getItem("theme");

// Apply saved theme on page load
if (savedTheme) {
  document.documentElement.setAttribute("data-bs-theme", savedTheme);
}

// Select all theme buttons
const themeButtons = document.querySelectorAll("[data-bs-theme-value]");

// Add click event to each button
themeButtons.forEach((button) => {
  button.addEventListener("click", function () {
    
    const selectedTheme = this.getAttribute("data-bs-theme-value");

    // Apply theme
    document.documentElement.setAttribute("data-bs-theme", selectedTheme);

    // Save theme for future visits
    localStorage.setItem("theme", selectedTheme);
  });
});