const COI_EMAIL = "coi@insaces.com";
const COI_AJAX_URL = "https://formsubmit.co/ajax/" + COI_EMAIL;
const COI_THANK_YOU_URL = "https://insaces.com/thank-you.html";
const COI_MAX_FILE_BYTES = 4 * 1024 * 1024; // FormSubmit allows about 5 MB total
const COI_TIMEOUT_MS = 45000;

document.addEventListener("DOMContentLoaded", function () {
  initWizardNav();
});

function coiIsSpanish() {
  return (localStorage.getItem("acesLang") || "en") === "es";
}

/* ---------- WIZARD NAVIGATION ---------- */
function initWizardNav() {
  const steps = document.querySelectorAll(".form-step");
  const indicators = document.querySelectorAll(".wizard-step");
  const form = document.getElementById("coiForm");

  function showStep(stepNumber) {
    steps.forEach(step => {
      step.classList.toggle("active", step.dataset.step === String(stepNumber));
    });

    indicators.forEach(ind => {
      ind.classList.toggle("active", ind.dataset.step === String(stepNumber));
    });
  }

  function validateCurrentStep(currentStep) {
    const stepEl = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    if (!stepEl) return true;

    const requiredFields = stepEl.querySelectorAll("[required]");
    for (const field of requiredFields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        field.focus();
        return false;
      }
    }
    return true;
  }

  document.querySelectorAll(".next-step").forEach(btn => {
    btn.addEventListener("click", () => {
      const currentStepEl = btn.closest(".form-step");
      const currentStep = currentStepEl ? currentStepEl.dataset.step : null;
      const next = btn.getAttribute("data-next");

      if (!next) return;
      if (currentStep && !validateCurrentStep(currentStep)) return;

      showStep(next);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.querySelectorAll(".prev-step").forEach(btn => {
    btn.addEventListener("click", () => {
      const prev = btn.getAttribute("data-prev");
      if (!prev) return;
      showStep(prev);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  if (!form) return;

  let sending = false;

  form.addEventListener("submit", async function (e) {
    // Always handle the submit ourselves so FormSubmit pages never show to visitors.
    e.preventDefault();
    if (sending) return;

    const finalStepVisible = document
      .querySelector('.form-step[data-step="4"]')
      ?.classList.contains("active");

    if (!finalStepVisible) {
      showStep(4);
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    clearCoiError();

    const sizeError = checkFileSizes(form);
    if (sizeError) {
      showCoiError(sizeError);
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn ? submitBtn.textContent : "";

    sending = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = coiIsSpanish() ? "Enviando..." : "Sending...";
    }

    try {
      await sendCoi(form);
      window.location.href = COI_THANK_YOU_URL;
    } catch (err) {
      console.error("COI submit failed:", err);
      const detail = String((err && err.message) || err || "");
      showCoiError(
        coiIsSpanish()
          ? "No pudimos enviar su solicitud. Por favor intente de nuevo. Si el problema continúa, escríbanos a " + COI_EMAIL + "."
          : "We couldn't send your request. Please try again. If the problem continues, email us at " + COI_EMAIL + ".",
        detail,
        buildCoiMailto(form)
      );
      sending = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
}

/* ---------- FILE SIZE CHECK ---------- */
function checkFileSizes(form) {
  const input = form.querySelector('input[type="file"][name="documents"]');
  if (!input || !input.files) return "";

  let total = 0;
  for (const file of input.files) total += file.size;

  if (total > COI_MAX_FILE_BYTES) {
    return coiIsSpanish()
      ? "Los archivos son demasiado grandes (máximo 4 MB en total). Quite o reduzca archivos, o envíelos por correo a " + COI_EMAIL + "."
      : "Your files are too large (4 MB total maximum). Please remove or shrink files, or email them to " + COI_EMAIL + ".";
  }
  return "";
}

/* ---------- SUBMIT (AJAX, NO REDIRECT TO FORMSUBMIT) ---------- */
async function sendCoi(form) {
  const smsCheckbox = document.getElementById("texting_opt_in");
  const smsHidden = document.getElementById("texting_request_field");
  if (smsHidden) {
    smsHidden.value = smsCheckbox && smsCheckbox.checked ? "Yes" : "No";
  }

  const payload = new FormData(form);

  // We redirect ourselves after success.
  payload.delete("_next");
  payload.set("_captcha", "false");

  const email = payload.get("email");
  if (email) payload.set("_replyto", String(email));

  // Drop empty file entries so FormSubmit doesn't choke on them.
  const files = payload.getAll("documents").filter(f => f && f.size > 0);
  payload.delete("documents");
  files.forEach(f => payload.append("documents", f, f.name));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), COI_TIMEOUT_MS);

  let res;
  try {
    res = await fetch(COI_AJAX_URL, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: payload,
      signal: controller.signal
    });
  } catch (err) {
    if (err && err.name === "AbortError") {
      throw new Error(coiIsSpanish() ? "El servidor tardó demasiado en responder." : "The server took too long to respond.");
    }
    throw new Error(coiIsSpanish() ? "No se pudo conectar con el servidor." : "Could not reach the server.");
  } finally {
    clearTimeout(timer);
  }

  let raw = "";
  let result = null;
  try {
    raw = await res.text();
    result = JSON.parse(raw);
  } catch (_) {
    /* non-JSON response */
  }

  console.log("COI FormSubmit response:", res.status, raw.slice(0, 300));

  const success = result && (result.success === true || result.success === "true");
  if (!res.ok || !success) {
    const detail = (result && result.message) || raw.slice(0, 120) || "";
    throw new Error("HTTP " + res.status + (detail ? " - " + detail : ""));
  }
}

/* ---------- MAILTO FALLBACK (no attachments) ---------- */
function buildCoiMailto(form) {
  const fd = new FormData(form);
  const get = name => String(fd.get(name) || "");
  const body = [
    "Business Name: " + get("business_name"),
    "Contact Name: " + get("contact_name"),
    "Email: " + get("email"),
    "Phone: " + get("phone"),
    "",
    "Certificate Holder: " + get("holder_name"),
    "Address: " + get("holder_address") + ", " + get("holder_city") + ", " + get("holder_state") + " " + get("holder_zip"),
    "Special Requirements: " + get("requirements")
  ].join("\n");

  return "mailto:" + COI_EMAIL +
    "?subject=" + encodeURIComponent("New COI Request - ACES Insurance Services") +
    "&body=" + encodeURIComponent(body.slice(0, 1800));
}

/* ---------- ERROR UI ---------- */
function showCoiError(message, detail, mailtoHref) {
  clearCoiError();

  const box = document.createElement("div");
  box.id = "coi-submit-error";
  box.setAttribute("role", "alert");
  box.style.cssText =
    "background:#fef2f2; border:1px solid #fecaca; color:#991b1b; border-radius:10px; padding:12px 14px; margin:12px 0; font-size:0.95rem;";
  box.textContent = message;

  if (detail) {
    const d = document.createElement("div");
    d.style.cssText = "margin-top:6px; font-size:0.8rem; color:#b91c1c; opacity:0.85;";
    d.textContent = "Details: " + detail;
    box.appendChild(d);
  }

  if (mailtoHref) {
    const link = document.createElement("a");
    link.href = mailtoHref;
    link.style.cssText = "display:inline-block; margin-top:8px; color:#991b1b; font-weight:700; text-decoration:underline;";
    link.textContent = coiIsSpanish()
      ? "O envíe su solicitud por correo electrónico (adjunte sus documentos allí)"
      : "Or email your request instead (attach your documents there)";
    box.appendChild(link);
  }

  const nav = document.querySelector('.form-step[data-step="4"] .wizard-nav');
  if (nav && nav.parentNode) {
    nav.parentNode.insertBefore(box, nav);
  } else {
    document.getElementById("coiForm")?.appendChild(box);
  }
}

function clearCoiError() {
  document.getElementById("coiForm")?.querySelector("#coi-submit-error")?.remove();
}
