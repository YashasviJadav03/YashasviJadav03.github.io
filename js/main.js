(function () {
  const root = document.documentElement;
  const heroMetricsEl = document.getElementById("hero-metrics");
  const projectsGridEl = document.getElementById("projects-grid");
  const skillsGridEl = document.getElementById("skills-grid");
  const cpCardsEl = document.getElementById("cp-cards");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

  const modalEl = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCategoryEl = document.getElementById("modal-category");
  const modalTitleEl = document.getElementById("modal-title");
  const modalSubtitleEl = document.getElementById("modal-subtitle");
  const modalMetricEl = document.getElementById("modal-metric");
  const modalProblemEl = document.getElementById("modal-problem");
  const modalArchEl = document.getElementById("modal-arch");
  const modalStackEl = document.getElementById("modal-stack");
  const modalLinksEl = document.getElementById("modal-links");

  const themeToggleBtn = document.getElementById("theme-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const toastEl = document.getElementById("toast");

  let activeFilter = "all";
  let toastTimeout = null;
  let lastFocusedEl = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function initTheme() {
    const saved = localStorage.getItem("yj-portfolio-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }
    themeToggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("yj-portfolio-theme", next);
    });
  }

  function initMobileMenu() {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hasAttribute("hidden");
      if (isOpen) {
        mobileDrawer.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      } else {
        mobileDrawer.removeAttribute("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderHeroMetrics() {
    heroMetricsEl.innerHTML = PROFILE.highlights
      .map(
        (item) => `
        <div class="metric-box">
          <div class="metric-val">${escapeHtml(item.value)}</div>
          <div class="metric-lbl">${escapeHtml(item.label)}</div>
        </div>
      `
      )
      .join("");
  }

  function renderFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      systems: PROJECTS.filter((p) => p.category === "systems").length,
      ai: PROJECTS.filter((p) => p.category === "ai").length,
      fullstack: PROJECTS.filter((p) => p.category === "fullstack").length,
      lowlevel: PROJECTS.filter((p) => p.category === "lowlevel").length
    };
    Object.entries(counts).forEach(([key, count]) => {
      const el = document.querySelector(`[data-count="${key}"]`);
      if (el) el.textContent = count;
    });
  }

  function renderProjects() {
    const filtered =
      activeFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter);

    projectsGridEl.innerHTML = filtered
      .map((project) => {
        const stackPreview = project.stack.slice(0, 4);
        const remaining = project.stack.length - stackPreview.length;

        return `
        <article
          class="project-card ${project.featured ? "featured" : ""}"
          data-project-id="${escapeHtml(project.id)}"
          tabindex="0"
          role="button"
          aria-label="View architecture details for ${escapeHtml(project.title)}"
        >
          <div class="project-top">
            <span class="cat-pill">${escapeHtml(project.categoryLabel)}</span>
            ${project.featured ? '<span class="featured-badge">Featured</span>' : ""}
          </div>

          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>

          <div class="project-metric">${escapeHtml(project.metric)}</div>
          <p class="project-summary">${escapeHtml(project.summary)}</p>

          <div class="project-stack">
            ${stackPreview
              .map((tech) => `<span class="stack-chip">${escapeHtml(tech)}</span>`)
              .join("")}
            ${remaining > 0 ? `<span class="stack-chip">+${remaining}</span>` : ""}
          </div>

          <div class="project-actions">
            <a
              href="${escapeHtml(project.githubUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="link-action"
              data-stop-card="true"
            >
              Code ↗
            </a>
            ${
              project.liveUrl
                ? `<a
                    href="${escapeHtml(project.liveUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="link-action link-live"
                    data-stop-card="true"
                  >
                    Live Demo ↗
                  </a>`
                : ""
            }
            <button type="button" class="link-details" data-open-modal="${escapeHtml(project.id)}">
              Architecture →
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderSkills() {
    skillsGridEl.innerHTML = SKILLS.map(
      (group) => `
      <div class="skill-card">
        <h3>${escapeHtml(group.group)}</h3>
        <div class="skill-pills">
          ${group.items
            .map((skill) => `<span class="skill-pill">${escapeHtml(skill)}</span>`)
            .join("")}
        </div>
      </div>
    `
    ).join("");
  }

  function renderCompetitive() {
    cpCardsEl.innerHTML = PROFILE.competitive
      .map(
        (cp) => `
      <div class="cp-box ${escapeHtml(cp.accent)}">
        <div class="cp-platform">${escapeHtml(cp.platform)}</div>
        <div class="cp-rating">${escapeHtml(cp.rating)}</div>
        <span class="cp-rank">${escapeHtml(cp.rank)}</span>
        <div class="cp-detail">${escapeHtml(cp.detail)}</div>
      </div>
    `
      )
      .join("");
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedEl = document.activeElement;
    modalCategoryEl.textContent = `${project.categoryLabel} • ${project.year}`;
    modalTitleEl.textContent = project.title;
    modalSubtitleEl.textContent = project.subtitle;
    modalMetricEl.textContent = `Key Benchmark / Highlight: ${project.metric}`;
    modalProblemEl.textContent = project.problem;

    modalArchEl.innerHTML = project.architecture
      .map((point) => `<li>${escapeHtml(point)}</li>`)
      .join("");

    modalStackEl.innerHTML = project.stack
      .map((tech) => `<span class="stack-chip">${escapeHtml(tech)}</span>`)
      .join("");

    const links = [
      `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Repository ↗</a>`
    ];
    if (project.liveUrl) {
      links.push(
        `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Open Live Demo ↗</a>`
      );
    }
    if (project.docsUrl) {
      links.push(
        `<a href="${escapeHtml(project.docsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">API Docs ↗</a>`
      );
    }
    modalLinksEl.innerHTML = links.join("");

    modalEl.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    modalEl.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initEvents() {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        renderProjects();
      });
    });

    projectsGridEl.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-card='true']")) return;
      const card = e.target.closest("[data-project-id]");
      if (card) {
        openProjectModal(card.getAttribute("data-project-id"));
      }
    });

    projectsGridEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("[data-stop-card='true']")) return;
        const card = e.target.closest("[data-project-id]");
        if (card) {
          e.preventDefault();
          openProjectModal(card.getAttribute("data-project-id"));
        }
      }
    });

    modalCloseBtn.addEventListener("click", closeProjectModal);
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalEl.hasAttribute("hidden")) {
        closeProjectModal();
      }
    });

    const copyHandler = async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        showToast(`Copied ${PROFILE.email} to clipboard`);
      } catch {
        showToast(`Email: ${PROFILE.email}`);
      }
    };

    document.getElementById("copy-email-hero").addEventListener("click", copyHandler);
    document.getElementById("copy-email-contact").addEventListener("click", copyHandler);
    document.getElementById("print-portfolio").addEventListener("click", () => {
      window.print();
    });

    const yearEl = document.getElementById("year-now");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  initTheme();
  initMobileMenu();
  renderHeroMetrics();
  renderFilterCounts();
  renderProjects();
  renderSkills();
  renderCompetitive();
  initEvents();
})();
