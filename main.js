/* ============================================================
  Food Freedom America Website
  Script File: main.js
  Notes:
  - This file is intentionally lightweight for stability.
  - Currently used for link highlighting and simple interactivity.
  - Add custom scripts here in the future if needed.
============================================================ */

// Highlight active navigation link
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar a");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});
