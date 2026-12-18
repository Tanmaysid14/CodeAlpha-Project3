const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const links = navLinks.querySelectorAll("a");

// ---------- Mobile menu ----------
function setMenu(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

links.forEach((link) => link.addEventListener("click", () => setMenu(false)));

// ---------- Fade sections in while scrolling ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove("hidden");
    revealObserver.unobserve(entry.target);
  });
});

document.querySelectorAll(".reveal").forEach((section) => {
  section.classList.add("hidden");
  revealObserver.observe(section);
});

// ---------- Highlight the current section in the menu ----------
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.hash === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section").forEach((section) => navObserver.observe(section));

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
