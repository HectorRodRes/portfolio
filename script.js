// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Full-screen menu
const btn = document.querySelector(".menu-btn");
const drawer = document.querySelector(".drawer");
const setMenu = (open) => {
  drawer.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
};
btn.addEventListener("click", () => setMenu(!drawer.classList.contains("open")));
drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

// Solid top bar after leaving the hero
const bar = document.querySelector(".topbar");
new IntersectionObserver(([e]) => bar.classList.toggle("solid", !e.isIntersecting), {
  rootMargin: "-80px 0px 0px 0px",
}).observe(document.querySelector(".hero"));

// Reveal on scroll
const targets = document.querySelectorAll(".band > *, .job, .tile");
targets.forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.1 }
);
targets.forEach((el) => io.observe(el));
