# Free Tools Hub

One front door to every live ViraBuilds tool: 19 free, open-source tools for small businesses, creators and everyday paperwork — searchable, filterable, and honest about what each tool does and does not do.

- **Live demo:** https://virabuilds.github.io/free-tools-hub/
- **Source:** https://github.com/ViraBuilds/free-tools-hub

![Screenshot of the Free Tools Hub](https://api.microlink.io?url=https%3A%2F%2Fvirabuilds.github.io%2Ffree-tools-hub%2F&screenshot=true&meta=false&embed=screenshot.url&force=true)

## What it does

- Lists every ViraBuilds tool on one page: **19 tools, 14 with live browser demos**.
- Full-text **search** (name + description + notes) and **category filters**: Money & paperwork, Small business, Marketing & links, Bots & automation, Creators, Rescue & visibility.
- An **honest note** on every card where it matters (setup requirements, sample data, experimental status).
- Live **result count**, an **empty state** when nothing matches, a **dark/light theme toggle**, keyboard-friendly focus states, and an accessible, responsive layout down to 390 px.
- No signup, no tracking, no analytics — everything runs client-side.

The hub is only an index. It does not host the tools — each tool is its own repo and site, with its own README and its own limits.

## The tool shelf

14 tools have a live demo; 5 are source-only (no browser demo — clone, self-host, or read the code).

| Tool | What it is | Category | Live demo | Source |
|---|---|---|---|---|
| Invoice Generator | Free browser invoice maker — line items, tax/discount, print-to-PDF; data stays on your device | Money & paperwork | [Demo](https://virabuilds.github.io/invoice-generator/) | [Source](https://github.com/ViraBuilds/invoice-generator) |
| Quote Generator | Quote/estimate maker with expiry, deposit and balance, shareable read-only link, print-to-PDF | Money & paperwork | [Demo](https://virabuilds.github.io/quote-generator/) | [Source](https://github.com/ViraBuilds/quote-generator) |
| Price List Maker | Printable A4 price list / menu maker for salons, cafés and shops, plus a shareable phone link | Money & paperwork | [Demo](https://virabuilds.github.io/price-list-maker/) | [Source](https://github.com/ViraBuilds/price-list-maker) |
| QR Link Toolkit | QR codes (URL/Wi-Fi/vCard/email), UTM builder, WhatsApp/Telegram chat links | Marketing & links | [Demo](https://virabuilds.github.io/qr-link-toolkit/) | [Source](https://github.com/ViraBuilds/qr-link-toolkit) |
| Link-in-Bio Maker | Download one self-owned link-in-bio HTML page — no account, no forced branding | Marketing & links | [Demo](https://virabuilds.github.io/link-in-bio-maker/) | [Source](https://github.com/ViraBuilds/link-in-bio-maker) |
| Booking Page Starter | Booking page for salons/barbers — services, slots, confirmation, Telegram forwarding via a Worker (needs your own Worker setup) | Small business | [Demo](https://virabuilds.github.io/booking-page-starter/) | [Source](https://github.com/ViraBuilds/booking-page-starter) |
| Lead Capture to Telegram | Contact/quote form that forwards messages to your Telegram via a Cloudflare Worker (needs your own Worker/bot setup) | Bots & automation | [Demo](https://virabuilds.github.io/lead-capture-to-telegram/) | [Source](https://github.com/ViraBuilds/lead-capture-to-telegram) |
| Website Chatbot Widget | Embeddable FAQ chat widget — answers only from your own FAQs, honestly says "I don't know", with handoff | Bots & automation | [Demo](https://virabuilds.github.io/website-chatbot-widget/) | [Source](https://github.com/ViraBuilds/website-chatbot-widget) |
| Site Uptime Alerts | Free uptime monitor on Cloudflare Workers with Telegram down/up alerts (the demo shows sample data) | Bots & automation | [Demo](https://virabuilds.github.io/site-uptime-alerts/) | [Source](https://github.com/ViraBuilds/site-uptime-alerts) |
| Mem Export Rescue | Check a Mem export ZIP in-browser and get an Obsidian-ready bundle — before Mem goes read-only on 18 Dec 2026 / closes 15 Jan 2027 | Rescue & visibility | [Demo](https://virabuilds.github.io/mem-export-rescue/) | [Source](https://github.com/ViraBuilds/mem-export-rescue) |
| AI Visibility Kit | llms.txt + LocalBusiness/FAQ JSON-LD + AI-crawler robots snippet + 20 buyer questions (prepares for AI answers; does not track rankings) | Rescue & visibility | [Demo](https://virabuilds.github.io/ai-visibility-kit/) | [Source](https://github.com/ViraBuilds/ai-visibility-kit) |
| Podcast Show Notes | Transcript to titles/chapters/show notes/social posts — free local mode, optional AI mode with your own free Groq/Z.ai key | Creators | [Demo](https://virabuilds.github.io/podcast-show-notes/) | [Source](https://github.com/ViraBuilds/podcast-show-notes) |
| MVP Website Starter | One-page small-business website template — one-tap call/booking, prices as text, hours/reviews | Small business | [Demo](https://virabuilds.github.io/mvp-website-starter/) | [Source](https://github.com/ViraBuilds/mvp-website-starter) |
| Vira Portfolio | Vira's own portfolio site, open-sourced as a template | Creators | [Demo](https://virabuilds.github.io/vira-portfolio/) | [Source](https://github.com/ViraBuilds/vira-portfolio) |
| OpenBG | Free open-source background remover — self-hosted/CLI/API (quality update in progress; not best-in-class yet) | Creators | — | [Source](https://github.com/ViraBuilds/openbg) |
| FreeVoice | Free text-to-speech tool (experimental — synthesis verification incomplete, check its README) | Creators | — | [Source](https://github.com/ViraBuilds/freevoice) |
| Telegram FAQ Bot Starter | Copy-paste Telegram FAQ bot on Cloudflare Workers free tier (needs your own bot token; no public demo bot) | Bots & automation | — | [Source](https://github.com/ViraBuilds/telegram-faq-bot-starter) |
| Claude Skills for Small-Business Sites | 4 Claude Code skills for small-business websites: audit, build MVP site, outreach email, QA check | Small business | — | [Source](https://github.com/ViraBuilds/claude-skills-small-business-sites) |
| Shorts Music Generator | Python chiptune loop generator for Shorts — copyright-safe generated music | Creators | — | [Source](https://github.com/ViraBuilds/shorts-music-generator) |

## Run locally

No build step, no dependencies:

```bash
git clone https://github.com/ViraBuilds/free-tools-hub.git
cd free-tools-hub
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly in a browser also works — everything runs client-side.

## Deploy on GitHub Pages

1. Create a repository named `free-tools-hub` under your account (the site then lives at `https://<user>.github.io/free-tools-hub/`).
2. Push `index.html`, `styles.css` and `app.js` to the `main` branch root (README, LICENSE and .gitignore are optional but recommended).
3. In the repo: **Settings → Pages → Build and deployment → Source: "Deploy from a branch" → `main` / `/ (root)`**.

## Honest limits

- The hub is **just an index** — it does not run the tools and each tool has its own limits, documented in its own repo/README.
- Some tools need **your own free account, key, token or Worker**:
  - The Telegram/Cloudflare Worker tools (booking forwarding, lead capture, uptime alerts, FAQ bot) run on **your own Worker and Telegram bot token** — there is no public demo bot.
  - `podcast-show-notes` is free offline; its optional AI mode uses **your own free Groq or Z.ai key**.
  - `telegram-faq-bot-starter` needs **your own Telegram bot token**.
- Demo status: `site-uptime-alerts`' demo shows sample data; `openbg`'s best-model quality update is in progress; `freevoice` is experimental — check its README; `ai-visibility-kit` prepares for AI answers but does not track rankings.
- No fake numbers anywhere on the hub, and no guaranteed-savings claims — what you save depends on what you would otherwise pay for.

## Tech

Vanilla HTML + CSS + JS. Zero dependencies, zero frameworks, zero CDNs, zero webfonts (system font stack), zero analytics, no build step — just three files: `index.html`, `styles.css`, `app.js`.

## License

MIT — see [LICENSE](LICENSE). Copyright (c) 2026 ViraBuilds.

## Donate

If these tools save you money or time, you can support the work:

- **TON:** `UQAdlJHWw-2wkhmYEQDVb-bfsNdwKEFfF5T4MtuBSw5GJrdD`
- **EVM:** `0xf38cAF0757B611fD625cA2c392b24D79025D62c9`
