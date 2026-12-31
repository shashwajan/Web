const EMBEDDED_DATA = {
  identity: { name: "Shashwajan Akinapelly", role: "AI/ML & Full-Stack Developer" },
  partnerships: [
    { code: "EDU_01", name: "KGRCET", detail: "B.Tech CSE (AI & ML)" },
    { code: "EDU_02", name: "IIT Kharagpur", detail: "OCN Generative & Agentic AI" },
    { code: "CERT_01", name: "Anthropic", detail: "Claude Academy (05)" },
    { code: "CERT_02", name: "Databricks", detail: "Get Started Days (01)" },
    { code: "CERT_03", name: "HCLTech", detail: "SOAR NSQF Level 2 (01)" }
  ],
  education: [
    { code: "A_01", period: "OCT 2026 — PRESENT", degree: "B.Tech in Computer Science & Engineering (AI & ML)", institution: "KG Reddy College of Engineering & Technology (KGRCET)", track: "CORE TRACK: ARTIFICIAL INTELLIGENCE" },
    { code: "A_02", period: "OCN AI LEARNER", degree: "Micro-Specialization in Generative AI & Agentic AI", institution: "IIT Kharagpur", track: "FOCUS: AGENTIC SYSTEMS & LLMS" }
  ],
  projects: [
    { index: "01", name: "OmniDoc AI", type: "AI/ML Document Intelligence", short: "AI/ML document intelligence project", summary: "Document intelligence system engineered to parse, index, and query complex multi-format documents with vector retrieval and structured extraction.", architecture: ["Retrieval-Augmented Generation (RAG)", "pgvector Semantic Indexing", "Structured LLM Output Pipeline"], stack: ["Python", "Gemini API", "RAG (pgvector)", "Next.js"] },
    { index: "02", name: "MedicaPlain", type: "Full-Stack Web Application", short: "Full-stack web application", summary: "Full-stack web application translating dense domain language into clear, structured, scannable summaries.", architecture: ["Full-Stack App Router Architecture", "Deterministic Clarity Prompts", "Edge-Ready Delivery"], stack: ["Next.js", "React", "TypeScript", "Vercel"] },
    { index: "03", name: "CortexOS", type: "AI/ML & Systems Project", short: "AI/ML and systems project", summary: "AI/ML and systems workspace coordinating local inference, agentic routing, and low-latency execution.", architecture: ["Local Model Runtime (Qwen 2.5 3B)", "Multi-Provider Inference Fallback", "Systems-First State Layer"], stack: ["Python", "Rust", "Ollama (Qwen 2.5 3B)", "Groq API"] },
    { index: "04", name: "LiquidGlassLock", type: "Android / Rust Project", short: "Android / Rust project", summary: "Mobile systems build pairing Rust native modules with responsive Android lock-screen mechanics.", architecture: ["Rust Core Logic Bridge", "Fluid Mobile Surface Transitions", "Low-Overhead Background State"], stack: ["Rust", "Dart", "Flutter"] },
    { index: "05", name: "SleepStack-OS", type: "Full-Stack / Supabase", short: "Full-stack application on Supabase", summary: "Full-stack application backed by Supabase for structured telemetry, persistence, and rapid iteration.", architecture: ["Relational Schema & Auth", "Realtime Synced Views", "Typed Client Queries"], stack: ["Supabase", "Next.js", "TypeScript", "Vercel"] },
    { index: "06", name: "GitPulse", type: "GitHub Workflow Tool", short: "GitHub workflow tool", summary: "Developer workflow utility surfacing repository momentum, commit cadence, and release hygiene.", architecture: ["Repository Event Aggregation", "High-Signal Status Matrix", "Zero-Friction Developer Ergonomics"], stack: ["Git", "GitHub", "JavaScript", "TypeScript"] }
  ],
  stack: [
    { code: "L_01", title: "Languages", score: 92, items: ["Python", "Rust", "Dart", "JavaScript", "TypeScript"] },
    { code: "L_02", title: "Frameworks", score: 88, items: ["Next.js", "React", "Flutter"] },
    { code: "L_03", title: "AI & ML", score: 94, items: ["Gemini API", "RAG (pgvector)", "Agentic AI", "Ollama (Qwen 2.5 3B)", "Groq API", "Claude Console"] },
    { code: "L_04", title: "Infrastructure", score: 86, items: ["Google Cloud", "Supabase", "Vercel", "NVIDIA Cloud"] },
    { code: "L_05", title: "Tools", score: 90, items: ["Git", "GitHub", "Google AI Studio"] }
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

function renderFooter() {
  const mount = document.getElementById("footerMount");
  if (!mount) return;
  mount.innerHTML = `
    <div class="footer-top">
      <div class="footer-col">
        <div class="footer-monogram">SA</div>
        <strong class="mono-tag">SHASHWAJAN AKINAPELLY</strong>
        <span class="mono-tag muted">AI/ML &amp; FULL-STACK DEVELOPER</span>
      </div>
      <div class="footer-col">
        <span class="mono-tag accent-text">ROUTES</span>
        <a href="index.html" class="mono-tag">00 / HOME</a>
        <a href="projects.html" class="mono-tag">01 / PROJECTS</a>
        <a href="stack.html" class="mono-tag">02 / STACK + VIZ</a>
        <a href="credentials.html" class="mono-tag">03 / CREDENTIALS</a>
      </div>
      <div class="footer-col">
        <span class="mono-tag accent-text">INSTITUTIONS</span>
        <span class="mono-tag">KGRCET (B.TECH CSE AI &amp; ML)</span>
        <span class="mono-tag">IIT KHARAGPUR (OCN AI)</span>
      </div>
      <div class="footer-col">
        <span class="mono-tag accent-text">CREDENTIAL ISSUERS</span>
        <span class="mono-tag">ANTHROPIC · DATABRICKS · HCLTECH</span>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="mono-tag">STACK: HTML · CSS · ALPINE.JS · CHART.JS · GSAP · LENIS</span>
      <span class="mono-tag accent-text">© 2027 — ALL RIGHTS RESERVED</span>
    </div>
  `;
}

function setupScrollBar() {
  const fill = document.getElementById("telemetryFill");
  if (!fill) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    fill.style.width = `${max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0}%`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
}

function downloadBlob(name, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`EXPORTED ${name}`);
}

function portfolioApp() {
  return {
    route: "home",
    data: EMBEDDED_DATA,
    issuer: "All",
    query: "",
    stackFilter: "All",
    drawerOpen: false,
    activeIndex: 0,
    activeProject: null,
    async init(route) {
      this.route = route;
      renderFooter();
      setupScrollBar();
      try {
        const res = await fetch("./portfolio-data.json", { cache: "no-store" });
        if (res.ok) this.data = await res.json();
      } catch {
        this.data = EMBEDDED_DATA;
      }
      window.addEventListener("keydown", (e) => {
        if (!this.drawerOpen) return;
        if (e.key === "Escape") this.drawerOpen = false;
        if (e.key === "ArrowLeft") this.stepDrawer(-1);
        if (e.key === "ArrowRight") this.stepDrawer(1);
      });
      if (route === "stack") {
        this.mountChart();
        this.mountMatrix();
      }
      if (route === "home") this.mountMotion();
    },
    projectTags() {
      const set = new Set(["All"]);
      this.data.projects.forEach((p) => p.stack.forEach((t) => set.add(t)));
      return Array.from(set);
    },
    filteredProjects() {
      if (this.stackFilter === "All") return this.data.projects;
      return this.data.projects.filter((p) => p.stack.includes(this.stackFilter));
    },
    openDrawer(idx) {
      const safeIdx = idx < 0 ? 0 : idx;
      this.activeIndex = (safeIdx + this.data.projects.length) % this.data.projects.length;
      this.activeProject = this.data.projects[this.activeIndex];
      this.drawerOpen = true;
    },
    stepDrawer(delta) {
      this.openDrawer(this.activeIndex + delta);
    },
    filteredCerts() {
      const q = this.query.trim().toLowerCase();
      return this.data.certifications.filter((c) => {
        const okIssuer = this.issuer === "All" || c.issuer === this.issuer;
        if (!okIssuer) return false;
        if (!q) return true;
        return `${c.title} ${c.issuer} ${c.skills} ${c.id || ""}`.toLowerCase().includes(q);
      });
    },
    copyId(id) {
      if (navigator.clipboard) navigator.clipboard.writeText(id).then(() => showToast(`COPIED ID: ${id}`));
      else showToast(`ID: ${id}`);
    },
    exportJson() {
      downloadBlob("shashwajan-portfolio.json", JSON.stringify(this.data, null, 2), "application/json");
    },
    exportCsv() {
      const rows = [["Issuer", "Date", "Title", "Credential ID", "Skills"]];
      this.data.certifications.forEach((c) => rows.push([c.issuer, c.date, c.title, c.id || "", c.skills]));
      const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
      downloadBlob("shashwajan-certifications.csv", csv, "text/csv");
    },
    exportMd() {
      const md = [
        `# ${this.data.identity.name}`,
        `**${this.data.identity.role}**`,
        "",
        "## Projects",
        ...this.data.projects.map((p) => `- **${p.index} ${p.name}** — ${p.short}`),
        "",
        "## Certifications",
        ...this.data.certifications.map((c) => `- ${c.title} (${c.issuer}, ${c.date})${c.id ? ` — \`${c.id}\`` : ""}`)
      ].join("\n");
      downloadBlob("dossier-manifest.md", md, "text/markdown");
    },
    mountChart() {
      const canvas = document.getElementById("stackChart");
      if (!canvas || typeof Chart === "undefined") return;
      new Chart(canvas, {
        type: "bar",
        data: {
          labels: this.data.stack.map((s) => s.title.toUpperCase()),
          datasets: [{
            label: "LAYER COVERAGE INDEX",
            data: this.data.stack.map((s) => s.score),
            backgroundColor: "#FF3B00",
            borderColor: "#050505",
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: "#050505", font: { family: "JetBrains Mono", weight: "bold" } } } },
          scales: {
            x: { ticks: { color: "#050505", font: { family: "JetBrains Mono", weight: "bold" } }, grid: { display: false } },
            y: { min: 0, max: 100, ticks: { color: "#050505", font: { family: "JetBrains Mono" } }, grid: { color: "rgba(5,5,5,0.18)" } }
          }
        }
      });
    },
    mountMatrix() {
      const canvas = document.getElementById("stackMatrix");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const cols = this.data.stack.length;
      const rows = this.data.projects.length;
      const padX = 160;
      const padY = 42;
      const cellW = Math.max(60, (canvas.width - padX - 16) / cols);
      const cellH = Math.max(24, (canvas.height - padY - 12) / rows);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "bold 11px monospace";
      ctx.fillStyle = "#050505";

      this.data.stack.forEach((layer, c) => {
        ctx.fillText(layer.title.toUpperCase(), padX + c * cellW + 6, 24);
      });

      this.data.projects.forEach((proj, r) => {
        const y = padY + r * cellH;
        ctx.fillStyle = "#050505";
        ctx.fillText(`${proj.index} ${proj.name}`, 8, y + cellH * 0.65);

        this.data.stack.forEach((layer, c) => {
          const x = padX + c * cellW;
          const hit = proj.stack.some((tech) =>
            layer.items.some((item) => item.toLowerCase().includes(tech.toLowerCase()) || tech.toLowerCase().includes(item.toLowerCase()))
          );
          ctx.fillStyle = hit ? "#FF3B00" : "#E5E2D9";
          ctx.fillRect(x, y, cellW - 6, cellH - 5);
          ctx.strokeStyle = "#050505";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x, y, cellW - 6, cellH - 5);
        });
      });
    },
    mountMotion() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      try {
        if (typeof Lenis !== "undefined") {
          const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
          const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
          requestAnimationFrame(raf);
          if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") lenis.on("scroll", ScrollTrigger.update);
        }
        if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
          gsap.registerPlugin(ScrollTrigger);
          gsap.to(".hero-outline", { xPercent: 5, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 } });
        }
      } catch { /* fallback */ }
    }
  };
}