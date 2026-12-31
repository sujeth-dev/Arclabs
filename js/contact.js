/* Project, campaign and creator forms. Each checks itself, then sends through
   Formspree, or opens the visitor's email app when no form ID is set. */
import { config, contact } from "./config.js";
import { capabilities, outcomes } from "../data/capabilities.js";
import { onceInView } from "./arc.js";
import { track } from "./analytics.js";

const SUBJECT = { project: "Project enquiry", brand: "Creators Rush campaign", creator: "Creators Rush creator" };
const labelOf = (input) => input.closest("label")?.textContent.trim() || input.form.querySelector(`label[for="${input.id}"]`)?.firstChild.textContent.trim() || input.name;
const fieldError = (input, text) => {
  const err = document.getElementById(`${input.id}-err`);
  err.textContent = text; err.hidden = !text;
  if (text) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
};
/* "instagram.com/name" is a fine answer: add the https:// for them. */
const fullLink = (v) => (/^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(v) ? `https://${v}` : v);
function check(input) {
  const v = input.value.trim(), name = labelOf(input).toLowerCase();
  if (input.required && !v) return `Please add ${/^(your|link|tell|main)/.test(name) ? name.replace(/^tell.*/, "a few words about it").replace(/^main/, "your main").replace(/^link/, "a link") : `your ${name}`}.`;
  if (v && input.type === "email" && !input.checkValidity()) return "That email address looks incomplete.";
  if (v && input.type === "url" && !input.checkValidity() && fullLink(v) === v) return "That link looks incomplete. Try instagram.com/yourname.";
  if (v && input.type === "tel" && v.replace(/\D/g, "").length < 8) return "That phone number looks too short.";
  return "";
}

for (const form of document.querySelectorAll("[data-form]")) {
  const kind = form.dataset.form, status = form.querySelector("[data-form-status]"), btn = form.querySelector('[type="submit"]');
  const inputs = [...form.querySelectorAll(".field input, .field textarea")], reach = inputs.filter((i) => /^(email|tel)$/.test(i.type));
  form.noValidate = true;

  if (kind === "project") {
    const q = new URLSearchParams(location.search), about = form.querySelector("[data-form-about]");
    const needs = (q.get("need") || "").split(",").map((s) => capabilities.find((c) => c.slug === s)).filter(Boolean);
    const outcome = outcomes.find((o) => o.slug === q.get("element"));
    const services = [...(q.get("service") || "").split(","), ...needs.map((c) => c.service)];
    form.querySelectorAll('[name="service"]').forEach((b) => { b.checked = services.includes(b.value); });
    const topics = [outcome?.name, ...needs.map((c) => c.name)].filter(Boolean);
    if (topics.length) {
      about.textContent = `You’re asking about: ${topics.join(", ")}.`; about.hidden = false;
      form.append(Object.assign(document.createElement("input"), { type: "hidden", name: "about", value: topics.join(", ") }));
    }
  }

  const box = form.querySelector("[data-turnstile]");
  if (config.turnstileSiteKey) onceInView(form, () => {
    const render = () => window.turnstile.render(box, { sitekey: config.turnstileSiteKey });
    if (window.turnstile) return render();
    addEventListener("turnstile-ready", render, { once: true });
    if (window.onArcTurnstile) return;
    window.onArcTurnstile = () => dispatchEvent(new Event("turnstile-ready"));
    document.head.append(Object.assign(document.createElement("script"), { async: true, src: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onArcTurnstile" }));
  }, { threshold: 0 });

  const done = () => { const el = form.nextElementSibling; form.hidden = true; el.hidden = false; el.focus(); };
  const mail = (data) => {
    const picked = [...form.querySelectorAll('[name="service"]:checked')].map(labelOf).join(", ");
    const lines = [...inputs.filter((i) => i.value.trim()).map((i) => `${labelOf(i)}: ${i.value.trim()}`), picked && `Services: ${picked}`, data.get("about") && `About: ${data.get("about")}`].filter(Boolean);
    location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`${SUBJECT[kind]}: ${data.get("name")}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    inputs.forEach((i) => { if (i.type === "url") i.value = fullLink(i.value.trim()); fieldError(i, check(i)); });
    if (reach.every((i) => !i.value.trim())) fieldError(reach[0], "Please add an email or a phone number, so we can reply.");
    const bad = inputs.find((i) => i.getAttribute("aria-invalid") === "true");
    if (bad) { bad.focus(); return; }
    const data = new FormData(form);
    if (data.get("_gotcha")) return done(); // a bot filled the hidden field
    if (!config.formspreeId) {
      mail(data);
      status.textContent = `Your email app should open with this filled in. If it doesn’t, write to ${contact.email}.`;
      track("email_opened", { form: kind });
      return;
    }
    data.set("_subject", `${SUBJECT[kind]}: ${data.get("name")}`);
    btn.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(`https://formspree.io/f/${encodeURIComponent(config.formspreeId)}`, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      track("enquiry_sent", { form: kind });
      done();
    } catch {
      status.textContent = `That didn’t send. Please try again, or email ${contact.email}.`;
      window.turnstile?.reset?.();
    } finally { btn.disabled = false; }
  });
  form.addEventListener("input", (e) => {
    const t = e.target;
    if (t.getAttribute("aria-invalid") === "true" && !check(t)) fieldError(t, "");
    if (reach.includes(t) && t.value.trim() && !check(reach[0])) fieldError(reach[0], "");
  });
}
