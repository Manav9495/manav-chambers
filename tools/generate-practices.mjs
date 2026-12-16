#!/usr/bin/env node
/* Regenerates the ten practice pages from the data below.
   Run from the project root: node tools/generate-practices.mjs */

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const practices = [
  {
    slug: "corporate-ma",
    no: "01",
    title: "Corporate & M&amp;A",
    plainTitle: "Corporate & M&A",
    group: "Corporate",
    partner: "Meera Sanyal",
    partnerRole: "Managing Partner",
    office: "New Delhi",
    lede: "Transactions, governance and the paper a company signs as it grows.",
    overview: [
      "We act for companies, founders, investors and boards across the life of a transaction: the term sheet, the diligence, the definitive agreements, the closing and the integration that follows. We also do the quieter work that prevents a crisis: shareholder arrangements, board processes, disclosure and the minutes behind a decision.",
      "A deal is a set of promises with a deadline. Our job is to make the promises exact, the deadlines real, and the board able to see both before signing."
    ],
    services: [
      ["Share purchases and business transfers", "Buy-side and sell-side, from term sheet to closing."],
      ["Joint ventures and shareholder agreements", "Governance, exit, deadlock and reserved matters."],
      ["Fundraising", "Equity, convertible instruments and investor rights."],
      ["Board and corporate governance", "Processes, minutes, disclosures and director duties."],
      ["Commercial contracts", "Supply, distribution, services, manufacturing and technology."],
      ["Regulatory and compliance advisory", "And the filings that go with a transaction."]
    ],
    matters: [
      "A promoter selling control of a family-run manufacturer.",
      "A fund taking a minority stake with board rights.",
      "Two founders separating a business with shared customers.",
      "A board needing a defensible process before a related-party transaction."
    ],
    related: ["insolvency-finance", "trademarks-ip"],
    briefing: ["/briefings.html#trademark-classes", "Trademark classes, in plain words"]
  },
  {
    slug: "arbitration",
    no: "02",
    title: "Arbitration &amp; Commercial Disputes",
    plainTitle: "Arbitration & Commercial Disputes",
    group: "Disputes",
    partner: "Arjun Bhatt",
    partnerRole: "Founding Partner",
    office: "New Delhi",
    lede: "Tribunals, enforcement and commercial litigation that keeps the business in view.",
    overview: [
      "We sit on both sides of a dispute: as counsel in arbitration, in court proceedings that support or challenge an award, and in ordinary commercial litigation. We also draft the clauses that decide how a future dispute will run.",
      "A dispute is a business problem with a clock on it. We map the forum, the evidence and the realistic outcomes first, then choose the path: a negotiated settlement, a focused application, or a full argument."
    ],
    services: [
      ["Arbitration", "Domestic and institutional, from notice to award."],
      ["Enforcement and challenge of awards", "Execution petitions and setting-aside applications."],
      ["Commercial litigation", "Contract, shareholder, banking and recovery suits."],
      ["Interim protection", "Injunctions, attachment and protective orders."],
      ["Pre-litigation strategy", "Notice, negotiation and settlement support."],
      ["Drafting dispute clauses", "Arbitration, jurisdiction and governing law."]
    ],
    matters: [
      "A supplier with an unpaid invoice and a weak paper trail.",
      "A company facing a premature termination claim.",
      "An award holder trying to enforce in India.",
      "Two shareholders whose agreement says nothing about deadlock."
    ],
    related: ["corporate-ma", "insolvency-finance"],
    briefing: ["/briefings.html#arbitration-clause", "The arbitration clause you sign without reading"]
  },
  {
    slug: "criminal-defence",
    no: "03",
    title: "Criminal Defence &amp; White-Collar",
    plainTitle: "Criminal Defence & White-Collar",
    group: "Disputes",
    partner: "Kabir Sethi",
    partnerRole: "Partner",
    office: "New Delhi",
    lede: "Bail, trial defence and regulatory inquiries, with the file kept close.",
    overview: [
      "We act for individuals and companies from the first information report through bail, trial and appeal, and in parallel proceedings before financial regulators. We also advise people who have received a notice rather than a summons: that is often the moment where the outcome is set.",
      "Criminal work rewards preparation. We read the complaint, the statements and the documents before we speak, and we keep privilege and confidentiality at the centre of the file."
    ],
    services: [
      ["Bail", "Anticipatory and regular applications, and cancellation matters."],
      ["Trial defence", "Complaints, charges, cross-examination and final arguments."],
      ["Quashing and revisions", "Applications to end a proceeding or correct an order."],
      ["White-collar and financial inquiries", "ED, SFIO, SEBI, CBI and police notices."],
      ["Internal investigations", "For boards and employers facing an allegation."],
      ["Appeals", "To sessions courts and High Courts."]
    ],
    matters: [
      "A director who receives a regulator’s summons.",
      "A family facing a complaint over a business dispute.",
      "An employee accused of data theft or fraud.",
      "A company needing an internal inquiry it can defend."
    ],
    related: ["cyber-data", "labour-employment"],
    briefing: ["/briefings.html#cyber-complaint", "A first response to a cyber complaint"]
  },
  {
    slug: "cyber-data",
    no: "04",
    title: "Cyber Crime &amp; Data Protection",
    plainTitle: "Cyber Crime & Data Protection",
    group: "Regulatory",
    partner: "Dev Mehta",
    partnerRole: "Counsel",
    office: "Bengaluru",
    lede: "Digital evidence, platform and impersonation complaints, privacy programmes and technology contracts.",
    overview: [
      "We handle the legal side of things that happen online: fraud, impersonation, hacking, defamation, image abuse, and the disputes between users, platforms and companies. We also build the documents that keep a business out of trouble: privacy notices, retention rules, security terms and incident playbooks.",
      "Digital matters move fast and leave traces. The first hours decide how much proof survives, so we work from a preserved record, not a cleaned-up one."
    ],
    services: [
      ["Cyber complaints and FIRs", "Portal filings, cyber cell representations and court process."],
      ["Platform and impersonation disputes", "Takedowns, account recovery and reputational harm."],
      ["Data protection advisory", "Notices, consent, retention, transfer and vendor terms."],
      ["Incident response", "Breach assessment, notification and regulator contact."],
      ["Technology contracts", "SaaS, outsourcing, licensing, NDAs and data terms."],
      ["Online defamation and image abuse", "Urgent removal and, where needed, litigation."]
    ],
    matters: [
      "A founder whose likeness is used to sell a fake product.",
      "A company facing a data leak and a regulator’s questions.",
      "A person whose images were shared without consent.",
      "A startup signing its first enterprise software contract."
    ],
    related: ["criminal-defence", "trademarks-ip"],
    briefing: ["/briefings.html#cyber-complaint", "A first response to a cyber complaint"]
  },
  {
    slug: "family-matrimonial",
    no: "05",
    title: "Family &amp; Matrimonial",
    plainTitle: "Family & Matrimonial",
    group: "Disputes",
    partner: "Arjun Bhatt",
    partnerRole: "Founding Partner",
    office: "New Delhi",
    lede: "Separation, maintenance, custody and succession, with discretion as the first instruction.",
    overview: [
      "We act in matrimonial disputes, maintenance and custody, domestic violence proceedings, and the succession questions that follow a family change. Where a settlement is possible, we build it in writing; where it is not, we litigate with the same discretion.",
      "Family matters are read by people, not only by judges. We write for the record but keep the tone that a client’s children, parents or business partners might one day read the file."
    ],
    services: [
      ["Divorce and separation", "Mutual consent and contested matters, including foreign decrees."],
      ["Maintenance and alimony", "Interim and final, for either side."],
      ["Custody and guardianship", "Arrangements, visitation and schooling questions."],
      ["Domestic violence proceedings", "Protection, residence and interim orders."],
      ["Succession and wills", "Probate, letters of administration and partition."],
      ["Mediation and settlement", "Structured negotiation and enforceable terms."]
    ],
    matters: [
      "A couple separating with a business and property to divide.",
      "A parent seeking custody across two cities.",
      "A family disputing a will with two versions.",
      "An NRI marriage with a foreign decree to recognise."
    ],
    related: ["arbitration", "real-estate"],
    briefing: ["/briefings.html#cheque-bounce", "When a cheque bounces"]
  },
  {
    slug: "gst-tax",
    no: "06",
    title: "GST &amp; Indirect Tax",
    plainTitle: "GST & Indirect Tax",
    group: "Regulatory",
    partner: "Nandita Rao",
    partnerRole: "Partner",
    office: "New Delhi",
    lede: "Registrations, returns, notices, refunds, audits and appeals.",
    overview: [
      "We handle indirect tax from the routine to the contested: getting a business registered and filing correctly, answering notices, claiming refunds, and arguing appeals before the appellate authorities and tribunals. We also review contracts and pricing for how GST actually lands.",
      "The tax is only half the question. The other half is the record: what was filed, when, and whether it matches the invoices. We start there."
    ],
    services: [
      ["Registration and returns", "Including corrections and mismatches."],
      ["Notices and show-cause responses", "Scrutiny, demand and registration queries."],
      ["Refunds", "Exports, inverted duty and excess balance."],
      ["Audits and investigations", "Departmental audits and summons."],
      ["Appeals and tribunal work", "Pre-deposit, stay and arguments."],
      ["Transaction structuring", "GST clauses, pricing and place of supply."]
    ],
    matters: [
      "A manufacturer with a refund stuck for months.",
      "A company facing a demand for a two-year-old period.",
      "A marketplace with sellers who file late or not at all.",
      "A services exporter whose contract has no tax clause."
    ],
    related: ["corporate-ma", "insolvency-finance"],
    briefing: ["/briefings.html#gst-notice", "Reading a GST notice before the deadline"]
  },
  {
    slug: "insolvency-finance",
    no: "07",
    title: "Insolvency, Banking &amp; Finance",
    plainTitle: "Insolvency, Banking & Finance",
    group: "Corporate",
    partner: "Meera Sanyal",
    partnerRole: "Managing Partner",
    office: "Mumbai",
    lede: "IBC proceedings, lender documentation, recovery actions and restructuring for banks and borrowers.",
    overview: [
      "We act for lenders, borrowers, resolution applicants and creditors inside and outside the Insolvency and Bankruptcy Code, and in the recovery proceedings that run alongside it. We also draft and negotiate the facility documents that become evidence when a loan is disputed.",
      "Insolvency is a race with a calendar: claims to file, committees to convene, approvals to obtain. We keep the client’s position filed and its commercial plan visible to the people deciding it."
    ],
    services: [
      ["IBC admissions", "Section 7, 9 and 10 applications and defences."],
      ["Resolution and liquidation", "Committee participation, bids and plans."],
      ["Lender documentation", "Facility agreements, security and inter-creditor terms."],
      ["Recovery", "Debt recovery tribunals, SARFAESI and civil suits."],
      ["Restructuring", "One-time settlements and business revival."],
      ["Guarantor and director liability", "Including parallel proceedings."]
    ],
    matters: [
      "A bank with a defaulting borrower and weak security.",
      "An operational creditor owed a large unpaid invoice.",
      "A resolution applicant bidding for a distressed asset.",
      "A promoter facing personal guarantee claims."
    ],
    related: ["arbitration", "corporate-ma"],
    briefing: ["/briefings.html#cheque-bounce", "When a cheque bounces"]
  },
  {
    slug: "labour-employment",
    no: "08",
    title: "Labour &amp; Employment",
    plainTitle: "Labour & Employment",
    group: "Regulatory",
    partner: "Rhea Kapoor",
    partnerRole: "Partner",
    office: "New Delhi",
    lede: "Employment contracts, HR policies, internal inquiries and representation before labour tribunals.",
    overview: [
      "We act for employers and for senior executives: the documents that govern a working relationship, the inquiry that follows a complaint, and the litigation that sometimes follows the inquiry. We also handle the newer questions, from remote work terms to non-compete clauses that courts may not enforce.",
      "Employment disputes are personal and public at once. We advise with an eye on the record, the reputation and the rest of the workforce, not only the one case."
    ],
    services: [
      ["Employment contracts and exits", "Offer letters, severance and settlement agreements."],
      ["HR policies and handbooks", "POSH, leave, remote work, data and conduct."],
      ["Internal inquiries", "Drafting, procedure and fairness review."],
      ["Termination and retrenchment", "Restructuring and statutory requirements."],
      ["Tribunal and court representation", "Labour courts, industrial tribunals and High Courts."],
      ["Executive disputes", "Clawbacks, non-competes and confidential information."]
    ],
    matters: [
      "An employer needing a defensible inquiry after a complaint.",
      "A senior executive negotiating an exit package.",
      "A startup writing its first handbook.",
      "A company restructuring a unit with notice-pay issues."
    ],
    related: ["criminal-defence", "corporate-ma"],
    briefing: ["/briefings.html#posh", "What POSH compliance actually requires"]
  },
  {
    slug: "real-estate",
    no: "09",
    title: "Real Estate &amp; Urban Development",
    plainTitle: "Real Estate & Urban Development",
    group: "Corporate",
    partner: "Meera Sanyal",
    partnerRole: "Managing Partner",
    office: "New Delhi",
    lede: "Title and due diligence, leases, development agreements and property disputes.",
    overview: [
      "We act for buyers, sellers, developers, landlords and lenders on property transactions: diligence on title, joint development agreements, construction contracts, commercial leases and the disputes that arise when a project is late or a title is questioned.",
      "Property is paper. A clean opinion starts with the chain of title, the approvals, the encumbrances and what the registry actually says, not what the brochure says."
    ],
    services: [
      ["Title and due diligence", "Search, chain of title and approvals."],
      ["Acquisitions and joint development", "Term sheets, agreements and closing."],
      ["Leases and licences", "Commercial, retail and industrial."],
      ["Construction and EPC contracts", "Delay, variation and payment terms."],
      ["Litigation", "Possession, eviction, partition and consumer claims."],
      ["RERA advisory", "Registration, disclosures and complaints."]
    ],
    matters: [
      "A buyer before paying the balance on an apartment.",
      "A landlord with a tenant who will not leave.",
      "A developer facing a delayed-possession complaint.",
      "A family partitioning inherited property."
    ],
    related: ["corporate-ma", "family-matrimonial"],
    briefing: ["/briefings.html#trademark-classes", "Trademark classes, in plain words"]
  },
  {
    slug: "trademarks-ip",
    no: "10",
    title: "Trademarks, Copyright &amp; IP",
    plainTitle: "Trademarks, Copyright & IP",
    group: "Corporate",
    partner: "Dev Mehta",
    partnerRole: "Counsel",
    office: "Bengaluru",
    lede: "Searches, filings, objections, licensing and infringement actions for brands and creators.",
    overview: [
      "We build and defend intellectual property portfolios: trademarks, copyright, designs, and the contracts that move them between owners, licensors and collaborators. We also run the enforcement side: notice letters, takedowns, opposition proceedings and court actions.",
      "A brand is a promise repeated. The legal work is to make sure the promise has a clean name behind it, and a record for when someone else uses it."
    ],
    services: [
      ["Searches and filings", "Trademark, copyright and design applications."],
      ["Objections and oppositions", "Registry proceedings and evidence."],
      ["Enforcement", "Cease-and-desist notices, takedowns and infringement suits."],
      ["Licensing and assignments", "Brand, content and technology licences."],
      ["Brand strategy", "Class selection, portfolios and watch services."],
      ["Content and creator work", "Rights, releases and platform disputes."]
    ],
    matters: [
      "A founder before launching a product name.",
      "A brand whose mark is being copied online.",
      "A studio licensing its content to a platform.",
      "An artist whose work is used without permission."
    ],
    related: ["cyber-data", "corporate-ma"],
    briefing: ["/briefings.html#trademark-classes", "Trademark classes, in plain words"]
  }
];

const SITE = "https://manavchambers.in";
const OG_IMAGE = `${SITE}/assets/img/og-cover.jpg`;

const firmSchema = {
  "@type": "LegalService",
  "@id": `${SITE}/#firm`,
  name: "Manav Chambers",
  alternateName: "Manav Chambers, Advocates & Solicitors",
  url: `${SITE}/`,
  telephone: "+91 11 4000 2009",
  email: "counsel@manavchambers.in",
  foundingDate: "2009",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4th Floor, Manav House, 12 Barakhamba Road",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110001",
    addressCountry: "IN"
  },
  areaServed: { "@type": "Country", name: "India" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "18:00"
    }
  ],
  knowsAbout: [
    "Corporate law", "Mergers and acquisitions", "Arbitration", "Commercial disputes",
    "Criminal defence", "Data protection", "Family law", "GST and indirect tax",
    "Insolvency", "Banking and finance", "Labour law", "Real estate", "Intellectual property"
  ]
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: "Manav Chambers",
  publisher: { "@id": `${SITE}/#firm` },
  inLanguage: "en-IN"
};

const pageSchema = (title, description, canonical, crumb) =>
  JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        firmSchema,
        websiteSchema,
        {
          "@type": "WebPage",
          "@id": `${SITE}${canonical}#webpage`,
          url: `${SITE}${canonical}`,
          name: title,
          description,
          isPartOf: { "@id": `${SITE}/#website` },
          about: { "@id": `${SITE}/#firm` },
          inLanguage: "en-IN",
          breadcrumb: { "@id": `${SITE}${canonical}#breadcrumb` }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${SITE}${canonical}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Practice areas", item: `${SITE}/practice.html` },
            { "@type": "ListItem", position: 3, name: crumb }
          ]
        }
      ]
    },
    null,
    2
  );

const header = (title, description, canonical) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | Manav Chambers</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${canonical}">
  <meta property="og:title" content="${esc(title)} | Manav Chambers">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${SITE}${canonical}">
  <meta property="og:site_name" content="Manav Chambers">
  <meta property="og:locale" content="en_IN">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Manav Chambers, advocates and solicitors, New Delhi">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)} | Manav Chambers">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${OG_IMAGE}">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&amp;family=Marcellus&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/main.css">
  <script type="application/ld+json">
${pageSchema(`${title} | Manav Chambers`, description, canonical, title)}
  </script>
</head>
<body>

  <div class="preloader" id="preloader" aria-hidden="true">
    <div class="preloader__inner">
      <svg class="preloader__scales" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true">
        <g class="scales-post">
          <path d="M48 22v54" />
          <path d="M36 78h24" />
          <path d="M42 84h12" />
          <circle cx="48" cy="18" r="3" />
        </g>
        <g class="scales-beam">
          <path d="M16 30h64" />
          <path d="M16 30v6" />
          <path d="M80 30v6" />
          <path d="M8 36q8 12 16 0" />
          <path d="M72 36q8 12 16 0" />
          <circle cx="48" cy="30" r="2.4" />
        </g>
      </svg>
      <p class="preloader__label">Preparing the brief</p>
      <span class="preloader__rule" aria-hidden="true"></span>
    </div>
  </div>

  <a class="skip-link" href="#main">Skip to content</a>

  <div data-include="/partials/nav.html"></div>

  <main id="main">`;

const footer = `
  <div data-include="/partials/footer.html"></div>

  <script src="/assets/js/main.js" defer></script>
</body>
</html>
`;

const bySlug = Object.fromEntries(practices.map((p) => [p.slug, p]));
const esc = (s) => s.replace(/&/g, "&amp;");

const serviceList = (items, start = 1) =>
  `<ol class="practice-list">
${items
  .map(
    ([title, desc], i) => `  <li>
    <span class="practice-list__no">${String(i + start).padStart(2, "0")}</span>
    <span class="practice-list__text"><strong>${title}</strong><span>${desc}</span></span>
  </li>`
  )
  .join("\n")}
</ol>`;

const matterList = (items) => `<ul class="practice-list">
${items
  .map(
    (text, i) => `  <li>
    <span class="practice-list__no">${String(i + 1).padStart(2, "0")}</span>
    <span class="practice-list__text"><span>${text}</span></span>
  </li>`
  )
  .join("\n")}
</ul>`;

const steps = `<ol class="practice-list">
  <li>
    <span class="practice-list__no">01</span>
    <span class="practice-list__text"><strong>Conversation and conflict check</strong><span>What the matter is, who else is involved, and when it is next before a forum. If we are conflicted, we say so the same day.</span></span>
  </li>
  <li>
    <span class="practice-list__no">02</span>
    <span class="practice-list__text"><strong>Written assessment</strong><span>Scope, likely paths, fees and what we need from you, in one short note you read before you commit.</span></span>
  </li>
  <li>
    <span class="practice-list__no">03</span>
    <span class="practice-list__text"><strong>Engagement and plan</strong><span>Signed terms, one partner who owns the file, and a calendar of what happens next and who does it.</span></span>
  </li>
</ol>`;

const page = (p) => {
  const related = p.related
    .map((slug) => {
      const r = bySlug[slug];
      return `<li><a href="/practice/${r.slug}.html">${esc(r.title)}</a><span>Practice</span></li>`;
    })
    .join("\n                ");

  return `${header(p.plainTitle, `${p.lede} Manav Chambers, advocates & solicitors, New Delhi.`, `/practice/${p.slug}.html`)}

    <section class="practice-opener" aria-labelledby="page-title">
      <div class="shell">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/index.html">Home</a>
          <span class="crumbs__sep" aria-hidden="true">/</span>
          <a href="/practice.html">Practice</a>
          <span class="crumbs__sep" aria-hidden="true">/</span>
          <span aria-current="page">${esc(p.plainTitle)}</span>
        </nav>
        <p class="practice-opener__no" aria-hidden="true">§ ${p.no}</p>
        <h1 class="practice-opener__title" id="page-title">${esc(p.title)}</h1>
        <p class="practice-opener__lede">${p.lede}</p>
        <div class="practice-meta">
          <span>Group <strong>${p.group}</strong></span>
          <span>Partner <strong>${p.partner}</strong></span>
          <span>Office <strong>${p.office}</strong></span>
          <span><a class="text-link" href="/practice.html">All ten practices</a></span>
        </div>
      </div>
    </section>

    <section class="section section--tight" aria-label="Practice detail">
      <div class="shell practice-layout">
        <div>
          <div class="practice-section">
            <div class="practice-section__head">
              <span class="practice-section__no">§ 01</span>
              <h2>Overview</h2>
            </div>
            <div class="practice-section__body">
              <p>${p.overview[0]}</p>
              <p>${p.overview[1]}</p>
            </div>
          </div>

          <div class="practice-section">
            <div class="practice-section__head">
              <span class="practice-section__no">§ 02</span>
              <h2>What we do</h2>
            </div>
            <div class="practice-section__body">
              ${serviceList(p.services)}
            </div>
          </div>

          <div class="practice-section">
            <div class="practice-section__head">
              <span class="practice-section__no">§ 03</span>
              <h2>Matters we usually see</h2>
            </div>
            <div class="practice-section__body">
              <p>Scenarios, not client names: the facts differ, the shape recurs.</p>
              ${matterList(p.matters)}
            </div>
          </div>

          <div class="practice-section">
            <div class="practice-section__head">
              <span class="practice-section__no">§ 04</span>
              <h2>How a matter runs</h2>
            </div>
            <div class="practice-section__body">
              ${steps}
            </div>
          </div>

          <div class="practice-section">
            <div class="practice-section__head">
              <span class="practice-section__no">§ 05</span>
              <h2>Read next</h2>
            </div>
            <div class="practice-section__body">
              <p>Related practices:</p>
              <ul class="link-list">
                ${related}
                <li><a href="${p.briefing[0]}">${p.briefing[1]}</a><span>Briefing</span></li>
              </ul>
            </div>
          </div>
        </div>

        <aside class="practice-side" aria-label="Practice facts">
          <div class="practice-side__block">
            <h2>Lead partner</h2>
            <p><a href="/about.html#people">${p.partner}</a><br>${p.partnerRole}, ${p.group}</p>
          </div>
          <div class="practice-side__block">
            <h2>Office</h2>
            <p>${p.office}<br>Monday to Saturday, 10:00 to 18:00 IST</p>
          </div>
          <div class="practice-side__block">
            <h2>Start a matter</h2>
            <p>Write with the facts and the names of the other parties. We confirm conflicts and reply within one working day.</p>
            <a class="btn btn--primary" href="/contact.html">Request a consultation</a>
          </div>
          <div class="practice-side__block">
            <h2>Note</h2>
            <p>This page is general information about the practice, not legal advice on any matter.</p>
          </div>
        </aside>
      </div>
    </section>
${footer}`;
};

mkdirSync(join(root, "practice"), { recursive: true });

for (const p of practices) {
  const file = join(root, "practice", `${p.slug}.html`);
  writeFileSync(file, page(p), "utf8");
  console.log("wrote", file.replace(root + "/", ""));
}

console.log(`\n${practices.length} practice pages generated.`);
