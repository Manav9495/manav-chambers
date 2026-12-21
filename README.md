<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# Manav Chambers


> **Owned by [Manav Portfolio](https://manavportfolio.in)** — published under the
> manavportfolio.in domain. Personal project by Manav Tyagi. Educational and
> inspirational viewing is welcome; any other use requires prior written
> permission — contact [contact@manavportfolio.in](mailto:contact@manavportfolio.in) first.

> A fictional Indian law firm website. Designed and built by [Manav Tyagi / manavportfolio.in](https://manavportfolio.in).

> **Skills:** managed from the central book `MP-Design-Rull-Book` — the source of truth for every skill. Don't edit `skills/` here; update the book and run `node scripts/sync-skills.mjs --apply`.

A static, multi-page corporate law-firm site with a Swiss editorial layout: warm white paper, deep navy ink, a bronze accent and a tan CTA band, set in Marcellus and DM Sans.

**The firm is invented.** Manav Chambers, its people, addresses and contact details do not exist. The site is a design demonstration; see `/legal/disclaimer.html`.

---

## Overview

- Pure HTML, CSS and vanilla JavaScript. No framework, no build step, no package manager.
- A shared design system in one stylesheet, one script, one SVG favicon and a small set of hero and practice photographs (credited below): typography, hairlines and the document grid carry the rest of the design.
- Root-relative links (`/assets/...`, `/practice/...`), so serve the folder over HTTP from its root.

## Pages

| Page | Path | Purpose |
|---|---|---|
| Home | `index.html` | Hero with a table of contents, firm in brief, practice index, how a matter runs, people, briefings, consultation |
| The firm | `about.html` | Story, principles, partners, timeline |
| Practice directory | `practice.html` | All ten practice groups with group filter and live search |
| Briefings | `briefings.html` | Six expandable essays on recurring legal questions |
| Contact | `contact.html` | Inquiry form, offices, hours |
| Practice pages | `practice/*.html` | One page per practice group (ten) |
| Legal | `legal/*.html` | Privacy, terms of use, disclaimer |

### Practice groups

Corporate & M&A, Arbitration & Commercial Disputes, Criminal Defence & White-Collar, Cyber Crime & Data Protection, Family & Matrimonial, GST & Indirect Tax, Insolvency, Banking & Finance, Labour & Employment, Real Estate & Urban Development, Trademarks, Copyright & IP

## Design system

Colour tokens are declared once at `:root` in `assets/css/main.css`:

| Token | Value | Role |
|---|---|---|
| Paper | `oklch(97.7% 0.009 84.6)` · `#FAF7F1` | Warm white ground |
| Ink | `oklch(21.6% 0.031 256.9)` · `#101A28` | Deep navy ink, primary |
| Ink 2 | `oklch(40.5% 0.031 255.7)` · `#3E4A5A` | Slate, secondary |
| Accent | `oklch(69.8% 0.053 56.9)` · `#B8967E` | Tan: buttons, marks, hovers |
| Seal | `oklch(54.9% 0.061 65.1)` · `#8A6A4B` | Bronze, small marks |
| Field | `oklch(19.4% 0.03 257.5)` · `#0C1522` | Dark ground: hero and footer |

The system uses OKLCH for every colour, a 2px-based spacing scale, a fluid display scale, and square corners throughout. Type: Marcellus for display and headings, DM Sans for everything else. The home hero is a dark photographic cover with an oversized section mark; the CTA bands are tan with ink text.

## Project structure

```
.
├── index.html
├── about.html
├── practice.html
├── briefings.html
├── contact.html
├── practice/                 # ten practice pages, generated
│   ├── corporate-ma.html
│   ├── arbitration.html
│   ├── criminal-defence.html
│   ├── cyber-data.html
│   ├── family-matrimonial.html
│   ├── gst-tax.html
│   ├── insolvency-finance.html
│   ├── labour-employment.html
│   ├── real-estate.html
│   └── trademarks-ip.html
├── legal/
│   ├── privacy.html
│   ├── terms.html
│   └── disclaimer.html
├── partials/                 # shared chrome, injected into [data-include] slots
│   ├── nav.html              # top bar, header and mega menu
│   └── footer.html
├── assets/
│   ├── css/main.css          # tokens, base, components, pages, responsive
│   ├── js/main.js            # chrome includes, menu, nav state, directory filter, form, briefings
│   └── img/                  # favicon, hero and practice photographs, og-cover.jpg
├── tools/
│   └── generate-practices.mjs # regenerates the ten practice pages
├── robots.txt                # crawler policy, AI search bots welcome
├── sitemap.xml               # all 18 pages
├── llms.txt                  # plain-text summary for AI answer engines
└── README.md
```

## Getting started

No dependencies and no build step.

```bash
cd manav-chambers
python3 -m http.server 8080
# open http://localhost:8080
```

Opening `index.html` directly from disk will not resolve the root-relative links; serve it over HTTP. VS Code Live Server works too.

## Editing

- **Design tokens**: `assets/css/main.css`, the `:root` block at the top.
- **Practice content**: edit the data in `tools/generate-practices.mjs`, then run `node tools/generate-practices.mjs` from the project root to rewrite the ten pages.
- **Briefings**: each essay is a `<details>` block in `briefings.html`; the home page links to them by `id`.

## Notes

- The site sets no cookies, uses no analytics and has no form endpoint. The inquiry form validates in the browser and then says plainly that nothing was sent.
- The layout is responsive from 320px up, keyboard accessible, and respects `prefers-reduced-motion`.
- Fonts load from Google Fonts; icons are inline text or CSS, with no icon library.

## Deployment

Upload the folder to any static host (Netlify, Vercel, GitHub Pages, cPanel `public_html`) and serve `index.html` as the root document. Because paths are root-relative, deploy at the domain root or adjust the leading `/` in links.

## Credits and licence

Design and development: **Manav Tyagi**, UI/UX Designer — [manavportfolio.in](https://manavportfolio.in).

| | |
|---|---|
| Contact | [contact@manavportfolio.in](mailto:contact@manavportfolio.in) · +91 73031 57792 |
| Based in | Vasundhara, Ghaziabad, India (IST) · Township of Washington, NJ, USA (ET) |
| Experience | 3.5+ years of UI/UX across SaaS, FinTech and B2B products |
| Recent roles | UI/UX Designer, Techfleek Technologies (Ghaziabad) · BharatEarns (Trade Udhar, +22% conversion) · Ayushi Elevators (+140% B2B inquiries) |
| Education | B.Tech, Computer Science & Engineering, Monad University (2023–2025) · Diploma in Engineering, BTEUP (2019–2022) |
| Certifications | Google UX Design · Google IT Support · IBM Full-Stack & React · Google IT Automation with Python · Google AI Essentials |
| Elsewhere | [LinkedIn](https://www.linkedin.com/in/manavtyagi0606/) · [GitHub](https://github.com/Manav9495) |

Hero photographs, via [Wikimedia Commons](https://commons.wikimedia.org/):

- “13-11-02-olb-by-RalfR-03” by Ralf Roletschek, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- “Wolf Law Library books” by Jrcla2, public domain
- “Indiana Supreme Court Law Library bookshelves” by LingLass, [CC0](https://creativecommons.org/publicdomain/zero/1.0/)

Practice card photographs, also via Wikimedia Commons:

- “Windows of the Frost Building (Toronto, Canada)” by Maksim Sokolov, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- “Supreme Court of India front view 03” by Pinakpani, CC BY-SA 4.0
- “Hampshire County Law Books” by Whoisjohngalt, CC BY-SA 4.0
- “BalticServers data center” by BalticServers.com, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- “Legal Contract & Signature - Warm Tones” by Blogtrepreneur, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- “Statue on the facade of the Bank of England” by Mike Quinn, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)
- “Supreme Court of India, inside buildings 02” by Pinakpani, CC BY-SA 4.0

Three of the hero photographs are reused on practice cards.

Manav Chambers is a fictional firm. The site may be read and shared with attribution; it may not be republished as another practice's website. All text and code © Manav Tyagi, except fonts, which are served under their own licences.

## Skills

Project skills live in [`skills/`](skills/) at the root of this project. Add new
skills and updates there first; they are later synced into the main rule book,
[`MP-Design-Rull-Book`](https://github.com/Manav9495/MP-Design-Rull-Book).

## Licences

This repository is **mixed-license and source-available** - it is not open source.
The root [`LICENSE`](LICENSE) is the primary project licence (PolyForm Noncommercial 1.0.0); other Manav
Portfolio licences apply only to the content types described below, and
third-party material always keeps its original licence.

| Licence | How it applies to this project | Details |
| --- | --- | --- |
| ManavPortfolio Proprietary | Screens, flows, branding and copy in this repository are Manav Portfolio property. Educational and inspirational viewing is welcome; copying, redistribution or commercial reuse requires prior written permission. | [licensing-proprietary](https://manavportfolio.in/licensing-proprietary.html) |
| PolyForm Noncommercial | The website/application code in this repository may be run, copied and modified for noncommercial purposes. Commercial use requires prior written permission. | [licensing-polyform](https://manavportfolio.in/licensing-polyform.html) |
| CC BY-NC 4.0 | Applies to Manav Tyagi's original skill instructions and prompt collections; imported third-party skills keep their own licences (see THIRD-PARTY-NOTICES.md). | [licensing-cc-by-nc](https://manavportfolio.in/licensing-cc-by-nc.html) |
| CC BY-NC-ND 4.0 | Reference only — applies to original illustrations if any are added to this repository. | [licensing-cc-by-nc-nd](https://manavportfolio.in/licensing-cc-by-nc-nd.html) |

- Imported skills, libraries, fonts, icons and images keep their upstream licences
  and attribution - see [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
- Skills are synced from the central
  [Manav Design Rule Book](https://github.com/Manav9495/MP-Design-Rull-Book);
  see [`RULE-BOOK.md`](RULE-BOOK.md).

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).

Copyright (c) 2026 Manav Tyagi · [manavportfolio.in](https://manavportfolio.in) · contact@manavportfolio.in

