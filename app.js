const FALLBACK_DATA = {
  education: [
    {
      code: "A_01",
      period: "OCT 2026 — PRESENT",
      degree: "B.Tech in Computer Science & Engineering (AI & ML)",
      institution: "KG Reddy College of Engineering & Technology (KGRCET)",
      track: "CORE TRACK: ARTIFICIAL INTELLIGENCE",
      badge: "ACTIVE"
    },
    {
      code: "A_02",
      period: "OCN AI LEARNER",
      degree: "Micro-Specialization in Generative AI & Agentic AI",
      institution: "IIT Kharagpur",
      track: "FOCUS: AGENTIC SYSTEMS & LLMS",
      badge: "VERIFIED"
    }
  ],
  projects: [
    {
      index: "01",
      name: "OmniDoc AI",
      type: "AI/ML Document Intelligence",
      short: "AI/ML document intelligence project",
      summary: "Document intelligence system engineered to parse, index, and query complex multi-format documents with vector retrieval and structured extraction.",
      architecture: ["Retrieval-Augmented Generation (RAG)", "pgvector Semantic Indexing", "Structured LLM Output Pipeline"],
      stack: ["Python", "Gemini API", "RAG (pgvector)", "Next.js"]
    },
    {
      index: "02",
      name: "MedicaPlain",
      type: "Full-Stack Web Application",
      short: "Full-stack web application",
      summary: "Full-stack web application translating dense domain language into clear, structured, scannable summaries.",
      architecture: ["Full-Stack App Router Architecture", "Deterministic Clarity Prompts", "Edge-Ready Delivery"],
      stack: ["Next.js", "React", "TypeScript", "Vercel"]
    },
    {
      index: "03",
      name: "CortexOS",
      type: "AI/ML & Systems Project",
      short: "AI/ML and systems project",
      summary: "AI/ML and systems workspace coordinating local inference, agentic routing, and low-latency execution.",
      architecture: ["Local Model Runtime (Qwen 2.5 3B)", "Multi-Provider Inference Fallback", "Systems-First State Layer"],
      stack: ["Python", "Rust", "Ollama (Qwen 2.5 3B)", "Groq API"]
    },
    {
      index: "04",
      name: "LiquidGlassLock",
      type: "Android / Rust Project",
      short: "Android / Rust project",
      summary: "Mobile systems build pairing Rust native modules with responsive Android lock-screen mechanics.",
      architecture: ["Rust Core Logic Bridge", "Fluid Mobile Surface Transitions", "Low-Overhead Background State"],
      stack: ["Rust", "Dart", "Flutter"]
    },
    {
      index: "05",
      name: "SleepStack-OS",
      type: "Full-Stack / Supabase",
      short: "Full-stack application on Supabase",
      summary: "Full-stack application backed by Supabase for structured telemetry, persistence, and rapid iteration.",
      architecture: ["Relational Schema & Auth", "Realtime Synced Views", "Typed Client Queries"],
      stack: ["Supabase", "Next.js", "TypeScript", "Vercel"]
    },
    {
      index: "06",
      name: "GitPulse",
      type: "GitHub Workflow Tool",
      short: "GitHub workflow tool",
      summary: "Developer workflow utility surfacing repository momentum, commit cadence, and release hygiene.",
      architecture: ["Repository Event Aggregation", "High-Signal Status Matrix", "Zero-Friction Developer Ergonomics"],
      stack: ["Git", "GitHub", "JavaScript", "TypeScript"]
    }
  ],
  stack: [
    { code: "L_01", title: "Languages", items: ["Python", "Rust", "Dart", "JavaScript", "TypeScript"] },
    { code: "L_02", title: "Frameworks", items: ["Next.js", "React", "Flutter"] },
    { code: "L_03", title: "AI & ML", items: ["Gemini API", "RAG (pgvector)", "Agentic AI", "Ollama (Qwen 2.5 3B)", "Groq API", "Claude Console"] },
    { code: "L_04", title: "Infrastructure", items: ["Google Cloud", "Supabase", "Vercel", "NVIDIA Cloud"] },
    { code: "L_05", title: "Tools", items: ["Git", "GitHub", "Google AI Studio"] }
  ],
  certifications: [
    { title: "SOAR - AI to be Aware (NSQF Level 2)", issuer: "HCLTech", date: "Nov 2026", id: "2026111306139487-134213", skills: "Artificial Intelligence (AI), AI Literacy" },
    { title: "Databricks Get Started Days (Data Engineering + Generative AI)", issuer: "Databricks", date: "Nov 2026", id: null, skills: "Data Engineering, Generative AI" },
    { title: "Claude Academy: AI capabilities and limitations", issuer: "Anthropic", date: "Nov 2026", id: "9d77b7e402251a0eb1dec9f82ca97d14", skills: "Large Language Models (LLM), Artificial Intelligence (AI)" },
    { title: "Claude Academy: AI Fluency for builders", issuer: "Anthropic", date: "Nov 2026", id: "33378b0acb179936df8134a618a893e7", skills: "Generative AI, Prompt Engineering" },
    { title: "Claude Academy: AI Fluency for students", issuer: "Anthropic", date: "Nov 2026", id: "06897dde7c1ceda7a016e99085d14e59", skills: "Artificial Intelligence (AI), Generative AI" },
    { title: "Claude Academy: Building effective human-agent teams", issuer: "Anthropic", date: "Sep 2026", id: "b29843cfb86beb7f72db3a6a52fc744a", skills: "AI Agents, Multi-agent Systems" },
    { title: "Claude Academy: Claude 101", issuer: "Anthropic", date: "Sep 2026", id: "8c838ad58217d70266a51845c5796bab", skills: "Generative AI, Prompt Engineering" }
  ]
};

let PORTFOLIO_DATA = FALLBACK_DATA;
let activeIssuer = "All";
let activeQuery = "";
let activeProjectIdx = 0;

async function loadPortfolioData() {
  try {
    const res = await fetch("./portfolio-data.json", { cache: "no-store" });
    if (res.ok) PORTFOLIO_DATA = await res.json();
  } catch {
    PORTFOLIO_DATA = FALLBACK_DATA;
  }
}

function renderEducation() {
  const grid = document.getElementById("eduGrid");
  if (!grid) return;
  grid.innerHTML = PORTFOLIO_DATA.education
    .map(
      (edu, i) => `
    <article class="edu-card">
      <div class="edu-card-top">
        <span class="edu-index">${edu.code}</span>
        <span class="mono-tag-dark">${edu.period}</span>
      </div>
      <h2 class="edu-title">${edu.degree}</h2>
      <p class="edu-org">${edu.institution}</p>
      <div class="edu-rule"></div>
      <div class="edu-foot">
        <span class="mono-tag-dark">${edu.track}</span>
        <span class="status-pill ${i === 1 ? "pill-orange" : ""}">${edu.badge}</span>
      </div>
    </article>
  `
    )
    .join("");
}

function renderProjects() {
  const list = document.getElementById("projectList");
  if (!list) return;
  list.innerHTML = PORTFOLIO_DATA.projects
    .map(
      (p, i) => `
    <button class="project-row" data-project-idx="${i}" data-cursor="OPEN">
      <span class="project-num">${p.index}</span>
      <span class="project-name">${p.name}</span>
      <span class="project-desc">${p.short}</span>
      <span class="project-arrow" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" stroke-width="2.5"/>
        </svg>
      </span>
    </button>
  `
    )
    .join("");

  list.querySelectorAll(".project-row").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDrawer(Number(btn.getAttribute("data-project-idx")));
    });
  });
}

function renderStack() {
  const grid = document.getElementById("stackGrid");
  if (!grid) return;
  grid.innerHTML = PORTFOLIO_DATA.stack
    .map(
      (layer) => `
    <div class="stack-col">
      <div class="stack-col-head">
        <h3 class="stack-title">${layer.title}</h3>
        <span class="mono-tag-dark">${layer.code}</span>
      </div>
      <ul class="stack-items">
        ${layer.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
  `
    )
    .join("");
}

function renderCerts() {
  const ledger = document.getElementById("certLedger");
  const countTag = document.getElementById("certCountTag");
  if (!ledger) return;

  const q = activeQuery.trim().toLowerCase();
  const list = PORTFOLIO_DATA.certifications.filter((c) => {
    const matchesIssuer = activeIssuer === "All" || c.issuer === activeIssuer;
    if (!matchesIssuer) return false;
    if (!q) return true;
    const haystack = `${c.title} ${c.issuer} ${c.skills} ${c.id || ""}`.toLowerCase();
    return haystack.includes(q);
  });

  if (countTag) {
    countTag.textContent = `${String(list.length).padStart(2, "0")} RECORDS`;
  }

  if (!list.length) {
    ledger.innerHTML = `<div class="cert-empty">NO MATCHING CREDENTIALS FOR "${activeQuery.toUpperCase()}".</div>`;
    return;
  }

  ledger.innerHTML = list
    .map(
      (c) => `
    <article class="cert-row">
      <div>
        <div class="cert-issuer">${c.issuer}</div>
        <div class="mono-tag muted">${c.date}</div>
      </div>
      <div class="cert-title">${c.title}</div>
      <div class="cert-skills">${c.skills}</div>
      ${
        c.id
          ? `<button class="cert-id-btn" data-copy-id="${c.id}" data-cursor="COPY">ID: ${c.id}</button>`
          : `<span class="cert-id-btn" style="opacity:0.5;cursor:default;">VERIFIED ISSUE</span>`
      }
    </article>
  `
    )
    .join("");

  ledger.querySelectorAll("[data-copy-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-copy-id");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(id).then(() => showToast(`COPIED ID: ${id}`));
      } else {
        showToast(`ID: ${id}`);
      }
    });
  });
}

const drawer = document.getElementById("projectDrawer");
const backdrop = document.getElementById("drawerBackdrop");
const drawerClose = document.getElementById("drawerClose");
const drawerPrev = document.getElementById("drawerPrev");
const drawerNext = document.getElementById("drawerNext");
const drawerIndex = document.getElementById("drawerIndex");
const drawerBody = document.getElementById("drawerBody");

function openDrawer(idx) {
  const projects = PORTFOLIO_DATA.projects;
  if (!projects.length || !drawer || !backdrop || !drawerBody) return;
  activeProjectIdx = (idx + projects.length) % projects.length;
  const project = projects[activeProjectIdx];

  drawerIndex.textContent = `PROJECT // ${project.index}`;
  drawerBody.innerHTML = `
    <div class="mono-tag-dark">[ ${project.type} ]</div>
    <h2 class="drawer-title">${project.name}</h2>
    <p class="drawer-summary">${project.summary}</p>
    <div class="drawer-block">
      <div class="mono-tag-dark">KEY ARCHITECTURE</div>
      <ul class="stack-items" style="margin-top:0.75rem;">
        ${project.architecture.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
    <div class="drawer-block">
      <div class="mono-tag-dark">PRIMARY TECHNOLOGIES</div>
      <div class="drawer-tags">
        ${project.stack.map((tech) => `<span class="drawer-tag">${tech}</span>`).join("")}
      </div>
    </div>
  `;
  drawer.classList.add("is-open");
  backdrop.classList.add("is-open");
}

function closeDrawer() {
  drawer?.classList.remove("is-open");
  backdrop?.classList.remove("is-open");
}

drawerClose?.addEventListener("click", closeDrawer);
backdrop?.addEventListener("click", closeDrawer);
drawerPrev?.addEventListener("click", () => openDrawer(activeProjectIdx - 1));
drawerNext?.addEventListener("click", () => openDrawer(activeProjectIdx + 1));

window.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  if (e.key === "Escape") closeDrawer();
  if (e.key >= "1" && e.key <= "6") openDrawer(Number(e.key) - 1);
  if (drawer?.classList.contains("is-open") && e.key === "ArrowLeft") openDrawer(activeProjectIdx - 1);
  if (drawer?.classList.contains("is-open") && e.key === "ArrowRight") openDrawer(activeProjectIdx + 1);
});

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const search = document.getElementById("certSearch");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      activeIssuer = btn.getAttribute("data-filter") || "All";
      renderCerts();
    });
  });

  search?.addEventListener("input", (e) => {
    activeQuery = e.target.value || "";
    renderCerts();
  });
}

function setupCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");
  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  window.addEventListener("mousemove", (e) => {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[data-cursor]");
    if (target) {
      ring.classList.add("is-active");
      if (label) label.textContent = target.getAttribute("data-cursor");
    } else {
      ring.classList.remove("is-active");
      if (label) label.textContent = "";
    }
  });
}

function setupTelemetry() {
  const fill = document.getElementById("telemetryFill");
  const headerStage = document.getElementById("headerStage");
  const stages = document.querySelectorAll(".storyboard-band");

  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    if (fill) fill.style.width = `${pct}%`;

    let current = "00_HERO";
    stages.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        current = el.getAttribute("data-stage") || current;
      }
    });
    if (headerStage) headerStage.textContent = current;
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
}

function runPreloader() {
  const preloader = document.getElementById("preloader");
  const counter = document.getElementById("preloaderCounter");
  const bar = document.getElementById("preloaderBar");
  if (!preloader) {
    document.body.classList.remove("is-loading");
    return;
  }

  let progress = 0;
  const finish = () => {
    preloader.classList.add("is-done");
    document.body.classList.remove("is-loading");
  };

  setTimeout(finish, 1200);

  const timer = setInterval(() => {
    progress += 20;
    if (progress >= 100) {
      clearInterval(timer);
      if (counter) counter.textContent = "100";
      if (bar) bar.style.width = "100%";
      setTimeout(finish, 150);
    } else {
      if (counter) counter.textContent = String(progress).padStart(2, "0");
      if (bar) bar.style.width = `${progress}%`;
    }
  }, 45);
}

function initMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (typeof Lenis !== "undefined") {
      const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
      if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        lenis.on("scroll", ScrollTrigger.update);
      }
    }
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to(".hero-shift-left", {
        xPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 }
      });
      gsap.to(".hero-shift-right", {
        xPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 }
      });
      gsap.to(".hero-reticle", {
        rotation: 90,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.8 }
      });
    }
  } catch {
    // Silent fallback
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadPortfolioData();
  renderEducation();
  renderProjects();
  renderStack();
  renderCerts();
  setupFilters();
  setupCursor();
  setupTelemetry();
  runPreloader();
  initMotion();
});
