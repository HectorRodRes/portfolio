// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
const targets = document.querySelectorAll(".band > *:not(.deco), .job");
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
