# CLAUDE.md — Oyster Group Website Refresh Brief

> **Audience:** A coding agent (Claude Code / Cursor) building this site.
> **Brand:** Oyster Group — strategic communications, government relations & crisis management.
> **Scope:** A **multi-page, content-driven website** built on **Next.js (App Router) + Sanity CMS** — routed pages, reusable templates, SSG/ISR, and the dynamic features in §7A. Not a single-page site. Stack rationale and schemas live in §7A.1.
> **Goal:** A prestige advisory-firm website blending **Hakluyt's** restraint and editorial pacing with **Brunswick's** confidence and clarity, expressed entirely through the **Oyster Group system** (Ink · Shell · Gold, Arial, and the dot/dot-pattern/rule devices).
> Lead with a **bold typographic hero**, signal **prestige**, explain **services**, and showcase **people**.

---

## 0. How to use this file

- Treat every rule here as a constraint, not a suggestion. When in doubt, choose **less**: less copy, less ornament, more whitespace.
- **Style only through the tokens in §3.** Never hardcode a hex value or font literal in a component. A rebrand should be a one-file change.
- The Oyster brand has three signature devices — the **dot pattern**, the **gold dot**, the **gold rule**. Use them exactly as specified in §5. Restraint is the rule: one of each is plenty.
- Build mobile-first, then scale up. Every section must degrade gracefully to a single column.
- Accessibility (WCAG 2.2 AA) and performance are acceptance criteria, not nice-to-haves (see §10).

---

## 1. Brand positioning & voice

The design must read as **discreet confidence** — and must feel **warm, never stark**. Two web references, one brand system:

| Reference | What we borrow | What we leave behind |
|---|---|---|
| **Hakluyt** | Tonal restraint ("whisper, don't shout"), generous whitespace, editorial pacing, calm | Near-total opacity (hidden content, almost no copy) — too obscure for our goals |
| **Brunswick** | Confident headline voice, clear service explanation, surfaced people & work, structured nav | Density and busier hero — we want more air |

**The blend, in one line:** *Brunswick's clarity, delivered with Hakluyt's restraint — built in Oyster's warm Ink-and-Shell system.*

**Oyster's three governing principles (from the brand guide) — these override anything else:**
1. **Lead with space.** Generous margins, clear hierarchy. Let one idea own each surface rather than crowding the frame.
2. **Gold is punctuation.** Treat Gold like a full stop, not a highlighter. A single accent reads louder than many.
3. **Warm, never stark.** Build on Shell and Ink. The warmth of the off-white is what makes the system feel like ours — **never use pure white (`#FFFFFF`) as the page background.**

**Copy voice:** Short, declarative, unhurried. Sentence case in body. The brand signs statements with a **gold full stop** — headlines and the logo end on the gold dot (§5).

---

## 2. Information architecture — **this is a multi-page website**

This is **not** a single-page site. Build distinct, routed pages with shared header/footer and reusable templates. The homepage (§7) is one of many surfaces.

### 2.1 Sitemap

```
/                         Home (§7)
/about                    About — who we are, values, approach
  /about/values           Values (optional sub-page; Oyster's 3 principles)
  /about/social-impact    Social impact / community
/services                 Services overview (index of offerings)
  /services/crisis-and-issues-management
  /services/corporate-communications
  /services/government-advocacy
  /services/reputation-management
  /services/[slug]        Template for any additional service (e.g. media-training)
/crisis                   Crisis Management — dedicated section (hotline + readiness quiz)
  /crisis/readiness-quiz  Standalone quiz route (also embedded on /crisis)
/people                   People index (leadership + team grid)
  /people/[slug]          Individual bio page (dynamic, per person)
/work                     Work / case studies index (filterable)
  /work/[slug]            Individual case study (dynamic)
/insights                 Insights index (feed, filterable, paginated)
  /insights/[slug]        Individual article (dynamic)
  /insights/category/[c]  Category/sector archive
/contact                  Contact — form, offices, email
/careers                  Careers / Join us (+ optional /careers/[slug] roles)
/offices                  Offices (locations across Canada)
/search                   Search results
/privacy, /terms, /accessibility, /modern-slavery   Legal/utility
/404, /500                Error pages
```

Adjust service slugs to Oyster's actual offering names; the three above are the working set (strategic communications, government relations, crisis management).

### 2.2 Page templates (build these as reusable layouts)

- **T1 — Home** (§7): video hero + sectioned overview.
- **T2 — Overview/index page** (About, Services, Offices): hero band + structured content + onward links.
- **T3 — Listing/feed page** (Insights, Work, People, Careers): filter/sort controls + responsive card grid + pagination/load-more.
- **T4 — Detail/article page** (insight, case study, bio, service, role): focused single-column reading layout, `--maxw-prose`, related-items strip at the end.
- **T5 — Contact/form page**: form + supporting info (offices, email, map optional).
- **T6 — Utility** (search results, legal, 404/500): minimal, on-brand.

Every template shares the global header (§6), footer (§7.9), brand tokens (§3), and devices (§5). Headers on internal pages use a compact **Shell or Ink band** (no video) with a Display/Heading title closing on the gold dot — video is **home-only**.

### 2.3 Primary nav (top bar, see §6)

- **About · Services · Crisis · People · In the News · Contact**
- **Persistent crisis affordance:** a small, always-visible **"In crisis? →"** link (or a discreet Gold-dotted button) in the header on every page, routing to `/crisis` and exposing the urgent hotline. This is the one place Gold may act as a wayfinding signal — urgency justifies it.

Footer holds secondary links: offices, careers, social impact, legal/privacy, LinkedIn, plus a repeat of the crisis hotline.

---

## 3. Brand tokens (Oyster Group system — authoritative)

> These are the real Oyster Group values. Style everything through them. No raw hex/font literals in components.

```css
:root {
  /* ---- CORE PALETTE ---- */
  --color-ink:        #141414;   /* Ink — primary text, dark backgrounds, covers, dividers */
  --color-shell:      #F6F4EE;   /* Shell — DEFAULT page background. Warm off-white, never pure paper */
  --color-gold:       #F7CA0F;   /* Gold — the dot, rules, the pattern, key highlights. Use sparingly */
  --color-gold-light: #FFDD4D;   /* Gold Light — hover/active states; secondary highlight on dark */

  /* ---- NEUTRALS ---- */
  --color-paper:      #FFFFFF;   /* Paper — surfaces/cards ONLY, never the full page background */
  --color-slate:      #565550;   /* Slate — secondary text (AAA on Shell) */
  --color-slate-2:    #8C887E;   /* Slate 2 — tertiary text / muted labels */
  --color-line:       #DEDAD0;   /* Line — hairline rules, borders, dividers */

  /* ---- SEMANTIC ALIASES (use these in components) ---- */
  --bg-page:          var(--color-shell);
  --bg-surface:       var(--color-paper);
  --bg-inverse:       var(--color-ink);
  --text-primary:     var(--color-ink);
  --text-secondary:   var(--color-slate);
  --text-muted:       var(--color-slate-2);
  --text-on-ink:      var(--color-shell);   /* white/shell text on Ink grounds */
  --accent:           var(--color-gold);
  --accent-hover:     var(--color-gold-light);
  --border-hairline:  var(--color-line);

  /* ---- TYPE: one typeface, used with discipline ---- */
  --font-sans: Arial, "Helvetica Neue", Helvetica, system-ui, sans-serif;
  /* Oyster uses Arial only — neutral, web-safe, quietly confident. Weights: 400 / 700. */

  /* ---- TYPE SCALE (from the brand guide, made fluid) ---- */
  /* Display: Bold 54px, tracking -0.035em, leading 1.0 */
  --step-display: clamp(2.5rem, 5.5vw, 3.375rem);
  --track-display: -0.035em;  --lh-display: 1.0;
  /* Heading: Bold 30px, tracking -0.015em, leading 1.08 */
  --step-h2: clamp(1.625rem, 3vw, 1.875rem);
  --track-h2: -0.015em;       --lh-h2: 1.08;
  /* Subhead: Bold 21px, tracking -0.01em */
  --step-h3: clamp(1.125rem, 1.8vw, 1.3125rem);
  --track-h3: -0.01em;
  --step-lead:  clamp(1.0625rem, 1.4vw, 1.25rem);  /* intro statements */
  --step-body:  1rem;
  --step-small: 0.875rem;
  --label-track: 0.18em;   /* uppercase eyebrow/label tracking, e.g. "STRATEGIC COMMUNICATIONS" */

  /* ---- SPACING (lead with space — the primary lever) ---- */
  --space-section: clamp(5rem, 12vh, 10rem);
  --space-block:   clamp(2rem, 5vw, 4rem);
  --gutter:        clamp(1.25rem, 5vw, 3rem);
  --maxw-content:  72rem;
  --maxw-prose:    42rem;   /* readable measure (~70ch) — never exceed for body copy */

  /* ---- DEVICES ---- */
  --rule-gold-height: 4px;   /* gold rule: 3–4px, always horizontal */
  --rule-gold-width:  3rem;  /* short */

  /* ---- MOTION ---- */
  --ease:     cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 180ms;
  --dur-slow: 600ms;
}
```

**Contrast & usage rules from the guide:**
- **Slate (`#565550`) is AAA on Shell** — safe for secondary text. **Slate 2 is accent/label only**, not for long body copy.
- **Gold is for accent only** — the dot, rules, the pattern, key highlights. Never large fields of gold behind text, and **never set Ink type on a Gold field** (explicit brand misuse).
- **Page background is always Shell.** Paper (`#FFFFFF`) is reserved for raised surfaces/cards.

---

## 4. Logo usage

- **Primary wordmark:** "Oyster Group." — Arial-bold setting with a custom oyster "O" and the **Gold full stop, which is part of the mark** (never drop it, never recolour it).
- Variants: **Ink on Shell** (default), **reversed white on Ink** (dark grounds), **disc mark** (the gold circular crop) for favicons/avatars/tight spaces only — never as a standalone logo replacement.
- **Clear space:** keep space equal to the height of the oyster "O" (measure = x) on all sides; no type/graphics inside it.
- **Minimum size:** never below **22px** on screen.
- **Never:** stretch/distort, recolour the wordmark, place on a busy field, rotate/tilt, add effects/shadows, or set ink on gold.
- Use SVG (`logo-ink.svg` / reversed / disc) and swap by context (dark header/footer → reversed).

---

## 5. Brand devices (Oyster signatures — use precisely)

Three small repeatable shapes give the system its rhythm. **One of each is plenty per surface.**

### 5.1 The dot pattern
- A **gold halftone** that **bleeds off the top-right corner** of covers and dark bands — **densest at the edge, fading inward**. **Never floats centred.**
- Implement as an SVG/CSS halftone (radial dot grid with opacity/scale falloff toward the interior), anchored to the top-right, clipped to the section.
- Use on: the hero (if on an Ink ground) and the optional Ink "proof/CTA" band. Don't repeat it on every section.

### 5.2 The gold dot
- A **full stop in Gold** that closes headlines and the logo — **one per statement**, a mark of certainty.
- Render the trailing period of a hero/section headline in `--color-gold` (e.g. wrap final `.` in a span). Don't scatter multiple gold dots in one heading.

### 5.3 The gold rule
- A short **3–4px Gold horizontal rule** introducing columns, steps, and key figures. **Always horizontal**, short (`--rule-gold-width`).
- Use as a section-intro accent and to head Services items / numbered principles. Distinct from hairline `--border-hairline` dividers (those are `#DEDAD0`, 1px, structural).

**Devices in concert:** pattern anchors the corner, rule structures the content, dot signs off. Restraint is the rule.

---

## 6. Navigation

Top bar, full width, **minimal** — Hakluyt-leaning restraint.

- **Oyster Group.** wordmark left (Ink-on-Shell); 5–6 nav links right. Links in Arial, `--step-small`, uppercase optional with `--label-track`.
- **Sticky** on scroll but slim: after ~80px, apply a `--bg-page` (Shell) background with a 1px `--border-hairline` bottom border. No heavy shadow.
- Mobile: hamburger → **full-screen overlay** on Ink or Shell, links stacked large and airy (honour Hakluyt's calm — spacious, not cramped). Use the **reversed logo** if the overlay is Ink.
- No mega-menus.

---

## 7. Homepage section order & spec

Build in this order, each separated by `--space-section`:

### 7.1 Hero — full-screen video with bold statement (Brunswick-style, Oyster-grounded)
- **Treatment: full-bleed background video**, full colour, on an **Ink** ground. This is a deliberate, confident exception to the brand's usual restraint — it must still feel like Oyster, so:
  - **Video:** full-colour, on-brand footage (placeholder source for now — see §12). Muted, autoplay, loop, `playsinline`. Provide a poster image (first frame) and a static Ink fallback for `prefers-reduced-motion` and slow connections — **no motion when reduced-motion is set**.
  - **Scrim:** an **Ink overlay** over the video (e.g. solid Ink at ~45–60% opacity, or an Ink gradient denser toward the bottom/left) so the headline always clears AA contrast against moving footage.
  - **Dot pattern:** the gold dot pattern **bleeds off the top-right corner** over the video — densest at the edge, fading inward (§5.1).
  - **Logo:** reversed (white) wordmark in the nav over the hero.
- **Headline:** `Canada's High-Stakes Advisors` set in Shell/white, with the **final full stop in Gold** (the gold dot, §5.2). Display size (`--step-display`, tracking `--track-display`, leading `--lh-display`).
- Optional one supporting line at `--step-lead` and one understated CTA (text link with growing underline, or thin reversed-border button). Keep generous vertical air despite the full-bleed media.
- **Performance:** compress the video hard (target a few MB), serve WebM + MP4, lazy-init below the fold; the poster image is the LCP element, so optimise it.

### 7.2 Positioning statement / About
- Large-type statement (`--step-lead`/`--step-h2`) on who Oyster is. Constrained to `--maxw-prose`, left-aligned, optional gold rule above. Use this **real copy** (lead line as the large statement, the rest as supporting paragraph; full version lives on `/about`):
  > **Oyster Group drives narratives and protects reputations when it matters most.**
  >
  > We are a strategic communications, government relations and crisis management firm, founded by industry veterans with decades of experience in business, government, law, and media. Our team has been on the front lines for many of Canada's most high-stakes, high-profile issues. We are trusted advisors to many of Canada's most prominent leaders in business and politics — providing discreet, high-stakes counsel drawn from decades of experience.
- Note the gold-dot full stop on the lead line. "Discreet" and "high-stakes" are the brand's load-bearing words — keep them.

### 7.3 Services — what we do
Primary explanatory block. **Four core services** (plus an optional fifth), as a clean grid or editorial list. Each item: short **gold rule** + single Oyster line icon (Ink) + title (`--step-h3`) + one-line description in Slate + a short sub-capability list. **Hairline dividers** between rows. Each links to its detail page (`/services/[slug]`).

The services (use this real copy):
1. **Crisis and Issues Management** — *Whether a crisis is at your door or around the corner, we provide a clear strategy and discreet support.* Sub: Reputational Issues · Litigation Support · Shareholder Activism · Media & Stakeholder Relations.
2. **Corporate Communications** — *We help business leaders set, execute, and achieve communications goals during their biggest moments, when a smart strategy and a safe pair of hands are required.* Sub: Mergers & Acquisitions · Major Announcements · Collective Bargaining · Business Disputes.
3. **Government Advocacy** — *Effective government advocacy is built on two-way conversations with decision-makers, careful engagement of stakeholders and, most critically, building and activating public support.* Sub: Intelligence gathering · Registered lobbying · Persuasion campaigns · Grassroots advocacy.
4. **Reputation Management** — *Oyster Group blends sophisticated technology with real-world counsel to help clients manage, repair and enhance their reputations.* Sub: Media monitoring · Social listening · Profile building · Reputation recovery.
- **Optional 5th (carried from current site):** *Media Training & Coaching* — interview strategy, personalized training, on-camera simulations, ongoing coaching. Include if Oyster wants it surfaced; otherwise fold into a service detail page.

> **Crisis and Issues Management** also gets its own expanded destination — see **§7A.12 Crisis Management section**.

### 7.4 Selected work / case studies
- 2–4 featured items. Monochrome/duotone imagery on Paper/Ink cards, minimal captions (sector + one-line outcome; Oyster's work is discreet, so anonymised sector framing may be needed). Hover: subtle image scale or caption reveal. "View all work" quiet link. **Placeholder content for now (§12).**
- Optionally pair with the **Clients** strip from the current site — a quiet industry list (Consumer Packaged Goods, Education, Financial Services, Healthcare, Investors, Law, Logistics, Politics, Professional Sports, Real Estate Development, Retail, Tech) as a credibility signal rather than named logos.

### 7.5 People — showcase (real roster from oystergroup.ca)
- Portrait grid, generous gutters, **monochrome/duotone toward Ink** for cohesion (§9). Card shows name + role; full bio opens the detail page `/people/[slug]` (or an on-brand modal). Group/segment by tier: **Partners → Vice President → Senior Advisors → Senior Consultants → Consultant → Intern.**
- Seed the People collection (§7A.1) with the **current team** (portraits live at `oystergroup.ca/wp-content/uploads/...`; pull finals from Oyster's asset library):

  | Name | Role | Email |
  |---|---|---|
  | Mike Van Soelen | Partner | mike@oystergroup.ca |
  | Amanda Galbraith | Partner | amanda@oystergroup.ca |
  | James Sanders | Partner | james@oystergroup.ca |
  | Matt Barnes | Vice President | matthew@oystergroup.ca |
  | Michael Cooke | Senior Advisor | michael@oystergroup.ca |
  | Karen Restoule | Senior Advisor | karen@oystergroup.ca |
  | Steve Staley | Senior Advisor | steve@oystergroup.ca |
  | Charlsie Agro | Senior Consultant | charlsie@oystergroup.ca |
  | Isha Chaudhuri | Senior Consultant | isha@oystergroup.ca |
  | Elizabeth Haarmann | Consultant | elizabeth@oystergroup.ca |
  | Isla Holmes | Intern | isla@oystergroup.ca |

- Bios already exist on the current site — port them into the CMS as the `bio` field. Treat this roster as live data, not fixtures: it changes, so it must be CMS-editable, and the homepage shows a curated subset (e.g. Partners) with a "Meet the team" link to `/people`.

### 7.6 Insights — "In the News"
- This section reads as an **In the News / Media** feed, not a generic blog. It mixes three content types in one stream (filterable by type):
  - **Media appearances** — embedded **video** and **links to external coverage** (TV/radio/podcast hits by Oyster consultants — e.g. CBC Power & Politics, Newstalk 1010, Global AM 640, Free For All Friday). Show outlet, date, the consultant (→ People), and an embed or outbound link.
  - **Op-eds / external bylines** — links out to pieces by the team (e.g. TheHub.ca).
  - **Blog-style posts** — native articles hosted on-site (T4 detail page).
- Card fields: type badge (Video / In the News / Article), date, title, outlet or author (→ People), thumbnail (monochrome treatment unless it's a colour video still). Video plays inline (lightbox/embed); external items open in a new tab with a clear outbound affordance.
- Homepage shows the 3 most recent; full feed at `/insights` with filter-by-type and filter-by-person. **Placeholder content for now (§12).**

### 7.7 Optional Ink proof / CTA band
- Full-bleed **Ink** band with **dot pattern off the top-right** — the brand's signature "devices in concert" surface. Reversed headline with gold-dot full stop, a short gold rule, one calm line of copy, one CTA. Use as the scale/credibility signal, sparingly.

### 7.8 Contact / CTA close
- One clear, calm invitation to get in touch. Two distinct paths: a **general contact** route (info@oystergroup.ca · 33 Bloor Street East, Toronto, ON M4W 3H1) and the **urgent crisis hotline** (§7A.12). Keep general contact calm; the crisis path is always one obvious step away. Newsletter signup (email + consent) lives here too.

### 7.9 Footer
- Ink ground with **reversed wordmark**, or Shell with Ink wordmark. Multi-column: nav repeat, offices, careers (join@oystergroup.ca), social impact, legal/privacy, LinkedIn (linkedin.com/company/oystergroup-ca). A **persistent "In crisis? →" link to the hotline** belongs here too. Small type (`--step-small`), muted color, generous breathing room, copyright line.

---

## 7A. Dynamic features & behaviour

The site is content-driven and interactive, not static brochureware. Build these behaviours; all must respect `prefers-reduced-motion`, work without JavaScript where feasible (progressive enhancement), and stay on-brand (calm motion, Gold as punctuation).

### 7A.1 Content management — **Sanity CMS + Next.js (decided)**

**Stack (build to this, not a generic abstraction):**
- **Framework:** **Next.js** (App Router). Dynamic routes for detail pages (`/people/[slug]`, `/insights/[slug]`, `/work/[slug]`, `/services/[slug]`). Use **SSG + ISR** (incremental static regeneration) so pages are fast and static but refresh when content changes; on-demand revalidation via a Sanity webhook on publish.
- **CMS:** **Sanity** (headless). Content lives in a Sanity dataset; the site reads it via **GROQ** queries through `next-sanity`. Editors manage everything in **Sanity Studio** (embeddable at `/studio` or hosted separately) — no developer needed for routine content.
- **Why:** non-technical Oyster staff publish "In the News" items, posts, bios, and roles themselves; mixed media (video embeds + external links + rich text) is first-class; pairs cleanly with Next.js dynamic routes and the interactive crisis quiz.
- **Rich text:** Sanity **Portable Text** for all body fields; render with a typed serializer mapping to the brand's type scale (§3) and devices (gold rule, gold-dot).
- **Images:** Sanity image pipeline (`@sanity/image-url`) for responsive `srcset`, focal-point crops, and the **monochrome/duotone treatment** (§9) applied to People/Work/In-the-News imagery (CSS filter or a duotone at render). Hero video stays full colour and is **not** in the image pipeline.
- **Preview:** Next.js Draft Mode + Sanity presentation/preview so editors see unpublished changes.

**CMS-driven collections (Sanity document types):** Insights ("In the News"), Work/case studies, People, Services, Careers (roles), Offices, plus singletons for site settings (nav, hotline contact, social links). Nothing in these areas is hardcoded.

**Schemas (Sanity document types — representative fields):**
- **`person`** — name, slug, role, tier (`partner` | `vp` | `seniorAdvisor` | `seniorConsultant` | `consultant` | `intern`), order, portrait (image), bio (Portable Text), focusAreas[], email, linkedin, relatedWork[]→work, relatedInsights[]→insight.
- **`insight`** ("In the News") — title, slug, **type** (`video` | `inTheNews` | `article`), date, author[]→person, outlet (for video/news), externalUrl (for outbound items), videoEmbed (URL/oEmbed), thumbnail (image), excerpt, body (Portable Text, for `article` type), sectorTags[], featured (bool).
- **`work`** (case study) — title, slug, sector, service[]→service, challenge, approach, outcome, metrics[], heroImage, relatedPeople[]→person, relatedInsights[]→insight, featured, **anonymised** (bool — Oyster's work is discreet; hides/abstracts client identity).
- **`service`** — title, slug, summary, body (Portable Text), icon (the brand line-icon ref), subCapabilities[], order, relatedWork[]→work, relatedPeople[]→person.
- **`role`** (careers) — title, slug, location, employmentType, department, description (Portable Text), applyMethod (email `join@oystergroup.ca` or link), open (bool).
- **`office`** — city, address, phone, email, mapCoords (geopoint), order.
- **`siteSettings`** (singleton) — primary nav, footer links, **crisis hotline** (urgent email + optional `tel:` number + hours), social links, default OG image. The crisis hotline (§7A.12B) reads from here so it's editable without a deploy.
- **`crisisQuiz`** (singleton) — questions[] (prompt, **serviceTag**→service); answer model is **binary Yes/No (Yes = 1, No = 0)**; scoring bands[] (label, min, max, copy, recommendedService→service). Seeded with the six questions and three bands in §7A.12C; editor-tunable so wording/weights change without a deploy.

**Cross-references resolve both directions** (a person lists their work; a case study lists its team) via GROQ joins. Seed all collections with **placeholder content** now (§12), porting the real bios, service copy, and roster already captured in §7.3/§7.5.

### 7A.2 Listing pages — filtering, sorting, pagination
- **Insights:** filter by **sector/category** and search by keyword; sort by newest; **pagination or load-more**; URL reflects state (`/insights?category=energy&page=2`) so views are shareable and back-button-safe. Provide a category archive route (`/insights/category/[c]`).
- **Work:** filter by **sector/service**; grid of case-study cards; optional featured row at top.
- **People:** filter/segment by **team or office** (e.g. Leadership / Team toggle); searchable by name.
- **Careers:** filter by **location/department**; empty-state message when no roles are open.
- Filters are accessible (real controls, keyboard-operable, announced), degrade to plain links if JS is off, and show clear empty states.

### 7A.3 Site-wide search
- Header **Search** opens an overlay (Shell or Ink) with an input and live/submitted results across Insights, Work, People, Services.
- Dedicated `/search` results page for full queries. Debounced input; keyboard navigable; results grouped by type.
- **Implementation:** query Sanity via GROQ for live results, or build a small prebuilt client index (FlexSearch over a generated JSON of titles/excerpts) for instant search without round-trips. Either is fine; prefer the client index if result latency matters.

### 7A.4 Contact & forms
- **Contact form** (T5): name, organisation, email, message, consent checkbox. Client + server validation, honeypot/anti-spam (and/or CAPTCHA), success and error states, accessible inline error messaging.
- **Implementation:** handle submissions in a **Next.js Route Handler / Server Action** that sends to email/CRM (placeholder endpoint — §12); route general contact to `info@oystergroup.ca`, careers to `join@oystergroup.ca`, and the crisis path to `urgent@oystergroup.ca`.
- **Careers apply**, **newsletter signup**, and the quiz's **"email my result / book a consult"** follow the same validation/consent pattern and Server-Action approach.
- Never use a native `<form>` inside React artifacts; use controlled inputs + handler. Production Next.js pages use real forms with progressive enhancement.

### 7A.5 Navigation behaviour
- **Sticky slim header** on scroll (§6); active-route highlighting on nav links.
- **Mobile:** full-screen overlay menu with focus trap, `Esc` to close, scroll-lock, reversed logo on Ink.
- Optional **scroll-progress** affordance on long articles.

### 7A.6 Motion & reveal
- Subtle on-scroll reveals (fade/translate-up) via IntersectionObserver; **disabled under reduced-motion**.
- Hero video: autoplay/muted/loop/`playsinline` with poster + static fallback (§7.1).
- Card hovers: gentle image scale or caption reveal; no parallax-heavy or bouncy effects.

### 7A.7 Related content & feeds
- Detail pages (T4) end with a **related strip** (related insights/work/people) resolved via Sanity references + shared tags.
- Generate **RSS/Atom for "In the News"** and an **XML sitemap** as Next.js route handlers built from Sanity data; emit **structured data** (Article, Person, Organization, BreadcrumbList) via JSON-LD.

### 7A.8 SEO, sharing & metadata
- Per-page `<title>`, meta description, canonical, and **Open Graph/Twitter cards** (auto-built from CMS fields, with brand OG fallback image).
- Clean, human-readable slugs; breadcrumb structured data on detail pages.

### 7A.9 Internationalisation & locale (Canada)
- Copy is Canadian English; architecture should **not preclude French (fr-CA)**. Keep strings externalised and routes locale-ready (`/fr/...`) even if French ships later. Format dates/numbers per locale.

### 7A.10 Privacy, consent & analytics
- **Cookie/consent banner** (Shell or Ink, on-brand, dismissible, remembered) gating analytics. Analytics loads only after consent.
- Link to `/privacy`. Respect Do-Not-Track / Global Privacy Control where applicable. Canadian privacy context (PIPEDA) — keep data collection minimal and disclosed.

### 7A.11 Performance & resilience
- Static-generate (SSG/ISR) listing and detail pages where possible; lazy-load below-the-fold media; route-level code-splitting.
- Graceful empty/error/loading states for every dynamic surface; custom `/404` and `/500`.

### 7A.12 Crisis Management section (`/crisis`) — flagship feature

A dedicated, high-impact destination. This is where Oyster's core promise lives, so it gets its own hero, its own urgency, and an interactive readiness tool. It must still feel like Oyster — Ink-grounded, calm typography, Gold as punctuation — even while conveying urgency.

#### A. Crisis hero — cycling-word animation
- **Ink ground**, dot pattern off the top-right, reversed wordmark. Headline (Display size, Shell text) reads:
  > **Are you ready for a [ ___ ]?**
  where the bracketed word **cycles** through, in order:
  `lawsuit · data breach · workplace fatality · investigation · leadership transition · smear campaign · disaster · class action`
- **Animation behaviour:**
  - The cycling word swaps on a timed loop (~2–2.6s each) with a calm transition — fade + slight vertical slide via `--ease`, **not** a flashy typewriter unless subtle. The surrounding sentence stays fixed; only the bracketed word changes.
  - The cycling word is set in **Gold** (or Shell with a Gold underline/rule beneath) — this is the one animated accent; the closing question mark stays Shell. Reserve the gold **dot** device for declarative statements, not this question.
  - Reserve the maximum word's width (or animate width smoothly) so the layout doesn't jump.
  - **Accessibility:** `prefers-reduced-motion` → no cycling; render the full list as static text ("…for a lawsuit, a data breach, a workplace fatality…") or a single representative word. Use `aria-live="polite"` sparingly, or mark the rotator `aria-hidden` and provide an accessible static sentence so screen readers aren't spammed. Pause on focus/hover.
  - Implement as a small, dependency-free component (CSS keyframes or a tiny JS interval). No heavy animation library.
- Below the headline: one calm line ("When it happens, every minute counts. We've been on the front lines of Canada's most high-stakes issues.") and **two CTAs** — primary **"Call the crisis line"** (hotline, §B) and secondary **"Take the readiness quiz"** (anchor to §C).

#### B. Urgent crisis hotline
- **Always reachable, unmissable, but on-brand.** A persistent crisis-contact block on `/crisis` and the header affordance (§2.3):
  - Primary channel today is **urgent@oystergroup.ca**, which reaches Oyster's three Partners directly. Surface this prominently as **"Crisis now? Email urgent@oystergroup.ca"** with a one-tap `mailto:`.
  - If/when a **phone hotline number** exists, display it as a `tel:` link, large and tappable (mobile-first), with hours/availability and an expectation-setting line ("A partner will respond directly"). **Number is a placeholder until supplied (§12).**
  - The hotline block uses a restrained treatment: Ink card on Shell (or a single Gold rule + Gold-dotted label), never a loud red alert bar — Oyster signals competence and calm, not panic.
  - Keep it reachable from anywhere: header link (§2.3), footer (§7.9), and the contact page (§7.8).

#### C. Crisis readiness quiz — interactive assessment (final content)
A short, self-scoring **6-question yes/no readiness check** that gives a visitor a fast read on their preparedness and an obvious reason to contact Oyster. Embedded on `/crisis` and standalone at `/crisis/readiness-quiz`. Tone is **diagnostic and reassuring, never fear-marketing** — Oyster signals calm competence.

- **Answer model:** binary **Yes / No**. **Yes = 1, No = 0.** Score range **0–6**. One question per screen on mobile; calm single-column list acceptable on desktop. **Progress device:** a Gold rule that fills (or "3 of 6").
- **The six questions** (each tagged to the service it maps to, so the result can name the weak area):

  | # | Question | Maps to |
  |---|----------|---------|
  | 1 | Does your organization have a written crisis plan that's been updated in the last 12 months? | Crisis & Issues Management |
  | 2 | If a serious incident broke right now, do you know who would be in the room making decisions in the first hour? | Crisis & Issues Management |
  | 3 | Is there a designated, media-trained spokesperson ready to respond on short notice? | Corporate Communications |
  | 4 | Do you have holding statements or message frameworks drafted for your most likely scenarios? | Corporate Communications |
  | 5 | Would you know within an hour if a damaging story or post about you started gaining traction? | Reputation Management |
  | 6 | Have you mapped the regulators, government contacts, and key stakeholders you'd need to reach in a crisis? | Government Advocacy |

- **Scoring bands (0–6):**

  | Score | Band | Result copy | Routes to |
  |-------|------|-------------|-----------|
  | **5–6** | **Well prepared** | "Strong foundations. The organizations that weather crises best keep their plans live — pressure-testing, refreshing, rehearsing. Oyster can stress-test what you've built and stand beside you when it counts." | Crisis & Issues Management |
  | **3–4** | **Some gaps** | "You have pieces in place, but gaps remain — and in a crisis, the gaps are where the damage happens. The good news: these are fixable before you need them." | Names the weakest area (lowest-scoring tag) and links its service page |
  | **0–2** | **High exposure** | "Right now, a serious issue could catch your organization flat-footed. This isn't unusual — most organizations are underprepared until they aren't. The fastest path to readiness is a conversation." | Crisis & Issues Management + prominent prompt to the hotline (§B) |

- **"Name the weak area" logic:** because each question is tagged to a service, the result (especially the *Some gaps* band) can say e.g. *"Your biggest exposure is spokesperson readiness"* by surfacing the service area with the most `No` answers, then linking that `/services/[slug]` page. Far more persuasive than a bare number.
- **Behaviour & UX:**
  - Pure **client-side scoring**, no account required. State in React state (no browser storage in artifacts; production may persist to URL query for shareable/back-safe results).
  - Fully **keyboard-accessible**: each question is a labelled Yes/No control (radio or two buttons), focus moves to the next question on answer, back/`Esc` revisits answers, reduced-motion friendly.
  - On-brand: Shell surfaces, Ink text, **one Gold rule** as the progress device, Gold-dot to close the result headline. No gamified confetti — credible and discreet.
  - Result screen ends on **one calm CTA**: *Book a readiness consult* (or, for the High exposure band, the crisis line). Optional secondary: *Email me my result* (form → placeholder endpoint; email + consent per §7A.4).
  - **Privacy:** answers aren't personally identifying unless the user opts to share an email; disclose this and don't store answers without consent (§7A.10).
- **Data source:** drive questions and bands from the **`crisisQuiz`** document in Sanity (§7A.1) so Oyster can re-word or re-weight without a code change. Ship with the content above as the seeded default.
- **Lead value:** this is the section's primary conversion path — every result ends with a single, calm CTA back to Oyster, never a hard sell.

#### D. Supporting content
- Brief explanation of Oyster's crisis approach (drawn from the Crisis and Issues Management service: reputational issues, litigation support, shareholder activism, media & stakeholder relations).
- Optional: relevant **In the News** items (crisis commentary by Mike, Amanda, etc.) pulled by tag, and a "trusted in the toughest moments" credibility line. Close with the hotline.

> **For now:** wire all of the above against **placeholder content and stubbed endpoints** (§12). The architecture and components should be real; the data sources are swapped in later.

---

## 8. Layout system

- **Container:** centered, `max-width: var(--maxw-content)`, padded by `--gutter`. Full-bleed elements (Ink bands, hero) break out to viewport width; the **dot pattern** must clip to the section's top-right.
- **Grid:** 12-col desktop → 1-col mobile. CSS Grid; avoid framework bloat.
- **Prose measure:** body never exceeds `--maxw-prose`.
- **Rhythm:** vertical spacing is the primary compositional tool — keep it large and consistent (`--space-section`).
- **Alignment:** mostly left-aligned, editorial. Centered only for hero statement and short section intros.

---

## 9. Components, iconography & interaction

- **Imagery treatment (brand rule):** the **hero video is full colour**. **Everywhere else — People, Work, Insights, any supporting imagery — use monochrome / duotone toward Ink** for cohesion. The full-colour hero is the single exception; treat it as the brand's one burst of energy, like Gold.
- **Iconography:** Oyster's single-weight **line set, drawn in Ink** (white on Ink grounds). Icons clarify, never decorate. One weight, sized on a consistent grid, generous padding. The **one approved colour-pairing** is a single icon reversed inside a **Gold disc** for emphasis.
- **Buttons:** understated. Prefer text links with a left-growing underline, or a thin Ink-bordered button. Reserve a single filled-Gold control for the most important CTA per page only — and **never put Ink text on the gold**; use the gold disc/icon pattern or a bordered style instead.
- **Links:** underline-on-hover grows from left via `--ease`; hover/active may shift to `--accent-hover` (Gold Light).
- **Dividers:** 1px `--border-hairline` (`#DEDAD0`) for structure; the **gold rule** (§5.3) for accents — keep the two distinct.
- **Cards:** Paper (`#FFFFFF`) surfaces on the Shell page, borderless or hairline-bordered; rely on spacing, not shadows.
- **Motion:** subtle fade/translate-up reveals on scroll (respect `prefers-reduced-motion`). `--dur-fast`/`--dur-slow`. Nothing bouncy.

---

## 10. Quality bar (acceptance criteria)

- **Accessibility:** WCAG 2.2 AA. Semantic landmarks, visible focus states, keyboard-navigable nav/overlay, alt text, AA contrast. Slate-on-Shell is AAA; verify any Gold usage meets contrast (Gold is accent, not text colour). Honour `prefers-reduced-motion`.
- **Performance:** LCP < 2.5s, CLS < 0.1. Arial is system/web-safe, so no font download — set the stack in `--font-sans`. Use the Sanity image pipeline + Next.js `<Image>` for responsive AVIF/WebP, lazy-loading, and explicit dimensions. Prefer SSG/ISR so pages ship as static HTML; the dot pattern is lightweight SVG/CSS, not a raster.
- **Responsive:** flawless 320px → ultrawide; single-column collapse everywhere.
- **No bloat:** lean on Next.js + CSS (Grid) and minimal JS. No heavy animation/UI libraries; the cycling crisis hero and reveals are hand-rolled (§7A.6, §7A.12A). Sanity, `next-sanity`, and a small search index are the expected dependencies.
- **Tokens-only styling:** zero raw hex/font literals outside §3.

---

## 11. Anti-patterns (do NOT do)

- ❌ **Pure white (`#FFFFFF`) page background** — always Shell. White is for cards only.
- ❌ **Ink type on a Gold field** (explicit brand misuse).
- ❌ Recolouring, distorting, rotating, or shadowing the wordmark; dropping the gold full stop.
- ❌ Gold as a highlighter / large gold fields behind text — Gold is punctuation.
- ❌ Centred or repeated dot pattern — it bleeds off the top-right corner, once.
- ❌ Carousels / sliders. (A full-colour background **video** hero is permitted as the one deliberate exception — see §7.1 — but it must keep the Ink scrim, dot pattern, gold-dot headline, and a reduced-motion fallback.)
- ❌ Cramped layouts or small section spacing — lead with space.
- ❌ Loud/multiple/gradient buttons; mega-menus; stock-photo filler.
- ❌ Multi-weight or decorative icons — single-weight line set only.
- ❌ Marketing-breathless copy.

---

## 12. Resolved decisions & remaining placeholders

**Resolved:**
1. **Hero:** full-screen, full-colour background **video** on an Ink ground, Ink scrim, dot pattern off top-right, reversed wordmark, headline `Canada's High-Stakes Advisors` with the final stop in Gold. Reduced-motion → static Ink poster. (§7.1)
2. **Nav:** `Contact` is a standard top-nav link; persistent **"In crisis? →"** affordance added (§2.3).
3. **Imagery:** hero video full colour; **all other imagery monochrome/duotone toward Ink**. (§9)
4. **Stack:** **Next.js (App Router) + Sanity CMS**, SSG/ISR, Portable Text, Sanity image pipeline. Schemas defined in §7A.1. Editors self-serve via Sanity Studio.

5. **Crisis readiness quiz:** final content set — **6 yes/no questions, 0–6 score, three bands** (Well prepared / Some gaps / High exposure), each question tagged to a service. Full copy in §7A.12C; seeded into the `crisisQuiz` Sanity singleton. Oyster can re-word later without a deploy.

**Placeholders to supply later:**
6. **Hero video** (home) — source footage TBD; placeholder `<video>` + poster until final. Compress per §7.1.
7. **CMS content** — Sanity datasets seeded with **placeholder content** for now; port real bios, service copy, and roster (already captured in §7.3/§7.5) into the documents. A Sanity project/dataset must be created and env vars (`projectId`, `dataset`, API token) supplied.
8. **Form/CRM + email endpoints** — contact, careers, newsletter, and quiz "email my result" Server Actions point at placeholder handlers; connect to real email/CRM later. Routing addresses are known (info@ / join@ / urgent@).
9. **Crisis hotline phone number** — currently **urgent@oystergroup.ca** (reaches the three Partners); add a `tel:` number + hours if one exists. Stored in `siteSettings` (§7A.1, §7A.12B).
10. **Logo & icon source files** — `logo-ink.svg`, reversed, disc mark, and the line-icon set (incl. the four service SVGs from the current site) are placeholders.
11. **Confirm:** whether **Media Training & Coaching** is a 5th surfaced service (§7.3); whether home **Work** ships at launch; and whether **French (fr-CA)** ships at launch (§7A.9).

**Known facts now wired in (not placeholders):** team roster & roles (§7.5), service names + descriptions (§7.3), About copy (§7.2), crisis cycling-word list (§7A.12A), contact (info@oystergroup.ca · 33 Bloor Street East, Toronto, ON M4W 3H1), careers (join@oystergroup.ca), LinkedIn (linkedin.com/company/oystergroup-ca).
