/**
 * Main Portfolio Application Controller
 * Hydrates dynamic sections from window.PORTFOLIO_DATA and manages navigation,
 * modals, command palette, scroll reveals, spotlight interactions, and toasts.
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  const icons = window.ICONS;
  if (!data || !icons) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Toast Feedback ---------------- */
  const toastContainer = document.getElementById("toast-container");
  function showToast(message, type = "default") {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type === "success" ? "is-success" : type === "error" ? "is-error" : ""}`;
    toast.setAttribute("role", "status");
    toast.innerHTML = `<span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 200ms ease, transform 200ms ease";
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  /* ---------------- Safe Social Link Binding ---------------- */
  function bindLinkedInTrigger(el) {
    el.addEventListener("click", (e) => {
      if (!data.socials.linkedin) {
        e.preventDefault();
        showToast("Add your LinkedIn URL in js/profile-data.js to link directly.", "default");
      }
    });
  }

  /* ---------------- Hydrate Header & Mobile Nav ---------------- */
  const desktopNav = document.getElementById("desktop-nav");
  const mobileNav = document.getElementById("mobile-nav-list");
  if (desktopNav) {
    desktopNav.innerHTML = data.navigation
      .map((item) => `<a href="#${item.id}" class="nav-link" data-nav-id="${item.id}">${item.label}</a>`)
      .join("");
  }
  if (mobileNav) {
    mobileNav.innerHTML = data.navigation
      .map(
        (item) => `
          <li>
            <a href="#${item.id}" class="mobile-nav-link" data-nav-id="${item.id}">
              <span>${item.label}</span>
              <span class="idx">${item.index}</span>
            </a>
          </li>
        `
      )
      .join("");
  }

  /* ---------------- Hydrate Skills ---------------- */
  const skillsContainer = document.getElementById("skills-grid");
  if (skillsContainer) {
    skillsContainer.innerHTML = data.skillCategories
      .map(
        (cat, idx) => `
          <article class="spotlight-card skill-category reveal" style="--reveal-delay:${idx * 65}ms">
            <div class="skill-cat-head">
              <div>
                <h3 class="skill-cat-title">${cat.title}</h3>
                <p class="skill-cat-sub">${cat.subtitle}</p>
              </div>
              <span class="skill-cat-idx">${cat.index}</span>
            </div>
            <ul class="skill-list">
              ${cat.items
                .map(
                  (skill) => `
                    <li class="skill-pill">
                      ${icons[skill.icon] || icons.code}
                      <span>${skill.name}</span>
                    </li>
                  `
                )
                .join("")}
            </ul>
          </article>
        `
      )
      .join("");
  }

  /* ---------------- Hydrate Featured Projects ---------------- */
  const projectsContainer = document.getElementById("projects-stack");
  if (projectsContainer && window.createProjectPreview) {
    projectsContainer.innerHTML = data.projects
      .map(
        (proj, idx) => `
          <article class="spotlight-card project-showcase ${idx % 2 === 1 ? "is-reversed" : ""} reveal" style="--reveal-delay:${idx * 80}ms">
            <div class="project-preview-col">
              ${window.createProjectPreview(proj.id, icons)}
            </div>
            <div class="project-info-col">
              <div>
                <div class="project-meta-top">
                  <span class="project-num">${proj.index}</span>
                  <span class="tag tag-accent">${proj.badge}</span>
                </div>
                <h3 class="project-title">${proj.title}</h3>
                <p class="project-subtitle">${proj.subtitle}</p>
                <p class="project-desc">${proj.description}</p>
                <ul class="project-highlights">
                  ${proj.highlights.map((h) => `<li>${icons.checkCircle}<span>${h}</span></li>`).join("")}
                </ul>
                <div class="project-tech">
                  ${proj.technologies.map((tech) => `<span class="tag">${tech}</span>`).join("")}
                </div>
              </div>
              <div class="project-actions">
                <a class="btn btn-primary btn-sm" href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer">
                  ${icons.github}<span>${proj.repoLabel}</span>${icons.arrowUpRight}
                </a>
                <button type="button" class="btn btn-secondary btn-sm" data-open-project="${proj.id}">
                  <span>Architecture</span>${icons.arrowRight}
                </button>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    projectsContainer.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = data.projects.find((p) => p.id === btn.dataset.openProject);
        if (found && window.openProjectModal) window.openProjectModal(found, icons);
      });
    });

    if (window.initProjectPreviews) window.initProjectPreviews(icons);
  }

  /* ---------------- Hydrate Timeline ---------------- */
  const timelineContainer = document.getElementById("experience-timeline");
  if (timelineContainer) {
    timelineContainer.innerHTML = data.timeline
      .map(
        (item, idx) => `
          <li class="timeline-item ${item.isCurrent ? "is-current" : ""} reveal" style="--reveal-delay:${idx * 70}ms">
            <span class="timeline-marker" aria-hidden="true"></span>
            <div class="spotlight-card timeline-card">
              <div class="timeline-head">
                <div>
                  <h3 class="timeline-title">${item.title}</h3>
                  <p class="timeline-org">${item.organization}</p>
                </div>
                <span class="tag ${item.isCurrent ? "tag-accent" : ""}">${item.period}</span>
              </div>
              <p class="timeline-desc">${item.description}</p>
            </div>
          </li>
        `
      )
      .join("");
  }

  /* ---------------- Hydrate Certifications ---------------- */
  const certsContainer = document.getElementById("certs-grid");
  if (certsContainer) {
    certsContainer.innerHTML = data.certifications
      .map(
        (cert, idx) => `
          <article class="spotlight-card cert-card reveal" style="--reveal-delay:${idx * 55}ms">
            <div style="display:flex; flex-direction:column; gap:0.9rem;">
              <div class="cert-icon-box">${icons[cert.icon] || icons.sparkles}</div>
              <div>
                <h3 class="cert-title">${cert.title}</h3>
                <p style="font-size:0.82rem; color:var(--text-muted); margin-top:0.25rem;">${cert.detail}</p>
              </div>
            </div>
            <div class="cert-footer">
              <span>${cert.issuer}</span>
              <span>${cert.category}</span>
            </div>
          </article>
        `
      )
      .join("");
  }

  /* ---------------- Social & Copy Bindings ---------------- */
  document.querySelectorAll("[data-linkedin-link]").forEach((el) => {
    if (data.socials.linkedin) {
      el.setAttribute("href", data.socials.linkedin);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
    bindLinkedInTrigger(el);
  });

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(data.socials.email);
        showToast(`Copied ${data.socials.email}`, "success");
      } catch {
        showToast("Clipboard unavailable — click Email to open your mail app", "error");
      }
    });
  });

  /* ---------------- Init Developer Window & Contact Form ---------------- */
  if (window.initDevWindow) window.initDevWindow(data, icons, showToast);
  if (window.initContactForm) window.initContactForm(data, showToast);

  /* ---------------- Header Scroll & Active Nav Spy ---------------- */
  const header = document.getElementById("site-header");
  const navLinks = document.querySelectorAll("[data-nav-id]");
  const sections = data.navigation
    .map((n) => document.getElementById(n.id))
    .filter(Boolean);

  function updateHeader() {
    header?.classList.toggle("is-scrolled", window.scrollY > 18);
    if (window.scrollY < 160) {
      navLinks.forEach((link) => link.classList.remove("is-active"));
    }
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.navId === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------------- Mobile Drawer ---------------- */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  function setDrawerOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.innerHTML = open ? icons.x : icons.menu;
    document.body.classList.toggle("scroll-locked", open);
  }

  menuBtn?.addEventListener("click", () => {
    setDrawerOpen(!drawer.classList.contains("is-open"));
  });

  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ---------------- Modal Close Handling ---------------- */
  const projectModal = document.getElementById("project-modal");
  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("scroll-locked");
  }

  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal || e.target.closest("[data-close-modal]")) {
      closeProjectModal();
    }
  });

  /* ---------------- Command Palette (Cmd/Ctrl + K) ---------------- */
  const cmdModal = document.getElementById("cmd-modal");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  const cmdTrigger = document.getElementById("cmd-trigger");
  let selectedCmdIdx = 0;

  const cmdActions = [
    ...data.navigation.map((n) => ({
      label: `Go to ${n.label}`,
      hint: `#${n.id}`,
      icon: icons.arrowRight,
      run: () => document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" })
    })),
    {
      label: "Copy Email Address",
      hint: data.socials.email,
      icon: icons.copy,
      run: async () => {
        try {
          await navigator.clipboard.writeText(data.socials.email);
          showToast(`Copied ${data.socials.email}`, "success");
        } catch {
          showToast("Clipboard unavailable", "error");
        }
      }
    },
    {
      label: "Open GitHub Profile",
      hint: "github.com",
      icon: icons.github,
      run: () => window.open(data.socials.github, "_blank", "noopener,noreferrer")
    },
    {
      label: "Back to Top",
      hint: "Home",
      icon: icons.arrowUp,
      run: () => window.scrollTo({ top: 0, behavior: "smooth" })
    }
  ];

  function renderCmdList(query = "") {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const matches = cmdActions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
    selectedCmdIdx = 0;
    cmdList.innerHTML = matches.length
      ? matches
          .map(
            (a, idx) => `
              <button type="button" class="cmd-item ${idx === 0 ? "is-selected" : ""}" data-cmd-idx="${idx}">
                <span class="cmd-item-left">${a.icon}<span>${a.label}</span></span>
                <span class="cmd-item-hint">${a.hint}</span>
              </button>
            `
          )
          .join("")
      : `<div style="padding:1rem; text-align:center; font-size:0.85rem; color:var(--text-muted);">No matching commands</div>`;

    cmdList.querySelectorAll(".cmd-item").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        closeCmdPalette();
        matches[idx].run();
      });
    });

    cmdList._matches = matches;
  }

  function openCmdPalette() {
    if (!cmdModal) return;
    setDrawerOpen(false);
    cmdModal.classList.add("is-open");
    cmdModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("scroll-locked");
    cmdInput.value = "";
    renderCmdList("");
    setTimeout(() => cmdInput.focus(), 40);
  }

  function closeCmdPalette() {
    if (!cmdModal) return;
    cmdModal.classList.remove("is-open");
    cmdModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("scroll-locked");
  }

  cmdTrigger?.addEventListener("click", openCmdPalette);
  cmdInput?.addEventListener("input", () => renderCmdList(cmdInput.value));
  cmdInput?.addEventListener("keydown", (e) => {
    const items = cmdList.querySelectorAll(".cmd-item");
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedCmdIdx = (selectedCmdIdx + 1) % items.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedCmdIdx = (selectedCmdIdx - 1 + items.length) % items.length;
    } else if (e.key === "Enter") {
      e.preventDefault();
      items[selectedCmdIdx]?.click();
      return;
    } else {
      return;
    }
    items.forEach((el, idx) => el.classList.toggle("is-selected", idx === selectedCmdIdx));
  });

  cmdModal?.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmdPalette();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal?.classList.contains("is-open")) closeCmdPalette();
      else openCmdPalette();
    } else if (e.key === "Escape") {
      closeCmdPalette();
      closeProjectModal();
      setDrawerOpen(false);
    }
  });

  /* ---------------- Subtle Pointer Spotlight on Cards ---------------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  /* ---------------- Scroll Reveal Animations ---------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------------- Back to Top ---------------- */
  document.getElementById("back-to-top")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
