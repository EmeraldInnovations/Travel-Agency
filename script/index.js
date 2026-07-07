document.addEventListener("DOMContentLoaded", () => {
  // --- Dark Mode Logic ---
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  
  // 1. Check local storage or system preference for saved theme
  const currentTheme = localStorage.getItem("theme");
  
  if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcon.classList.replace("fa-moon", "fa-sun");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.classList.replace("fa-sun", "fa-moon");
  }

  // 2. Add event listener to handle the click switch
  themeToggleBtn.addEventListener("click", () => {
    const theme = document.documentElement.getAttribute("data-theme");
    
    if (theme === "dark") {
      // Switch to Light Mode
      document.documentElement.setAttribute("data-theme", "light");
      themeIcon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "light");
    } else {
      // Switch to Dark Mode
      document.documentElement.setAttribute("data-theme", "dark");
      themeIcon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "dark");
    }
  });

  // --- Your existing Search/Filter Logic remains here below ---
  const places = [ /* ... your places data ... */ ];
  // ... rest of your code
});