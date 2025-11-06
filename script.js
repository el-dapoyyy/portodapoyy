// Smooth scroll to next section
const scrollBtn = document.getElementById("scrollDown");
if (scrollBtn) {
  scrollBtn.addEventListener("click", () => {
    const next = document.getElementById("about");
    if (next) {
      next.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Reveal effect on scroll for elements with .reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
