# SEO Changelog — VOW-ERA

## 2026-11-30 — Phase 3: interactive features on the static site

### New page
- `/en/growth-lab/` and `/ar/growth-lab/` (Growth Lab): Brand X-Ray (8 questions → scored report + radar + WhatsApp hand-off), Hook Lab (6 hook formulas EN/AR), Cost of Cheap Content calculator. Static fallback content + WebApplication JSON-LD; added to nav, footer and sitemap. Tabs deep-link with `#xray`, `#hook`, `#cost`.

### Existing pages
- Home: Growth Lab teaser and a before/after colour-grade slider (`assets/img/grade-noir.jpg`); Work: grade slider.
- Style Atlas: moodboard (add up to 6 styles, combined palette, floating bar) that is attached to the brief on the contact page and included in the brief summary.
- Contact: the brief now ends with a preliminary proposal (recommended method stages, indicative roadmap, moodboard) above the WhatsApp / email / copy buttons.
- Platform Pulse: “Your week on social” planner — pick industry + platforms → action checklist saved on the device. `updates.js` items now carry `ind` tags (all | food | realestate | beauty | ecom | b2b | creator).
- Header widened to fit the extra nav item at all desktop widths.
- New GA4 events: lab_tool, xray_complete, hooks_generated, moodboard_to_brief.

## 2026-11-30 — Phase 2: static bilingual architecture (branch `seo/phase-2-static-bilingual`)

**Backup:** tag `backup/pre-seo-2026-11-30` → commit `122862f` (original single-file SPA, also kept at `src/legacy/index.html`).
**Rollback:** `git checkout main && git reset --hard backup/pre-seo-2026-11-30 && git push --force-with-lease` (only with owner approval).

### Architecture
- Replaced the hash-routed SPA (`#en-home`, `#ar-work`…) with **32 static, crawlable pages**: `/en/…` and `/ar/…`, each a real `index.html`.
- Root `/` = language chooser (x-default) + redirect of legacy hash links to the new URLs.
- `build/build.py` (Python stdlib) generates every page from `build/content.py` + `src/partials/` (sections extracted 1:1 from the old templates, so the design is unchanged).

### Platform Pulse (merged from commit 307bccd)
- Migrated to `/en/pulse/` and `/ar/pulse/` (pre-rendered for search engines) + home teaser.
- **Data still lives in `/updates.js`.** Editing it updates the page and home teaser in the browser immediately; run `python3 build/build.py` afterwards so the static HTML that Google reads is refreshed too.

### New pages
- Services hub + 6 service pages (EN/AR): social media management, paid advertising, content & video production, website development, e-commerce development, marketing strategy — each with H1, intro, inclusions, process, fit, pricing approach, FAQ (+FAQPage schema), related links, CTA.
- Contact page (brief wizard + WhatsApp, phones, email), privacy policy (Egypt PDPL 151/2020).

### Technical SEO
- Unique title, meta description, H1 per page and language; `lang`/`dir` set statically.
- Self-canonical + reciprocal hreflang (en, ar, x-default).
- JSON-LD: WebSite, Organization/ProfessionalService (New Cairo & Mansoura, areaServed Egypt + GCC), WebPage, BreadcrumbList, Service, FAQPage, ItemList, ContactPage.
- Visible breadcrumbs; footer links to all services; services section added to homepage.
- Open Graph + Twitter cards, 1200×630 share images per language.
- `sitemap.xml` with hreflang alternates; `404.html`; `.nojekyll`; Search Console verification file.
- Real favicon.ico / PNG / apple-touch-icon (was base64 data URI).

### Performance
- Logos: ~142 KB of duplicated base64 PNG → ~11.5 KB WebP files (PNG fallback), with width/height.
- CSS and JS moved to cacheable files (`/assets/`); JS `defer`; `preconnect` to fonts.gstatic.com.
- Home page HTML ~222 KB (all inline) → ~19 KB HTML + cacheable CSS (25 KB) and JS (32 KB).

### Conversion & measurement
- Brief wizard now ends with **Send via WhatsApp / email / copy**, and POSTs to Google Apps Script (Sheet + email) once `FORM_ENDPOINT` is set (`tools/lead-capture.gs`).
- Phone numbers fixed (+20) and clickable; floating WhatsApp button.
- GA4 `G-B8SKQ9HHPZ` with events: generate_lead, brief_ready, brief_step, whatsapp_click, phone_click, email_click, lang_switch, style_selected.

### Approved copy changes
- Home H1 → descriptive keyword H1; slogan kept as the large hero line.
- "3 million organic views" → "3M+ views across client content".
- About: softened "Do not contact us if…", "fear the spotlight", "sniper shots".
- Contact: "No bullshit contracts. No agency fees." → "Clear scope, transparent pricing, no long lock-in contracts."

### Tests (local, headless Chrome, 390px + 1440px)
- 31 URLs crawled from the homepages: all 200, 0 JS errors, 1 H1 each, valid JSON-LD, no horizontal overflow.
- Brief wizard completed in EN and AR; Style Atlas filter, dialog and hand-off to contact; legacy hash redirects; 404.

## 2026-11-30 — Go-live & lead capture
- Published to `main` (commit 6642f27) after owner approval; Platform Pulse (307bccd) merged in, not overwritten.
- Search Console: URL-prefix property verified (HTML file); `sitemap.xml` submitted.
- Lead capture live: Apps Script "VOW-ERA Lead Capture" (baashmaarketer@gmail.com) → Sheet "VOW-ERA Leads" + email to ziaad.taarek90@gmail.com. Endpoint set in `build/build.py` (FORM_ENDPOINT). Test row verified in the sheet.

## 2026-11-30 — Insights articles (published to main 1c8e7fd after owner approval)
- New articles (EN/AR): `/insights/social-media-management-pricing/`, `/insights/new-product-marketing-plan/` — BlogPosting schema, breadcrumbs, related-service CTA.
- Insights hub lists articles; service pages link to their related article ("Read next"); sitemap now 36 URLs.
