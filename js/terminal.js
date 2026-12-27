/**
 * Interactive Hero Developer Window (Config View + Live CLI Terminal).
 */
window.initDevWindow = function initDevWindow(data, icons, showToast) {
  const container = document.getElementById("hero-dev-window");
  if (!container) return;

  const configRaw = `// radhe.config.ts
export const developer = {
  name: "${data.profile.name}",
  role: "Software Developer",
  craft: "Full Stack Engineers",
  education: {
    current: "MCA · SRIMCA, UTU",
    degree: "BCA · SDJ Int'l College, VNSGU"
  },
  coreStack: [
    "Flutter", "Dart", "Kotlin",
    "React", "Node.js", "Express.js",
    "ASP.NET Core", "PostgreSQL", "MongoDB"
  ],
  flagship: ["SDGVS", "RoofScout"],
  available: true
};`;

  const codeLines = [
    `<span class="tok-comment">// radhe.config.ts</span>`,
    `<span class="tok-kw">export const</span> developer <span class="tok-punct">=</span> <span class="tok-punct">{</span>`,
    `  <span class="tok-key">name</span><span class="tok-punct">:</span> <span class="tok-str">"${data.profile.name}"</span><span class="tok-punct">,</span>`,
    `  <span class="tok-key">role</span><span class="tok-punct">:</span> <span class="tok-str">"Software Developer"</span><span class="tok-punct">,</span>`,
    `  <span class="tok-key">craft</span><span class="tok-punct">:</span> <span class="tok-str">"Full Stack Engineers"</span><span class="tok-punct">,</span>`,
    `  <span class="tok-key">education</span><span class="tok-punct">:</span> <span class="tok-punct">{</span>`,
    `    <span class="tok-key">current</span><span class="tok-punct">:</span> <span class="tok-str">"MCA · SRIMCA, UTU"</span><span class="tok-punct">,</span>`,
    `    <span class="tok-key">degree</span><span class="tok-punct">:</span> <span class="tok-str">"BCA · SDJ Int'l, VNSGU"</span>`,
    `  <span class="tok-punct">},</span>`,
    `  <span class="tok-key">stack</span><span class="tok-punct">:</span> <span class="tok-punct">[</span>`,
    `    <span class="tok-str">"Flutter"</span><span class="tok-punct">,</span> <span class="tok-str">"Kotlin"</span><span class="tok-punct">,</span> <span class="tok-str">"React"</span><span class="tok-punct">,</span>`,
    `    <span class="tok-str">"Node.js"</span><span class="tok-punct">,</span> <span class="tok-str">"Express.js"</span><span class="tok-punct">,</span> <span class="tok-str">"PostgreSQL"</span>`,
    `  <span class="tok-punct">],</span>`,
    `  <span class="tok-key">projects</span><span class="tok-punct">:</span> <span class="tok-punct">[</span><span class="tok-str">"SDGVS"</span><span class="tok-punct">,</span> <span class="tok-str">"RoofScout"</span><span class="tok-punct">],</span>`,
    `  <span class="tok-key">available</span><span class="tok-punct">:</span> <span class="tok-bool">true</span>`,
    `<span class="tok-punct">};</span>`
  ];

  container.innerHTML = `
    <div class="dev-window-bar">
      <div class="window-dots" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
      <div class="window-tabs" role="tablist" aria-label="Developer window views">
        <button type="button" class="window-tab is-active" role="tab" aria-selected="true" aria-controls="panel-config" id="tab-config" data-window-tab="config">
          radhe.config.ts
        </button>
        <button type="button" class="window-tab" role="tab" aria-selected="false" aria-controls="panel-terminal" id="tab-terminal" data-window-tab="terminal">
          terminal
        </button>
      </div>
      <button type="button" class="window-copy-btn" id="copy-config-btn" aria-label="Copy developer config" title="Copy config">
        ${icons.copy}
      </button>
    </div>

    <div class="window-panel is-active" id="panel-config" role="tabpanel" aria-labelledby="tab-config">
      <div class="code-view" aria-label="Developer profile TypeScript snippet">${codeLines.map((line, i) => `<div class="code-line"><span class="code-ln">${i + 1}</span><span>${line}</span></div>`).join("")}</div>
    </div>

    <div class="window-panel" id="panel-terminal" role="tabpanel" aria-labelledby="tab-terminal">
      <div class="terminal-output" id="terminal-output" aria-live="polite">
        <div class="term-line"><span class="term-accent">Welcome to radhe.sh</span> <span class="term-muted">— type</span> <span class="term-cmd">help</span> <span class="term-muted">or pick a command below.</span></div>
      </div>
      <form class="term-input-row" id="terminal-form" autocomplete="off">
        <label for="terminal-input" class="sr-only">Terminal command</label>
        <span class="term-prompt" aria-hidden="true">~ $</span>
        <input id="terminal-input" class="term-input" type="text" placeholder="help" spellcheck="false" />
      </form>
    </div>

    <div class="term-chips" aria-label="Quick terminal commands">
      ${["whoami", "skills", "projects", "education", "contact", "clear"]
        .map((cmd) => `<button type="button" class="term-chip" data-term-cmd="${cmd}">${cmd}</button>`)
        .join("")}
    </div>
  `;

  const tabs = container.querySelectorAll("[data-window-tab]");
  const panels = {
    config: container.querySelector("#panel-config"),
    terminal: container.querySelector("#panel-terminal")
  };
  const copyBtn = container.querySelector("#copy-config-btn");
  const termOutput = container.querySelector("#terminal-output");
  const termForm = container.querySelector("#terminal-form");
  const termInput = container.querySelector("#terminal-input");

  function switchTab(target) {
    tabs.forEach((tab) => {
      const active = tab.dataset.windowTab === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    Object.entries(panels).forEach(([key, panel]) => {
      panel.classList.toggle("is-active", key === target);
    });
    if (target === "terminal" && termInput) {
      setTimeout(() => termInput.focus(), 60);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.windowTab));
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(configRaw);
        copyBtn.innerHTML = icons.check;
        showToast("Copied radhe.config.ts to clipboard", "success");
        setTimeout(() => {
          copyBtn.innerHTML = icons.copy;
        }, 1600);
      } catch {
        showToast("Clipboard unavailable — select text to copy", "error");
      }
    });
  }

  const commandHistory = [];
  let historyIndex = -1;

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function appendLine(html) {
    const div = document.createElement("div");
    div.className = "term-line";
    div.innerHTML = html;
    termOutput.appendChild(div);
    panels.terminal.scrollTop = panels.terminal.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    commandHistory.push(cmd);
    historyIndex = commandHistory.length;

    const lower = cmd.toLowerCase();
    if (lower === "clear") {
      termOutput.innerHTML = "";
      appendLine(`<span class="term-muted">Cleared. Type</span> <span class="term-cmd">help</span> <span class="term-muted">for commands.</span>`);
      return;
    }

    appendLine(`<span class="term-prompt">~ $</span><span class="term-cmd">${escapeHtml(cmd)}</span>`);

    switch (lower) {
      case "help":
        appendLine(
          `<span class="term-accent">Commands:</span> whoami · skills · projects · education · certs · contact · clear`
        );
        break;
      case "whoami":
        appendLine(
          `${data.profile.name} — Software Developer &amp; Full Stack Engineer based in ${data.profile.location}.`
        );
        break;
      case "skills":
        data.skillCategories.forEach((cat) => {
          appendLine(
            `<span class="term-accent">${cat.title}:</span> ${cat.items.map((i) => i.name).join(", ")}`
          );
        });
        break;
      case "projects":
        data.projects.forEach((p) => {
          appendLine(
            `<span class="term-accent">${p.title}</span> (${p.subtitle}) — ${p.technologies.join(", ")}`
          );
        });
        break;
      case "education":
        data.timeline.forEach((item) => {
          appendLine(`<span class="term-accent">${item.title}</span> · ${item.period}`);
        });
        break;
      case "certs":
        appendLine(data.certifications.map((c) => c.title).join(" · "));
        break;
      case "contact":
        appendLine(`Email: <span class="term-accent">${data.socials.email}</span>`);
        appendLine(`GitHub: ${data.socials.githubHandle}`);
        appendLine(`Location: ${data.profile.location}`);
        break;
      default:
        appendLine(
          `<span class="term-muted">Command not found:</span> ${escapeHtml(cmd)}. Try <span class="term-cmd">help</span>.`
        );
    }
  }

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(termInput.value);
    termInput.value = "";
  });

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && commandHistory.length) {
      e.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      termInput.value = commandHistory[historyIndex] || "";
    } else if (e.key === "ArrowDown" && commandHistory.length) {
      e.preventDefault();
      historyIndex = Math.min(commandHistory.length, historyIndex + 1);
      termInput.value = commandHistory[historyIndex] || "";
    }
  });

  container.querySelectorAll("[data-term-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => {
      switchTab("terminal");
      runCommand(chip.dataset.termCmd);
    });
  });
};
