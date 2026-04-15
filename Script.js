document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section h2");
  sections.forEach(h2 => {
    h2.addEventListener("click", () => {
      const content = h2.nextElementSibling;
      if (content.style.display === "none") {
        content.style.display = "block";
      } else {
        content.style.display = "none";
      }
    });
  });
});
