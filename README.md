# Sajjad Pervez Awan — Business Automation Portfolio

A polished, single-page portfolio website for a **Business Automation Specialist**, built from
real, verified automation work (see `PROJECT_INVENTORY_VERIFIED.md` in the parent folder).

Positioning: **Python · Excel Automation · Browser Automation · Web Scraping · Automated Reporting · SQLite · AI Document Processing.**

---

## How to view it

It is a standalone static site — no build step, no framework, no external dependencies.

**Option A — open directly:** double-click `index.html`.
Everything works offline except that some browsers block the pop-up preview (`iframe`) of the
sample outputs when opened via `file://`. If a "Sample output" preview looks blank, use Option B.

**Option B — run a tiny local server (recommended):**

```bash
python -m http.server 8080
```

Then open <http://localhost:8080> in your browser.

---

## Hosting

Upload the entire `portfolio/` folder to any static host (GitHub Pages, Netlify, Cloudflare
Pages, Vercel, or any web server). The folder is fully self-contained and safe to publish —
it contains **no credentials, no real client/shipment data, and no original project files**
(see `PORTFOLIO_SECURITY_AUDIT.md`).

To use GitHub Pages: push this folder to a repo and enable Pages on the branch/root.

---

## File structure

```
portfolio/
├── index.html                     # the whole single-page site
├── css/
│   └── styles.css                 # theme-aware, responsive styles
├── js/
│   └── script.js                  # lightweight vanilla JS (no libraries)
└── assets/
    ├── diagrams/                  # workflow illustrations (SVG)
    │   ├── weboc-workflow.svg
    │   ├── ai-docverify-workflow.svg
    │   ├── vessel-workflow.svg
    │   ├── shipping-rpa-workflow.svg
    │   ├── do-monitor-workflow.svg
    │   └── email-reminder-workflow.svg
    ├── screenshots/               # SANITIZED sample outputs (dummy data only)
    │   ├── weboc-dashboard-sample.html
    │   ├── docverify-sample-report.html
    │   ├── vessel-scan-report.html
    │   ├── shipping-rpa-excel-sample.html
    │   ├── do-monitor-dashboard-sample.html
    │   └── email-reminder-sample.html
    └── images/                    # (reserved for future photos/logos)
```

## Features

- Responsive (desktop + mobile), light/dark theme with a toggle (remembers your choice)
- Project **filtering** by category, **expandable** case studies, image/preview **lightbox**
- Smooth scrolling, subtle scroll-reveal animations, copy-to-clipboard contact
- SEO metadata (title, description, keywords, Open Graph) and an inline SVG favicon

## Featured projects

1. WeBOC Documents & CPR Downloader *(flagship)*
2. AI Customs Document Cross-Verification
3. Automated Vessel Tracking
4. Production Shipping RPA
5. Delivery Order Auto-Monitor
6. Automated Client Reminder Draft Generator

## Editing

- **Contact email:** search `sajjadawan886@gmail.com` in `index.html` (appears in the contact
  card `data-copy`, the visible text, and the `mailto:` link) and replace as needed.
- **Colours/theme:** edit the CSS variables at the top of `css/styles.css`.
- **Add a project:** copy an existing `<article class="project …">` block in `index.html`,
  update its `data-cats`, text, diagram and sample links.

## A note on the visuals

Every image on the site is either a **workflow illustration** (a diagram of the process, clearly
labelled — not a screenshot of live software) or a **sanitized sample output** built with dummy
data that reproduces the real tool's format. No real customer, shipment, credential, or portal
data appears anywhere.
