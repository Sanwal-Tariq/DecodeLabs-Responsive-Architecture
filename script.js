const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const progressBar = document.getElementById("progressBar");

menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${height ? (scrollTop / height) * 100 : 0}%`;
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const demoMenu = document.getElementById("demoMenu");
const demoPopover = document.getElementById("demoPopover");

demoMenu?.addEventListener("click", () => {
  const open = demoPopover.classList.toggle("open");
  demoMenu.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".checklist-card input").forEach(input => {
  input.addEventListener("change", () => {
    const all = document.querySelectorAll(".checklist-card input").length;
    const done = document.querySelectorAll(".checklist-card input:checked").length;
    document.getElementById("count").textContent = `${done}/${all}`;
  });
});
