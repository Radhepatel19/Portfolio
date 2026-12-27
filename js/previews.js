/**
 * Interactive UI showcase previews for Featured Projects + Case Study Modal.
 * Pure semantic HTML/CSS previews ensure razor-sharp HiDPI clarity and fast loads.
 */
window.createProjectPreview = function createProjectPreview(projectId, icons) {
  if (projectId === "sdgvs") {
    return `
      <div class="preview-frame" data-preview="sdgvs">
        <div class="preview-chrome">
          <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="preview-url">sdgvs.app / village-portal</div>
          <span class="mock-badge mock-badge-ok">Interactive</span>
        </div>
        <div class="preview-tabs" role="tablist" aria-label="SDGVS preview modules">
          <button type="button" role="tab" aria-selected="true" class="preview-tab is-active" data-p-tab="overview">Overview</button>
          <button type="button" role="tab" aria-selected="false" class="preview-tab" data-p-tab="schemes">Schemes</button>
          <button type="button" role="tab" aria-selected="false" class="preview-tab" data-p-tab="complaints">Complaints</button>
          <button type="button" role="tab" aria-selected="false" class="preview-tab" data-p-tab="voting">Voting</button>
          <button type="button" role="tab" aria-selected="false" class="preview-tab" data-p-tab="advisory">Advisory</button>
        </div>
        <div class="preview-body" data-p-body></div>
      </div>
    `;
  }

  return `
    <div class="preview-frame" data-preview="roofscout">
      <div class="preview-chrome">
        <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="preview-url">roofscout.app / discover</div>
        <span class="mock-badge mock-badge-info">Interactive</span>
      </div>
      <div class="preview-tabs" role="tablist" aria-label="RoofScout preview modules">
        <button type="button" role="tab" aria-selected="true" class="preview-tab is-active" data-p-tab="discover">Discover</button>
        <button type="button" role="tab" aria-selected="false" class="preview-tab" data-p-tab="detail">Listing Detail</button>
        <button type="button" role="tab" aria-selected="false" class="preview-tab" data-p-tab="saved">Shortlist</button>
      </div>
      <div class="preview-body" data-p-body></div>
    </div>
  `;
};

window.initProjectPreviews = function initProjectPreviews(icons) {
  // SDGVS stateful preview
  const sdgvsEl = document.querySelector('[data-preview="sdgvs"]');
  if (sdgvsEl) {
    const body = sdgvsEl.querySelector("[data-p-body]");
    let userVoted = null;
    const polls = [
      { id: "solar", label: "Solar Streetlights — Ward 4", pct: 68 },
      { id: "drainage", label: "Stormwater Drainage Upgrade", pct: 46 }
    ];

    function renderSdgvs(tab) {
      if (tab === "overview") {
        body.innerHTML = `
          <span class="preview-label">Sample UI Preview · Village Command</span>
          <div class="mock-kpi-grid">
            <div class="mock-kpi"><div class="mock-kpi-val">18</div><div class="mock-kpi-lbl">Active Schemes</div></div>
            <div class="mock-kpi"><div class="mock-kpi-val">92%</div><div class="mock-kpi-lbl">Resolved Issues</div></div>
            <div class="mock-kpi"><div class="mock-kpi-val">6</div><div class="mock-kpi-lbl">Works Tracked</div></div>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">Water Supply Pipeline — Phase II</div><div class="mock-row-sub">Civil Works · Milestone tracker</div></div>
            <span class="mock-badge mock-badge-ok">On Track</span>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">Gram Sabha Priority Poll</div><div class="mock-row-sub">Community voting module open</div></div>
            <span class="mock-badge mock-badge-info">Open</span>
          </div>
        `;
      } else if (tab === "schemes") {
        body.innerHTML = `
          <span class="preview-label">Government Schemes Directory</span>
          <div class="mock-row">
            <div><div class="mock-row-title">PM-KISAN Benefit Sync</div><div class="mock-row-sub">Farmer support · Direct enrollment info</div></div>
            <span class="mock-badge mock-badge-ok">Eligible</span>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">Rural Housing Assistance</div><div class="mock-row-sub">Document checklist &amp; status updates</div></div>
            <span class="mock-badge mock-badge-info">Active</span>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">Clean Water Tap Mission</div><div class="mock-row-sub">Ward coverage &amp; beneficiary directory</div></div>
            <span class="mock-badge mock-badge-ok">Verified</span>
          </div>
        `;
      } else if (tab === "complaints") {
        body.innerHTML = `
          <span class="preview-label">Citizen Grievance Lifecycle</span>
          <div class="mock-row">
            <div><div class="mock-row-title">Streetlight outage near Main Chowk</div><div class="mock-row-sub">Ticket #SG-142 · Photo via Cloudinary</div></div>
            <span class="mock-badge mock-badge-warn">In Progress</span>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">Handpump repair — East Lane</div><div class="mock-row-sub">Ticket #SG-138 · Assigned to maintenance</div></div>
            <span class="mock-badge mock-badge-ok">Resolved</span>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">Road culvert clearing request</div><div class="mock-row-sub">Ticket #SG-145 · Submitted today</div></div>
            <span class="mock-badge mock-badge-info">Queued</span>
          </div>
        `;
      } else if (tab === "voting") {
        body.innerHTML = `
          <span class="preview-label">Community Priority Voting (Try clicking)</span>
          ${polls
            .map((poll) => {
              const adjusted = userVoted === poll.id ? Math.min(99, poll.pct + 4) : poll.pct;
              const isSelected = userVoted === poll.id;
              return `
                <div class="mock-row" style="flex-direction: column; align-items: stretch;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                    <div class="mock-row-title">${poll.label}</div>
                    <button type="button" class="mock-filter-chip ${isSelected ? "is-active" : ""}" data-vote-id="${poll.id}">
                      ${isSelected ? "Voted ✓" : "Vote"}
                    </button>
                  </div>
                  <div class="mock-progress-track"><div class="mock-progress-fill" style="width:${adjusted}%"></div></div>
                  <div class="mock-row-sub">${adjusted}% community support (sample UI)</div>
                </div>
              `;
            })
            .join("")}
        `;
        body.querySelectorAll("[data-vote-id]").forEach((btn) => {
          btn.addEventListener("click", () => {
            userVoted = btn.dataset.voteId;
            renderSdgvs("voting");
          });
        });
      } else {
        body.innerHTML = `
          <span class="preview-label">Farmer Advisory &amp; Crop Notes</span>
          <div class="mock-row">
            <div><div class="mock-row-title">Irrigation Schedule Guidance</div><div class="mock-row-sub">Early morning watering recommended for wheat plots</div></div>
            <span class="mock-badge mock-badge-ok">Advisory</span>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">Soil Moisture Checkpoint</div><div class="mock-row-sub">Seasonal nutrition &amp; organic compost tips</div></div>
            <span class="mock-badge mock-badge-info">Seasonal</span>
          </div>
        `;
      }
    }

    renderSdgvs("overview");
    sdgvsEl.querySelectorAll("[data-p-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sdgvsEl.querySelectorAll("[data-p-tab]").forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderSdgvs(btn.dataset.pTab);
      });
    });
  }

  // RoofScout stateful preview
  const roofEl = document.querySelector('[data-preview="roofscout"]');
  if (roofEl) {
    const body = roofEl.querySelector("[data-p-body]");
    let activeFilter = "All";
    const savedIds = new Set(["rs-1"]);
    const listings = [
      { id: "rs-1", title: "3 BHK Courtyard Residence", type: "Apartment", area: "Vesu, Surat", spec: "1,680 sq.ft · Ready" },
      { id: "rs-2", title: "Corner Garden Villa", type: "Villa", area: "Dumas Road", spec: "2,450 sq.ft · New" },
      { id: "rs-3", title: "Skyline Studio Suite", type: "Apartment", area: "Adajan, Surat", spec: "740 sq.ft · Furnished" },
      { id: "rs-4", title: "Retail Front Office", type: "Commercial", area: "Piplod, Surat", spec: "1,120 sq.ft · Prime" }
    ];

    function renderRoof(tab) {
      if (tab === "discover") {
        const filtered =
          activeFilter === "All" ? listings : listings.filter((item) => item.type === activeFilter);
        body.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <span class="preview-label">Sample UI · Property Discovery</span>
            <div class="mock-filter-bar">
              ${["All", "Apartment", "Villa", "Commercial"]
                .map(
                  (f) =>
                    `<button type="button" class="mock-filter-chip ${activeFilter === f ? "is-active" : ""}" data-rs-filter="${f}">${f}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="mock-prop-grid">
            ${filtered
              .slice(0, 4)
              .map(
                (item) => `
                  <div class="mock-prop-card">
                    <div class="mock-prop-visual">
                      <span class="mock-badge mock-badge-info">${item.type}</span>
                      <button type="button" class="mock-prop-save ${savedIds.has(item.id) ? "is-saved" : ""}" data-rs-save="${item.id}" aria-label="Toggle save ${item.title}">
                        ${icons.bookmark}
                      </button>
                    </div>
                    <div class="mock-row-title">${item.title}</div>
                    <div class="mock-prop-meta"><span>${item.area}</span></div>
                    <div class="mock-row-sub">${item.spec}</div>
                  </div>
                `
              )
              .join("")}
          </div>
        `;
        body.querySelectorAll("[data-rs-filter]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeFilter = btn.dataset.rsFilter;
            renderRoof("discover");
          });
        });
        body.querySelectorAll("[data-rs-save]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.rsSave;
            if (savedIds.has(id)) savedIds.delete(id);
            else savedIds.add(id);
            renderRoof("discover");
          });
        });
      } else if (tab === "detail") {
        body.innerHTML = `
          <span class="preview-label">Listing Detail View</span>
          <div class="mock-prop-visual" style="height: 112px; align-items:flex-end;">
            <span class="mock-badge mock-badge-ok">Verified Record</span>
            <span class="mock-badge mock-badge-info">PostgreSQL API</span>
          </div>
          <div class="mock-row">
            <div><div class="mock-row-title">3 BHK Courtyard Residence</div><div class="mock-row-sub">Vesu, Surat · Cross-ventilated corner layout</div></div>
          </div>
          <div class="mock-kpi-grid">
            <div class="mock-kpi"><div class="mock-kpi-val">3</div><div class="mock-kpi-lbl">Bedrooms</div></div>
            <div class="mock-kpi"><div class="mock-kpi-val">1,680</div><div class="mock-kpi-lbl">Sq.Ft Area</div></div>
            <div class="mock-kpi"><div class="mock-kpi-val">2</div><div class="mock-kpi-lbl">Parking</div></div>
          </div>
        `;
      } else {
        const shortlisted = listings.filter((item) => savedIds.has(item.id));
        body.innerHTML = `
          <span class="preview-label">Shortlisted Properties (${shortlisted.length})</span>
          ${
            shortlisted.length
              ? shortlisted
                  .map(
                    (item) => `
                      <div class="mock-row">
                        <div><div class="mock-row-title">${item.title}</div><div class="mock-row-sub">${item.area} · ${item.spec}</div></div>
                        <button type="button" class="mock-filter-chip is-active" data-rs-remove="${item.id}">Remove</button>
                      </div>
                    `
                  )
                  .join("")
              : `<div class="mock-row"><div class="mock-row-sub">No saved listings yet. Bookmark a card in the Discover tab.</div></div>`
          }
        `;
        body.querySelectorAll("[data-rs-remove]").forEach((btn) => {
          btn.addEventListener("click", () => {
            savedIds.delete(btn.dataset.rsRemove);
            renderRoof("saved");
          });
        });
      }
    }

    renderRoof("discover");
    roofEl.querySelectorAll("[data-p-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        roofEl.querySelectorAll("[data-p-tab]").forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderRoof(btn.dataset.pTab);
      });
    });
  }
};

window.openProjectModal = function openProjectModal(project, icons) {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  const content = modal.querySelector(".modal-dialog");
  content.innerHTML = `
    <div class="modal-header">
      <div>
        <span class="tag tag-accent">${project.badge}</span>
        <h3 id="modal-project-title" class="project-title" style="margin-top:0.65rem;">${project.title} — ${project.subtitle}</h3>
      </div>
      <button type="button" class="icon-btn" data-close-modal aria-label="Close dialog">${icons.x}</button>
    </div>
    <div class="modal-body">
      <div>
        <p class="preview-label" style="margin-bottom:0.45rem;">Architecture Overview</p>
        <p style="font-size:0.94rem; color:var(--text-secondary); line-height:1.7;">${project.architecture.overview}</p>
      </div>
      <div>
        <p class="preview-label" style="margin-bottom:0.55rem;">Key Modules</p>
        <ul class="project-highlights" style="margin-top:0;">
          ${project.architecture.modules.map((m) => `<li>${icons.checkCircle}<span>${m}</span></li>`).join("")}
        </ul>
      </div>
      <div>
        <p class="preview-label" style="margin-bottom:0.45rem;">Technical Stack</p>
        <p style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-secondary); line-height:1.6;">${project.architecture.stackNotes}</p>
        <div class="project-tech" style="margin-top:0.8rem;">
          ${project.technologies.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-secondary btn-sm" data-close-modal>Close</button>
      <a class="btn btn-primary btn-sm" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">
        ${icons.github}<span>${project.repoLabel}</span>
      </a>
    </div>
  `;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("scroll-locked");

  const closeBtn = modal.querySelector("[data-close-modal]");
  if (closeBtn) closeBtn.focus();
};
