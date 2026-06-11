// ── Custom Cursor ─────────────────────────────────
const cursor   = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener("mousemove", e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top  = my + "px";
});
(function animFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + "px";
  follower.style.top  = fy + "px";
  requestAnimationFrame(animFollower);
})();

// ── Navbar scroll ─────────────────────────────────
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  highlightNav();
});

// ── Hamburger menu ────────────────────────────────
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ── Active nav highlight ──────────────────────────
const sections = document.querySelectorAll("section[id]");
function highlightNav() {
  let current = "";
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll(".nav-link").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
}

// ── Typewriter roles ──────────────────────────────
const roles = [
  "Web Developer",
  "Cloud Enthusiast",
  "UI/UX Designer",
  "Freelance Designer",
  "IT Student",
  "Problem Solver"
];
let ri = 0, ci = 0, deleting = false;
const roleEl = document.getElementById("roleDynamic");

function typeRole() {
  const word = roles[ri];
  if (!deleting) {
    roleEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(typeRole, 1800); return; }
    setTimeout(typeRole, 90);
  } else {
    roleEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(typeRole, 300); return; }
    setTimeout(typeRole, 45);
  }
}
typeRole();

// ── Reveal on scroll ──────────────────────────────
const revealEls = document.querySelectorAll(
  ".about-card, .skill-category, .project-card, .timeline-item, .edu-card, .contact-item, .contact-form-wrap, .hstat, .about-text, .about-cards"
);
revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add("visible"), parseInt(delay));
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ── Skill bar animation ───────────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll(".bar-fill").forEach(bar => {
        bar.style.width = bar.dataset.pct + "%";
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".skill-category").forEach(sc => barObserver.observe(sc));

// ── Contact form ──────────────────────────────────
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name    = document.getElementById("cfName").value.trim();
  const email   = document.getElementById("cfEmail").value.trim();
  const subject = document.getElementById("cfSubject").value.trim();
  const message = document.getElementById("cfMessage").value.trim();
  const note    = document.getElementById("cfNote");

  if (!name || !email || !message) {
    note.textContent = "⚠ Please fill in all required fields.";
    note.style.color = "#f87171";
    return;
  }

  // Open email client with pre-filled message
  const mailto = `mailto:Sujaleyy12@gmail.com?subject=${encodeURIComponent(subject || "Portfolio Inquiry — " + name)}&body=${encodeURIComponent(`Hi Sujal,\n\nName: ${name}\nEmail: ${email}\n\n${message}`)}`;
  window.location.href = mailto;

  note.textContent = "✅ Opening your email client…";
  note.style.color = "#a78bfa";
  this.reset();
  setTimeout(() => note.textContent = "", 4000);
});

// ── Smooth scroll for anchor links ────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ── Mobile nav styles injected ────────────────────
const style = document.createElement("style");
style.textContent = `
  @media (max-width: 768px) {
    .nav-links.open {
      display: flex !important;
      flex-direction: column;
      position: fixed;
      top: 68px; left: 0; right: 0;
      background: rgba(8,8,16,0.98);
      backdrop-filter: blur(20px);
      padding: 24px 32px;
      gap: 20px;
      border-bottom: 1px solid rgba(255,255,255,0.07);
      z-index: 999;
    }
    .nav-links.open .nav-link { font-size: 1rem; }
  }
`;
document.head.appendChild(style);
