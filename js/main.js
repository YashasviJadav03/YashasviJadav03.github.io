(function () {
  const root = document.documentElement;
  const bentoGridEl = document.getElementById("bento-grid");
  const experienceListEl = document.getElementById("experience-list");
  const projectsGridEl = document.getElementById("projects-grid");
  const leadershipListEl = document.getElementById("leadership-list");
  const achievementsListEl = document.getElementById("achievements-list");
  const skillsGridEl = document.getElementById("skills-grid");
  const educationListEl = document.getElementById("education-list");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

  const modalEl = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCategoryEl = document.getElementById("modal-category");
  const modalTitleEl = document.getElementById("modal-title");
  const modalSubtitleEl = document.getElementById("modal-subtitle");
  const modalKpisEl = document.getElementById("modal-kpis");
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

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineCode(raw) {
    return escapeHtml(raw).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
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

  function renderBento() {
    bentoGridEl.innerHTML = PROFILE.bento
      .map(
        (item) => `
        <div class="bento-card">
          <div class="bento-label">${escapeHtml(item.label)}</div>
          <div class="bento-value">${escapeHtml(item.value)}</div>
          <div class="bento-meta">${escapeHtml(item.meta)}</div>
        </div>
      `
      )
      .join("");
  }

  function renderExperience() {
    experienceListEl.innerHTML = PROFILE.experience
      .map(
        (exp) => `
        <article class="exp-card">
          <div class="exp-top">
            <div>
              <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
              <p class="exp-company">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</p>
            </div>
            <span class="exp-period">${escapeHtml(exp.period)}</span>
          </div>
          <ul class="exp-list">
            ${exp.highlights
              .map(
                (h) =>
                  `<li><strong class="arch-label">${escapeHtml(h.label)}:</strong> ${formatInlineCode(h.text)}</li>`
              )
              .join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }

  function renderFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      sde: PROJECTS.filter((p) => p.category === "sde").length,
      aiml: PROJECTS.filter((p) => p.category === "aiml").length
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
      .map((project, idx) => {
        const indexNum = String(idx + 1).padStart(2, "0");
        const stackPreview = project.stack.slice(0, 5);
        const remaining = project.stack.length - stackPreview.length;

        return `
        <article
          class="project-card"
          data-project-id="${escapeHtml(project.id)}"
          tabindex="0"
          role="button"
          aria-label="Open case study for ${escapeHtml(project.title)}"
        >
          <div class="project-top">
            <span class="cat-label">${escapeHtml(project.categoryLabel)}</span>
            <span class="project-index">${indexNum} / ${escapeHtml(project.year)}</span>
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
              Repository ↗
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
              Case Study →
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function renderBeyond() {
    leadershipListEl.innerHTML = PROFILE.leadership
      .map(
        (item) => `
        <article class="info-card">
          <div class="info-card-top">
            <span class="info-badge">${escapeHtml(item.role)}</span>
            <span class="info-period">${escapeHtml(item.period)}</span>
          </div>
          <h4 class="info-title">${escapeHtml(item.org)}</h4>
          <p class="info-text">${escapeHtml(item.details)}</p>
        </article>
      `
      )
      .join("");

    achievementsListEl.innerHTML = PROFILE.achievements
      .map(
        (item) => `
        <article class="info-card">
          <div class="info-card-top">
            <span class="info-badge">${escapeHtml(item.badge)}</span>
          </div>
          <h4 class="info-title">${escapeHtml(item.title)}</h4>
          <p class="info-text">${formatInlineCode(item.text)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderSkills() {
    skillsGridEl.innerHTML = SKILLS.map(
      (group) => `
      <div class="skill-card">
        <div class="skill-card-head">
          <h3>${escapeHtml(group.group)}</h3>
          <span class="skill-count">${group.items.length}</span>
        </div>
        <div class="skill-list">
          ${group.items
            .map((skill) => `<span class="skill-pill">${escapeHtml(skill)}</span>`)
            .join("")}
        </div>
      </div>
    `
    ).join("");
  }

  function renderEducation() {
    educationListEl.innerHTML = PROFILE.education
      .map(
        (edu) => `
        <article class="edu-card">
          <div>
            <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
            <p class="edu-degree">${escapeHtml(edu.degree)} · ${escapeHtml(edu.location)}</p>
          </div>
          <div class="edu-right">
            <div class="edu-score">${escapeHtml(edu.score)}</div>
            <div class="edu-period">${escapeHtml(edu.period)}</div>
          </div>
          ${edu.notes ? `<p class="edu-notes">${escapeHtml(edu.notes)}</p>` : ""}
        </article>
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

    const kpis = Array.isArray(project.kpis) ? project.kpis : [];
    modalKpisEl.innerHTML = kpis
      .map(
        (k) => `
        <div class="modal-kpi">
          <div class="modal-kpi-val">${escapeHtml(k.value)}</div>
          <div class="modal-kpi-lbl">${escapeHtml(k.label)}</div>
        </div>
      `
      )
      .join("");

    modalProblemEl.textContent = project.problem;

    modalArchEl.innerHTML = project.architecture
      .map((item) => {
        if (typeof item === "string") {
          return `<li>${formatInlineCode(item)}</li>`;
        }
        return `<li><strong class="arch-label">${escapeHtml(item.label)}:</strong> ${formatInlineCode(item.text)}</li>`;
      })
      .join("");

    modalStackEl.innerHTML = project.stack
      .map((tech) => `<span class="stack-chip">${escapeHtml(tech)}</span>`)
      .join("");

    const links = [
      `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Repository ↗</a>`
    ];
    if (project.liveUrl) {
      links.push(
        `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Live Demo ↗</a>`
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
        showToast(`Copied ${PROFILE.email}`);
      } catch {
        showToast(`Email: ${PROFILE.email}`);
      }
    };

    document.getElementById("copy-email-hero").addEventListener("click", copyHandler);
    document.getElementById("copy-email-contact").addEventListener("click", copyHandler);

    const yearEl = document.getElementById("year-now");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initMobileMenu();
  renderBento();
  renderExperience();
  renderFilterCounts();
  renderProjects();
  renderBeyond();
  renderSkills();
  renderEducation();
  initEvents();
})();
