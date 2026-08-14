/* ============================================================
   HARSH RAJ — PORTFOLIO
   Interactions: header state, mobile nav, scroll reveal,
   active-section highlight, smooth scroll
   ============================================================ */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ------------------------------------------------------------
   YEAR
------------------------------------------------------------ */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ------------------------------------------------------------
   HEADER — solid on scroll
------------------------------------------------------------ */
const header = $("#siteHeader");
function updateHeader() {
  if (window.scrollY > 40) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* ------------------------------------------------------------
   MOBILE NAV
------------------------------------------------------------ */
const navToggle = $("#navToggle");
const mobileNav = $("#mobileNav");

function closeMobileNav() {
  navToggle.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("open");
  document.body.style.overflow = "";
}

navToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

$$("#mobileNav a").forEach((a) => a.addEventListener("click", closeMobileNav));

/* ------------------------------------------------------------
   SCROLL REVEAL (IntersectionObserver)
------------------------------------------------------------ */
const revealEls = $$(".reveal");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

/* ------------------------------------------------------------
   ACTIVE NAV LINK ON SCROLL
------------------------------------------------------------ */
const sections = $$("section[id]");
const navLinks = $$(".nav-links a");

function highlightNav() {
  const scrollPos = window.scrollY + 160;
  let currentId = null;

  sections.forEach((section) => {
    if (
      section.offsetTop <= scrollPos &&
      section.offsetTop + section.offsetHeight > scrollPos
    ) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}
window.addEventListener("scroll", highlightNav, { passive: true });
window.addEventListener("load", highlightNav);

/* ------------------------------------------------------------
   SMOOTH SCROLL WITH HEADER OFFSET
------------------------------------------------------------ */
$$('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId.length < 2) return;
    const target = $(targetId);
    if (!target) return;

    e.preventDefault();
    const offset = 90;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

/* ------------------------------------------------------------
   HERO PORTRAIT — gentle parallax on pointer move (desktop only)
------------------------------------------------------------ */
const archFrame = $(".arch-frame");
const hero = $(".hero");

if (archFrame && window.matchMedia("(hover: hover)").matches) {
  hero.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;
    archFrame.style.transform = `translate(${x}px, ${y}px)`;
  });
  hero.addEventListener("mouseleave", () => {
    archFrame.style.transform = "translate(0, 0)";
  });
}