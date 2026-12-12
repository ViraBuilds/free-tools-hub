/* Free Tools Hub — vanilla JS, no dependencies.
   Renders tool cards from the data below, plus search, category filters,
   a live result count, an empty state and the dark/light theme toggle. */
"use strict";

const DEMO_BASE = "https://virabuilds.github.io/";
const SRC_BASE = "https://github.com/ViraBuilds/";

const CATEGORIES = [
  "Money & paperwork",
  "Small business",
  "Marketing & links",
  "Bots & automation",
  "Creators",
  "Rescue & visibility",
];

/* One entry per tool. demo:true → live demo at DEMO_BASE + id + "/".
   Every tool also gets a source link at SRC_BASE + id. */
const TOOLS = [
  { id: "invoice-generator", name: "Invoice Generator", category: "Money & paperwork", demo: true,
    pitch: "Free browser invoice maker: line items, tax and discount, print-to-PDF. No signup — your data stays on your device." },
  { id: "quote-generator", name: "Quote Generator", category: "Money & paperwork", demo: true,
    pitch: "Quote and estimate maker with expiry date, deposit and balance, a shareable read-only link, and print-to-PDF." },
  { id: "price-list-maker", name: "Price List Maker", category: "Money & paperwork", demo: true,
    pitch: "Printable A4 price list and menu maker for salons, cafés and shops — plus a shareable phone link." },
  { id: "qr-link-toolkit", name: "QR Link Toolkit", category: "Marketing & links", demo: true,
    pitch: "QR codes (URL, Wi-Fi, vCard, email), a UTM builder, and WhatsApp / Telegram chat links." },
  { id: "link-in-bio-maker", name: "Link-in-Bio Maker", category: "Marketing & links", demo: true,
    pitch: "Download one self-owned link-in-bio HTML page. No account, no forced branding." },
  { id: "booking-page-starter", name: "Booking Page Starter", category: "Small business", demo: true,
    pitch: "Booking page for salons and barbers: services, slots, confirmation, Telegram forwarding via a Worker.",
    note: "Telegram forwarding needs your own Cloudflare Worker setup." },
  { id: "lead-capture-to-telegram", name: "Lead Capture to Telegram", category: "Bots & automation", demo: true,
    pitch: "Contact and quote form that forwards messages to your Telegram through a Cloudflare Worker.",
    note: "Needs your own Cloudflare Worker and Telegram bot setup." },
  { id: "website-chatbot-widget", name: "Website Chatbot Widget", category: "Bots & automation", demo: true,
    pitch: "Embeddable FAQ chat widget that answers only from your own FAQs — and honestly says “I don’t know”, with handoff.",
    note: "Setup is copy-paste: answers come only from the FAQs you provide." },
  { id: "site-uptime-alerts", name: "Site Uptime Alerts", category: "Bots & automation", demo: true,
    pitch: "Free uptime monitor on Cloudflare Workers with Telegram down / up alerts.",
    note: "The live demo shows sample data — real alerts run on your own Worker." },
  { id: "mem-export-rescue", name: "Mem Export Rescue", category: "Rescue & visibility", demo: true,
    pitch: "Check a Mem export ZIP in your browser and turn it into an Obsidian-ready bundle.",
    note: "Mem goes read-only on 18 Dec 2026 and closes on 15 Jan 2027 — check your export early." },
  { id: "ai-visibility-kit", name: "AI Visibility Kit", category: "Rescue & visibility", demo: true,
    pitch: "llms.txt, LocalBusiness and FAQ JSON-LD, an AI-crawler robots snippet, and 20 buyer questions.",
    note: "Prepares your site to be quoted in AI answers — it does not track rankings." },
  { id: "podcast-show-notes", name: "Podcast Show Notes", category: "Creators", demo: true,
    pitch: "Transcript in; titles, chapters, show notes and social posts out.",
    note: "Free local mode; the optional AI mode uses your own free Groq or Z.ai key." },
  { id: "mvp-website-starter", name: "MVP Website Starter", category: "Small business", demo: true,
    pitch: "One-page small-business website template: one-tap call / booking, prices as plain text, hours and reviews." },
  { id: "vira-portfolio", name: "Vira Portfolio", category: "Creators", demo: true,
    pitch: "Vira’s own portfolio site, open-sourced as a template you can copy." },
  { id: "openbg", name: "OpenBG", category: "Creators", demo: false,
    pitch: "Free open-source background remover — self-host it, run the CLI, or call the API.",
    note: "A quality update (best model as default) is promised and in progress — not best-in-class yet." },
  { id: "freevoice", name: "FreeVoice", category: "Creators", demo: false,
    pitch: "Free text-to-speech tool.",
    note: "Experimental: real-synthesis verification is incomplete — check the README before relying on it." },
  { id: "telegram-faq-bot-starter", name: "Telegram FAQ Bot Starter", category: "Bots & automation", demo: false,
    pitch: "Copy-paste Telegram FAQ bot for the Cloudflare Workers free tier.",
    note: "Needs your own Telegram bot token — there is no public demo bot." },
  { id: "claude-skills-small-business-sites", name: "Claude Skills for Small-Business Sites", category: "Small business", demo: false,
    pitch: "Four Claude Code skills for small-business websites: audit, build an MVP site, outreach email, QA check.",
    note: "Runs inside Claude Code — not a browser app." },
  { id: "shorts-music-generator", name: "Shorts Music Generator", category: "Creators", demo: false,
    pitch: "Python chiptune loop generator for Shorts — the music is generated, so it is copyright-safe." },
];

const ICON_ARROW = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_GITHUB = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.66.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';
const ICON_INFO = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z"/></svg>';

const state = { q: "", category: "All" };

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("tool-search");
const filtersEl = document.getElementById("filters");

function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function cardHTML(tool) {
  const demoUrl = DEMO_BASE + tool.id + "/";
  const srcUrl = SRC_BASE + tool.id;
  const note = tool.note
    ? `<p class="card-note">${ICON_INFO}<span>${esc(tool.note)}</span></p>`
    : "";
  const demoLink = tool.demo
    ? `<a class="btn btn-demo" href="${demoUrl}" target="_blank" rel="noopener"><span>Try live demo</span>${ICON_ARROW}</a>`
    : `<span class="no-demo">No browser demo — source / self-host</span>`;
  return `
<article class="card" aria-labelledby="card-${tool.id}">
  <div class="card-top">
    <h2 class="card-name" id="card-${tool.id}">${esc(tool.name)}</h2>
    <span class="tag">${esc(tool.category)}</span>
  </div>
  <p class="card-pitch">${esc(tool.pitch)}</p>
  ${note}
  <div class="card-links">
    ${demoLink}
    <a class="btn btn-source" href="${srcUrl}" target="_blank" rel="noopener">${ICON_GITHUB}<span>Source on GitHub</span></a>
  </div>
</article>`;
}

function matches(tool) {
  if (state.category !== "All" && tool.category !== state.category) return false;
  const q = state.q.trim().toLowerCase();
  if (!q) return true;
  const haystack = `${tool.name} ${tool.pitch} ${tool.note || ""} ${tool.category}`.toLowerCase();
  return haystack.includes(q);
}

function render() {
  const list = TOOLS.filter(matches);
  grid.innerHTML = list.map(cardHTML).join("");
  grid.hidden = list.length === 0;
  empty.hidden = list.length !== 0;
  let text = `Showing ${list.length} of ${TOOLS.length} tools`;
  if (state.category !== "All") text += ` in “${state.category}”`;
  const q = state.q.trim();
  if (q) text += ` for “${q}”`;
  countEl.textContent = text;
}

function renderFilters() {
  const cats = ["All"].concat(CATEGORIES);
  filtersEl.innerHTML = cats.map((cat) => {
    const n = cat === "All" ? TOOLS.length : TOOLS.filter((t) => t.category === cat).length;
    const pressed = cat === state.category ? "true" : "false";
    return `<button type="button" class="filter-btn" data-cat="${esc(cat)}" aria-pressed="${pressed}">${esc(cat)} <span class="count">${n}</span></button>`;
  }).join("");
}

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  state.category = btn.dataset.cat;
  filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b === btn));
  });
  render();
});

searchEl.addEventListener("input", () => {
  state.q = searchEl.value;
  render();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  state.q = "";
  state.category = "All";
  searchEl.value = "";
  filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.cat === "All"));
  });
  render();
  searchEl.focus();
});

const themeBtn = document.getElementById("theme-toggle");
function isDark() {
  return document.documentElement.getAttribute("data-theme") !== "light";
}
function updateThemeLabel() {
  themeBtn.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme");
}
themeBtn.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("ft-hub-theme", next); } catch (err) { /* storage unavailable */ }
  updateThemeLabel();
});

const demoCount = TOOLS.filter((t) => t.demo).length;
document.getElementById("stat-tools").textContent = `${TOOLS.length} tools`;
document.getElementById("stat-demos").textContent = `${demoCount} live demos`;
document.getElementById("stat-source").textContent = `${TOOLS.length - demoCount} source-only`;

renderFilters();
render();
updateThemeLabel();
