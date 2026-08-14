/* ============================================================
   FINAL SCRIPT — Harsh Raj Portfolio
   Clean, Optimized, No Errors
   ============================================================ */

/* ---------- SHORTCUTS ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ------------------------------------------------------------
   YEAR AUTO FILL
------------------------------------------------------------ */
$("#year").textContent = new Date().getFullYear();

/* ------------------------------------------------------------
   THEME TOGGLE (Light / Dark)
------------------------------------------------------------ */
const themeBtn = $("#themeToggle");
let savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

function applyTheme(mode) {
    if (mode === "light") {
        document.body.classList.add("light");
        themeBtn.textContent = "☀️";
    } else {
        document.body.classList.remove("light");
        themeBtn.textContent = "🌙";
    }
}

themeBtn.addEventListener("click", () => {
    savedTheme = savedTheme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", savedTheme);
    applyTheme(savedTheme);
});

/* ------------------------------------------------------------
   TYPING EFFECT (Hero Title)
------------------------------------------------------------ */
(function typingEffect() {
    const span = document.querySelector("#typingText span");
    if (!span) return;

    const full = span.textContent.trim();
    span.textContent = "";
    let i = 0;

    function type() {
        if (i <= full.length) {
            span.textContent = full.substring(0, i);
            i++;
            setTimeout(type, 100);
        }
    }

    setTimeout(type, 400);
})();

/* ------------------------------------------------------------
   CV VIEW BUTTON
------------------------------------------------------------ */
const cvBtn = $("#cvBtn");
cvBtn.addEventListener("click", () => {
    window.open("assets/files/Harsh_Raj_CV.pdf", "_blank");
});

/* ------------------------------------------------------------
   FLOATING PROFILE IMAGE (Parallax)
------------------------------------------------------------ */
const profileImg = $("#profileImg");

document.addEventListener("mousemove", (e) => {
    if (!profileImg) return;
    const x = (window.innerWidth / 2 - e.clientX) / 30;
    const y = (window.innerHeight / 2 - e.clientY) / 30;
    profileImg.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
});

document.addEventListener("mouseleave", () => {
    profileImg.style.transform = "translate(0,0)";
});

/* ------------------------------------------------------------
   PARTICLE BACKGROUND (Smooth, Premium)
------------------------------------------------------------ */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

let W, H;
let particles = [];

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.speed = 0.2 + Math.random() * 0.7;
        this.size = 1 + Math.random() * 2;
    }
    update() {
        this.y -= this.speed;
        if (this.y < 0) this.reset();
    }
    draw() {
        ctx.fillStyle = "rgba(120,180,255,0.7)";
        ctx.fillRect(this.x, this.y, this.size, this.size);
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 140; i++) particles.push(new Particle());
}
initParticles();

function animateParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

/* ------------------------------------------------------------
   SCROLL REVEAL ANIMATION
------------------------------------------------------------ */
const revealEls = document.querySelectorAll(
    ".section, .skill-card, .project-card, .card, .edu-card, .contact-card"
);

function revealOnScroll() {
    const trigger = window.innerHeight * 0.85;

    revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < trigger) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* ------------------------------------------------------------
   NAVBAR ACTIVE SECTION HIGHLIGHT
------------------------------------------------------------ */
const navLinks = document.querySelectorAll(".nav a");

function highlightNav() {
    let scrollPos = window.scrollY + 140;

    navLinks.forEach((link) => {
        const section = document.querySelector(link.getAttribute("href"));
        if (!section) return;

        if (
            section.offsetTop <= scrollPos &&
            section.offsetTop + section.offsetHeight > scrollPos
        ) {
            navLinks.forEach((x) => x.classList.remove("active"));
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", highlightNav);
window.addEventListener("load", highlightNav);

/* ------------------------------------------------------------
   SMOOTH SCROLL FOR NAV LINKS
------------------------------------------------------------ */
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 90,
                behavior: "smooth",
            });
        }
    });
});
