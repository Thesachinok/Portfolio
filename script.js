const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const words = ["digital experiences", "modern websites", "useful applications"];
let wordIndex = 0;
const typed = document.querySelector(".typed-word");
setInterval(() => {
  wordIndex = (wordIndex + 1) % words.length;
  typed.style.opacity = "0";
  setTimeout(() => {
    typed.textContent = words[wordIndex];
    typed.style.opacity = "1";
  }, 220);
}, 2400);
typed.style.transition = "opacity .22s ease";
