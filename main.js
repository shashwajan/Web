document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  let activeIssuer = "All";
  let activeQuery = "";
  let activeIdx = 0;

  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  // Render Education
  const eduGrid = document.getElementById("eduGrid");
  if (eduGrid) {
    eduGrid.innerHTML = data.education
      .map(
        (edu) => `
      <article class="edu-card">
        <div class="mono-tag-dark">${edu.code} // ${edu.period}</div>
        <h2 class="edu-title">${edu.degree}</h2>
        <p class="mono-tag-dark">${edu.institution}</p>
        <div class="edu-rule"></div>
        <span class="mono-tag-dark">${edu.track}</span>
      </article>`
      )
      .join("");
  }

  // Render Projects
  const projectList = document.getElementById("projectList");
  if (projectList) {
    projectList.innerHTML = data.projects
      .map(
        (p, i) => `
      <button type="button" class="project-row" data-idx="${i}">
        <span class="project-num">${p.index}</span>
        <span class="project-name">${p.name}</span>
        <span class="project-desc">${p.short}</span>
        <span class="mono-tag">SPEC ↗</span>
      </button>`
      )
      .join("");

    projectList.querySelectorAll(".project-row").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(Number(btn.dataset.idx)));
    });
  }

  // Render Stack
  const stackGrid = document.getElementById("stackGrid");
  if (stackGrid) {
    stackGrid.innerHTML = data.stack
      .map(
        (layer) => `
      <div class="stack-col">
        <div class="stack-title">${layer.title}</div>
        <ul class="stack-items">
          ${layer.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");
  }

  // Render Certifications
  const certLedger = document.getElementById("certLedger");
  const certCount = document.getElementById("certCount");
  function renderCerts() {
    if (!certLedger) return;
    const q = activeQuery.trim().toLowerCase();
    const list = data.certifications.filter((c) => {
      const okIssuer = activeIssuer === "All" || c.issuer === activeIssuer;
      if (!okIssuer) return false;
      if (!q) return true;
      return `${c.title} ${c.issuer} ${c.skills} ${c.id || ""}`.toLowerCase().includes(q);
    });

    if (certCount) {
      certCount.textContent = `${String(list.length).padStart(2, "0")} RECORDS`;
    }

    if (!list.length) {
      certLedger.innerHTML = `<div class="cert-empty">NO MATCHING CREDENTIALS FOUND.</div>`;
      return;
    }

    certLedger.innerHTML = list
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
            ? `<button type="button" class="cert-id-btn" data-id="${c.id}">ID: ${c.id}</button>`
            : `<span class="mono-tag muted">VERIFIED ISSUE</span>`
        }
      </article>`
      )
      .join("");

    certLedger.querySelectorAll(".cert-id-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(id).then(() => showToast(`COPIED: ${id}`));
        } else {
          showToast(`ID: ${id}`);
        }
      });
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeIssuer = btn.dataset.filter || "All";
      renderCerts();
    });
  });

  const certSearch = document.getElementById("certSearch");
  if (certSearch) {
    certSearch.addEventListener("input", (e) => {
      activeQuery = e.target.value || "";
      renderCerts();
    });
  }

  renderCerts();

  // Slide-Over Drawer
  const drawer = document.getElementById("projectDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const drawerIndex = document.getElementById("drawerIndex");
  const drawerBody = document.getElementById("drawerBody");

  function openDrawer(idx) {
    if (!drawer || !backdrop || !drawerBody) return;
    activeIdx = (idx + data.projects.length) % data.projects.length;
    const p = data.projects[activeIdx];
    drawerIndex.textContent = `PROJECT // ${p.index}`;
    drawerBody.innerHTML = `
      <div class="mono-tag-dark">[ ${p.type} ]</div>
      <h2 class="drawer-title">${p.name}</h2>
      <p>${p.summary}</p>
      <ul class="stack-items">
        ${p.architecture.map((a) => `<li>${a}</li>`).join("")}
      </ul>
      <div class="drawer-tags">
        ${p.stack.map((t) => `<span class="drawer-tag">${t}</span>`).join("")}
      </div>`;
    drawer.classList.add("is-open");
    backdrop.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }

  document.getElementById("drawerClose")?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);
  document.getElementById("drawerPrev")?.addEventListener("click", () => openDrawer(activeIdx - 1));
  document.getElementById("drawerNext")?.addEventListener("click", () => openDrawer(activeIdx + 1));

  window.addEventListener("keydown", (e) => {
    if (document.activeElement?.tagName === "INPUT") return;
    if (e.key === "Escape") closeDrawer();
    if (drawer?.classList.contains("is-open") && e.key === "ArrowLeft") openDrawer(activeIdx - 1);
    if (drawer?.classList.contains("is-open") && e.key === "ArrowRight") openDrawer(activeIdx + 1);
  });

  // Scroll Telemetry Bar & Stage Readout
  const fill = document.getElementById("telemetryFill");
  const headerStage = document.getElementById("headerStage");
  const bands = document.querySelectorAll("[data-stage]");

  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    if (fill) fill.style.width = `${pct}%`;

    let current = "00_HERO";
    bands.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
        current = el.dataset.stage || current;
      }
    });
    if (headerStage) headerStage.textContent = current;
  }

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
});