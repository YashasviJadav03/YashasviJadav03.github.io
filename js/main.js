(function () {
  const root = document.documentElement;
  const scrollProgressEl = document.getElementById("scroll-progress");
  const bentoGridEl = document.getElementById("bento-grid");
  const aboutHeadlineEl = document.getElementById("about-headline");
  const aboutStoryEl = document.getElementById("about-story");
  const lensTabsEl = document.getElementById("lens-tabs");
  const lensPanelEl = document.getElementById("lens-panel");
  const experienceListEl = document.getElementById("experience-list");
  const projectsGridEl = document.getElementById("projects-grid");
  const leadershipListEl = document.getElementById("leadership-list");
  const achievementsListEl = document.getElementById("achievements-list");
  const skillsTabsEl = document.getElementById("skills-tabs");
  const skillsCloudEl = document.getElementById("skills-cloud");
  const skillsInspectorEl = document.getElementById("skills-inspector");
  const educationListEl = document.getElementById("education-list");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));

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

  const cmdOpenBtn = document.getElementById("cmd-open-btn");
  const cmdModalEl = document.getElementById("cmd-modal");
  const cmdInputEl = document.getElementById("cmd-input");
  const cmdListEl = document.getElementById("cmd-list");

  const themeToggleBtn = document.getElementById("theme-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const toastEl = document.getElementById("toast");
  const backToTopBtn = document.getElementById("back-to-top");

  let activeFilter = "all";
  let activeLensId = PROFILE.about.lenses[0].id;
  let activeSkillGroup = "All";
  let activeSkillItem = null;
  let cmdSelectedIdx = 0;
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

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("yj-portfolio-theme", next);
  }

  function initTheme() {
    const saved = localStorage.getItem("yj-portfolio-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }
    themeToggleBtn.addEventListener("click", toggleTheme);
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

  function jumpToElement(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.remove("target-flash");
    void target.offsetWidth;
    target.classList.add("target-flash");
  }

  function renderBento() {
    bentoGridEl.innerHTML = PROFILE.bento
      .map(
        (item) => `
        <button type="button" class="bento-card" data-scroll-target="${escapeHtml(item.scrollTo)}">
          <div class="bento-head">
            <span class="bento-label">${escapeHtml(item.label)}</span>
            <span class="bento-arrow" aria-hidden="true">↗</span>
          </div>
          <div class="bento-value">${escapeHtml(item.value)}</div>
          <div class="bento-meta">${escapeHtml(item.meta)}</div>
        </button>
      `
      )
      .join("");
  }

  function renderAbout() {
    aboutHeadlineEl.textContent = PROFILE.about.headline;
    aboutStoryEl.innerHTML = PROFILE.about.story
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    lensTabsEl.innerHTML = PROFILE.about.lenses
      .map(
        (lens) => `
        <button
          type="button"
          class="lens-btn ${lens.id === activeLensId ? "active" : ""}"
          data-lens-id="${escapeHtml(lens.id)}"
          role="tab"
          aria-selected="${lens.id === activeLensId}"
        >
          ${escapeHtml(lens.label)}
        </button>
      `
      )
      .join("");

    const active = PROFILE.about.lenses.find((l) => l.id === activeLensId) || PROFILE.about.lenses[0];
    lensPanelEl.innerHTML = `
      <p class="lens-summary">${escapeHtml(active.summary)}</p>
      <div class="lens-links">
        ${active.links
          .map(
            (lnk) => `
            <button
              type="button"
              class="connect-chip"
              data-link-type="${escapeHtml(lnk.type)}"
              data-link-target="${escapeHtml(lnk.target)}"
            >
              ${escapeHtml(lnk.label)} →
            </button>
          `
          )
          .join("")}
      </div>
    `;
  }

  function renderExperience() {
    experienceListEl.innerHTML = PROFILE.experience
      .map(
        (exp) => `
        <article class="exp-card" id="${escapeHtml(exp.id)}">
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
          ${
            exp.relatedProjectId
              ? `<div class="exp-footer">
                  <span>Built during this internship:</span>
                  <button type="button" class="connect-chip" data-open-modal="${escapeHtml(exp.relatedProjectId)}">
                    ${escapeHtml(exp.relatedProjectLabel)} Case Study →
                  </button>
                </div>`
              : ""
          }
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
                    class="link-action link-live live-pill"
                    data-stop-card="true"
                  >
                    <span class="live-dot" aria-hidden="true"></span>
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
        <article class="info-card" id="${escapeHtml(item.id)}">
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
        <article class="info-card" id="${escapeHtml(item.id)}">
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

  function findProjectsForSkill(skillName) {
    const tokens = skillName
      .toLowerCase()
      .replace(/[()]/g, " ")
      .split(/[,/&·]+|\s+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 3 && !["and", "the", "for", "with"].includes(t));

    return PROJECTS.filter((p) => {
      const haystack = `${p.title} ${p.subtitle} ${p.summary} ${p.stack.join(" ")} ${p.architecture
        .map((a) => (typeof a === "string" ? a : `${a.label} ${a.text}`))
        .join(" ")}`.toLowerCase();

      return tokens.some((tok) => haystack.includes(tok));
    });
  }

  function renderSkillsExplorer() {
    const totalCount = SKILLS.reduce((acc, g) => acc + g.items.length, 0);
    const tabs = [{ group: "All", count: totalCount }].concat(
      SKILLS.map((g) => ({ group: g.group, count: g.items.length }))
    );

    skillsTabsEl.innerHTML = tabs
      .map(
        (t) => `
        <button
          type="button"
          class="skill-tab-btn ${activeSkillGroup === t.group ? "active" : ""}"
          data-skill-group="${escapeHtml(t.group)}"
          role="tab"
          aria-selected="${activeSkillGroup === t.group}"
        >
          <span>${escapeHtml(t.group)}</span>
          <span class="skill-count">${t.count}</span>
        </button>
      `
      )
      .join("");

    const items =
      activeSkillGroup === "All"
        ? SKILLS.flatMap((g) => g.items)
        : (SKILLS.find((g) => g.group === activeSkillGroup) || { items: [] }).items;

    skillsCloudEl.innerHTML = items
      .map(
        (skill) => `
        <button
          type="button"
          class="skill-pill ${activeSkillItem === skill ? "active" : ""}"
          data-skill-item="${escapeHtml(skill)}"
        >
          ${escapeHtml(skill)}
        </button>
      `
      )
      .join("");

    if (!activeSkillItem) {
      skillsInspectorEl.innerHTML =
        '<span class="inspector-hint">Click any technology above to inspect where it is implemented.</span>';
    } else {
      const matches = findProjectsForSkill(activeSkillItem);
      if (matches.length === 0) {
        skillsInspectorEl.innerHTML = `<span class="inspector-label">${escapeHtml(
          activeSkillItem
        )}</span><span>Applied across coursework, competitive programming, and earlier GitHub repositories.</span>`;
      } else {
        skillsInspectorEl.innerHTML = `<span class="inspector-label">${escapeHtml(
          activeSkillItem
        )} →</span>${matches
          .map(
            (m) =>
              `<button type="button" class="inspector-project-btn" data-open-modal="${escapeHtml(
                m.id
              )}">${escapeHtml(m.title)}</button>`
          )
          .join("")}`;
      }
    }
  }

  function renderEducation() {
    educationListEl.innerHTML = PROFILE.education
      .map(
        (edu) => `
        <article class="edu-card" id="${escapeHtml(edu.id)}">
          <div>
            <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
            <p class="edu-degree">${escapeHtml(edu.degree)} · ${escapeHtml(edu.location)}</p>
          </div>
          <div class="edu-right">
            <div class="edu-score">${escapeHtml(edu.score)}</div>
            <div class="edu-period">${escapeHtml(edu.period)}</div>
          </div>
          ${edu.notes ? `<p class="edu-notes">${escapeHtml(edu.notes)}</p>` : ""}
          ${
            edu.projectLinks
              ? `<div class="edu-links">
                  <span class="edu-links-label">Coursework Projects:</span>
                  ${edu.projectLinks
                    .map(
                      (pl) =>
                        `<button type="button" class="connect-chip" data-open-modal="${escapeHtml(pl.id)}">${escapeHtml(pl.label)} →</button>`
                    )
                    .join("")}
                </div>`
              : ""
          }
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

  function buildCommandItems() {
    const items = [
      { label: "Jump to About & Story", type: "Section", run: () => document.getElementById("about").scrollIntoView() },
      { label: "Jump to Experience (CandidRoot)", type: "Section", run: () => document.getElementById("experience").scrollIntoView() },
      { label: "Jump to Flagship Projects", type: "Section", run: () => document.getElementById("projects").scrollIntoView() },
      { label: "Jump to Leadership & Achievements", type: "Section", run: () => document.getElementById("leadership").scrollIntoView() },
      { label: "Jump to Technical Stack", type: "Section", run: () => document.getElementById("skills").scrollIntoView() },
      { label: "Jump to Education", type: "Section", run: () => document.getElementById("education").scrollIntoView() },
      { label: "Open Resume PDF", type: "Action", run: () => window.open(PROFILE.resumeUrl, "_blank", "noopener") },
      { label: "Copy Email (yashasviijadav@gmail.com)", type: "Action", run: () => copyEmail() },
      { label: "Toggle Dark / Light Theme", type: "Action", run: () => toggleTheme() }
    ];

    PROJECTS.forEach((p) => {
      items.push({
        label: `Case Study: ${p.title}`,
        type: p.categoryLabel,
        run: () => openProjectModal(p.id)
      });
    });

    return items;
  }

  const CMD_ITEMS = buildCommandItems();

  function renderCmdList(query) {
    const q = (query || "").trim().toLowerCase();
    const filtered = q
      ? CMD_ITEMS.filter((i) => `${i.label} ${i.type}`.toLowerCase().includes(q))
      : CMD_ITEMS;

    if (cmdSelectedIdx >= filtered.length) cmdSelectedIdx = 0;

    cmdListEl.innerHTML = filtered.length
      ? filtered
          .map(
            (item, idx) => `
          <button
            type="button"
            class="cmd-item ${idx === cmdSelectedIdx ? "selected" : ""}"
            data-cmd-idx="${idx}"
            role="option"
            aria-selected="${idx === cmdSelectedIdx}"
          >
            <span>${escapeHtml(item.label)}</span>
            <span class="cmd-item-type">${escapeHtml(item.type)}</span>
          </button>
        `
          )
          .join("")
      : '<div class="inspector-hint" style="padding: 0.75rem 0.85rem;">No matching commands.</div>';

    cmdListEl._filtered = filtered;
  }

  function openCmdModal() {
    cmdModalEl.removeAttribute("hidden");
    cmdInputEl.value = "";
    cmdSelectedIdx = 0;
    renderCmdList("");
    cmdInputEl.focus();
  }

  function closeCmdModal() {
    cmdModalEl.setAttribute("hidden", "");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  }

  function initScrollEffects() {
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (scrollProgressEl) scrollProgressEl.style.width = `${pct}%`;
      if (backToTopBtn) {
        if (scrollTop > 520) backToTopBtn.removeAttribute("hidden");
        else backToTopBtn.setAttribute("hidden", "");
      }

      let currentId = "";
      for (const sec of sections) {
        if (sec.offsetTop - 130 <= scrollTop) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const revealTargets = document.querySelectorAll(
      ".section, .bento-card, .project-card, .info-card, .edu-card"
    );
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealTargets.forEach((el) => {
        el.classList.add("reveal");
        observer.observe(el);
      });
    }

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".project-card, .bento-card, .info-card, .exp-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  function initEvents() {
    lensTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lens-id]");
      if (!btn) return;
      activeLensId = btn.getAttribute("data-lens-id");
      renderAbout();
    });

    bentoGridEl.addEventListener("click", (e) => {
      const card = e.target.closest("[data-scroll-target]");
      if (card) jumpToElement(card.getAttribute("data-scroll-target"));
    });

    lensPanelEl.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-link-type]");
      if (!chip) return;
      const type = chip.getAttribute("data-link-type");
      const target = chip.getAttribute("data-link-target");
      if (type === "modal") openProjectModal(target);
      else if (type === "scroll") jumpToElement(target);
    });

    experienceListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (btn) openProjectModal(btn.getAttribute("data-open-modal"));
    });

    educationListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (btn) openProjectModal(btn.getAttribute("data-open-modal"));
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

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

    skillsTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-group]");
      if (!btn) return;
      activeSkillGroup = btn.getAttribute("data-skill-group");
      activeSkillItem = null;
      renderSkillsExplorer();
    });

    skillsCloudEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-item]");
      if (!btn) return;
      const clicked = btn.getAttribute("data-skill-item");
      activeSkillItem = activeSkillItem === clicked ? null : clicked;
      renderSkillsExplorer();
    });

    skillsInspectorEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (btn) openProjectModal(btn.getAttribute("data-open-modal"));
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

    cmdOpenBtn.addEventListener("click", openCmdModal);
    cmdModalEl.addEventListener("click", (e) => {
      if (e.target === cmdModalEl) closeCmdModal();
    });

    cmdInputEl.addEventListener("input", () => {
      cmdSelectedIdx = 0;
      renderCmdList(cmdInputEl.value);
    });

    cmdInputEl.addEventListener("keydown", (e) => {
      const filtered = cmdListEl._filtered || [];
      if (e.key === "ArrowDown" && filtered.length) {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % filtered.length;
        renderCmdList(cmdInputEl.value);
      } else if (e.key === "ArrowUp" && filtered.length) {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + filtered.length) % filtered.length;
        renderCmdList(cmdInputEl.value);
      } else if (e.key === "Enter" && filtered[cmdSelectedIdx]) {
        e.preventDefault();
        closeCmdModal();
        filtered[cmdSelectedIdx].run();
      }
    });

    cmdListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmd-idx]");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-cmd-idx"));
      const item = (cmdListEl._filtered || [])[idx];
      if (item) {
        closeCmdModal();
        item.run();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdModalEl.hasAttribute("hidden")) openCmdModal();
        else closeCmdModal();
      } else if (e.key === "Escape") {
        if (!cmdModalEl.hasAttribute("hidden")) closeCmdModal();
        else if (!modalEl.hasAttribute("hidden")) closeProjectModal();
      }
    });

    document.getElementById("copy-email-hero").addEventListener("click", copyEmail);
    document.getElementById("copy-email-contact").addEventListener("click", copyEmail);

    const yearEl = document.getElementById("year-now");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initMobileMenu();
  renderBento();
  renderAbout();
  renderExperience();
  renderFilterCounts();
  renderProjects();
  renderBeyond();
  renderSkillsExplorer();
  renderEducation();
  initEvents();
  initScrollEffects();
})();
