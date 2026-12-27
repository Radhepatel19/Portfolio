/**
 * Contact Form — Accessible client validation + real submission adapters:
 * 1. Optional custom endpoint (Formspree, custom API) via profile-data.js
 * 2. Optional Web3Forms access key via profile-data.js
 * 3. Default Netlify Forms (`POST /`, form-name="contact") when hosted online
 * 4. Honest fallback banner offering pre-filled mailto: & clipboard copy
 *    when running locally or if a live endpoint is unreachable.
 */
window.initContactForm = function initContactForm(data, showToast) {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusBox = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit-btn");
  const submitLabel = submitBtn ? submitBtn.querySelector("[data-btn-label]") : null;

  const fields = {
    name: form.querySelector("#contact-name"),
    email: form.querySelector("#contact-email"),
    subject: form.querySelector("#contact-subject"),
    message: form.querySelector("#contact-message")
  };

  const errors = {
    name: document.getElementById("error-name"),
    email: document.getElementById("error-email"),
    subject: document.getElementById("error-subject"),
    message: document.getElementById("error-message")
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(key, msg) {
    if (errors[key]) errors[key].textContent = msg;
    if (fields[key]) fields[key].setAttribute("aria-invalid", msg ? "true" : "false");
  }

  function validateField(key) {
    const val = (fields[key]?.value || "").trim();
    if (key === "name") {
      if (val.length < 2) return setError(key, "Please enter your name (at least 2 characters)."), false;
    }
    if (key === "email") {
      if (!emailRegex.test(val)) return setError(key, "Please enter a valid email address."), false;
    }
    if (key === "message") {
      if (val.length < 10) return setError(key, "Please share a short message (at least 10 characters)."), false;
    }
    setError(key, "");
    return true;
  }

  Object.keys(fields).forEach((key) => {
    fields[key]?.addEventListener("blur", () => validateField(key));
    fields[key]?.addEventListener("input", () => {
      if (fields[key].getAttribute("aria-invalid") === "true") validateField(key);
    });
  });

  function showStatus(type, message, fallbackPayload) {
    statusBox.className = `form-status is-visible ${type === "success" ? "is-success" : "is-error"}`;
    statusBox.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = message;
    statusBox.appendChild(p);

    if (fallbackPayload) {
      const { name, email, subject, message: msgBody } = fallbackPayload;
      const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
      const mailBody = encodeURIComponent(`Hi Radhe,\n\n${msgBody}\n\n— ${name}\n${email}`);
      const mailHref = `mailto:${data.socials.email}?subject=${mailSubject}&body=${mailBody}`;

      const actions = document.createElement("div");
      actions.className = "form-fallback-actions";

      const mailLink = document.createElement("a");
      mailLink.href = mailHref;
      mailLink.className = "btn btn-primary btn-sm";
      mailLink.textContent = "Open in Email App";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-secondary btn-sm";
      copyBtn.textContent = "Copy Message";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(`From: ${name} <${email}>\nSubject: ${subject || "Portfolio Inquiry"}\n\n${msgBody}`);
          showToast("Message copied to clipboard", "success");
        } catch {
          showToast("Could not copy automatically", "error");
        }
      });

      actions.append(mailLink, copyBtn);
      statusBox.appendChild(actions);
    }
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    if (submitLabel) submitLabel.textContent = loading ? "Sending..." : "Send Message";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusBox.className = "form-status";

    const validName = validateField("name");
    const validEmail = validateField("email");
    const validMsg = validateField("message");
    if (!validName || !validEmail || !validMsg) {
      showStatus("error", "Please fix the highlighted fields before sending.");
      return;
    }

    const honeypot = form.querySelector('[name="bot-field"]')?.value;
    if (honeypot) return;

    const payload = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      subject: fields.subject.value.trim(),
      message: fields.message.value.trim()
    };

    const isLocal =
      window.location.protocol === "file:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    setLoading(true);
    try {
      const cfg = data.contact;
      let res;

      if (cfg.endpoint) {
        res = await fetch(cfg.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
      } else if (cfg.web3formsKey) {
        res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: cfg.web3formsKey,
            subject: payload.subject || `Portfolio Inquiry from ${payload.name}`,
            from_name: payload.name,
            email: payload.email,
            message: payload.message
          })
        });
      } else if (cfg.netlify && !isLocal) {
        const body = new URLSearchParams({
          "form-name": cfg.formName || "contact",
          ...payload
        });
        res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString()
        });
      } else {
        throw new Error("NO_LIVE_ENDPOINT");
      }

      if (!res.ok) throw new Error(`HTTP_${res.status}`);

      form.reset();
      Object.keys(errors).forEach((k) => setError(k, ""));
      showStatus("success", "Thanks for reaching out — your message has been sent. I'll reply soon!");
      showToast("Message sent successfully", "success");
    } catch {
      showStatus(
        "error",
        isLocal
          ? "Direct form delivery activates automatically once deployed on Netlify (or with an endpoint in js/profile-data.js). You can send your validated message directly below:"
          : "Couldn't reach the message endpoint right now. Your message is safe — open it directly in your email app or copy it below:",
        payload
      );
    } finally {
      setLoading(false);
    }
  });
};
