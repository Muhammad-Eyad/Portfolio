// Footer year
document.getElement
ById("year").textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.querySelector(".nav-toggle");

const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Typing effect in hero
const typedEl = document.querySelector(".typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (typedEl && !reduceMotion) {
  const words = JSON.parse(typedEl.dataset.words);
  let w = 0, i = 0, deleting = false;
  const tick = () => {
    const word = words[w];
    typedEl.textContent = word.slice(0, i);
    if (!deleting && i < word.length) { i++; setTimeout(tick, 80); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1600); }
    else if (i > 0) { i--; setTimeout(tick, 40); }
    else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
  };
  setTimeout(() => { i = typedEl.textContent.length; deleting = true; tick(); }, 1800);
}

// Scroll reveal
document.querySelectorAll(".section, .card").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Active nav link on scroll
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...links.querySelectorAll("a")];
const spy = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }
  }),
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Contact form (works with Formspree or any endpoint set in the form's action)
const form = document.getElementById("contact-form");
const status = form.querySelector(".form-status");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "form-status";
  if (!form.checkValidity()) {
    status.textContent = "Please fill in all fields with a valid email.";
    status.classList.add("err");
    return;
  }
  if (form.action.includes("your-form-id")) {
    status.textContent = "Form endpoint not set up yet. Add your Formspree ID in index.html.";
    status.classList.add("err");
    return;
  }
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = "Thanks! Your message has been sent.";
    status.classList.add("ok");
  } catch {
    status.textContent = "Something went wrong. Please try again or email me directly.";
    status.classList.add("err");
  }
});