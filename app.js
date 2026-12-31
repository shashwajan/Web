/**
 * Shashwajan Akinapelly Portfolio Controller
 * Engineered according to spring physics, duration size hierarchy,
 * and keyboard focus state management.
 */

document.addEventListener('DOMContentLoaded', () => {
  initProjectFiltering();
  initModalSystem();
  initConsoleSimulator();
});

/* ==========================================================
   1. PROJECT FILTERING CONTROLLER
   ========================================================== */
function initProjectFiltering() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Manage ARIA tab state
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          // Cross-fade opacity under reduced motion or clean transition
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(8px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 150); // Exit duration 150ms
        }
      });
    });
  });
}

/* ==========================================================
   2. ACCESSIBLE MODAL CONTROLLER (Spring Enter / 150ms Exit)
   ========================================================== */
const PROJECT_DETAILS = {
  omnidoc: {
    title: "OmniDoc AI — Architecture",
    body: `
      <p>OmniDoc AI is a multi-modal document intelligence platform built to parse, vectorize, and query dense medical and technical literature.</p>
      <br/>
      <h4>Core Pipeline Specifications:</h4>
      <ul style="margin-left: 1.25rem; margin-top: 0.5rem; color: var(--color-text-secondary);">
        <li>Retrieval Augmented Generation (RAG) powered by PostgreSQL and <code>pgvector</code>.</li>
        <li>Gemini API integration for contextual summarization and question answering.</li>
        <li>Sub-second query response time with chunked semantic indexing.</li>
      </ul>
    `
  },
  cortexos: {
    title: "CortexOS — AI Systems Architecture",
    body: `
      <p>CortexOS combines low-level Rust execution with local LLM orchestration using Ollama and Qwen 2.5 3B.</p>
      <br/>
      <h4>Technical Stack:</h4>
      <ul style="margin-left: 1.25rem; margin-top: 0.5rem; color: var(--color-text-secondary);">
        <li>Local inference fallback via Groq API & Ollama.</li>
        <li>Zero-network privacy preserving context memory buffer.</li>
        <li>Asynchronous agent step execution runner in Rust.</li>
      </ul>
    `
  },
  liquidglass: {
    title: "LiquidGlassLock — Native Android Security",
    body: `
      <p>LiquidGlassLock is an Android system lock interface utilizing high-speed native Rust binaries compiled through the Android NDK.</p>
      <br/>
      <h4>Key Highlights:</h4>
      <ul style="margin-left: 1.25rem; margin-top: 0.5rem; color: var(--color-text-secondary);">
        <li>Custom memory-safe lock screen subsystem.</li>
        <li>Biometric fallback handling via Rust C-FFI bindings.</li>
      </ul>
    `
  },
  sleepstack: {
    title: "SleepStack-OS — Full-Stack Health Platform",
    body: `
      <p>Full-stack circadian rhythm and health tracking system powered by Supabase relational database and real-time triggers.</p>
      <br/>
      <h4>Stack:</h4>
      <ul style="margin-left: 1.25rem; margin-top: 0.5rem; color: var(--color-text-secondary);">
        <li>React frontend with custom time-series charting.</li>
        <li>Supabase Auth and Row Level Security (RLS).</li>
      </ul>
    `
  }
};

function initModalSystem() {
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalContent = document.getElementById('modal-content');
  const triggers = document.querySelectorAll('.project-modal-trigger');

  let previousActiveElement = null;

  triggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      const data = PROJECT_DETAILS[projKey];

      if (data) {
        previousActiveElement = document.activeElement;
        modalTitle.textContent = data.title;
        modalContent.innerHTML = data.body;

        modalOverlay.classList.add('active');
        modalOverlay.setAttribute('aria-hidden', 'false');
        modalCloseBtn.focus();
      }
    });
  });

  function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    if (previousActiveElement) previousActiveElement.focus();
  }

  modalCloseBtn.addEventListener('click', closeModal);

  // Close on Backdrop Click
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // APG Keyboard Escape Pattern
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==========================================================
   3. INTERACTIVE TERMINAL SIMULATOR
   ========================================================== */
function initConsoleSimulator() {
  const runBtn = document.getElementById('run-agent-btn');
  const outputContainer = document.getElementById('console-output');

  if (!runBtn) return;

  const traceSteps = [
    { text: "$ agent.exec --query 'Analyze OmniDoc RAG latency'", type: "prompt" },
    { text: "[1/3] Fetching vector embeddings from pgvector...", type: "info" },
    { text: "[2/3] Embedding similarity score: 0.942 (Google Gemini API).", type: "info" },
    { text: "[3/3] Generated analytical report in 142ms.", type: "success" }
  ];

  runBtn.addEventListener('click', () => {
    runBtn.disabled = true;
    runBtn.textContent = "Running Trace...";

    traceSteps.forEach((step, index) => {
      setTimeout(() => {
        const p = document.createElement('p');
        p.className = 'console-line';
        if (step.type === 'success') p.className += ' console-success';
        if (step.type === 'info') p.className += ' console-info';

        p.textContent = step.text;
        outputContainer.appendChild(p);
        outputContainer.scrollTop = outputContainer.scrollHeight;

        if (index === traceSteps.length - 1) {
          runBtn.disabled = false;
          runBtn.textContent = "Run Pipeline Trace Again";
        }
      }, (index + 1) * 600);
    });
  });
}