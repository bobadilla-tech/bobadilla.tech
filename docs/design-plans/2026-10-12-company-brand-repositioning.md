# Design Plan: Company-First Brand Repositioning

**Status:** ready to implement — founder answers from 2026-10-12 are applied
(§8 lists what was decided and the few items still on defaults) · **Date:** 2026-10-12 · **Branch to create:**
`feat/company-brand-repositioning`

> **DO NOT COMMIT THIS FILE AS-IS.** This repository is public and this plan
> contains a candid claims audit and open questions about people. Leave it
> untracked while implementing (never `git add` it, and do not use
> `git add -A` / `git add .`). When all phases are done, do Phase 13 (trim this
> document), and only then may it be committed.
>
> **For the implementing session.** Execute this top-to-bottom with no further
> research. Every path, line reference, string, and translation is here. Line
> numbers refer to `main` at commit `986d830`. Where a human answer is pending,
> a **DEFAULT** is given and is safe to ship; do not stop to ask. Do not invent
> names, numbers, clients, or credentials beyond what is written here.

---

## 1. Goal

Move the site from _"Eliaz Bobadilla's personal software agency"_ to:

> **"An independent software engineering company with its own engineers,
> technical practices, client work, and a growing portfolio of its own
> products."**

Constraints from the brief:

- No renaming, no domain change — but stop depending on the founder's surname
  so a future rename is cheap.
- No invented employees, clients, metrics, credentials, or org structure.
- Don't overstate size. Small, ambitious, engineering-led — say so.
- Keep routes working. Keep en / es / pt consistent.
- No visual redesign. Information architecture and copy first.

### Non-goals

- Rewriting the 8 rich service pages or the ~30 industry service pages (§9).
- Restructuring the service taxonomy.
- Localizing metadata for routes other than the five in Phase 1h (§9).
- Fixing sitemap locale prefixes / hreflang (pre-existing, §9).

---

## 2. Audit findings

### 2.1 Founder-centric positioning problems (ranked)

| #   | Problem                                                                                                                                                                                                                      | Where                                                                                                 |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| F1  | `/founder` is a first-class nav + footer item, written in first person ("How **I** approach building software", "What to expect working with **me**"). The company's engineering philosophy = one person.                    | `FounderPage` messages; `Navbar.tsx:65`; `Footer.tsx:89`                                              |
| F2  | Team page: founder is "On every project. Sets technical direction and does the work."                                                                                                                                        | `TeamPage.core.members[0]`                                                                            |
| F3  | Team page shows three anonymous role cards with photos. Photo index 1 is `alexandra.png` under "Senior Full-Stack Engineer", while the Contact block calls "Ale" the Chief Revenue Officer (feminine in es/pt). See Q1.      | `TeamPage.tsx:9-13`                                                                                   |
| F4  | Book-a-call CTAs use constants named after people (`CAL_LINKS.ale` ×13, `CAL_LINKS.eliaz` ×8); both are the founder's personal handle `cal.com/ultirequiem/15min` (now replaced by Alexandra's link everywhere).                                                        | `constants.ts:1-4`; 21 call sites                                                                     |
| F5  | Contact block: "Schedule with Ale", "Enterprise & Fractional CTO" (→ founder's calendar). The button ties the fractional-CTO offer to the founder personally; it is now a company service on `/hire` instead.                                    | `Contact` namespace; `ContactForm.tsx:369-407`                                                        |
| F6  | The founder's personal mailbox is published as a company contact point (footer on every page, contact block, book-confirmed, system-audit CTA, Organization schema).                                                                   | `Footer.tsx:109-118`; `book/confirmed/page.tsx:74-77`; `SystemAuditPage.tsx:184`; `seo.ts:254`        |
| F7  | Site-wide Twitter card `creator`/`site` and Organization `sameAs` use the founder's personal handle `@UltiRequiem`.                                                                                                          | `seo.ts:9,112-113,250`; `constants.ts:16`                                                             |
| F8  | The engineering principles that should be company culture exist only on the founder page.                                                                                                                                    | `FounderPage.approach`                                                                                |
| F9  | The business model is invisible: own products appear only as "case studies"; no Products entry; hero/meta say "agency" and "MVP in days".                                                                                    | `Hero`; `layout.tsx:22-24`; `seo.ts:241-245`                                                          |
| F10 | es/pt label for `/hire` ("Trabaja Con Nosotros" / "Trabalhe Conosco") reads as a careers page.                                                                                                                               | `Navbar.hire` in es/pt                                                                                |

### 2.2 Claims audit

**REMOVE** = replaced by verifiable copy in this plan · **SOFTEN** = reworded
to an offering, not a guarantee · **FLAG** = left in place for a human decision
(Q3).

| Claim                                                                                         | Where                                                                                                   | Disposition                                    |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| "Top Latam Engineering Agency" (with a verified-check icon)                                   | `Hero.badge`, `layout.tsx:24`, `seo.ts:245`, service/industry meta descriptions                         | REMOVE                                         |
| "World-class digital products"                                                                | `Hero.line2`, `Hero.tsx:82` alt                                                                         | REMOVE                                         |
| "100+ Projects Delivered" · "24/7 Support" · "100% Client Satisfaction"                       | `StatsBar.stats[1-3]`, `ServicePage.benefits[2]`                                                        | REMOVE                                         |
| "Others: No / Boba Tech: Yes" comparison table                                                | `WhyBobatech`                                                                                           | REMOVE (section replaced)                      |
| "6 months support included"                                                                   | `WhyBobatech.rows[3]`, `HomeFAQ.faqs[3]`                                                                | SOFTEN                                         |
| "We guarantee our delivery commitments… overtime at no extra cost"                            | `HomeFAQ.faqs[1]`, `ServiceFAQ.defaults[1]`, `service-pages.{en,es,pt}.ts:40`                           | SOFTEN                                         |
| "MVP in as little as 3–14 days" · "MVPs in 2–4 weeks, full products in 6–12 weeks"            | `HomeFAQ.faqs[0]`, `ServiceFAQ.defaults[0]`, `service-pages.{en,es,pt}.ts:36`                           | SOFTEN                                         |
| "we've worked with early-stage startups through to enterprise teams"                          | `ServiceFAQ.defaults[2]`, `service-pages.{en,es,pt}.ts:44`                                              | SOFTEN                                         |
| "HIPAA-compliant healthcare solutions" · "compliant… enterprise-grade security"               | `services.ts:115,239`                                                                                   | SOFTEN                                         |
| "Compliance: … HIPAA / SOC2 context" + "5–8 collaborators"                                    | `TeamPage.extended`                                                                                     | REMOVE item + count (Q2)                       |
| "Deep Industry Expertise… Proven Track Record… exceeding expectations"                        | `IndustryPage.expertise1-3`, `IndustriesSection`                                                        | REMOVE                                         |
| "Quick response guaranteed"                                                                   | `Contact.bookCallAvailability`                                                                          | REMOVE                                         |
| "save 40-60%", "Cultural Alignment — strong work ethic…", "Same timezone"                     | `PricingPage.whyItems`, `PricingPage.pricingNote`                                                       | REMOVE                                         |
| "Three senior engineers on every project… No juniors learning on your budget" · "junior code" | `TeamPage`, `team/page.tsx:15`, `HirePage.why[0,3]`, `HirePage.steps[2]`, `HirePage.who[3]`             | REMOVE (headcount / anti-junior doesn't scale) |
| "complimentary discovery workshop… Limited availability — Apply today! / CHECK IF YOU QUALIFY" | `ServiceEstimateCTA`                                                                                    | REMOVE (fabricated scarcity)                   |
| "Need Enterprise APIs? Use our Requiem API…" (product name misspelled), "expert consultancy"  | `BlogPostPage`                                                                                          | REMOVE                                         |
| "Cutting-edge", "enterprise-grade", "expert … from top LATAM developers"                      | `services.ts:60,73,335`; `ServicesSection.cards`; `ServicePage.overviewBody1`; meta templates           | REMOVE                                         |
| MVP page: "2x faster launch", "0% uncertainty", "40% less waste", "2–4 week sprint delivery"  | `service-pages.{en,es,pt}.ts` (mvp-development)                                                         | FLAG                                           |
| "days or weeks, not months"                                                                   | `ServicesSection.cards.mvpDev`, `services.ts:99`, `HirePage.services[0]`                                | FLAG                                           |
| "AA-compliant frontends", "90% code sharing with native performance", "Enterprise security"   | `service-pages.en.ts:451,599,148` (+ es/pt)                                                             | FLAG                                           |
| Industry sub-service blurbs ("Expert guidance", "ensure… compliance", "experienced ML engineers") | `services.ts:125,132,159,261,268,341`                                                               | FLAG                                           |
| "Most clients who start small come back", "fixed quote within 24 hours"                       | `StartSmallPage`                                                                                        | FLAG                                           |
| "Rush (1-2 weeks)… extended team hours" and "Standard (3-4 weeks)" offered for any project type | `PricingPage.steps.4.options`                                                                           | FLAG                                           |
| System Audit priced $600–$1,000 on `/start-small` but $1,000–$2,000 on `/hire` and `/system-audit` | `StartSmallPage.projects.items[2]`, `HirePage.audit`                                               | FLAG                                           |

Evidence used for replacement copy (checked 2026-10-12):

- Three own SaaS products live (confirmed by the company): `requiemsapi.com`,
  `compilestrength.com`, `biasmarket.com` (all 200). BiasMarket's description
  is taken from its own site and repo.
- GitHub org `github.com/bobadilla-tech`: 32 public repositories, of which
  about 26 are substantive (excluding a fork, three empty repos, `.github`, a
  personal site) → the site says "20+". Org location "Peru".
- This repo is public; CI (`.github/workflows/ci.yml`) runs tests on push to
  `main` and on pull requests; `docs/core/architecture.md` is public.
- Starter projects from $400 (published on `/hire` and `/start-small`).
- Peru is UTC−5 all year.
- Origin story ("grew out of its founder taking on engineering work and
  assembling a team of trusted developers") — stated by the company in the
  brief for this work.
- Service lines and "products designed, built, and operated by our engineering
  organization" — stated by the company in the brief.

### 2.3 Bugs found during the audit (each fixed by this plan)

| #   | Bug                                                                                                                                                                                                                                      | Fixed in  |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| B1  | **Default OG image 404s in production.** `og-default.png`, `og-home.png`, `og-services.png`, `og-service-*.png`, `og-industry-*.png`, `logo.svg` are referenced but not in `public/`. Every page except blog/help has a broken social preview. | Phase 9   |
| B2  | `https://requiems.xyz` returns **404**. Navbar "APIs" + "Tools" and the `/tools` redirect are dead. The product is at `https://requiemsapi.com` (`/en/tools`, `/en/apis` both 200).                                                      | Phase 1   |
| B3  | Footer "Dedicated Team" → `/services/dedicated-team-development` is a 404.                                                                                                                                                               | Phase 1   |
| B4  | Footer "Projects" → `/#projects`, an anchor on the Industries section.                                                                                                                                                                   | Phase 1   |
| B5  | Footer "Company" column labels are hard-coded English in all locales.                                                                                                                                                                    | Phase 1   |
| B6  | Organization schema `addressCountry: "LATAM"` is not a country code.                                                                                                                                                                     | Phase 1   |
| B7  | Desktop nav (5 links at `text-xl` + logo + CTA) overflows between 768 px and roughly 1050–1100 px (worse in es/pt).                                                                                                                      | Phase 2   |

### 2.4 Brand-name coupling (rebrand readiness)

The visible logo already reads **"boba tech"** — a surname-free mark exists.

| Layer                 | Where                                                                                                                                                                                                              | After this plan                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| Display name literals | `Footer.tsx:26`; messages (`Footer.copyright`, `IndustryPage.whyChooseHeading`, `HirePage.overline`, `FounderPage.intro`, `WhyBobatech.*`, `PolladaPage.about.body` in es); 9 route titles; 5 route descriptions; `constants.ts:35` | one constant (`BRAND.name`) + `{brand}` params     |
| Logo path/alt/DOM hook | `Navbar.tsx:93-94`; `NalaCausePage.tsx:73,84` selects `nav img[alt="Boba Tech"]`                                                                                                                                  | `BRAND.logo`, `BRAND.shortName`, `data-brand-logo` |
| Domain / URLs         | `seo.ts:6`, `sitemap.ts:9`, `layout.tsx:33`, `robots.txt`, OG scripts, email addresses, `email-notification.ts:39`, admin pages (`SignInForm.tsx:50,72`, `admin/(protected)/layout.tsx:26`), `wrangler.jsonc`      | `BRAND.url` in app code; the rest stays manual     |
| Personal handles      | `cal.com/ultirequiem`, `@UltiRequiem`                                                                                                                                                                              | function-named constants; Twitter handle removed   |
| Code identifiers      | component `WhyBobatech`, package name `boba-tech`                                                                                                                                                                  | component deleted; package name left               |

**Verdict:** a rename does not require restructuring. After this plan it is:
edit `src/shared/lib/brand.ts`, swap two logo PNGs, re-run the OG script, then
infra (domain, mailboxes, GitHub org, Sanity, GTM, Codecov, wrangler). New copy
is written **without grammatical articles on the brand name** in es/pt
("{brand} es…", "{brand} é…") so a name of either gender drops in. A test
(Phase 10) keeps brand literals out of `messages/`.

---

## 3. Messaging strategy

### 3.1 Positioning statement

> {brand} is a software engineering company from Peru. We build production
> systems for clients, and we design, build, and operate our own software
> products. Both are done by the same engineering team, to the same standards.

### 3.2 Two pillars (Home, Company, footer, meta)

1. **Engineering services** — full-stack product development · backend
   engineering and infrastructure · AI integration and automation · dedicated
   engineers · long-term development partnerships · fractional CTO.
2. **Our own products** — Requiems API · CompileStrength · BiasMarket ·
   open-source
   libraries and developer tools.

### 3.3 Voice rules

1. "We" = the team. Never "I". `/founder` is third person.
2. No superlatives ("top", "world-class", "leading", "cutting-edge",
   "enterprise-grade", "expert").
3. Every number must be checkable by a visitor; otherwise describe the practice.
4. Concrete nouns over abstractions: APIs, schemas, queues, deploys — not
   "solutions".
5. Don't define the company by headcount or by what it lacks ("3 engineers",
   "no juniors", "no account managers"). Define it by ownership.
6. Don't disparage unnamed competitors.
7. Honest about size: "small team" stays.
8. Statements about how the team works are phrased as what **we do**, not as
   absolute guarantees, and never claim "you only ever talk to engineers" — the
   CEO takes intro calls.

### 3.4 Founder rule

Eliaz is described as **co-founder and software engineer** (Alexandra Flores
is co-founder and CEO) — never "Lead
Engineer", "CTO", or as being on every project. New, deliberate appearances
are exactly four: the origin paragraph on `/company`, the slim `/founder`
page, `founder` in Organization JSON-LD, and a card on `/team` where he is
listed **second, after the CEO**. `/founder` is linked from
`/company` and from his team card only — not from the navbar or footer. Pre-existing
touchpoints that remain: the portfolio example on `/help/nala-2026` and blog
bylines in Sanity. No booking button routes through him any more.

---

## 4. Information architecture

### 4.1 Routes

| Route                | Before                          | After                                                                                   |
| -------------------- | ------------------------------- | --------------------------------------------------------------------------------------- |
| `/`                  | agency landing                  | repositioned copy; +"What we do"; stats → facts; comparison → principles                |
| `/company`           | —                               | **NEW** — what we are, two pillars, how we build, practices, origin, facts              |
| `/about`             | —                               | **NEW redirect** → `/company`                                                           |
| `/products`          | —                               | **NEW** — own products + open source                                                    |
| `/team`              | 3 anonymous roles, founder-led  | how we work together; named people (CEO first); engineering discipline cards            |
| `/founder`           | first-person philosophy page    | kept, slimmed to a third-person bio; removed from nav + footer                          |
| `/case-studies` (+2) | unchanged                       | subtitle says these are our own products                                                |
| everything else      | unchanged                       | copy touch-ups only                                                                     |

No route is removed.

### 4.2 Navbar

Desktop (from `xl`, 1280 px): **Services · Products · Company ▾ · Resources ▾
· Pricing** + gold "Book a Call". Below `xl`: hamburger.

- "Contact" leaves the desktop bar (the gold CTA is next to it; Contact stays
  in the mobile menu and footer).
- Company ▾: About `/company` · Team `/team` · Case Studies `/case-studies` ·
  Work With Us `/hire` · Start Small `/start-small`.
- Resources ▾: unchanged entries; URLs fixed (B2).
- Mobile menu: Services · Products · Company group · Resources group · Pricing
  · Contact · Book a Call.

### 4.3 Footer (keeps the 5-column grid)

| Col | Heading        | Links                                                                                                                                                       |
| --- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | brand + social | unchanged; name from `BRAND.name`                                                                                                                           |
| 2   | Services       | Our Services `/services` · Work With Us `/hire` · Start Small `/start-small` · System Audit `/system-audit` · Pricing `/pricing`                            |
| 3   | Company        | About `/company` · Team `/team` · Products `/products` · Case Studies `/case-studies` · Blog `/blog` · Open Source (GitHub, external) · Contact `/#contact` |
| 4   | Drop us a line | `CONTACT.email.main` (one mailbox)                                                                                                                         |
| 5   | Call us        | unchanged                                                                                                                                                   |

---

## 5. Implementation phases

One commit per phase — code only; **this plan file is never part of those
commits** (see the banner at the top and Phase 13). `npx tsc --noEmit` must pass at the end of every phase
(the phases are ordered so it does). Links to `/company` and `/products` 404
between Phases 1 and 5 — expected.

**Baseline on `main`:** `npx tsc --noEmit` → clean · `pnpm test` → 59 passing
in 3 files · `pnpm lint` → **already exits 1** (1 pre-existing error:
`RichServicePage.tsx:32` unused `showReasonsAbovePainPoints`; 5 warnings). Lint
must not get worse.

**Conventions:** tabs (`.prettierrc`); brand tokens only (the existing
`bg-white text-black` in `StatsBar`/`CTABand` stays); `font-heading` on
headings, `font-body` on text. Page shell:
`<div className="pt-32 pb-24"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">`.
Home section shell:
`<section className="relative py-24 overflow-hidden"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">`.
Inner-page sections: `<motion.section {...fadeUp} className="mb-20">` with
`fadeUp` from `@/shared/ui/animations`; section `h2`:
`font-heading text-2xl font-bold text-brand-primary mb-8`. Cards:
`bg-surface border border-border rounded-2xl p-6`; card `h3`:
`font-heading text-brand-primary font-semibold mb-2`; card `p`:
`font-body text-brand-primary/60 text-sm leading-relaxed`. Internal buttons
`<Button to="…">`, external `<Button href="…">` (new tab by default). Message
JSON is tab-indented; in this document long strings may be wrapped for
readability — **write each JSON value on one line**. Keep the three locale
files structurally identical.

---

### Phase 1 — Foundation: brand config, constants, SEO helpers, footer, metadata messages

**1a. Create `src/shared/lib/brand.ts`**

```ts
export const BRAND = {
	name: "Bobadilla Tech",
	shortName: "Boba Tech",
	domain: "bobadilla.tech",
	url: "https://bobadilla.tech",
	city: "Lima",
	country: "PE",
	foundingYear: "2025",
	logo: {
		light: "/assets/logo.png",
		dark: "/assets/logo-dark.png",
	},
	founder: {
		name: "Eliaz Bobadilla",
		url: "https://ultirequiem.xyz",
	},
	ceo: {
		name: "Alexandra Flores",
	},
} as const;
```

**1b. Replace `src/shared/lib/constants.ts`** (full new content)

```ts
export const CAL_LINKS = {
	intro: "https://cal.com/alexandra-flores/book-a-strategy-call",
	technical: "https://cal.com/alexandra-flores/book-a-strategy-call",
} as const;

export const CONTACT = {
	email: {
		main: "ale@bobadilla.tech",
	},
	phone: "+51 902 482 231",
} as const;

export const SOCIAL_LINKS = {
	github: "https://github.com/bobadilla-tech",
	linkedin: "https://linkedin.com/company/bobadilla-tech",
	instagram: "https://www.instagram.com/bobadilla.tech",
} as const;

export const EXTERNAL_LINKS = {
	apis: "https://requiemsapi.com",
	tools: "https://requiemsapi.com/en/tools",
	architectureDoc:
		"https://github.com/bobadilla-tech/bobadilla.tech/blob/main/docs/core/architecture.md",
	ciWorkflow:
		"https://github.com/bobadilla-tech/bobadilla.tech/actions/workflows/ci.yml",
} as const;

export const FOOTER_SERVICE_LINKS = [
	{ id: "ourServices", href: "/services" },
	{ id: "hire", href: "/hire" },
	{ id: "startSmall", href: "/start-small" },
	{ id: "systemAudit", href: "/system-audit" },
	{ id: "pricing", href: "/pricing" },
] as const;

export const FOOTER_COMPANY_LINKS = [
	{ id: "about", href: "/company" },
	{ id: "team", href: "/team" },
	{ id: "products", href: "/products" },
	{ id: "caseStudies", href: "/case-studies" },
	{ id: "blog", href: "/blog" },
	{ id: "openSource", href: SOCIAL_LINKS.github, external: true },
	{ id: "contact", href: "/#contact" },
] as const;
```

Removed on purpose: `SOCIAL_LINKS.twitter` (personal handle, Q7);
`COPYRIGHT_YEAR`, `COPYRIGHT_TEXT` (unused); `FOOTER_LINKS` (replaced — its
only consumer, `Footer.tsx`, is rewritten in 1f).

**1c. Mechanical renames**

`CAL_LINKS.ale` → `CAL_LINKS.intro`:

- `src/features/home/components/Hero.tsx:97`
- `src/features/home/components/FAQ.tsx:36`
- `src/features/leads/components/ContactForm.tsx:370`
- `src/features/pricing/components/PricingCalculator.tsx:158`
- `src/features/services/components/ServiceEstimateCTA.tsx:32`
- `src/features/services/components/RichServicePage.tsx:131`
- `src/features/services/components/ServiceHero.tsx:80`
- `src/features/services/pages/IndustryPage.tsx:134`
- `src/features/services/pages/ServicesPage.tsx:125`
- `src/features/services/pages/ServicePage.tsx:138`
- `src/shared/components/CTABand.tsx:27`
- `src/shared/components/Navbar.tsx:229,327`

`CAL_LINKS.eliaz` → `CAL_LINKS.technical`:

- `src/features/leads/components/ContactForm.tsx:377`
- `src/features/system-audit/pages/SystemAuditPage.tsx:180`
- `src/features/case-studies/pages/RequiemsApiPage.tsx:221`
- `src/features/case-studies/pages/CompileStrengthPage.tsx:170`
- `src/features/hire/pages/HirePage.tsx:33,193`
- `src/shared/ui/BookCallCTA.tsx:22`
- `src/features/help/pages/NalaCausePage.tsx:331`

`CONTACT.email.eliaz` → `CONTACT.email.main`:
`src/app/[locale]/book/confirmed/page.tsx:74,77`. (Ale is the company's main
contact — pre-call details now go to her.)

Hard-coded addresses → the single company mailbox:

- `ContactForm.tsx:394` (href) and `:398` (text) → `CONTACT.email.main`.
  **Delete** the second mailbox anchor, lines 401-407 (`<a
  href="mailto:eliaz@bobadilla.tech" …>` through its `</a>`). Add `CONTACT` to
  the constants import on line 9.
- `SystemAuditPage.tsx:184` →
  `` href={`mailto:${CONTACT.email.main}?subject=System Audit Inquiry`} ``;
  add `CONTACT` to the import on line 6. Also line 142 of the same file:
  `bring in other contractors` → `bring in other teams`.
- `src/features/leads/api/email-notification.ts:4` — leave (internal
  recipients). Line 39 `from:` →
  `` `${BRAND.name} <notifications@mail.bobadilla.tech>` `` (import `BRAND`
  from `~/shared/lib/brand`). This intentionally changes the sender display
  name from "Bobadilla.tech" to the brand name.
- `Navbar.tsx:71` — `href: "https://requiems.xyz/en/tools"` →
  `href: EXTERNAL_LINKS.tools`.

**1d. `src/shared/lib/seo.ts`**

- Line 1 → `import { BRAND } from "./brand";` and
  `import { CONTACT, SOCIAL_LINKS } from "./constants";`
- Lines 6-9 →

  ```ts
  export const BASE_URL = BRAND.url;
  export const SITE_NAME = BRAND.name;
  export const DEFAULT_AUTHOR = `${BRAND.name} Team`;
  ```

  Delete `TWITTER_HANDLE` and, in `buildBaseMetadata`, the two lines
  `creator: TWITTER_HANDLE,` and `site: TWITTER_HANDLE,` (112-113).

- `KEYWORD_SETS.core`: `"LATAM agency"` → `"software engineering company"`;
  `"engineering agency"` → `"software engineering Peru"`.
- Replace `generateOrganizationSchema` (236-258) with:

  ```ts
  export function generateOrganizationSchema() {
  	return {
  		"@context": "https://schema.org",
  		"@type": "Organization",
  		name: BRAND.name,
  		url: BASE_URL,
  		logo: `${BASE_URL}${BRAND.logo.light}`,
  		description:
  			"Software engineering company from Lima, Peru. Builds production systems for clients and builds and operates its own SaaS products.",
  		address: {
  			"@type": "PostalAddress",
  			addressLocality: BRAND.city,
  			addressCountry: BRAND.country,
  		},
  		foundingDate: BRAND.foundingYear,
  		founder: [
  			{ "@type": "Person", name: BRAND.ceo.name },
  			{
  				"@type": "Person",
  				name: BRAND.founder.name,
  				url: BRAND.founder.url,
  			},
  		],
  		sameAs: [
  			SOCIAL_LINKS.github,
  			SOCIAL_LINKS.linkedin,
  			SOCIAL_LINKS.instagram,
  		],
  		contactPoint: {
  			"@type": "ContactPoint",
  			contactType: "Sales",
  			email: CONTACT.email.main,
  			availableLanguage: ["English", "Spanish"],
  		},
  	};
  }
  ```

**1e. `src/app/sitemap.ts`** — delete the local `const BASE_URL` (line 9);
`import { BASE_URL } from "~/shared/lib/seo";`

**1f. `src/shared/components/Footer.tsx`**

- Imports: `CONTACT, SOCIAL_LINKS, FOOTER_SERVICE_LINKS, FOOTER_COMPANY_LINKS`
  from constants; `BRAND` from `~/shared/lib/brand`.
- Line 26 literal → `{BRAND.name}`.
- Lines 109 and 112: `CONTACT.email.eliaz` → `CONTACT.email.main`.
- Column 2: heading `t("services")`; map `FOOTER_SERVICE_LINKS` exactly like
  the current `FOOTER_LINKS.map` (label
  `` t(`links.${link.id}` as Parameters<typeof t>[0]) ``).
- Column 3: heading `t("company")`; map `FOOTER_COMPANY_LINKS`. Where
  `"external" in link && link.external`, render
  `<a href={link.href} target="_blank" rel="noopener noreferrer">` with the
  same classes; otherwise `<Link>`. Delete the hard-coded English array
  (lines 83-90).
- Column 4: a single `mailto:` link, `CONTACT.email.main` (delete the second
  anchor, lines 114-119).
- Copyright:
  `t("copyright", { year: new Date().getFullYear(), brand: BRAND.name })`.

**1g. Messages — `Footer`** (full replacement of the namespace)

en:

```json
"Footer": {
	"services": "Services",
	"company": "Company",
	"dropUsALine": "Drop us a line",
	"callUs": "Call us",
	"copyright": "© {year} {brand}. All rights reserved.",
	"links": {
		"ourServices": "Our Services",
		"hire": "Work With Us",
		"startSmall": "Start Small",
		"systemAudit": "System Audit",
		"pricing": "Pricing",
		"about": "About",
		"team": "Team",
		"products": "Products",
		"caseStudies": "Case Studies",
		"blog": "Blog",
		"openSource": "Open Source",
		"contact": "Contact"
	}
}
```

es:

```json
"Footer": {
	"services": "Servicios",
	"company": "Empresa",
	"dropUsALine": "Escríbenos",
	"callUs": "Llámanos",
	"copyright": "© {year} {brand}. Todos los derechos reservados.",
	"links": {
		"ourServices": "Nuestros Servicios",
		"hire": "Contrátanos",
		"startSmall": "Empieza Pequeño",
		"systemAudit": "Auditoría del Sistema",
		"pricing": "Precios",
		"about": "Nosotros",
		"team": "Equipo",
		"products": "Productos",
		"caseStudies": "Casos de Estudio",
		"blog": "Blog",
		"openSource": "Código Abierto",
		"contact": "Contacto"
	}
}
```

pt:

```json
"Footer": {
	"services": "Serviços",
	"company": "Empresa",
	"dropUsALine": "Fale conosco",
	"callUs": "Ligue para nós",
	"copyright": "© {year} {brand}. Todos os direitos reservados.",
	"links": {
		"ourServices": "Nossos Serviços",
		"hire": "Contrate-nos",
		"startSmall": "Comece Pequeno",
		"systemAudit": "Auditoria de Sistema",
		"pricing": "Preços",
		"about": "Sobre nós",
		"team": "Equipe",
		"products": "Produtos",
		"caseStudies": "Estudos de Caso",
		"blog": "Blog",
		"openSource": "Código Aberto",
		"contact": "Contato"
	}
}
```

**1h. Messages — new `Metadata` namespace** (used by route files from Phase 4
on; add it now)

en:

```json
"Metadata": {
	"home": {
		"title": "{brand} — Software Engineering Company",
		"description": "{brand} is a software engineering company from Peru. We build software for clients — full-stack products, backend infrastructure, and AI integrations — and we build and operate our own SaaS products."
	},
	"company": {
		"title": "Company",
		"description": "{brand} is a software engineering company from Peru: engineering services for clients and our own software products, built by the same team."
	},
	"products": {
		"title": "Products",
		"description": "Software we design, build, and operate ourselves: Requiems API, CompileStrength, BiasMarket, and open-source libraries and developer tools."
	},
	"team": {
		"title": "Team",
		"description": "The people behind {brand}, how the engineering team is organized, and how we work together."
	},
	"founder": {
		"title": "Eliaz Bobadilla — Co-founder",
		"description": "Eliaz Bobadilla is a software engineer and co-founder of {brand}, focused on backend architecture, AI systems, and infrastructure."
	}
}
```

es:

```json
"Metadata": {
	"home": {
		"title": "{brand} — Empresa de Ingeniería de Software",
		"description": "{brand} es una empresa de ingeniería de software de Perú. Construimos software para clientes — productos full-stack, infraestructura backend e integraciones de IA — y construimos y operamos nuestros propios productos SaaS."
	},
	"company": {
		"title": "Empresa",
		"description": "{brand} es una empresa de ingeniería de software de Perú: servicios de ingeniería para clientes y productos de software propios, hechos por el mismo equipo."
	},
	"products": {
		"title": "Productos",
		"description": "Software que diseñamos, construimos y operamos nosotros mismos: Requiems API, CompileStrength, BiasMarket y librerías de código abierto y herramientas para desarrolladores."
	},
	"team": {
		"title": "Equipo",
		"description": "Las personas detrás de {brand}, cómo está organizado el equipo de ingeniería y cómo trabajamos juntos."
	},
	"founder": {
		"title": "Eliaz Bobadilla — Cofundador",
		"description": "Eliaz Bobadilla es ingeniero de software y cofundador de {brand}, enfocado en arquitectura backend, sistemas de IA e infraestructura."
	}
}
```

pt:

```json
"Metadata": {
	"home": {
		"title": "{brand} — Empresa de Engenharia de Software",
		"description": "{brand} é uma empresa de engenharia de software do Peru. Construímos software para clientes — produtos full-stack, infraestrutura backend e integrações de IA — e construímos e operamos nossos próprios produtos SaaS."
	},
	"company": {
		"title": "Empresa",
		"description": "{brand} é uma empresa de engenharia de software do Peru: serviços de engenharia para clientes e produtos de software próprios, feitos pela mesma equipe."
	},
	"products": {
		"title": "Produtos",
		"description": "Software que nós mesmos projetamos, construímos e operamos: Requiems API, CompileStrength, BiasMarket e bibliotecas de código aberto e ferramentas para desenvolvedores."
	},
	"team": {
		"title": "Equipe",
		"description": "As pessoas por trás de {brand}, como a equipe de engenharia está organizada e como trabalhamos juntos."
	},
	"founder": {
		"title": "Eliaz Bobadilla — Cofundador",
		"description": "Eliaz Bobadilla é engenheiro de software e cofundador de {brand}, focado em arquitetura backend, sistemas de IA e infraestrutura."
	}
}
```

**Route metadata pattern** (referenced as "the Phase 1h pattern" below):

```tsx
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BRAND } from "~/shared/lib/brand";
import { generateSEOMetadata } from "~/shared/lib/seo";
import CompanyPage from "@/features/company/pages/CompanyPage";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "Metadata.company" });

	return generateSEOMetadata({
		title: t("title", { brand: BRAND.name }),
		description: t("description", { brand: BRAND.name }),
		keywordSets: ["core"],
		path: "/company",
		locale,
	});
}

export default CompanyPage;
```

Always pass `{ brand: BRAND.name }` to both calls (extra values are harmless).
For other routes change only the namespace suffix, `path`, and the page import.

**1i. Delete two unused namespaces from all three locale files:**
`PolladaPage` (no consumer in `src/`; its es text contains the brand literal)
and `PricingSection` (no consumer).

**1j. `next.config.js`** — replace the `redirects()` return value:

```js
return [
	{
		source: "/:locale/tools",
		destination: "https://requiemsapi.com/en/tools",
		permanent: true,
	},
	{
		source: "/:locale(en|es|pt)/about",
		destination: "/:locale/company",
		permanent: true,
	},
];
```

---

### Phase 2 — Navbar

**2a. `Navbar.tsx`**

1. Replace `companyLinks` (lines 60-66):

   ```ts
   const companyLinks = [
   	{ label: t("about"), href: "/company" },
   	{ label: t("team"), href: "/team" },
   	{ label: t("caseStudies"), href: "/case-studies" },
   	{ label: t("hire"), href: "/hire" },
   	{ label: t("startSmall"), href: "/start-small" },
   ];
   ```

2. Desktop bar: insert a Products link right after the Services `<Link>`
   (which ends on line 109), same classes:
   `<Link href="/products" className="…same as Services…">{t("products")}</Link>`.
3. Desktop bar: delete the Contact `<Link href="/#contact">…</Link>` block,
   **lines 219-224** (line 225 is the container's closing `</div>` — keep it).
4. Mobile menu: insert a Products link right after the Services mobile link
   (which ends on line 264), same classes and `onClick`. Keep mobile Contact.
5. Breakpoint (B7): `md` → `xl` in exactly five places — `hidden md:flex`
   (lines 103, 228) → `hidden xl:flex`; `md:hidden` (lines 235, 252, 256) →
   `xl:hidden`.
6. Logo `<Image>` (lines 92-99): `src={BRAND.logo.light}`,
   `alt={BRAND.shortName}`, add attribute `data-brand-logo`. Import `BRAND`
   from `~/shared/lib/brand`.

**2b. `src/features/help/pages/NalaCausePage.tsx`** — lines 73 and 84:
selector `'nav img[alt="Boba Tech"]'` → `"nav img[data-brand-logo]"`. Line 75:
`BRAND.logo.dark`; line 86: `BRAND.logo.light`. Import `BRAND`.

**2c. Messages — `Navbar`**

| key        | en         | es            | pt             |
| ---------- | ---------- | ------------- | -------------- |
| `products` | `Products` | `Productos`   | `Produtos`     |
| `about`    | `About`    | `Nosotros`    | `Sobre nós`    |
| `company`  | unchanged  | `Empresa`     | unchanged      |
| `hire`     | unchanged  | `Contrátanos` | `Contrate-nos` |
| `founder`  | delete     | delete        | delete         |

---

### Phase 3 — Homepage

`src/app/[locale]/page.tsx` section order:

```tsx
<Hero />
<WhatWeDo />
<Services />
<StatsBar />
<EngineeringPrinciples />
<Industries />
<FAQ />
<CTABand />
<ContactForm />
```

Update its import (line 3) and `src/features/home/index.ts` (remove
`WhyBobatech`; add `WhatWeDo`, `EngineeringPrinciples`).

**3a. `Hero.tsx`**

- Line 5 → `import { Code } from "lucide-react";`; line 30 →
  `<Code className="size-5 shrink-0" />`. Add `text-center` to the badge
  `<span>` (line 31).
- Globe `<Image>` (line 82): `alt=""`.
- Final `motion.div` (lines 91-100): className →
  `relative z-10 pb-16 px-4 flex flex-col items-center gap-8 text-center`, and
  before the `<Button>`:

  ```tsx
  <p className="font-body text-lg sm:text-xl text-brand-primary/70 max-w-2xl leading-relaxed">
  	{t("subtitle")}
  </p>
  ```

- Headline limits (rows are `whitespace-nowrap` with fixed `clamp()` sizes):
  line1 ≤ 14 chars, line2 ≤ 12, line3 ≤ 17. The copy below fits.

Messages — `Hero` (full replacement):

| key        | en                                                                                     | es                                                                                                   | pt                                                                                                   |
| ---------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `badge`    | `Software engineering · Lima, Peru`                                                    | `Ingeniería de software · Lima, Perú`                                                                | `Engenharia de software · Lima, Peru`                                                                |
| `line1`    | `WE BUILD`                                                                             | `CONSTRUIMOS`                                                                                        | `CONSTRUÍMOS`                                                                                        |
| `line2`    | `SOFTWARE`                                                                             | `SOFTWARE`                                                                                           | `SOFTWARE`                                                                                           |
| `line3`    | `AND WE RUN IT`                                                                        | `Y LO OPERAMOS`                                                                                      | `E OPERAMOS`                                                                                         |
| `subtitle` | `An engineering company that builds software for clients and runs its own products.`   | `Una empresa de ingeniería que construye software para clientes y opera sus propios productos.`      | `Uma empresa de engenharia que constrói software para clientes e opera produtos próprios.`      |
| `button`   | unchanged                                                                              | unchanged                                                                                            | unchanged                                                                                            |

**3b. New `src/features/home/components/WhatWeDo.tsx`** (`"use client"`)

Imports: `useTranslations`, `Check` (lucide-react), `SectionHeader`, `Button`.
Home section shell with `id="what-we-do"`. Centered header wrapper
`<div className="mb-16 flex flex-col items-center">` containing
`<SectionHeader overline={t("overline")} heading={<>{t("heading")} <span className="text-brand-gold">{t("headingGold")}</span></>} subtitle={t("subtitle")} />`.
Then `grid grid-cols-1 md:grid-cols-2 gap-6` with two cards. Card:
`bg-surface border border-border rounded-2xl p-8 flex flex-col gap-5`; `h3`
`font-heading text-2xl font-bold text-brand-primary`; body `p`
`font-body text-brand-primary/60 leading-relaxed`; `ul` `flex flex-col gap-3`,
each `li` `flex items-start gap-3` with
`<Check className="size-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />`
and `<span className="font-body text-brand-primary/70">`; then
`<Button variant="outline" size="sm" className="w-fit mt-auto">`. Services card
`to="/services"`; products card `to="/products"`. Each card reads `h3`
`t("<card>.title")`, `p` `t("<card>.body")`, items
`t.raw("<card>.items") as string[]` (`key={item}`), button `t("<card>.cta")`,
where `<card>` is `services`, then `products`.

Messages — new namespace `WhatWeDo`:

en:

```json
"WhatWeDo": {
	"overline": "WHAT WE DO",
	"heading": "One engineering team,",
	"headingGold": "two lines of work.",
	"subtitle": "We build software for clients and we build and operate our own products. What we learn running software in production goes into the work we do for you.",
	"services": {
		"title": "Engineering services",
		"body": "We design, build, and maintain software for other companies — as a project team or as engineers dedicated to yours.",
		"items": [
			"Full-stack product development",
			"Backend engineering and infrastructure",
			"AI integration and automation",
			"Dedicated engineers",
			"Long-term development partnerships",
			"Fractional CTO"
		],
		"cta": "See services"
	},
	"products": {
		"title": "Our own products",
		"body": "We design, build, and operate software under our own name, so we live with the consequences of our own engineering decisions.",
		"items": [
			"Requiems API — one API key for email validation, location, finance, and utility APIs",
			"CompileStrength — an AI-powered fitness SaaS",
			"BiasMarket — a store builder for K-pop merch sellers",
			"Open-source libraries and developer tools"
		],
		"cta": "See products"
	}
}
```

es:

```json
"WhatWeDo": {
	"overline": "QUÉ HACEMOS",
	"heading": "Un equipo de ingeniería,",
	"headingGold": "dos líneas de trabajo.",
	"subtitle": "Construimos software para clientes y construimos y operamos nuestros propios productos. Lo que aprendemos operando software en producción se aplica al trabajo que hacemos para ti.",
	"services": {
		"title": "Servicios de ingeniería",
		"body": "Diseñamos, construimos y mantenemos software para otras empresas — como equipo de proyecto o con ingenieros dedicados a tu equipo.",
		"items": [
			"Desarrollo de producto full-stack",
			"Ingeniería backend e infraestructura",
			"Integración de IA y automatización",
			"Ingenieros dedicados",
			"Alianzas de desarrollo a largo plazo",
			"CTO fraccional"
		],
		"cta": "Ver servicios"
	},
	"products": {
		"title": "Nuestros propios productos",
		"body": "Diseñamos, construimos y operamos software bajo nuestro propio nombre, así que convivimos con las consecuencias de nuestras propias decisiones de ingeniería.",
		"items": [
			"Requiems API — una sola clave para APIs de validación de email, ubicación, finanzas y utilidades",
			"CompileStrength — un SaaS de fitness con IA",
			"BiasMarket — un creador de tiendas para vendedoras de merch K-pop",
			"Librerías de código abierto y herramientas para desarrolladores"
		],
		"cta": "Ver productos"
	}
}
```

pt:

```json
"WhatWeDo": {
	"overline": "O QUE FAZEMOS",
	"heading": "Uma equipe de engenharia,",
	"headingGold": "duas linhas de trabalho.",
	"subtitle": "Construímos software para clientes e construímos e operamos nossos próprios produtos. O que aprendemos operando software em produção entra no trabalho que fazemos para você.",
	"services": {
		"title": "Serviços de engenharia",
		"body": "Projetamos, construímos e mantemos software para outras empresas — como equipe de projeto ou com engenheiros dedicados ao seu time.",
		"items": [
			"Desenvolvimento de produto full-stack",
			"Engenharia backend e infraestrutura",
			"Integração de IA e automação",
			"Engenheiros dedicados",
			"Parcerias de desenvolvimento de longo prazo",
			"CTO fracionado"
		],
		"cta": "Ver serviços"
	},
	"products": {
		"title": "Nossos próprios produtos",
		"body": "Projetamos, construímos e operamos software sob nosso próprio nome, então convivemos com as consequências das nossas próprias decisões de engenharia.",
		"items": [
			"Requiems API — uma única chave para APIs de validação de e-mail, localização, finanças e utilidades",
			"CompileStrength — um SaaS de fitness com IA",
			"BiasMarket — um criador de lojas para vendedoras de merch K-pop",
			"Bibliotecas de código aberto e ferramentas para desenvolvedores"
		],
		"cta": "Ver produtos"
	}
}
```

**3c. `StatsBar.tsx`**

- Line 4 → `import { Package, GitBranch, Clock, Receipt } from "lucide-react";`
- Icons array (lines 7-12) → `Package`, `GitBranch`, `Clock`, `Receipt` (keep
  `size={56} strokeWidth={1.5}`, give each a `key`).
- Card padding `p-8` → `p-6 sm:p-8` (line 53).
- Grid (line 44): `md:grid-cols-4` → `lg:grid-cols-4` (two columns up to
  1023 px, so `UTC−5` fits inside the card).

Messages — `StatsBar` (full replacement):

en:

```json
"StatsBar": {
	"heading1": "A FEW THINGS",
	"heading2": "YOU CAN CHECK",
	"subtitle": "GitHub, our products, and our prices are public",
	"stats": [
		{ "title": "3", "subtitle": "SaaS products we built and operate" },
		{ "title": "20+", "subtitle": "Public repositories on GitHub" },
		{ "title": "UTC−5", "subtitle": "Peru time — overlaps the US workday" },
		{ "title": "$400", "subtitle": "Where our fixed-price starter projects begin" }
	]
}
```

es:

```json
"StatsBar": {
	"heading1": "ALGUNAS COSAS",
	"heading2": "QUE PUEDES VERIFICAR",
	"subtitle": "GitHub, nuestros productos y nuestros precios son públicos",
	"stats": [
		{ "title": "3", "subtitle": "Productos SaaS que construimos y operamos" },
		{ "title": "20+", "subtitle": "Repositorios públicos en GitHub" },
		{ "title": "UTC−5", "subtitle": "Hora de Perú — coincide con el horario laboral de EE. UU." },
		{ "title": "$400", "subtitle": "Precio inicial (USD) de nuestros proyectos pequeños de precio fijo" }
	]
}
```

pt:

```json
"StatsBar": {
	"heading1": "ALGUMAS COISAS",
	"heading2": "QUE VOCÊ PODE VERIFICAR",
	"subtitle": "GitHub, nossos produtos e nossos preços são públicos",
	"stats": [
		{ "title": "3", "subtitle": "Produtos SaaS que construímos e operamos" },
		{ "title": "20+", "subtitle": "Repositórios públicos no GitHub" },
		{ "title": "UTC−5", "subtitle": "Horário do Peru — coincide com o horário comercial dos EUA" },
		{ "title": "$400", "subtitle": "Preço inicial (USD) dos nossos projetos pequenos de preço fixo" }
	]
}
```

(`−` in `UTC−5` is U+2212; write it literally.)

**3d. Replace `WhyBobatech` with `EngineeringPrinciples`**

- Delete `src/features/home/components/WhyBobatech.tsx` and the `WhyBobatech`
  namespace in all three locale files.
- Create `src/features/home/components/EngineeringPrinciples.tsx`
  (`"use client"`; imports `motion`, `useTranslations`, `SectionHeader`,
  `Button`). Home section shell. Header wrapper
  `<div className="mb-16 flex flex-col items-center">` with
  `<SectionHeader heading={<>{t("heading1")} <span className="text-brand-gold">{t("heading2")}</span></>} subtitle={t("subtitle")} />`.
  Grid `grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto`; each item a
  `motion.div` with
  `initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}`
  and `className="bg-surface border border-border rounded-2xl p-8"`; `h3`
  `font-heading text-xl font-semibold text-brand-primary mb-3`; `p`
  `font-body text-brand-primary/60 leading-relaxed`. Below:
  `<div className="flex justify-center mt-12"><Button to="/company" variant="outline" size="md">{t("cta")}</Button></div>`.
  Items: `t.raw("items") as { title: string; body: string }[]`, mapped as
  `(item, i)` with `key={item.title}`.

Messages — new namespace `EngineeringPrinciples`:

en:

```json
"EngineeringPrinciples": {
	"heading1": "HOW WE",
	"heading2": "BUILD",
	"subtitle": "Principles the whole team works by.",
	"items": [
		{
			"title": "Start with the constraint",
			"body": "Before choosing an architecture we ask what the real bottleneck is — latency, cost, complexity, or time to market. The answer shapes the design more than any framework choice."
		},
		{
			"title": "Simple and boring by default",
			"body": "Proven tools before new ones. Code the next engineer can read without context. Every abstraction is debt until it proves its worth."
		},
		{
			"title": "AI is an integration problem",
			"body": "When AI is part of the stack, the goal is reliable output, bounded behavior, and clear fallback logic — not a demo."
		},
		{
			"title": "Direct access to engineers",
			"body": "Once a project starts, you review progress and discuss tradeoffs directly with the engineers building your system."
		}
	],
	"cta": "More about how we work"
}
```

es:

```json
"EngineeringPrinciples": {
	"heading1": "CÓMO",
	"heading2": "CONSTRUIMOS",
	"subtitle": "Principios con los que trabaja todo el equipo.",
	"items": [
		{
			"title": "Empezar por la restricción",
			"body": "Antes de elegir una arquitectura preguntamos cuál es el verdadero cuello de botella — latencia, costo, complejidad o tiempo de salida al mercado. La respuesta define el diseño más que cualquier framework."
		},
		{
			"title": "Simple y probado por defecto",
			"body": "Herramientas consolidadas antes que nuevas. Código que el próximo ingeniero pueda leer sin contexto. Toda abstracción es deuda hasta que demuestra su valor."
		},
		{
			"title": "La IA es un problema de integración",
			"body": "Cuando la IA es parte del stack, el objetivo es una salida confiable, un comportamiento acotado y una lógica de fallback clara — no una demo."
		},
		{
			"title": "Acceso directo a los ingenieros",
			"body": "Una vez que el proyecto empieza, revisas el avance y conversas los trade-offs directamente con los ingenieros que construyen tu sistema."
		}
	],
	"cta": "Más sobre cómo trabajamos"
}
```

pt:

```json
"EngineeringPrinciples": {
	"heading1": "COMO",
	"heading2": "CONSTRUÍMOS",
	"subtitle": "Princípios que toda a equipe segue.",
	"items": [
		{
			"title": "Começar pela restrição",
			"body": "Antes de escolher uma arquitetura, perguntamos qual é o gargalo real — latência, custo, complexidade ou tempo de chegada ao mercado. A resposta define o desenho do sistema mais do que qualquer framework."
		},
		{
			"title": "Simples e comprovado por padrão",
			"body": "Ferramentas consolidadas antes das novas. Código que o próximo engenheiro consiga ler sem contexto. Toda abstração é dívida até provar seu valor."
		},
		{
			"title": "IA é um problema de integração",
			"body": "Quando a IA faz parte do stack, o objetivo é uma saída confiável, comportamento delimitado e uma lógica de fallback clara — não uma demo."
		},
		{
			"title": "Acesso direto aos engenheiros",
			"body": "Depois que o projeto começa, você acompanha o progresso e discute os trade-offs diretamente com os engenheiros que constroem seu sistema."
		}
	],
	"cta": "Mais sobre como trabalhamos"
}
```

**3e. Other homepage copy**

`CTABand.subtitle`:

- en: `Tell us what you're building. We'll tell you honestly whether we're the right fit.`
- es: `Cuéntanos qué estás construyendo. Te diremos con honestidad si somos el equipo adecuado.`
- pt: `Conte-nos o que você está construindo. Vamos dizer com honestidade se somos a equipe certa.`

`IndustriesSection` (full replacement; the component renders `heading1` in gold
then `heading2`):

| key        | en                                                           | es                                                          | pt                                                            |
| ---------- | ------------------------------------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------- |
| `heading1` | `Software`                                                   | `Software`                                                  | `Software`                                                    |
| `heading2` | `by Industry`                                                | `por Industria`                                             | `por Setor`                                                   |
| `subtitle` | `Services scoped to the requirements of specific sectors.`   | `Servicios adaptados a los requisitos de sectores específicos.` | `Serviços adaptados aos requisitos de setores específicos.` |

`ServicesSection.subtitle`:

- en: `Full-stack development, backend engineering and AI integration`
- es: `Desarrollo full-stack, ingeniería backend e integración de IA`
- pt: `Desenvolvimento full-stack, engenharia backend e integração de IA`

`ServicesSection.cards.backendDev.description`:

- en: `Backend systems built for real load: APIs, databases, queues, and infrastructure.`
- es: `Sistemas backend construidos para carga real: APIs, bases de datos, colas e infraestructura.`
- pt: `Sistemas backend construídos para carga real: APIs, bancos de dados, filas e infraestrutura.`

`ServicesSection.cards.webDev.description`:

- en: `Custom web applications built for performance and maintainability.`
- es: `Aplicaciones web a medida, construidas pensando en el rendimiento y la mantenibilidad.`
- pt: `Aplicações web sob medida, com foco em desempenho e facilidade de manutenção.`

`HomeFAQ.faqs` — keep the four questions; replace only the `a` values:

en:

1. `It depends on scope. Small fixed-scope projects typically take 1–2 weeks. For larger builds we agree on milestones and dates in writing before we start, and work in two-week iterations so you see progress continuously.`
2. `If a date is at risk we tell you early, explain why, and agree with you on how to adjust scope or timeline.`
3. `Yes. We adapt scope to your stage and runway — from a lean MVP to a full product build. We run our own products too, so we know the constraints of a small team.`
4. `Yes. What post-launch support covers — fixes, monitoring, iteration — is set out in the proposal, and ongoing maintenance is available.`

es:

1. `Depende del alcance. Los proyectos pequeños de alcance fijo suelen tomar 1–2 semanas. En proyectos más grandes acordamos hitos y fechas por escrito antes de empezar, y trabajamos en iteraciones de dos semanas para que veas el avance de forma continua.`
2. `Si una fecha está en riesgo te lo decimos con anticipación, te explicamos por qué y acordamos contigo cómo ajustar el alcance o el plazo.`
3. `Sí. Adaptamos el alcance a tu etapa y a tu runway — desde un MVP acotado hasta un producto completo. También operamos nuestros propios productos, así que conocemos las restricciones de un equipo pequeño.`
4. `Sí. Lo que cubre el soporte post-lanzamiento — correcciones, monitoreo, iteración — se define en la propuesta, y ofrecemos mantenimiento continuo.`

pt:

1. `Depende do escopo. Projetos pequenos de escopo fixo costumam levar 1–2 semanas. Em projetos maiores, combinamos marcos e datas por escrito antes de começar e trabalhamos em iterações de duas semanas para que você veja o progresso continuamente.`
2. `Se uma data estiver em risco, avisamos com antecedência, explicamos o motivo e combinamos com você como ajustar o escopo ou o prazo.`
3. `Sim. Adaptamos o escopo ao seu estágio e ao seu runway — de um MVP enxuto a um produto completo. Também operamos nossos próprios produtos, então conhecemos as restrições de uma equipe pequena.`
4. `Sim. O que o suporte pós-lançamento cobre — correções, monitoramento, iteração — é definido na proposta, e oferecemos manutenção contínua.`

**3f. Contact block** (`ContactForm.tsx` + `Contact` namespace)

- `ContactForm.tsx:374`: `t("scheduleWithAle")` → `t("bookIntroCall")`.
- Delete the second `<Button>` (lines 376-383, the one with
  `href={CAL_LINKS.eliaz}` / `t("enterpriseCTO")`). Under the Q6 default both
  links are the same URL, so two buttons would be misleading. (Phase 1c renamed
  line 377 to `CAL_LINKS.technical` to keep the build green; the whole button
  goes away here.)
- Messages, all three locales: rename `scheduleWithAle` → `bookIntroCall`;
  **delete** `enterpriseCTO`; replace the values below.

| key                                     | en                                               | es                                                                   | pt                                                                |
| --------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `bookCallDesc`                          | `Schedule a 15-minute intro call with Alexandra, our co-founder and CEO.` | `Agenda una llamada introductoria de 15 minutos con Alexandra, nuestra cofundadora y CEO.` | `Agende uma chamada introdutória de 15 minutos com Alexandra, nossa cofundadora e CEO.` |
| `bookCallAvailability`                  | `Pick a time that works for you`                 | `Elige el horario que te convenga`                                   | `Escolha o horário que funcionar para você`                       |
| `bookIntroCall` (was `scheduleWithAle`) | `Book an intro call`                             | `Agendar llamada introductoria`                                      | `Agendar chamada introdutória`                                    |

---

### Phase 4 — `/company` (new)

**Files:** `src/features/company/pages/CompanyPage.tsx` (`"use client"`) and
`src/app/[locale]/company/page.tsx` (the Phase 1h pattern verbatim).

`CompanyPage.tsx` imports: `motion` (framer-motion), `useTranslations`,
`Button`, `BookCallCTA`, `fadeUp`, `BRAND`, `EXTERNAL_LINKS`, `SOCIAL_LINKS`.
Standard page shell. Sections:

1. **Hero** — same markup as `TeamPage.tsx:25-36`: overline `t("overline")`,
   `h1` `t("heading")` + gold `t("headingGold")`, intro
   `t("intro", { brand: BRAND.name })`.
2. **What we do** — `h2` `t("whatWeDo.heading")`; `grid grid-cols-1
   sm:grid-cols-2 gap-4`; two cards with className
   `bg-surface border border-border rounded-2xl p-6 flex flex-col gap-3`: `h3`
   `font-heading text-brand-primary font-semibold text-lg`, standard card `p`,
   `<Button variant="outline" size="sm" className="w-fit mt-auto">` →
   `to="/services"` / `to="/products"`. Keys: `whatWeDo.services.title` /
   `.body` / `.cta` and `whatWeDo.products.title` / `.body` / `.cta`.
3. **How we build** — `h2` `t("principles.heading")`; `<div
   className="space-y-6">` of items with the markup of `TeamPage.tsx:118-130`
   (`border-l-2 border-brand-gold/40 pl-6`, `h3`, `p`). Source:
   `t.raw("principles.items") as { heading: string; body: string }[]`.
4. **Practices you can inspect** — `h2` `t("practices.heading")` (use
   `mb-3`), description `p` `t("practices.description")` with
   `font-body text-brand-primary/60 mb-8 leading-relaxed`; `grid grid-cols-1
   sm:grid-cols-3 gap-4`; each card standard (`key={item.title}`, `h3`
   `{item.title}`, `p` `{item.body}`), plus
   `<a href={links[i]} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-body text-brand-gold text-sm hover:text-brand-gold-light transition-colors duration-200">{item.link} →</a>`.
   `const links = [EXTERNAL_LINKS.architectureDoc, EXTERNAL_LINKS.ciWorkflow, SOCIAL_LINKS.github]`.
   Source:
   `t.raw("practices.items") as { title: string; body: string; link: string }[]`.
5. **Where we come from** — `h2` `t("origin.heading")` (use `mb-5`);
   `<div className="space-y-4 font-body text-brand-primary/70 leading-relaxed mb-6">`
   with `<p>{t("origin.p1", { brand: BRAND.name, founder: BRAND.founder.name })}</p>`
   and `<p>{t("origin.p2")}</p>`; then
   `<Button to="/founder" variant="ghost" size="sm">{t("origin.cta")}</Button>`.
6. **Facts** — `<motion.section {...fadeUp} className="mb-20">` with no `h2`,
   holding a card (`bg-surface border border-border rounded-2xl p-6`)
   containing `<dl className="grid grid-cols-1 sm:grid-cols-3 gap-6">`; each
   item wrapped in a `<div>` with `<dt className="font-body text-xs
   font-semibold tracking-widest uppercase text-brand-primary/40 mb-1">` and
   `<dd className="font-body text-brand-primary">` (`key={item.label}`).
   Source:
   `t.raw("facts.items") as { label: string; value: string }[]`.
7. **CTA** —
   `<BookCallCTA heading={t("cta.heading")} body={t("cta.body")} buttonLabel={t("cta.button")} />`.

Messages — new namespace `CompanyPage`:

en:

```json
"CompanyPage": {
	"overline": "Company",
	"heading": "Engineers who build software",
	"headingGold": "for clients and for ourselves.",
	"intro": "{brand} is a software engineering company from Peru. We do engineering work for other companies, and we design, build, and operate our own software products. Both are done by the same team, to the same standards.",
	"whatWeDo": {
		"heading": "What we do",
		"services": {
			"title": "Engineering services",
			"body": "Full-stack product development, backend engineering and infrastructure, AI integration and automation, dedicated engineers, long-term development partnerships, and fractional CTO services.",
			"cta": "See services"
		},
		"products": {
			"title": "Our own products",
			"body": "SaaS applications, APIs, and developer tools that we design, build, and run in production ourselves.",
			"cta": "See products"
		}
	},
	"principles": {
		"heading": "How we build",
		"items": [
			{
				"heading": "Start with the constraint",
				"body": "We don't start with architecture. We start with the real bottleneck — latency, cost, complexity, or time to market. The answer changes the design more than any framework choice does."
			},
			{
				"heading": "Simple and boring by default",
				"body": "We reach for proven tools before new ones, write code the next engineer can read without context, and treat every abstraction as debt until it proves its worth."
			},
			{
				"heading": "AI is an integration problem, not a research problem",
				"body": "When AI is part of the stack, the goal is reliable output, bounded behavior, and clear fallback logic — not a demo."
			},
			{
				"heading": "Honest tradeoffs",
				"body": "We tell you what's achievable, what isn't, and where the real unknowns are before we start. If a simpler solution exists, we say so."
			}
		]
	},
	"practices": {
		"heading": "Practices you can inspect",
		"description": "We'd rather show how we work than describe it. These are public.",
		"items": [
			{
				"title": "Documented architecture",
				"body": "This website's architecture and conventions are written down in its public repository.",
				"link": "Read the architecture doc"
			},
			{
				"title": "Automated tests in CI",
				"body": "In this site's repository, tests run automatically on every push to main and on every pull request.",
				"link": "See the CI workflow"
			},
			{
				"title": "Open source",
				"body": "We publish libraries and tools on GitHub under open-source licenses.",
				"link": "Browse our GitHub"
			}
		]
	},
	"origin": {
		"heading": "Where we come from",
		"p1": "{brand} grew out of the engineering work of its co-founder {founder}, who started taking on client projects and brought together developers he trusted.",
		"p2": "Today it is a team with its own clients and its own products. On each project, the engineers building it set the technical direction.",
		"cta": "About Eliaz"
	},
	"facts": {
		"items": [
			{ "label": "Based in", "value": "Lima, Peru (UTC−5)" },
			{ "label": "Working languages", "value": "English and Spanish" },
			{ "label": "What we do", "value": "Client engineering and our own products" }
		]
	},
	"cta": {
		"heading": "Want to see how we work?",
		"body": "Book a short call and tell us what you're building.",
		"button": "Book a call"
	}
}
```

es:

```json
"CompanyPage": {
	"overline": "Empresa",
	"heading": "Ingenieros que construyen software",
	"headingGold": "para clientes y para nosotros mismos.",
	"intro": "{brand} es una empresa de ingeniería de software de Perú. Hacemos ingeniería para otras empresas, y diseñamos, construimos y operamos nuestros propios productos de software. Ambas cosas las hace el mismo equipo, con los mismos estándares.",
	"whatWeDo": {
		"heading": "Qué hacemos",
		"services": {
			"title": "Servicios de ingeniería",
			"body": "Desarrollo de producto full-stack, ingeniería backend e infraestructura, integración de IA y automatización, ingenieros dedicados, alianzas de desarrollo a largo plazo y servicios de CTO fraccional.",
			"cta": "Ver servicios"
		},
		"products": {
			"title": "Nuestros propios productos",
			"body": "Aplicaciones SaaS, APIs y herramientas para desarrolladores que diseñamos, construimos y operamos en producción nosotros mismos.",
			"cta": "Ver productos"
		}
	},
	"principles": {
		"heading": "Cómo construimos",
		"items": [
			{
				"heading": "Empezar por la restricción",
				"body": "No empezamos por la arquitectura. Empezamos por el verdadero cuello de botella — latencia, costo, complejidad o tiempo de salida al mercado. La respuesta cambia el diseño más que cualquier elección de framework."
			},
			{
				"heading": "Simple y probado por defecto",
				"body": "Usamos herramientas consolidadas antes que nuevas, escribimos código que el próximo ingeniero pueda leer sin contexto y tratamos toda abstracción como deuda hasta que demuestra su valor."
			},
			{
				"heading": "La IA es un problema de integración, no de investigación",
				"body": "Cuando la IA es parte del stack, el objetivo es una salida confiable, un comportamiento acotado y una lógica de fallback clara — no una demo."
			},
			{
				"heading": "Trade-offs honestos",
				"body": "Te decimos qué es alcanzable, qué no y dónde están las verdaderas incógnitas antes de empezar. Si existe una solución más simple, lo decimos."
			}
		]
	},
	"practices": {
		"heading": "Prácticas que puedes revisar",
		"description": "Preferimos mostrar cómo trabajamos antes que describirlo. Esto es público.",
		"items": [
			{
				"title": "Arquitectura documentada",
				"body": "La arquitectura y las convenciones de este sitio web están escritas en su repositorio público.",
				"link": "Leer el documento de arquitectura"
			},
			{
				"title": "Pruebas automatizadas en CI",
				"body": "En el repositorio de este sitio, las pruebas se ejecutan automáticamente en cada push a main y en cada pull request.",
				"link": "Ver el workflow de CI"
			},
			{
				"title": "Código abierto",
				"body": "Publicamos librerías y herramientas en GitHub con licencias de código abierto.",
				"link": "Explorar nuestro GitHub"
			}
		]
	},
	"origin": {
		"heading": "De dónde venimos",
		"p1": "{brand} nació del trabajo de ingeniería de su cofundador {founder}, quien empezó a tomar proyectos de clientes y reunió a desarrolladores en los que confiaba.",
		"p2": "Hoy es un equipo con sus propios clientes y sus propios productos. En cada proyecto, los ingenieros que lo construyen definen la dirección técnica.",
		"cta": "Sobre Eliaz"
	},
	"facts": {
		"items": [
			{ "label": "Ubicación", "value": "Lima, Perú (UTC−5)" },
			{ "label": "Idiomas de trabajo", "value": "Inglés y español" },
			{ "label": "Qué hacemos", "value": "Ingeniería para clientes y productos propios" }
		]
	},
	"cta": {
		"heading": "¿Quieres ver cómo trabajamos?",
		"body": "Agenda una llamada breve y cuéntanos qué estás construyendo.",
		"button": "Agendar llamada"
	}
}
```

pt:

```json
"CompanyPage": {
	"overline": "Empresa",
	"heading": "Engenheiros que constroem software",
	"headingGold": "para clientes e para nós mesmos.",
	"intro": "{brand} é uma empresa de engenharia de software do Peru. Fazemos engenharia para outras empresas, e projetamos, construímos e operamos nossos próprios produtos de software. As duas coisas são feitas pela mesma equipe, com os mesmos padrões.",
	"whatWeDo": {
		"heading": "O que fazemos",
		"services": {
			"title": "Serviços de engenharia",
			"body": "Desenvolvimento de produto full-stack, engenharia backend e infraestrutura, integração de IA e automação, engenheiros dedicados, parcerias de desenvolvimento de longo prazo e serviços de CTO fracionado.",
			"cta": "Ver serviços"
		},
		"products": {
			"title": "Nossos próprios produtos",
			"body": "Aplicações SaaS, APIs e ferramentas para desenvolvedores que nós mesmos projetamos, construímos e operamos em produção.",
			"cta": "Ver produtos"
		}
	},
	"principles": {
		"heading": "Como construímos",
		"items": [
			{
				"heading": "Começar pela restrição",
				"body": "Não começamos pela arquitetura. Começamos pelo gargalo real — latência, custo, complexidade ou tempo de chegada ao mercado. A resposta muda o desenho do sistema mais do que qualquer escolha de framework."
			},
			{
				"heading": "Simples e comprovado por padrão",
				"body": "Usamos ferramentas consolidadas antes das novas, escrevemos código que o próximo engenheiro consiga ler sem contexto e tratamos toda abstração como dívida até que prove seu valor."
			},
			{
				"heading": "IA é um problema de integração, não de pesquisa",
				"body": "Quando a IA faz parte do stack, o objetivo é uma saída confiável, comportamento delimitado e uma lógica de fallback clara — não uma demo."
			},
			{
				"heading": "Trade-offs honestos",
				"body": "Dizemos o que é viável, o que não é e onde estão as verdadeiras incógnitas antes de começar. Se existir uma solução mais simples, avisamos."
			}
		]
	},
	"practices": {
		"heading": "Práticas que você pode conferir",
		"description": "Preferimos mostrar como trabalhamos a descrever. Isto é público.",
		"items": [
			{
				"title": "Arquitetura documentada",
				"body": "A arquitetura e as convenções deste site estão escritas no repositório público do próprio site.",
				"link": "Ler o documento de arquitetura"
			},
			{
				"title": "Testes automatizados em CI",
				"body": "No repositório deste site, os testes rodam automaticamente a cada push na main e a cada pull request.",
				"link": "Ver o workflow de CI"
			},
			{
				"title": "Código aberto",
				"body": "Publicamos bibliotecas e ferramentas no GitHub sob licenças de código aberto.",
				"link": "Explorar nosso GitHub"
			}
		]
	},
	"origin": {
		"heading": "De onde viemos",
		"p1": "{brand} nasceu do trabalho de engenharia do cofundador {founder}, que começou a assumir projetos de clientes e reuniu desenvolvedores em quem confiava.",
		"p2": "Hoje é uma equipe com clientes e produtos próprios. Em cada projeto, os engenheiros que o constroem definem a direção técnica.",
		"cta": "Sobre Eliaz"
	},
	"facts": {
		"items": [
			{ "label": "Localização", "value": "Lima, Peru (UTC−5)" },
			{ "label": "Idiomas de trabalho", "value": "Inglês e espanhol" },
			{ "label": "O que fazemos", "value": "Engenharia para clientes e produtos próprios" }
		]
	},
	"cta": {
		"heading": "Quer ver como trabalhamos?",
		"body": "Agende uma chamada curta e conte-nos o que você está construindo.",
		"button": "Agendar chamada"
	}
}
```

---

### Phase 5 — `/products` (new)

**Files:** `src/features/products/model/products.ts`,
`src/features/products/pages/ProductsPage.tsx` (`"use client"`),
`src/app/[locale]/products/page.tsx` (Phase 1h pattern; namespace
`Metadata.products`, `path: "/products"`).

**`products.ts`**

```ts
import { SOCIAL_LINKS } from "~/shared/lib/constants";

export interface Product {
	id: "requiemsApi" | "compileStrength" | "biasMarket";
	name: string;
	url: string;
	logo?: string;
	caseStudyHref?: string;
	tags: string[];
}

export const products: Product[] = [
	{
		id: "requiemsApi",
		name: "Requiems API",
		url: "https://requiemsapi.com",
		logo: "/companies/requiems.png",
		caseStudyHref: "/case-studies/requiems-api",
		tags: ["Go", "Rails 8", "Cloudflare Workers", "Redis", "PostgreSQL"],
	},
	{
		id: "compileStrength",
		name: "CompileStrength",
		url: "https://compilestrength.com",
		logo: "/companies/compile-strength.png",
		caseStudyHref: "/case-studies/compilestrength",
		tags: ["Next.js", "Cloudflare Workers", "Mastra / Gemini", "LemonSqueezy"],
	},
	{
		id: "biasMarket",
		name: "BiasMarket",
		url: "https://biasmarket.com",
		tags: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Cloudflare R2"],
	},
];

export interface OpenSourceProject {
	id: string;
	name: string;
	url: string;
	language: string;
}

const repo = (name: string) => `${SOCIAL_LINKS.github}/${name}`;

export const openSourceProjects: OpenSourceProject[] = [
	{ id: "lorelai", name: "lorelai", url: repo("lorelai"), language: "Go" },
	{ id: "isEmailDisposable", name: "is-email-disposable", url: repo("is-email-disposable"), language: "Go" },
	{ id: "goIpIntelligence", name: "go-ip-intelligence", url: repo("go-ip-intelligence"), language: "Go" },
	{ id: "holidaysPerCountry", name: "holidays-per-country", url: repo("holidays-per-country"), language: "Go" },
	{ id: "businessDaysCalculator", name: "business-days-calculator", url: repo("business-days-calculator"), language: "Go" },
	{ id: "sentimentGo", name: "sentiment-go", url: repo("sentiment-go"), language: "Go" },
];
```

(The first two logo PNGs exist in `public/companies/` and are unused today;
BiasMarket has no logo asset or case study in this repo, so those fields are
left empty and the card renders without them (Q4); its tags come from its
public README. Tags are
copied from `CaseStudiesPage.tsx:8-11`; features may not import each other.
All six repos are public in the company org and MIT-licensed — verified
2026-10-12. `rori18n` and `requiems-api-clients` were left out because they
carry no license, and `go-email-normalizer` because it is a fork of
third-party work; see Q4.)

**`ProductsPage.tsx`** — imports: `Image` (next/image), `motion`,
`useTranslations`, `Button`, `BookCallCTA`, `fadeUp`, `SOCIAL_LINKS`,
`products`, `openSourceProjects`. Standard page shell. Sections:

1. **Hero** — same markup as `TeamPage.tsx:25-36` (`overline`, `heading` +
   gold `headingGold`, `intro`).
2. **Products** — `<motion.section {...fadeUp} className="mb-20 space-y-6">`;
   one card per product (`key={product.id}`): `bg-surface border border-border rounded-2xl p-6
   sm:p-8`. Top row `flex items-start gap-5`:
   `{product.logo && <Image src={product.logo} alt="" width={64} height={64} className="rounded-xl object-cover shrink-0" />}`
   then `<div className="min-w-0">` with tagline
   `<span className="font-body text-xs font-semibold tracking-widest uppercase text-brand-gold mb-1 block">`
   and
   `<h2 className="font-heading text-xl sm:text-2xl font-bold text-brand-primary wrap-break-word">{product.name}</h2>`.
   Then description `<p className="font-body text-brand-primary/60 text-sm leading-relaxed my-5">`,
   tag pills (copy `CaseStudiesPage.tsx:69-78`; render the pill row only when
   `product.tags.length > 0`), and
   `<div className="flex flex-col sm:flex-row gap-3 mt-6">` with
   `<Button href={product.url} variant="gold" size="sm">{t("visitSite", { name: product.name })}</Button>`
   and, only when `product.caseStudyHref` is set,
   `<Button to={product.caseStudyHref} variant="outline" size="sm">{t("readWriteUp", { name: product.name })}</Button>`.
   Text: `` t(`items.${product.id}.tagline`) ``,
   `` t(`items.${product.id}.description`) ``.
3. **Open source** — `h2` `t("openSource.heading")` (use `mb-3`); description
   `p` `font-body text-brand-primary/60 mb-8 leading-relaxed`; `grid
   grid-cols-1 sm:grid-cols-2 gap-4`; each item (`key={project.id}`)
   `<a href={project.url} target="_blank" rel="noopener noreferrer" className="block bg-surface border border-border rounded-xl p-5 hover:border-border-gold transition-colors duration-200">`
   containing `<div>` with
   `<span className="font-heading text-brand-primary font-semibold">{project.name}</span>`
   and `<span className="font-body text-xs text-brand-gold ml-2">{project.language}</span>`,
   then `<p className="font-body text-brand-primary/50 text-sm mt-1">`
   `` {t(`openSource.items.${project.id}`)} ``. Below the grid:
   `<Button href={SOCIAL_LINKS.github} variant="ghost" size="sm" className="mt-6">{t("openSource.viewAll")}</Button>`.
4. **CTA** —
   `<BookCallCTA heading={t("cta.heading")} body={t("cta.body")} buttonLabel={t("cta.button")} />`.

Messages — new namespace `ProductsPage`:

en:

```json
"ProductsPage": {
	"overline": "Products",
	"heading": "Software we build",
	"headingGold": "and run ourselves.",
	"intro": "Alongside client work, we design, build, and operate our own products. They are where we test our own engineering decisions in production.",
	"visitSite": "Visit {name}",
	"readWriteUp": "{name} engineering write-up",
	"items": {
		"requiemsApi": {
			"tagline": "API platform",
			"description": "A production API platform that puts email validation, location, finance, and utility APIs behind a single key. Built as a multi-language monorepo: a Go API, a Rails dashboard, and two Cloudflare Workers for auth and key management."
		},
		"compileStrength": {
			"tagline": "AI-powered fitness SaaS",
			"description": "A subscription product with an AI agent that generates personalized workout programs. Built on Next.js, Cloudflare Workers, and Neon PostgreSQL — billing, auth, AI, and edge deployment included."
		},
		"biasMarket": {
			"tagline": "Store builder for K-pop merch sellers",
			"description": "A storefront and order-management tool for K-pop merch sellers. It handles group orders, photocard claims, and merch drops — tracking orders and payment receipts in one place instead of spreadsheets."
		}
	},
	"openSource": {
		"heading": "Open source",
		"description": "Libraries and tools we maintain in the open.",
		"viewAll": "All repositories on GitHub",
		"items": {
			"lorelai": "A lorem ipsum generator for Go.",
			"isEmailDisposable": "Checks whether an email address is disposable. Works offline.",
			"goIpIntelligence": "Detects VPNs, proxies, Tor, and hosting ranges, with ASN and geolocation.",
			"holidaysPerCountry": "Public-holiday calendars for Go, including regional holidays. Works offline.",
			"businessDaysCalculator": "Counts working days between two dates, in Go.",
			"sentimentGo": "Lightweight sentiment analysis for Go, with an embedded lexicon."
		}
	},
	"cta": {
		"heading": "Need something like this?",
		"body": "The team that built these products also builds for clients. Tell us what you're working on.",
		"button": "Book a call"
	}
}
```

es:

```json
"ProductsPage": {
	"overline": "Productos",
	"heading": "Software que construimos",
	"headingGold": "y operamos nosotros mismos.",
	"intro": "Además del trabajo para clientes, diseñamos, construimos y operamos nuestros propios productos. Ahí es donde ponemos a prueba nuestras propias decisiones de ingeniería en producción.",
	"visitSite": "Visitar {name}",
	"readWriteUp": "Análisis técnico de {name}",
	"items": {
		"requiemsApi": {
			"tagline": "Plataforma de APIs",
			"description": "Una plataforma de APIs en producción que reúne validación de email, ubicación, finanzas y utilidades bajo una sola clave. Construida como un monorepo multilenguaje: una API en Go, un panel en Rails y dos Cloudflare Workers para autenticación y gestión de claves."
		},
		"compileStrength": {
			"tagline": "SaaS de fitness con IA",
			"description": "Un producto por suscripción con un agente de IA que genera programas de entrenamiento personalizados. Construido sobre Next.js, Cloudflare Workers y Neon PostgreSQL — con facturación, autenticación, IA y despliegue en el edge incluidos."
		},
		"biasMarket": {
			"tagline": "Creador de tiendas para vendedoras de merch K-pop",
			"description": "Una tienda y un gestor de pedidos para vendedoras de merch K-pop. Maneja group orders, claims de photocards y drops de merch — con los pedidos y los comprobantes de pago en un solo lugar, sin hojas de cálculo."
		}
	},
	"openSource": {
		"heading": "Código abierto",
		"description": "Librerías y herramientas de código abierto que mantenemos.",
		"viewAll": "Todos los repositorios en GitHub",
		"items": {
			"lorelai": "Un generador de lorem ipsum para Go.",
			"isEmailDisposable": "Verifica si una dirección de email es desechable. Funciona sin conexión.",
			"goIpIntelligence": "Detecta VPNs, proxies, Tor y rangos de IP de hosting, con ASN y geolocalización.",
			"holidaysPerCountry": "Calendarios de feriados para Go, incluidos los feriados regionales. Funciona sin conexión.",
			"businessDaysCalculator": "Cuenta los días hábiles entre dos fechas, en Go.",
			"sentimentGo": "Análisis de sentimiento ligero para Go, con un léxico integrado."
		}
	},
	"cta": {
		"heading": "¿Necesitas algo así?",
		"body": "El equipo que construyó estos productos también construye para clientes. Cuéntanos en qué estás trabajando.",
		"button": "Agendar llamada"
	}
}
```

pt:

```json
"ProductsPage": {
	"overline": "Produtos",
	"heading": "Software que construímos",
	"headingGold": "e operamos nós mesmos.",
	"intro": "Além do trabalho para clientes, projetamos, construímos e operamos nossos próprios produtos. É neles que testamos nossas próprias decisões de engenharia em produção.",
	"visitSite": "Visitar {name}",
	"readWriteUp": "Análise técnica de {name}",
	"items": {
		"requiemsApi": {
			"tagline": "Plataforma de APIs",
			"description": "Uma plataforma de APIs em produção que reúne validação de e-mail, localização, finanças e utilidades sob uma única chave. Construída como um monorepo multilinguagem: uma API em Go, um painel em Rails e dois Cloudflare Workers para autenticação e gestão de chaves."
		},
		"compileStrength": {
			"tagline": "SaaS de fitness com IA",
			"description": "Um produto por assinatura com um agente de IA que gera programas de treino personalizados. Construído com Next.js, Cloudflare Workers e Neon PostgreSQL — com cobrança, autenticação, IA e deploy no edge incluídos."
		},
		"biasMarket": {
			"tagline": "Criador de lojas para vendedoras de merch K-pop",
			"description": "Uma loja e um gerenciador de pedidos para vendedoras de merch K-pop. Cuida de group orders, claims de photocards e drops de merch — com os pedidos e os comprovantes de pagamento em um só lugar, sem planilhas."
		}
	},
	"openSource": {
		"heading": "Código aberto",
		"description": "Bibliotecas e ferramentas de código aberto que mantemos.",
		"viewAll": "Todos os repositórios no GitHub",
		"items": {
			"lorelai": "Um gerador de lorem ipsum para Go.",
			"isEmailDisposable": "Verifica se um endereço de e-mail é descartável. Funciona offline.",
			"goIpIntelligence": "Detecta VPNs, proxies, Tor e faixas de IP de hospedagem, com ASN e geolocalização.",
			"holidaysPerCountry": "Calendários de feriados para Go, incluindo feriados regionais. Funciona offline.",
			"businessDaysCalculator": "Conta os dias úteis entre duas datas, em Go.",
			"sentimentGo": "Análise de sentimento leve para Go, com um léxico embutido."
		}
	},
	"cta": {
		"heading": "Precisa de algo assim?",
		"body": "A equipe que construiu esses produtos também constrói para clientes. Conte-nos no que você está trabalhando.",
		"button": "Agendar chamada"
	}
}
```

**Case studies listing** — `CaseStudiesPage.subtitle`:

- en: `Two published so far — both are our own products. Real systems, real decisions, real tradeoffs.`
- es: `Dos publicados hasta ahora — ambos son productos propios. Sistemas reales, decisiones reales, trade-offs reales.`
- pt: `Dois publicados até agora — ambos são produtos próprios. Sistemas reais, decisões reais, trade-offs reais.`

---

### Phase 6 — `/team`

**Decided (2026-10-12):** Alexandra Flores is co-founder and CEO (product) and
is the company's main contact; Eliaz is co-founder and software engineer;
Leonardo Estacio and Carlos Bonifacio are software engineers on the team. The page therefore gets a
named people section — Alexandra first, then Eliaz, Leonardo and Carlos — followed by
anonymous engineering discipline cards (the rest of the roster is still
unconfirmed, Q1). Showing a CEO who is not the founder-engineer is the single
strongest signal on the site that this is a company, not one person.
"How we work together" stays above both, and "Extended network" stays hidden
(Q2).

**6a. New `src/features/team/model/team.ts`**

```ts
import { BRAND } from "~/shared/lib/brand";

export interface TeamMember {
	id: string;
	name?: string;
	photo?: string;
	links?: { github?: string; linkedin?: string; website?: string };
}

// ─── PEOPLE ─── named team members, in display order. Add `photo` / `links`
// (and more people) as Q1 is answered.
export const teamMembers: TeamMember[] = [
	{
		id: "alexandra",
		name: BRAND.ceo.name,
		photo: "/faces/alexandra.png",
		links: { linkedin: "https://www.linkedin.com/in/alexandra-flores-089b35351/" },
	},
	{
		id: "eliaz",
		name: BRAND.founder.name,
		photo: "/faces/eliaz.jpeg",
		links: {
			linkedin: "https://www.linkedin.com/in/ultirequiem/",
			website: BRAND.founder.url,
		},
	},
	{
		id: "leonardo",
		name: "Leonardo Estacio",
		photo: "/faces/leo.jpeg",
		links: { linkedin: "https://www.linkedin.com/in/crydafan/" },
	},
	{ id: "carlos", name: "Carlos Bonifacio" },
];

// ─── ENGINEERING ─── anonymous discipline cards until Q1 is answered.
export const disciplines = ["fullstack", "backend", "backendAi"] as const;

// Q2: the "extended network" claim is unconfirmed. Flip to true once it is.
export const SHOW_EXTENDED_NETWORK = false;
```

(LinkedIn URLs and Alexandra's booking link come from the company's own
Requiems API site source, `../requiems-mono/requiems-api/apps/dashboard`.
Still needed — Q1: Carlos's focus, photo and links.)

**6b. `TeamPage.tsx`**

- Remove `memberPhotos` (lines 9-13) and the `coreMembers` const (line 17);
  import `teamMembers`, `disciplines` and `SHOW_EXTENDED_NETWORK` from
  `@/features/team/model/team`; add
  `const collaborationItems = t.raw("collaboration.items") as { title: string; body: string }[];`.
  Keep `Image`, `extendedItems`, `whyItems`. Import `Link` from
  `~/i18n/navigation`.
- Header: unchanged markup.
- **How we work together** (first section after the header):
  `<motion.section {...fadeUp} className="mb-20">`, standard `h2`
  `t("collaboration.heading")`, `grid grid-cols-1 sm:grid-cols-3 gap-4` of
  standard cards (`key={item.title}`, standard card `h3` `{item.title}` + `p`
  `{item.body}`) from `collaborationItems`.
- **People** (keys under `leadership.*`; replaces "Core team", `TeamPage.tsx:38-80`): `h2`
  `t("leadership.heading")` with
  `font-heading text-2xl font-bold text-brand-primary mb-8` (no flex wrapper,
  no badge); `space-y-4` of cards with today's card className, mapped as
  `teamMembers.map((member) => …)` with `key={member.id}` (no index
  argument). Per member:
  - `{member.photo && <div className="shrink-0"><Image src={member.photo} alt={member.name ?? ""} width={64} height={64} className="rounded-xl object-cover" /></div>}`
  - `h3` (today's classes) = `member.name`.
  - Gold line (today's `focus` markup):
    `` t(`leadership.items.${member.id}.role`) ``.
  - Bio (today's `note` markup), rendered only when the message exists:
    `` t.has(`leadership.items.${member.id}.bio`) && <p …>{t(`leadership.items.${member.id}.bio`)}</p> ``
    (Leonardo and Carlos have no bio yet).
  - Link row `<div className="flex flex-wrap gap-4 mt-3">`, rendered when
    `member.links` is set or `member.id === "eliaz"`. Anchors use
    `target="_blank" rel="noopener noreferrer" className="font-body text-xs text-brand-primary/50 hover:text-brand-gold transition-colors duration-200"`
    — one per field that is set:
    `member.links?.github && <a href={member.links.github} …>GitHub</a>`,
    likewise `linkedin` → `LinkedIn` and `website` →
    `t("leadership.website")`. For `member.id === "eliaz"` add, as the last
    child,
    `<Link href="/founder" className="font-body text-xs text-brand-gold">{t("leadership.founderLink")}</Link>`.
- **Engineering** (new section right after Leadership,
  `<motion.section {...fadeUp} className="mb-20">`): `h2`
  `t("people.heading")` with `mb-4`; description `p` `t("people.description")`
  with `font-body text-brand-primary/60 mb-8 leading-relaxed`;
  `grid grid-cols-1 sm:grid-cols-3 gap-4` of standard cards mapped from
  `disciplines` (`key={id}`): `h3` `` t(`people.items.${id}.role`) ``, gold
  line `<p className="font-body text-brand-gold text-sm mb-2">`
  `` t(`people.items.${id}.focus`) ``, standard card `p`
  `` t(`people.items.${id}.bio`) ``.
- **Extended network**: wrap the whole section in
  `{SHOW_EXTENDED_NETWORK && ( … )}` (hidden by default — Q2); keep its
  markup, but replace the `flex items-center gap-3 mb-8` wrapper + badge
  (`TeamPage.tsx:84-91`) with a plain `h2` (`mb-4`).
- **Why** and **CTA**: unchanged markup.

Section order on the page: header → How we work together → People →
Engineering → (Extended network, hidden) → Why → CTA.

**6c. Messages — `TeamPage`** (full replacement)

en:

```json
"TeamPage": {
	"overline": "Team",
	"heading": "A small team of engineers",
	"headingGold": "who own what they ship.",
	"intro": "The engineers on your project are the ones who design, build, and maintain your system.",
	"collaboration": {
		"heading": "How we work together",
		"items": [
			{
				"title": "One team, shared context",
				"body": "The engineers who work on client projects also work on our own products, so what we learn operating one system carries into the next."
			},
			{
				"title": "Ownership stays with the engineers",
				"body": "The engineers who build a system are the ones who ship it and remain responsible for it."
			},
			{
				"title": "Decisions in writing",
				"body": "We write down scope and architecture decisions before building."
			}
		]
	},
	"leadership": {
		"heading": "The team",
		"website": "Website",
		"founderLink": "Profile",
		"items": {
			"alexandra": {
				"role": "Co-founder & CEO · Product",
				"bio": "Leads the company and its products, and is the first person you'll talk to."
			},
			"eliaz": {
				"role": "Co-founder · Software Engineer",
				"bio": "Works on backend architecture, AI systems integration, and infrastructure."
			},
			"leonardo": {
				"role": "Software Engineer"
			},
			"carlos": {
				"role": "Software Engineer"
			}
		}
	},
	"people": {
		"heading": "Engineering",
		"description": "The disciplines behind our client work and our own products.",
		"items": {
			"backendAi": {
				"role": "Backend & AI engineering",
				"focus": "APIs, data pipelines, AI integration",
				"bio": "Backend and AI-heavy systems across client projects and our own products."
			},
			"fullstack": {
				"role": "Full-stack engineering",
				"focus": "Frontend systems, API design, performance",
				"bio": "Frontend and the API layer behind it, end to end."
			},
			"backend": {
				"role": "Backend engineering",
				"focus": "Databases, integrations, deployment pipelines",
				"bio": "Complex data models, integrations, and the edge cases that come with them."
			}
		}
	},
	"extended": {
		"heading": "Extended network",
		"description": "Specialists we've worked with across multiple projects. They join when a project needs their specialty.",
		"items": [
			{ "label": "Mobile", "detail": "iOS and Android, native and cross-platform" },
			{ "label": "DevOps / Infra", "detail": "Cloudflare, AWS, containerization, CI/CD" },
			{ "label": "AI / ML", "detail": "Model integration, fine-tuning, evaluation pipelines" },
			{ "label": "Design", "detail": "Product design, design systems, prototyping" },
			{ "label": "QA", "detail": "Test strategy, automation, load testing" }
		]
	},
	"why": {
		"heading": "Why we work this way",
		"items": [
			{
				"heading": "The right people for the work",
				"body": "We staff a project with the engineers whose experience fits it."
			},
			{
				"heading": "Same people, start to finish",
				"body": "We keep the same engineers on your project from start to finish, so context isn't lost along the way."
			},
			{
				"heading": "Tight feedback loops",
				"body": "A small team that knows each other's work moves fast and catches problems early."
			}
		]
	},
	"cta": {
		"heading": "Want to meet the team?",
		"body": "Book a short call. We'll walk through your project and tell you exactly who would be involved.",
		"button": "Book a call"
	}
}
```

es:

```json
"TeamPage": {
	"overline": "Equipo",
	"heading": "Un equipo pequeño de ingenieros",
	"headingGold": "que se hace cargo de lo que entrega.",
	"intro": "Los ingenieros de tu proyecto son quienes diseñan, construyen y mantienen tu sistema.",
	"collaboration": {
		"heading": "Cómo trabajamos juntos",
		"items": [
			{
				"title": "Un equipo, contexto compartido",
				"body": "Los ingenieros que trabajan en proyectos de clientes también trabajan en nuestros propios productos, así que lo que aprendemos operando un sistema se aplica al siguiente."
			},
			{
				"title": "La responsabilidad se queda con los ingenieros",
				"body": "Los ingenieros que construyen un sistema son quienes lo ponen en producción y siguen siendo responsables de él."
			},
			{
				"title": "Las decisiones quedan por escrito",
				"body": "Dejamos por escrito el alcance y las decisiones de arquitectura antes de construir."
			}
		]
	},
	"leadership": {
		"heading": "El equipo",
		"website": "Sitio web",
		"founderLink": "Perfil",
		"items": {
			"alexandra": {
				"role": "Cofundadora y CEO · Producto",
				"bio": "Dirige la empresa y sus productos, y es la primera persona con la que hablarás."
			},
			"eliaz": {
				"role": "Cofundador · Ingeniero de Software",
				"bio": "Trabaja en arquitectura backend, integración de sistemas de IA e infraestructura."
			},
			"leonardo": {
				"role": "Ingeniero de Software"
			},
			"carlos": {
				"role": "Ingeniero de Software"
			}
		}
	},
	"people": {
		"heading": "Ingeniería",
		"description": "Las disciplinas detrás de nuestro trabajo para clientes y de nuestros propios productos.",
		"items": {
			"backendAi": {
				"role": "Ingeniería backend e IA",
				"focus": "APIs, pipelines de datos, integración de IA",
				"bio": "Sistemas backend y con uso intensivo de IA, en proyectos de clientes y en nuestros propios productos."
			},
			"fullstack": {
				"role": "Ingeniería full-stack",
				"focus": "Sistemas frontend, diseño de API, rendimiento",
				"bio": "El frontend y la capa de API que lo respalda, de extremo a extremo."
			},
			"backend": {
				"role": "Ingeniería backend",
				"focus": "Bases de datos, integraciones, pipelines de despliegue",
				"bio": "Modelos de datos complejos, integraciones y los casos borde que traen consigo."
			}
		}
	},
	"extended": {
		"heading": "Red extendida",
		"description": "Especialistas con quienes hemos trabajado en varios proyectos. Se suman cuando un proyecto necesita su especialidad.",
		"items": [
			{ "label": "Mobile", "detail": "iOS y Android, nativo y multiplataforma" },
			{ "label": "DevOps / Infra", "detail": "Cloudflare, AWS, contenedores, CI/CD" },
			{ "label": "IA / ML", "detail": "Integración de modelos, fine-tuning, pipelines de evaluación" },
			{ "label": "Diseño", "detail": "Diseño de producto, sistemas de diseño, prototipado" },
			{ "label": "QA", "detail": "Estrategia de pruebas, automatización, pruebas de carga" }
		]
	},
	"why": {
		"heading": "Por qué trabajamos así",
		"items": [
			{
				"heading": "Las personas adecuadas para el trabajo",
				"body": "Asignamos a cada proyecto los ingenieros cuya experiencia encaja."
			},
			{
				"heading": "Las mismas personas, de principio a fin",
				"body": "Mantenemos a los mismos ingenieros en tu proyecto de principio a fin, para que no se pierda contexto en el camino."
			},
			{
				"heading": "Ciclos de retroalimentación cortos",
				"body": "Un equipo pequeño que conoce el trabajo de los demás avanza rápido y detecta problemas temprano."
			}
		]
	},
	"cta": {
		"heading": "¿Quieres conocer al equipo?",
		"body": "Agenda una llamada breve. Revisaremos tu proyecto y te diremos exactamente quién estaría involucrado.",
		"button": "Agendar llamada"
	}
}
```

pt:

```json
"TeamPage": {
	"overline": "Equipe",
	"heading": "Uma equipe pequena de engenheiros",
	"headingGold": "que responde pelo que entrega.",
	"intro": "Os engenheiros do seu projeto são os que projetam, constroem e mantêm o seu sistema.",
	"collaboration": {
		"heading": "Como trabalhamos juntos",
		"items": [
			{
				"title": "Uma equipe, contexto compartilhado",
				"body": "Os engenheiros que trabalham em projetos de clientes também trabalham nos nossos próprios produtos, então o que aprendemos operando um sistema é levado para o próximo."
			},
			{
				"title": "A responsabilidade fica com os engenheiros",
				"body": "Os engenheiros que constroem um sistema são os que o colocam em produção e continuam responsáveis por ele."
			},
			{
				"title": "Decisões por escrito",
				"body": "Registramos por escrito o escopo e as decisões de arquitetura antes de construir."
			}
		]
	},
	"leadership": {
		"heading": "A equipe",
		"website": "Site",
		"founderLink": "Perfil",
		"items": {
			"alexandra": {
				"role": "Cofundadora e CEO · Produto",
				"bio": "Lidera a empresa e os produtos, e é a primeira pessoa com quem você vai falar."
			},
			"eliaz": {
				"role": "Cofundador · Engenheiro de Software",
				"bio": "Trabalha com arquitetura backend, integração de sistemas de IA e infraestrutura."
			},
			"leonardo": {
				"role": "Engenheiro de Software"
			},
			"carlos": {
				"role": "Engenheiro de Software"
			}
		}
	},
	"people": {
		"heading": "Engenharia",
		"description": "As disciplinas por trás do nosso trabalho para clientes e dos nossos próprios produtos.",
		"items": {
			"backendAi": {
				"role": "Engenharia backend e IA",
				"focus": "APIs, pipelines de dados, integração de IA",
				"bio": "Sistemas backend e com uso intensivo de IA, em projetos de clientes e nos nossos próprios produtos."
			},
			"fullstack": {
				"role": "Engenharia full-stack",
				"focus": "Sistemas frontend, design de API, performance",
				"bio": "O frontend e a camada de API por trás dele, de ponta a ponta."
			},
			"backend": {
				"role": "Engenharia backend",
				"focus": "Bancos de dados, integrações, pipelines de deploy",
				"bio": "Modelos de dados complexos, integrações e os casos de borda que vêm com eles."
			}
		}
	},
	"extended": {
		"heading": "Rede estendida",
		"description": "Especialistas com quem já trabalhamos em vários projetos. Entram quando um projeto precisa da especialidade deles.",
		"items": [
			{ "label": "Mobile", "detail": "iOS e Android, nativo e multiplataforma" },
			{ "label": "DevOps / Infra", "detail": "Cloudflare, AWS, contêineres, CI/CD" },
			{ "label": "IA / ML", "detail": "Integração de modelos, fine-tuning, pipelines de avaliação" },
			{ "label": "Design", "detail": "Design de produto, design systems, prototipagem" },
			{ "label": "QA", "detail": "Estratégia de testes, automação, testes de carga" }
		]
	},
	"why": {
		"heading": "Por que trabalhamos assim",
		"items": [
			{
				"heading": "As pessoas certas para o trabalho",
				"body": "Alocamos em cada projeto os engenheiros cuja experiência se encaixa."
			},
			{
				"heading": "As mesmas pessoas, do início ao fim",
				"body": "Mantemos os mesmos engenheiros no seu projeto do início ao fim, para que o contexto não se perca no caminho."
			},
			{
				"heading": "Ciclos de feedback curtos",
				"body": "Uma equipe pequena, em que cada um conhece o trabalho do outro, avança rápido e detecta problemas cedo."
			}
		]
	},
	"cta": {
		"heading": "Quer conhecer a equipe?",
		"body": "Agende uma chamada curta. Vamos analisar seu projeto e dizer exatamente quem estaria envolvido.",
		"button": "Agendar chamada"
	}
}
```

**6d. `src/app/[locale]/team/page.tsx`** — replace `generateMetadata` with the
Phase 1h pattern (namespace `Metadata.team`, `path: "/team"`).

---

### Phase 7 — `/founder` (slim, third person)

**`FounderPage.tsx`**

- Keep the hero block (overline, name, role, photo `/faces/eliaz.jpeg`).
  Intro: `t("intro", { brand: BRAND.name })`.
- Replace the three sections (lines 45-89) with one **Background** section
  using the markup of today's Background section (lines 46-55): heading
  `t("story.heading")`; paragraphs `t("story.p1")`,
  `t("story.p2", { brand: BRAND.name })`, `t("story.p3")`. Give this section
  `className="mb-12"`.
- Replace `<BookCallCTA …/>` (lines 92-96) with
  `<div className="flex flex-col sm:flex-row gap-4">` containing:
  - `<Button href={BRAND.founder.url} variant="gold" size="md">{t("links.personalSite")}</Button>`
  - `<Button to="/team" variant="outline" size="md">{t("links.team")}</Button>`
  - `<Button to="/company" variant="ghost" size="md">{t("links.company")}</Button>`
- Remove the `BookCallCTA` import and the `expectItems` const; add imports
  `Button` (`@/shared/ui/Button`) and `BRAND`.

**`src/app/[locale]/founder/page.tsx`** — Phase 1h pattern (namespace
`Metadata.founder`, `path: "/founder"`).

Messages — `FounderPage` (full replacement):

en:

```json
"FounderPage": {
	"overline": "Co-founder",
	"name": "Eliaz Bobadilla",
	"role": "Co-founder · Software Engineer",
	"intro": "Eliaz Bobadilla is a software engineer and co-founder of {brand}. He works on backend architecture, AI systems integration, and infrastructure.",
	"story": {
		"heading": "Background",
		"p1": "He started writing code at 14, on real projects rather than tutorials. Over the past decade he has worked across early-stage startups, scale-up teams, and client projects in fintech, fitness, developer tooling, and infrastructure.",
		"p2": "{brand} began as his own client work. As the projects grew, he brought in developers he trusted, and the company became a team with its own clients and products.",
		"p3": "Eliaz remains a hands-on engineer: he designs systems and writes code."
	},
	"links": {
		"personalSite": "Eliaz's personal site",
		"team": "Meet the team",
		"company": "About the company"
	}
}
```

es:

```json
"FounderPage": {
	"overline": "Cofundador",
	"name": "Eliaz Bobadilla",
	"role": "Cofundador · Ingeniero de Software",
	"intro": "Eliaz Bobadilla es ingeniero de software y cofundador de {brand}. Trabaja en arquitectura backend, integración de sistemas de IA e infraestructura.",
	"story": {
		"heading": "Trayectoria",
		"p1": "Empezó a escribir código a los 14 años, en proyectos reales y no en tutoriales. Durante la última década ha trabajado en startups en etapa temprana, equipos en crecimiento y proyectos de clientes en fintech, fitness, herramientas para desarrolladores e infraestructura.",
		"p2": "{brand} empezó como el trabajo del propio Eliaz para clientes. A medida que los proyectos crecieron, sumó a desarrolladores en los que confiaba, y la empresa se convirtió en un equipo con sus propios clientes y productos.",
		"p3": "Eliaz sigue trabajando como ingeniero: diseña sistemas y escribe código."
	},
	"links": {
		"personalSite": "Sitio personal de Eliaz",
		"team": "Conoce al equipo",
		"company": "Sobre la empresa"
	}
}
```

pt:

```json
"FounderPage": {
	"overline": "Cofundador",
	"name": "Eliaz Bobadilla",
	"role": "Cofundador · Engenheiro de Software",
	"intro": "Eliaz Bobadilla é engenheiro de software e cofundador de {brand}. Trabalha com arquitetura backend, integração de sistemas de IA e infraestrutura.",
	"story": {
		"heading": "Trajetória",
		"p1": "Começou a escrever código aos 14 anos, em projetos reais e não em tutoriais. Na última década, trabalhou em startups em estágio inicial, equipes em crescimento e projetos de clientes em fintech, fitness, ferramentas para desenvolvedores e infraestrutura.",
		"p2": "{brand} começou como o trabalho do próprio Eliaz para clientes. Conforme os projetos cresceram, ele trouxe desenvolvedores em quem confiava, e a empresa se tornou uma equipe com clientes e produtos próprios.",
		"p3": "Eliaz continua atuando como engenheiro: projeta sistemas e escreve código."
	},
	"links": {
		"personalSite": "Site pessoal do Eliaz",
		"team": "Conheça a equipe",
		"company": "Sobre a empresa"
	}
}
```

---

### Phase 8 — Copy clean-up on existing pages (messages unless stated)

**8a. `HirePage`**

Replace these keys:

| key             | en                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `overline`      | `Work with us`                                                                                                                                                           |
| `intro`         | `For technical founders and teams who need backend systems, AI integrations, or scalable infrastructure — built by engineers who stay accountable for what they ship.`   |
| `who[3]`        | `You've had work delivered late or below the quality you needed`                                                                                                         |
| `howNote`       | `Once the project starts, you talk directly to the engineers building your system.`                                                                                      |
| `steps[1].body` | `We agree what gets built and what it costs, in writing, before work starts. No surprises after.`                                                                        |
| `steps[2].body` | `The engineers assigned to your project write the code. You get updates as work progresses.`                                                                                |
| `finalBody`     | `Book a short call. We'll understand your problem and tell you honestly whether we're the right fit.`                                                                    |
| `bookCall`      | `Book a Call`                                                                                                                                                            |
| `finalNote`     | `No pressure. Just a direct conversation.`                                                                                                                               |

`why` (replace the 4-item array) — en:

1. `An engineering team accountable for what it builds — on our projects or inside your team`
2. `We build and operate our own products (Requiems API, CompileStrength, BiasMarket) — real systems we own and maintain`
3. `Small team, direct accountability — you know who built what and why`
4. `You work directly with the engineers on your project`

`services` — **append** three items to the existing 4-item array — en:

```json
{
	"title": "Dedicated engineers",
	"description": "Engineers who join your team and work within your codebase and process.",
	"outcome": "Extra engineering capacity for your team"
},
{
	"title": "Long-term partnership",
	"description": "We stay on after launch to maintain and extend what we built.",
	"outcome": "One team that knows your system"
},
{
	"title": "Fractional CTO",
	"description": "Part-time technical leadership for teams without a CTO: architecture decisions, technical roadmap, and hiring input.",
	"outcome": "Technical direction without a full-time hire"
}
```

es:

- `overline`: `Contrata al equipo`
- `intro`: `Para fundadores técnicos y equipos que necesitan sistemas backend, integraciones de IA o infraestructura escalable — construidos por ingenieros que responden por lo que entregan.`
- `who[3]`: `Has recibido trabajo con retraso o por debajo de la calidad que necesitabas`
- `howNote`: `Una vez que el proyecto empieza, hablas directamente con los ingenieros que construyen tu sistema.`
- `steps[1].body`: `Acordamos qué se construye y cuánto cuesta, por escrito, antes de empezar. Sin sorpresas después.`
- `finalNote`: `Sin presión. Solo una conversación directa.`
- `finalBody`: `Agenda una llamada breve. Entenderemos tu problema y te diremos con honestidad si somos el equipo adecuado.`
- `bookCall`: `Agendar llamada`
- `steps[2].body`: `Los ingenieros asignados a tu proyecto escriben el código. Recibes actualizaciones a medida que avanza el trabajo.`
- `why`:
  1. `Un equipo de ingeniería que responde por lo que construye — en nuestros proyectos o dentro de tu equipo`
  2. `Construimos y operamos nuestros propios productos (Requiems API, CompileStrength, BiasMarket) — sistemas reales que son nuestros y que mantenemos`
  3. `Equipo pequeño, responsabilidad directa — sabes quién construyó qué y por qué`
  4. `Trabajas directamente con los ingenieros de tu proyecto`
- `services` (append):
  - `Ingenieros dedicados` / `Ingenieros que se integran a tu equipo y trabajan dentro de tu código y tu proceso.` / `Más capacidad de ingeniería para tu equipo`
  - `Alianza a largo plazo` / `Seguimos después del lanzamiento para mantener y extender lo que construimos.` / `Un equipo que conoce tu sistema`
  - `CTO fraccional` / `Liderazgo técnico a tiempo parcial para equipos sin CTO: decisiones de arquitectura, roadmap técnico y apoyo en contrataciones.` / `Dirección técnica sin una contratación a tiempo completo`

pt:

- `overline`: `Contrate nossa equipe`
- `intro`: `Para fundadores técnicos e equipes que precisam de sistemas backend, integrações de IA ou infraestrutura escalável — construídos por engenheiros que respondem pelo que entregam.`
- `who[3]`: `Você já recebeu trabalho com atraso ou abaixo da qualidade de que precisava`
- `howNote`: `Depois que o projeto começa, você fala diretamente com os engenheiros que constroem seu sistema.`
- `steps[1].body`: `Combinamos o que será construído e quanto custa, por escrito, antes de começar. Sem surpresas depois.`
- `finalNote`: `Sem pressão. Apenas uma conversa direta.`
- `finalBody`: `Agende uma chamada curta. Vamos entender seu problema e dizer com honestidade se somos a equipe certa.`
- `bookCall`: `Agendar chamada`
- `steps[2].body`: `Os engenheiros alocados no seu projeto escrevem o código. Você recebe atualizações conforme o trabalho avança.`
- `why`:
  1. `Uma equipe de engenharia que responde pelo que constrói — nos nossos projetos ou dentro do seu time`
  2. `Construímos e operamos nossos próprios produtos (Requiems API, CompileStrength, BiasMarket) — sistemas reais que são nossos e que mantemos`
  3. `Equipe pequena, responsabilidade direta — você sabe quem construiu o quê e por quê`
  4. `Você trabalha diretamente com os engenheiros do seu projeto`
- `services` (append):
  - `Engenheiros dedicados` / `Engenheiros que se integram ao seu time e trabalham dentro do seu código e do seu processo.` / `Mais capacidade de engenharia para o seu time`
  - `Parceria de longo prazo` / `Continuamos após o lançamento para manter e ampliar o que construímos.` / `Uma equipe que conhece o seu sistema`
  - `CTO fracionado` / `Liderança técnica em tempo parcial para equipes sem CTO: decisões de arquitetura, roadmap técnico e apoio em contratações.` / `Direção técnica sem uma contratação em tempo integral`

(Appended items use the same three keys `title` / `description` / `outcome`,
in that order.)

**8b. `ServiceReasons`**

| key             | en                                                  | es                                                            | pt                                                              |
| --------------- | --------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------- |
| `featuredTitle` | `Direct access to engineers`                        | `Acceso directo a los ingenieros`                             | `Acesso direto aos engenheiros`                                 |
| `featuredBody`  | `You work directly with\nthe engineers on your project` | `Trabajas directamente con\nlos ingenieros de tu proyecto` | `Você trabalha diretamente com\nos engenheiros do seu projeto` |

(`\n` is the JSON escape, as in the existing values.)

**8c. Service FAQ** — `ServiceFAQ.defaults[0..2].a` in messages **and** the
duplicated `sharedFaq[0..2].a` in
`src/features/services/api/service-pages.{en,es,pt}.ts` (lines 36, 40, 44 in
each file). Same text in both places:

`[0].a` (speed):

- en: `It depends on scope. Small fixed-scope projects typically take 1–2 weeks. For larger builds we agree on milestones and dates in writing before we start.`
- es: `Depende del alcance. Los proyectos pequeños de alcance fijo suelen tomar 1–2 semanas. En proyectos más grandes acordamos hitos y fechas por escrito antes de empezar.`
- pt: `Depende do escopo. Projetos pequenos de escopo fixo costumam levar 1–2 semanas. Em projetos maiores, combinamos marcos e datas por escrito antes de começar.`

`[1].a` (deadlines):

- en: `If a date is at risk we tell you early, explain why, and agree with you on how to adjust scope or timeline.`
- es: `Si una fecha está en riesgo te lo decimos con anticipación, te explicamos por qué y acordamos contigo cómo ajustar el alcance o el plazo.`
- pt: `Se uma data estiver em risco, avisamos com antecedência, explicamos o motivo e combinamos com você como ajustar o escopo ou o prazo.`

`[2].a` (startups):

- en: `Yes. We adapt our process to your stage and budget — from a lean MVP to a full product build.`
- es: `Sí. Adaptamos nuestro proceso a tu etapa y presupuesto — desde un MVP acotado hasta un producto completo.`
- pt: `Sim. Adaptamos nosso processo ao seu estágio e orçamento — de um MVP enxuto a um produto completo.`

**8d. `ServicesPage`**

| key                | en                                                                                                    | es                                                                                                                           | pt                                                                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `subtitle`         | `From MVPs to long-running backend systems — planned, built, and maintained by our engineering team.` | `Desde MVPs hasta sistemas backend de larga duración — planificados, construidos y mantenidos por nuestro equipo de ingeniería.` | `De MVPs a sistemas backend de longa duração — planejados, construídos e mantidos pela nossa equipe de engenharia.` |
| `industrySubtitle` | `Services scoped to the requirements of specific sectors.`                                  | `Servicios adaptados a los requisitos de sectores específicos.`                                                          | `Serviços adaptados aos requisitos de setores específicos.`                                                  |

**8e. `ServicePage`**

`overviewBody1` (keeps `{service}`):

- en: `For {service}, we start from your requirements and constraints and build something that can be maintained and extended after launch.`
- es: `En {service}, partimos de tus requisitos y restricciones y construimos algo que se puede mantener y extender después del lanzamiento.`
- pt: `Em {service}, partimos dos seus requisitos e restrições e construímos algo que pode ser mantido e ampliado após o lançamento.`

`overviewBody2`:

- en: `Whether you're a startup launching an MVP or an established company that needs a system that holds up under real use, we scope the work to your stage.`
- es: `Ya seas una startup lanzando un MVP o una empresa establecida que necesita un sistema que aguante el uso real, ajustamos el alcance a tu etapa.`
- pt: `Seja uma startup lançando um MVP ou uma empresa estabelecida que precisa de um sistema que aguente o uso real, ajustamos o escopo ao seu estágio.`

`whatsIncluded`: en `What this can include` · es `Qué puede incluir` · pt
`O que pode incluir`.

`benefits` (replace the 4-item array; keys `title` / `description`):

| #   | en                                                                                                   | es                                                                                                            | pt                                                                                                              |
| --- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 0   | `Written Scope` / `Scope, milestones, and dates agreed in writing before work starts`        | `Alcance por Escrito` / `Alcance, hitos y fechas acordados por escrito antes de empezar`                       | `Escopo por Escrito` / `Escopo, marcos e datas combinados por escrito antes de começar`                         |
| 1   | `Security Built In` / `Authentication, access control, and data handling designed in from the start` | `Seguridad desde el Diseño` / `Autenticación, control de acceso y manejo de datos diseñados desde el inicio`  | `Segurança desde a Concepção` / `Autenticação, controle de acesso e tratamento de dados projetados desde o início` |
| 2   | `Support After Launch` / `Ongoing maintenance and iteration available`                              | `Soporte después del Lanzamiento` / `Ofrecemos mantenimiento e iteración continuos`                             | `Suporte após o Lançamento` / `Oferecemos manutenção e iteração contínuas`                                     |
| 3   | `Room to Grow` / `Architecture sized for today, with a clear path to scale` | `Espacio para Crecer` / `Arquitectura dimensionada para hoy, con un camino claro para escalar` | `Espaço para Crescer` / `Arquitetura dimensionada para hoje, com um caminho claro para escalar` |

**8f. `IndustryPage`** — `IndustryPage.tsx:89` →
`t("whyChooseHeading", { industry: industry.industry, brand: BRAND.name })`
(import `BRAND`). Lines 97-99 already pass `{industry}` to `expertise1Body`;
`expertise2Body`–`expertise4Body` take no params (lines 106, 112, 118) — leave.

Replace these 10 keys inside the existing `IndustryPage` object in each locale
(leave the other keys untouched):

en:

```json
"whyChooseHeading": "Why work with {brand} on {industry} software?",
"expertise1Title": "Direct access to engineers",
"expertise1Body": "Once the project starts, you discuss requirements, constraints, and tradeoffs directly with the engineers building your {industry} software.",
"expertise2Title": "We run software in production",
"expertise2Body": "We build and operate our own SaaS products, so reliability, security, and maintenance are things we deal with every day — not afterthoughts.",
"expertise3Title": "Requirements first",
"expertise3Body": "We ask about the regulatory and data constraints of your sector before proposing an architecture.",
"expertise4Title": "Scoped, predictable delivery",
"expertise4Body": "Scope and milestones agreed in writing. You can start with a small project before committing to a larger one.",
"ctaHeading": "Building software for {industry}?"
```

es:

```json
"whyChooseHeading": "¿Por qué trabajar con {brand} en software de {industry}?",
"expertise1Title": "Acceso directo a los ingenieros",
"expertise1Body": "Una vez que el proyecto empieza, conversas requisitos, restricciones y trade-offs directamente con los ingenieros que construyen tu software de {industry}.",
"expertise2Title": "Operamos software en producción",
"expertise2Body": "Construimos y operamos nuestros propios productos SaaS, así que la confiabilidad, la seguridad y el mantenimiento son cosas con las que lidiamos todos los días — no algo que se ve al final.",
"expertise3Title": "Primero los requisitos",
"expertise3Body": "Preguntamos por las restricciones regulatorias y de datos de tu sector antes de proponer una arquitectura.",
"expertise4Title": "Alcance definido, entrega predecible",
"expertise4Body": "Alcance e hitos acordados por escrito. Puedes empezar con un proyecto pequeño antes de comprometerte con uno más grande.",
"ctaHeading": "¿Construyes software para {industry}?"
```

pt:

```json
"whyChooseHeading": "Por que trabalhar com {brand} em software de {industry}?",
"expertise1Title": "Acesso direto aos engenheiros",
"expertise1Body": "Depois que o projeto começa, você discute requisitos, restrições e trade-offs diretamente com os engenheiros que constroem seu software de {industry}.",
"expertise2Title": "Operamos software em produção",
"expertise2Body": "Construímos e operamos nossos próprios produtos SaaS, então confiabilidade, segurança e manutenção são coisas com que lidamos todos os dias — não algo deixado para depois.",
"expertise3Title": "Requisitos primeiro",
"expertise3Body": "Perguntamos sobre as restrições regulatórias e de dados do seu setor antes de propor uma arquitetura.",
"expertise4Title": "Escopo definido, entrega previsível",
"expertise4Body": "Escopo e marcos combinados por escrito. Você pode começar com um projeto pequeno antes de se comprometer com um maior.",
"ctaHeading": "Construindo software para {industry}?"
```

**8g. `src/features/services/model/services.ts`** (English-only data)

| line | new `description`                                                                                 |
| ---- | ------------------------------------------------------------------------------------------------- |
| 60   | `Backend systems built for real load: APIs, databases, queues, and infrastructure.`               |
| 73   | `Custom web applications built for performance and maintainability.`                              |
| 115  | `Healthcare software designed around privacy, security, and regulatory requirements.`             |
| 239  | `Financial software built with security and regulatory requirements in mind.`                     |
| 335  | `AI features integrated into real products — reliable output, bounded behavior, clear fallbacks.` |

**8h. `PricingPage`**

`pricingNote`:

- en: `Estimate only — final scope and price are agreed in writing.`
- es: `Solo una estimación — el alcance y el precio finales se acuerdan por escrito.`
- pt: `Apenas uma estimativa — o escopo e o preço finais são combinados por escrito.`

`whyItems` (replace the 4-item array; keys `title` / `desc`):

| #   | en                                                                             | es                                                                                          | pt                                                                                         |
| --- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 0   | `Direct Communication` / `You talk to the engineers on your project`          | `Comunicación Directa` / `Hablas con los ingenieros de tu proyecto`                         | `Comunicação Direta` / `Você fala com os engenheiros do seu projeto`                       |
| 1   | `Peru Time (UTC−5)` / `Working hours overlap with US time zones`              | `Hora de Perú (UTC−5)` / `Nuestro horario laboral coincide con el de EE. UU.`   | `Horário do Peru (UTC−5)` / `Nosso horário de trabalho coincide com o dos EUA`          |
| 2   | `Written Scope` / `Scope and price are agreed in writing before work starts`  | `Alcance por Escrito` / `El alcance y el precio se acuerdan por escrito antes de empezar`   | `Escopo por Escrito` / `O escopo e o preço são combinados por escrito antes de começar`    |
| 3   | `LATAM Rates` / `Engineering billed at Latin American rates`                  | `Tarifas LATAM` / `Ingeniería a tarifas de Latinoamérica`                                   | `Tarifas LATAM` / `Engenharia a preços da América Latina`                                  |

**8i. `BlogPostPage`**

| key                     | en                                                                                | es                                                                                                 | pt                                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `enterpriseAPIsHeading` | `Need data APIs?`                                                                 | `¿Necesitas APIs de datos?`                                                                        | `Precisa de APIs de dados?`                                                                          |
| `enterpriseAPIsBody`    | `Requiems API: email validation, location, finance, and utility APIs behind one key.` | `Requiems API: APIs de validación de email, ubicación, finanzas y utilidades con una sola clave.` | `Requiems API: APIs de validação de e-mail, localização, finanças e utilidades com uma única chave.` |
| `devServicesBody`       | `Talk to our team about your next product.`                                  | `Habla con nuestro equipo sobre tu próximo producto.`                                         | `Fale com nossa equipe sobre o seu próximo produto.`                                           |

**8j. `ServiceEstimateCTA`** (the `<gold>` tags are rich-text markers the
component already handles — keep them)

| key      | en                                                                                                                              | es                                                                                                                                   | pt                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `body`   | `Tell us what you need and we'll send a written proposal with <gold>scope</gold>, <gold>timeline</gold>, and <gold>cost</gold>.` | `Cuéntanos qué necesitas y te enviaremos una propuesta escrita con <gold>alcance</gold>, <gold>plazos</gold> y <gold>costo</gold>.` | `Conte-nos do que você precisa e enviaremos uma proposta escrita com <gold>escopo</gold>, <gold>prazo</gold> e <gold>custo</gold>.` |
| `button` | `BOOK A CALL`                                                                                                                   | `AGENDAR LLAMADA`                                                                                                                    | `AGENDAR CHAMADA`                                                                                                                  |

(`subheading` unchanged.)

**8k. `BookConfirmedPage`** (every booking lands here, including intro calls —
Ale takes them)

| key                    | en                                                                       | es                                                                            | pt                                                                              |
| ---------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `subtitle`             | `We'll use the time to understand what you're building.`                 | `Usaremos la llamada para entender qué estás construyendo.`                   | `Vamos usar a chamada para entender o que você está construindo.`               |
| `preCallItems[2].body` | `We can handle the messy truth. It'll make the conversation more useful.` | `Cuéntanos las cosas como son, aunque estén desordenadas. La conversación será más útil.` | `Conte as coisas como elas são, mesmo que estejam bagunçadas. A conversa será mais útil.` |

---

### Phase 9 — SEO: remaining metadata, sitemap, OG image

**9a. `src/app/[locale]/layout.tsx`** — `generateMetadata` uses the Phase 1h
pattern with namespace `Metadata.home`; keep `keywordSets: ["core", "mvp"]` and
`path: "/"`; `additionalKeywords: ["software engineering company", "SaaS products", "AI integration"]`;
**delete** the `ogImage` override (line 33).

**9b. Other route metadata** — drop the hard-coded `— Bobadilla Tech` suffix
(the helper appends `| Bobadilla Tech`). Import `SITE_NAME` from
`~/shared/lib/seo` **only** in the files marked ★ (elsewhere it would be an
unused import).

| File                                        | Change                                                                                                                                                                                                                                                                                              |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ★ `case-studies/page.tsx:13,15`             | title `"Case Studies"`; description `` `Systems built end-to-end by ${SITE_NAME}: CompileStrength (AI fitness SaaS) and Requiems API (multi-language API platform) — both our own products.` ``                                                                                                      |
| `case-studies/compilestrength/page.tsx:13`  | title `"CompileStrength — Case Study"`                                                                                                                                                                                                                                                              |
| `case-studies/requiems-api/page.tsx:13`     | title `"Requiems API — Case Study"`                                                                                                                                                                                                                                                                 |
| ★ `start-small/page.tsx:13,15`              | title `"Start Small"`; description `` `A low-risk way to work with ${SITE_NAME}. Fixed scope, fixed price starter projects from $400. See the quality before committing to anything larger.` ``                                                                                                      |
| `system-audit/page.tsx:13`                  | title `"System Audit & Execution Plan"`                                                                                                                                                                                                                                                             |
| `hire/page.tsx:13,15`                       | title `"Work With Us"`; description `"An engineering team for technical founders. Backend systems, AI integrations, and scalable infrastructure. Start with a small project or book a call."`                                                                                             |
| `pricing/page.tsx:13`                       | title `"Pricing Calculator"`                                                                                                                                                                                                                                                                        |
| ★ `blog/page.tsx:19`                        | description becomes a template literal ending `` …best practices from the ${SITE_NAME} team.` ``                                                                                                                                                                                                    |
| ★ `help/page.tsx:14`                        | description `` `Every month ${SITE_NAME} supports a new cause — a rescued pet, a person in need, or a social project — through our work.` ``                                                                                                                                                        |
| `services/page.tsx:16,24`                   | description `"Software engineering services: full-stack development, backend engineering and infrastructure, AI integration, and MVP builds — planned, built, and maintained by our engineering team."`; **delete** the `ogImage` line and remove `BASE_URL` from the import on line 2              |
| ★ `services/[slug]/page.tsx:61,68,71`       | description `` `${service.description} Planned, built, and maintained by the ${SITE_NAME} engineering team.` ``; keyword `"expert developers"` → `"software engineering"`; **delete** the `ogImage` line; import on line 7 becomes `{ generateSEOMetadata, SITE_NAME }`                       |
| ★ `services/all/[industry]/page.tsx:37,48`  | description `` `${industry.description} ${industry.industry} software planned, built, and maintained by the ${SITE_NAME} engineering team.` ``; **delete** the `ogImage` line; import on line 5 becomes `{ generateSEOMetadata, SITE_NAME }` (line 48 is the only use of `BASE_URL`) |

**9c. Sitemap** — add to `staticPages` in `sitemap.ts`, same style
(`lastModified: currentDate`, `changeFrequency: "monthly"`):

| url suffix                      | priority |
| ------------------------------- | -------- |
| `/company`                      | 0.9      |
| `/products`                     | 0.9      |
| `/team`                         | 0.7      |
| `/case-studies`                 | 0.8      |
| `/case-studies/compilestrength` | 0.7      |
| `/case-studies/requiems-api`    | 0.7      |
| `/hire`                         | 0.8      |
| `/start-small`                  | 0.7      |
| `/system-audit`                 | 0.7      |

`/founder` is intentionally left out.

**9d. Default OG image (B1)**

- New `scripts/generate-og-default.ts` = copy of `scripts/generate-og-help.ts`
  with these fields changed (colours identical):

  ```ts
  badge: "SOFTWARE ENGINEERING",
  heading: "We build software\nand we run it",
  subtitle: "Client engineering · Our own products · Open source",
  footerText: "bobadilla.tech",
  outPath: join(__dirname, "../public/og-default.png"),
  ```

- `package.json` scripts: add
  `"generate:og:default": "tsx scripts/generate-og-default.ts"`.
- Run `pnpm generate:og:default`; commit `public/og-default.png` (1200×630).

---

### Phase 10 — Guard tests

New `src/shared/lib/messages.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import en from "../../../messages/en.json";
import es from "../../../messages/es.json";
import pt from "../../../messages/pt.json";
import { BRAND } from "./brand";
```

```ts
function flatten(obj: unknown, prefix = "", out = new Map<string, string>()) {
	if (typeof obj === "string") out.set(prefix, obj);
	else if (obj && typeof obj === "object")
		for (const [k, v] of Object.entries(obj))
			flatten(v, prefix ? `${prefix}.${k}` : k, out);
	return out;
}

const locales = { en: flatten(en), es: flatten(es), pt: flatten(pt) };

// Keys whose callers pass `brand`. Keep sorted.
const BRAND_PATHS = [
	"CompanyPage.intro",
	"CompanyPage.origin.p1",
	"Footer.copyright",
	"FounderPage.intro",
	"FounderPage.story.p2",
	"IndustryPage.whyChooseHeading",
	"Metadata.company.description",
	"Metadata.founder.description",
	"Metadata.home.description",
	"Metadata.home.title",
	"Metadata.team.description",
];

describe("messages", () => {
	it("has the same keys in every locale", () => {
		const keys = [...locales.en.keys()].sort();
		expect([...locales.es.keys()].sort()).toEqual(keys);
		expect([...locales.pt.keys()].sort()).toEqual(keys);
	});

	it("contains no brand literals", () => {
		for (const map of Object.values(locales))
			for (const [path, value] of map) {
				expect(value, path).not.toContain(BRAND.name);
				expect(value, path).not.toContain(BRAND.shortName);
			}
	});

	it("uses {brand} only where a caller passes it", () => {
		for (const map of Object.values(locales))
			expect(
				[...map]
					.filter(([, value]) => value.includes("{brand}"))
					.map(([path]) => path)
					.sort()
			).toEqual(BRAND_PATHS);
	});
});
```

Notes: arrays flatten to numeric indexes (`StatsBar.stats.0.title`); the only
non-string leaves are `null` badges in `NalaCausePage.tiers`, at the same
paths in every locale. No parity exemptions are needed because `PolladaPage`
was deleted in 1i. A missing `{brand}` argument never throws: with no values
object next-intl renders the literal `{brand}`; with a partial values object
it logs `FORMATTING_ERROR` and renders the key path (e.g. `Footer.copyright`)
— hence this allow-list.

Expected after this phase: `pnpm test` → **62 tests in 4 files**.

---

### Phase 11 — Docs

- `docs/core/architecture.md` — add a section **"Brand & voice"** before "Key
  Files Reference": brand strings come from `src/shared/lib/brand.ts`; never
  write the company name in `messages/*.json` (use `{brand}` and pass
  `BRAND.name`; add the key to the allow-list in `messages.test.ts`); write
  es/pt copy without an article before `{brand}`; the eight voice rules from
  §3.3; the founder rule from §3.4. Add `src/shared/lib/brand.ts` to the Key
  Files table.
- `claude.md` — under "🎨 Design System", add a short "Brand" subsection with
  the three brand-string rules only (source of truth `brand.ts`; `{brand}` +
  allow-list instead of literals; no article before `{brand}` in es/pt).
- `readme.md:12` — `Bobadilla Technologies’ official website and portfolio` →
  `Bobadilla Tech's official website`.

---

### Phase 12 — Verification

```bash
npx tsc --noEmit            # clean
pnpm test                   # 62 tests in 4 files, all green
pnpm lint                   # no NEW errors (1 pre-existing error expected)
pnpm build                  # next build + OpenNext bundle
```

Grep gates — each must print nothing:

```bash
grep -rnE "Bobadilla Tech|Boba Tech" src messages --include='*.ts' --include='*.tsx' --include='*.json' | grep -v "src/shared/lib/brand.ts" | grep -v "\.test\.ts"
grep -rnE "CAL_LINKS\.(ale|eliaz)|email\.(ale|eliaz)|TWITTER_HANDLE|FOOTER_LINKS\b|WhyBobatech|requiems\.xyz" src next.config.js messages
grep -rniE "world.class|top latam|100\+|24/7|client satisfaction|HIPAA|SOC ?2|cutting.edge|enterprise.grade|junior|limited availability|guarantee" messages/en.json src/features/services/model src/features/home src/features/team src/app
grep -rniE "clase mundial|classe mundial|24/7|HIPAA|SOC ?2|junior|júnior|garantiz|garantim|garantid" messages/es.json messages/pt.json
grep -rnE "og-home|og-services|og-service-|og-industry-|logo\.svg" src
```

Manual (`pnpm dev`), in **en, es, pt**, at 375 / 768 / 1280 / 1440 px:

- [ ] `/` — each hero row fits on one line at 375 px; badge is one or two
      centred lines; subtitle sits above the button; sections in the new
      order; facts-card titles (`3`, `20+`, `UTC−5`, `$400`) each sit on one
      line inside the card padding at 375, 768 and 1024 px.
- [ ] Navbar — hamburger below 1280 px; at 1280 px the 5 links + CTA fit on
      one row in es and pt; Company dropdown has 5 entries and no Founder;
      Tools / APIs open `requiemsapi.com`.
- [ ] Footer — all labels localized; one mailbox (`ale@`); click every link,
      none 404.
- [ ] `/company`, `/products`, `/team`, `/founder`, the footer copyright
      line, and `/services/all/healthcare` — no literal `{brand}`, `{founder}`
      or `{name}` and no raw key path (e.g. `CompanyPage.origin.p1`) visible
      on the page or in `<title>` / meta description; no `MISSING_MESSAGE` or
      `FORMATTING_ERROR` in the dev console.
- [ ] Titles (en): `Company | Bobadilla Tech`, `Products | Bobadilla Tech`,
      `Team | Bobadilla Tech`, `Eliaz Bobadilla — Co-founder | Bobadilla Tech`.
- [ ] `/team` shows Alexandra Flores, Eliaz Bobadilla and Leonardo Estacio
      (with photos) and Carlos Bonifacio (no photo), three
      anonymous engineering cards, and no "Extended network" section.
- [ ] `/about` redirects to `/company` in each locale.
- [ ] `/help/nala-2026` — navbar logo still swaps to the dark variant.
- [ ] `/services/all/healthcare` — heading reads "Why work with Bobadilla Tech
      on Healthcare software?".
- [ ] View source on `/en`: `<title>` is `Bobadilla Tech — Software
      Engineering Company`; `og:image` content is
      `https://bobadilla.tech/og-default.png`, and
      `http://localhost:3000/og-default.png` returns a 1200×630 PNG; JSON-LD
      has `addressLocality: "Lima"`, `addressCountry: "PE"`, `foundingDate`
      and a `founder` array with two people.
- [ ] Contact section shows a single booking button, "Book an intro call".

---

### Phase 13 — Trim this document, then (and only then) commit it

Run this **after** Phases 1–12 are complete and verified. Until it is done,
this file must stay out of every commit.

1. Delete §2.2 (claims audit) and replace it with one sentence: "Unsupported
   marketing claims were removed or softened; see the git history of
   `messages/*.json` for the exact changes."
2. Delete §7 (before-launch notes) and §8 (decisions and open questions) —
   hand their still-open items to the owner in the final chat summary instead.
3. Delete §10 (review log).
4. In §2.1 remove row F3 (it discusses an individual's photo and title) and in
   Phase 6 remove the "Decided" paragraph's reference to unconfirmed roster
   members; keep the technical instructions.
5. Remove the per-locale copy blocks if you want a shorter record — the copy
   now lives in `messages/*.json` — but keep §1, §3, §4, §2.3, §2.4 and the
   phase headings with their file lists, as the design record.
6. Remove the "DO NOT COMMIT" banner, set **Status** to "implemented", re-read
   the result top to bottom for names of people or candid remarks, and commit
   it in its own commit (`docs: brand repositioning design record`).

---

## 6. Files touched

**New:** `src/shared/lib/brand.ts` · `src/shared/lib/messages.test.ts` ·
`src/features/home/components/WhatWeDo.tsx` ·
`src/features/home/components/EngineeringPrinciples.tsx` ·
`src/features/company/pages/CompanyPage.tsx` ·
`src/app/[locale]/company/page.tsx` ·
`src/features/products/model/products.ts` ·
`src/features/products/pages/ProductsPage.tsx` ·
`src/app/[locale]/products/page.tsx` · `src/features/team/model/team.ts` ·
`scripts/generate-og-default.ts` · `public/og-default.png`

**Deleted:** `src/features/home/components/WhyBobatech.tsx` · message
namespaces `WhyBobatech`, `PolladaPage`, `PricingSection`

**Modified:** `messages/{en,es,pt}.json` · `src/shared/lib/{constants,seo}.ts`
· `src/shared/components/{Navbar,Footer,CTABand}.tsx` ·
`src/shared/ui/BookCallCTA.tsx` · `src/app/sitemap.ts` ·
`src/app/[locale]/{layout,page}.tsx` · route `page.tsx` for `founder`, `team`,
`hire`, `pricing`, `start-small`, `system-audit`, `blog`, `help`,
`case-studies` (×3), `services` (×3), `book/confirmed` ·
`src/features/home/{index.ts,components/{Hero,StatsBar,FAQ}.tsx}` ·
`src/features/{founder,team,hire,system-audit}/pages/*.tsx` ·
`src/features/case-studies/pages/{CompileStrength,RequiemsApi}Page.tsx` ·
`src/features/help/pages/NalaCausePage.tsx` ·
`src/features/leads/{components/ContactForm.tsx,api/email-notification.ts}` ·
`src/features/pricing/components/PricingCalculator.tsx` ·
`src/features/services/{model/services.ts,api/service-pages.{en,es,pt}.ts,pages/{IndustryPage,ServicesPage,ServicePage}.tsx,components/{RichServicePage,ServiceHero,ServiceEstimateCTA}.tsx}`
· `next.config.js` · `package.json` · `docs/core/architecture.md` ·
`claude.md` · `readme.md`

---

## 7. Before launch — outside this repo (human)

These are visible from links this plan adds (footer "Open Source",
`/company`, `/products`) and still tell the old story:

- GitHub org tagline: "Engineering world-class digital products."
- This repo's description: "Next.js agency landing page running at the edge".
- `studio-bobadilla-tech-blogs` description: "Bobadilla's Blog".
- The founder's personal site repo (`ultirequiem.xyz`) lives in the company
  org.
- LinkedIn / Instagram bios; blog author records in Sanity.
- Add a LICENSE to `rori18n` and `requiems-api-clients` if they should be
  listed as open source (Q4). This site's repo also has no license — the copy
  calls it "public", never "open source"; keep it that way.
- Five of the repos listed on `/products` still set their GitHub homepage (and
  some README links) to the dead `requiems.xyz`; point them at
  `requiemsapi.com`.
- The Requiems API team page links to this site as "Bobadilla Technologies"
  (`apps/dashboard/app/views/home/team.html.erb` in the Requiems repo) while
  this site says "Bobadilla Tech" — pick one spelling there. It also does not
  list Carlos. Role titles differ between the two sites on purpose (roles are
  per product).
- **This repository is public.** Decided: the plan is not committed until it
  has been trimmed (Phase 13).

---

## 8. Decisions and open questions

### 8.1 Decided by the company (2026-10-12) — already applied above

| Topic                 | Answer                                                                                             | Applied in                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Alexandra Flores ("Ale") | Product co-founder and CEO. Main company contact. Takes intro calls. Not an engineer.              | `/team` Leadership card; `Contact.bookCallDesc`; single mailbox `ale@`; old "CRO" wording gone |
| Eliaz Bobadilla       | Co-founder (not sole founder) and software engineer.                                               | `/team` card, `/founder` page, `Metadata.founder`, `CompanyPage.origin`, JSON-LD `founder` array |
| Carlos Bonifacio      | Software engineer; listed by name.                                                                 | `team.ts`, `TeamPage.leadership.items.carlos` (software engineer)                           |
| Leonardo Estacio      | Software engineer; listed by name with photo and LinkedIn (same person as on the Requiems API team page). | `team.ts`, `TeamPage.leadership.items.leonardo`                                    |
| Booking               | **Every** booking button goes to Alexandra: `cal.com/alexandra-flores/book-a-strategy-call`.       | `CAL_LINKS.intro` and `.technical` (same URL; names kept so a separate engineer link can be added later) |
| Roles across sites    | People hold different roles on different products (e.g. on Requiems API), so titles differ between sites on purpose. | No change needed; see §7 for the one real mismatch                                 |
| Design doc            | Must not be committed until trimmed.                                                               | Banner at the top; Phase 13                                                                  |
| Products              | Three SaaS: CompileStrength, BiasMarket, Requiems API.                                             | `products.ts`, `ProductsPage`, `StatsBar` ("3"), `WhatWeDo`, `HirePage.why[1]`, metadata      |
| How the team works    | Confirmed: engineers on a project set its technical direction; scope/price agreed in writing; same engineers start to finish. | `TeamPage.collaboration`, `CompanyPage.origin.p2`, service benefits               |
| Location / founding   | Lima, Peru. Founded 2025. No legal entity name yet.                                                | Hero badge, `/company` facts, JSON-LD (`addressLocality`, `foundingDate`). The year is in structured data only, not in visible copy — it is true, but leading with "2025" works against reading as established. |
| Service lines         | Dedicated engineers and long-term partnerships are offered. Fractional CTO is offered too.         | `HirePage.services` (7 items), `WhatWeDo.services.items`                                      |
| Requiems API domain   | Moved permanently to `requiemsapi.com`.                                                            | `EXTERNAL_LINKS`, redirect, `products.ts`                                                    |
| Display name          | Left to recommendation → **keep "Bobadilla Tech"** for now.                                        | `brand.ts`. Rationale: the domain, search results and backlinks all carry it; changing the written name without the domain creates two brands. The logo already says "boba tech", so the soft transition has started; do the rename as one deliberate step (name + domain + mailboxes) — after this plan it is a one-line code change. |
| Navbar / hero         | Left to recommendation → Products replaces Contact on desktop; headline "WE BUILD / SOFTWARE / AND WE RUN IT". | Phases 2, 3                                                                       |

**On "position as more mature":** the plan does this through evidence a
visitor can check — three live products, public code, a named CEO, written
engineering practices, real prices — not through numbers. "100+ projects",
"100% satisfaction" and "24/7 support" stay removed: with a handful of clients
they are not true, the brief's own rule is to flag rather than invent, and a
single prospect asking "which 100?" costs more credibility than the number
buys. If you can share real figures (Q11), they go on the homepage.

### 8.2 Still open (each has a shipped DEFAULT; none blocks implementation)

| #   | Question                                                                                                                                                                                                                                              | DEFAULT in this plan                                                                           | Where the answer lands                              |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Q1  | **Roster details.** Carlos Bonifacio's focus, one-line bio, photo and links. A one-line bio for Leonardo. Anyone else to list? | Leonardo and Carlos shown as "Software Engineer" without bios (Carlos without photo); three anonymous discipline cards. | `team.ts`, `TeamPage.leadership` / `people`         |
| Q2  | **Extended network** = the section on today's team page claiming "5–8 trusted specialists" you bring in for mobile, DevOps, ML, design, QA and compliance work. Do those people exist and work with you today?                                          | Section hidden.                                                                                | `SHOW_EXTENDED_NETWORK` in `team.ts`                |
| Q3  | Specific claims left on the site and flagged in §2.2 (MVP-page stats, "days or weeks, not months", "quote within 24 hours", "AA-compliant", …). Which System Audit price is right ($600–$1,000 or $1,000–$2,000)?                                       | Left as they are.                                                                              | `service-pages.*.ts`, `StartSmallPage`, `HirePage`  |
| Q4  | BiasMarket: a logo file, and a one-line description you prefer? Should the public `internal-tools` repo be shown as internal tooling? `holidays-per-country` credits Nager.Date as its data source — OK to list?                         | BiasMarket card without logo; description from its own site and README.                     | `products.ts`, `ProductsPage.items.biasMarket`      |
| Q7  | Is +51 902 482 231 a company line? Does the X handle `bobadillatech` (used by blog share links) exist? Keep "Eliaz Bobadilla" as a portfolio example on `/help/nala-2026`?                                                                              | All left as they are.                                                                          | `CONTACT.phone`, `NalaCausePage`                    |
| Q11 | Client work: any client or testimonial you may name? If not, may we state the number of client engagements, sectors and system types without names?                                                                                                    | Nothing stated.                                                                                | new section on `/company` and `/`                   |
| Q13 | Fractional CTO: who delivers it? If it is Eliaz, the card is fine as written (it names no one), but the brief asks not to position him as a manager-for-hire — confirm you are comfortable. "Seasoned" was left out because the site can't yet show who. | Service listed without naming anyone.                                                          | `HirePage.services[6]`                              |
| Q16 | How are dedicated engineers and long-term partnerships priced, so `/hire` can say so?                                                                                                                                                                  | No pricing shown for them.                                                                     | `HirePage.services`                                 |

---

## 9. Out of scope — recommended follow-ups

1. **Service taxonomy.** The 8 homepage services and ~30 SEO-style industry
   pages read as a generic agency catalogue and don't match the six service
   lines. Their remaining claims are the FLAG rows in §2.2.
2. **Localized metadata** for the routes in Phase 9b (English-only today), the
   hard-coded-English `SystemAuditPage.tsx`, and English-only service /
   industry names (es/pt render e.g. "software de Healthcare").
3. **Sitemap / hreflang.** With `localePrefix: "always"`, every sitemap URL
   redirects (`/pricing` → `/en/pricing`); no `hreflang` alternates;
   `LOCALE_MAP.es` is `es_ES` for a Peruvian company.
4. **`Button to=` uses `next/link`**, not the locale-aware `Link`, so internal
   buttons take a redirect hop through the middleware.
5. **Founder essays** (the first-person material removed here) fit
   `ultirequiem.xyz` or the company blog under his byline.
6. `package.json` name `boba-tech`, `wrangler.jsonc` name `bobadilla-work`,
   the `contactSchema.test.ts` fixture string, the pre-existing lint error in
   `RichServicePage.tsx:32`, typo "PITBALLS" in `service-pages.en.ts:647`.

---

## 10. Review log

- **Round 1 (3 reviewers: technical, implementer dry-run, brand/copy).**
  Fixed: phase ordering so `tsc` passes after every phase (footer, org schema
  and `Metadata` messages moved into Phase 1); four wrong line references;
  brand-literal gate failures (`PolladaPage`, test fixture); missing vitest
  import; desktop nav breakpoint `lg` → `xl`; team default no longer ships
  unconfirmed photos or names only the founder; "you only talk to engineers"
  claims scoped to "once a project starts" (site has a sales contact);
  unverifiable practice claims narrowed to this repo; "30+" → "20+";
  es "compromisos" → "trade-offs" and other es/pt corrections; pt/es copy made
  article-free around `{brand}`; hero headline changed to cover both pillars;
  added missed claims (service FAQ timelines, pricing "why" items, estimate
  CTA scarcity, blog CTA) and new questions Q15–Q16.
- **Round 2 (3 fresh reviewers).** Technical and implementer reviews: no
  BLOCKER/MAJOR; applied their minors (unused `coreMembers` const and lucide
  imports, key names spelled out, full test code, `UTC−5` card overflow at
  768 px, expected titles). Brand review: replaced two unlicensed repos in the
  open-source list; "Extended network" hidden by default; founder page copy
  rewritten so it neither asserts where he works nor reads as a demotion;
  removed "not a sales call" / "fixed price" wording that contradicted other
  pages; single booking button while both links are the same URL; further
  es/pt corrections (ambiguous "seu", "se solapa", "MVP ágil"); added
  questions on licenses, phone line, pricing, and Eliaz's title.
- **Round 3 (2 reviewers).** Technical/implementer: no BLOCKER/MAJOR for the
  second round running; applied six minors (map keys, link conditions, an
  ambiguous docs instruction, one audit sentence). Brand: replaced a repo
  that turned out to be a fork of third-party work; removed "the engineers
  who scope the work write the code" (combined with the booking link it
  implied the founder codes every project); founder page no longer asserts
  where he does his engineering; small es/pt fixes.
- **Round 4 (final copy review).** 0 BLOCKER, 1 MAJOR, 4 MINOR — all applied:
  one open-source description overstated coverage; a continuity claim
  rephrased as a practice and added to Q5; two CTA labels aligned with what
  the click actually does; US-English "agree on". Founder mentions and es/pt
  came back clean.
- **Company answers applied (2026-10-12).** Alexandra is co-founder/CEO and
  main contact → Leadership section on `/team`, single mailbox, intro-call
  copy; three products (BiasMarket added); Lima; fractional CTO restored as a
  company service on `/hire`; §8 split into decided / still open. These edits
  were validated mechanically (JSON blocks, locale parity) and by one focused
  review round.
- **Second batch of answers (2026-10-12).** Eliaz is co-founder; Alexandra's
  surname is Flores; Carlos Bonifacio added to the team; "do not commit before
  trimming" banner and Phase 13 added. Not independently reviewed — validated
  mechanically only (JSON blocks, locale parity, `{brand}` paths).
- **Third batch of answers (2026-10-12).** All booking buttons go to
  Alexandra's Cal.com link; Leonardo Estacio added to the team; LinkedIn URLs
  taken from the Requiems API repo. Mechanical validation only.
