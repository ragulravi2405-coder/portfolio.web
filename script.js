/* ═══════════════════════════════════════════
   Rahul R — Portfolio | script.js
   ═══════════════════════════════════════════ */
"use strict";

/* ══════════════════════════════════════════
   1. CUSTOM CURSOR
══════════════════════════════════════════ */
const cursorDot  = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener("mousemove", e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left  = mouseX + "px";
  cursorDot.style.top   = mouseY + "px";
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + "px";
  cursorRing.style.top  = ringY + "px";
  requestAnimationFrame(animateCursor);
}
animateCursor();

const hoverTargets = "a, button, .proj-card, .cert-card, .acard, .skill-group, .exp-card, .tech-tag, .ttab";
document.addEventListener("mouseover", e => {
  if (e.target.closest(hoverTargets)) document.body.classList.add("hovering");
  else document.body.classList.remove("hovering");
});

/* ══════════════════════════════════════════
   2. NAVBAR — SCROLL + MOBILE TOGGLE
══════════════════════════════════════════ */
const nav       = document.getElementById("nav");
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 60);
});

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close on link click
navLinks.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* ══════════════════════════════════════════
   3. MATRIX CANVAS BACKGROUND
══════════════════════════════════════════ */
const canvas = document.getElementById("matrixCanvas");
const ctx    = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width  = canvas.parentElement.offsetWidth;
  canvas.height = canvas.parentElement.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const matrixChars = "01アイウエオカキクケコサシスセソタチツテトPYTHONSQLHTMLCSS".split("");
const fontSize    = 13;
let columns = Math.floor(canvas.width / fontSize);
let drops   = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = "rgba(8,11,16,0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff88";
  ctx.font      = `${fontSize}px Space Mono, monospace`;

  for (let i = 0; i < drops.length; i++) {
    const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
    ctx.globalAlpha = Math.random() * 0.5 + 0.1;
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
  ctx.globalAlpha = 1;
}

setInterval(drawMatrix, 60);

/* ══════════════════════════════════════════
   4. TYPED ROLE ANIMATION
══════════════════════════════════════════ */
const roles = [
  "Full Stack Developer",
  "Python Developer",
  "CSE Student @ VCOE",
  "Backend Engineer",
  "IBM Cognos Analyst",
  "Problem Solver"
];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById("typedRole");

function typeRole() {
  const current = roles[roleIdx];
  if (isDeleting) {
    charIdx--;
    typedEl.textContent = current.substring(0, charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx    = (roleIdx + 1) % roles.length;
      setTimeout(typeRole, 400);
      return;
    }
    setTimeout(typeRole, 45);
  } else {
    charIdx++;
    typedEl.textContent = current.substring(0, charIdx);
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeRole, 1800);
      return;
    }
    setTimeout(typeRole, 80);
  }
}
setTimeout(typeRole, 800);

/* ══════════════════════════════════════════
   5. ANIMATED COUNTERS (HERO STATS)
══════════════════════════════════════════ */
function animateCounter(el, target, duration = 1500) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const pct = Math.min((ts - start) / duration, 1);
    el.textContent = Math.floor(pct * target);
    if (pct < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll(".hstat-num").forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector(".hero-stats");
if (statsEl) statsObs.observe(statsEl);

/* ══════════════════════════════════════════
   6. SCROLL REVEAL (data-reveal)
══════════════════════════════════════════ */
const revealEls = document.querySelectorAll("[data-reveal]");
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = `${(i % 4) * 0.08}s`;
      e.target.classList.add("revealed");
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObs.observe(el));

/* ══════════════════════════════════════════
   7. SKILL BAR ANIMATION
══════════════════════════════════════════ */
const skillBars = document.querySelectorAll(".sp-fill");
const barObs    = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("animated");
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => barObs.observe(bar));

/* ══════════════════════════════════════════
   8. SMOOTH SCROLL FOR ALL ANCHOR LINKS
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ══════════════════════════════════════════
   9. CONTACT FORM — HANDLE SUBMIT
══════════════════════════════════════════ */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const btn  = contactForm.querySelector(".cf-submit");
    const span = btn.querySelector("span");

    btn.disabled = true;
    span.textContent = "Sending...";

    setTimeout(() => {
      span.textContent = "✓ Message Sent!";
      btn.style.background = "#22c55e";
      contactForm.reset();
      setTimeout(() => {
        span.textContent = "Send Message";
        btn.style.background = "";
        btn.disabled = false;
      }, 3000);
    }, 1200);
  });
}

/* ══════════════════════════════════════════
   10. GITHUB LIVE PROJECT FETCH
      (fetches public repos and injects into grid)
══════════════════════════════════════════ */
async function fetchGithubRepos() {
  const username = "ragulravi2405-coder";
  const indicator = document.createElement("div");
  indicator.style.cssText = `
    font-family: var(--mono, monospace);
    font-size: 0.75rem;
    color: #3d5068;
    padding: 1rem 0;
    grid-column: span 2;
    text-align: center;
  `;
  indicator.textContent = "// Fetching GitHub repositories...";

  const grid = document.getElementById("projectsGrid");
  grid.appendChild(indicator);

  try {
    const res  = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
    if (!res.ok) throw new Error("GitHub API unavailable");
    const repos = await res.json();
    indicator.remove();

    // Filter out forks, show meaningful repos
    const filtered = repos.filter(r => !r.fork && r.name !== username).slice(0, 3);

    filtered.forEach(repo => {
      // Don't duplicate already shown project cards
      const existingTitles = ["Personal Habit Tracker", "Recipe Book Application", "IBM Cognos Analytics Dashboard"];
      if (existingTitles.some(t => repo.name.toLowerCase().replace(/-/g,' ').includes(t.toLowerCase().split(' ')[0]))) return;

      const card = document.createElement("div");
      card.className = "proj-card";
      card.setAttribute("data-reveal", "");

      const lang = repo.language || "Code";
      const langColors = { Python: "#3776ab", JavaScript: "#f7df1e", HTML: "#e34f26", CSS: "#264de4", "C++": "#00599c" };
      const langColor  = langColors[lang] || "#00ff88";

      card.innerHTML = `
        <div class="pc-header">
          <div class="pc-icon">📦</div>
          <div class="pc-links">
            <a href="${repo.html_url}" target="_blank" class="pc-link" title="GitHub">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="pc-link" title="Live">🔗</a>` : ""}
          </div>
        </div>
        <h3 class="pc-title">${repo.name.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}</h3>
        <p class="pc-date">Updated: ${new Date(repo.updated_at).toLocaleDateString("en-IN", {year:"numeric",month:"short"})}</p>
        <p class="pc-desc">${repo.description || "A project by Rahul R. Check it out on GitHub for full details."}</p>
        <div class="pc-stack">
          ${repo.language ? `<span class="pcs" style="color:${langColor};border-color:${langColor}30;background:${langColor}10">${repo.language}</span>` : ""}
          ${repo.stargazers_count > 0 ? `<span class="pcs">⭐ ${repo.stargazers_count}</span>` : ""}
        </div>
        <div class="pc-actions">
          <a href="${repo.html_url}" target="_blank" class="pc-btn-gh">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            View Repo
          </a>
          ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="pc-btn-gh" style="color:var(--blue);border-color:rgba(14,165,233,0.3)">🚀 Live Demo</a>` : ""}
        </div>`;

      // Insert before the GitHub CTA card
      const ghCtaCard = grid.querySelector(".gh-cta-card");
      grid.insertBefore(card, ghCtaCard);

      // Observe the new card for reveal
      revealObs.observe(card);
    });

    console.log(`%c ✓ Loaded ${filtered.length} repos from GitHub `, "background:#00ff88;color:#000;font-weight:bold");

  } catch (err) {
    indicator.textContent = `// GitHub: ${err.message} — showing static projects.`;
    setTimeout(() => indicator.remove(), 3000);
  }
}

// Fetch after page loads
window.addEventListener("load", fetchGithubRepos);

/* ══════════════════════════════════════════
   11. ACTIVE NAV LINK ON SCROLL
══════════════════════════════════════════ */
const sections   = document.querySelectorAll("section[id]");
const navItems   = document.querySelectorAll(".nav-item");

const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navItems.forEach(link => {
        const match = link.getAttribute("href") === `#${e.target.id}`;
        link.style.color = match ? "var(--green)" : "";
        link.style.background = match ? "rgba(0,255,136,0.06)" : "";
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => navObs.observe(s));

/* ══════════════════════════════════════════
   12. VERCEL DEPLOY LINK NOTE
══════════════════════════════════════════ */
// When you deploy this portfolio to Vercel:
// 1. Push all 3 files (index.html, style.css, script.js) to a GitHub repo
// 2. Go to vercel.com → "Add New Project" → import your repo
// 3. Vercel will auto-detect as a static site
// 4. Your portfolio will be live at: https://your-project.vercel.app
// 5. Set a custom domain if you have one
console.log("%c ══ Rahul R Portfolio ══ ", "background:#00ff88;color:#080b10;font-size:14px;font-weight:bold;padding:4px 12px;border-radius:4px;");
console.log("%c Full Stack Developer | CSE Student | Kanyakumari, TN ", "color:#7a8fa8;font-size:12px;");
console.log("%c GitHub: https://github.com/ragulravi2405-coder ", "color:#00ff88;font-size:11px;");
