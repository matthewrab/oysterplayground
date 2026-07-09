# CLAUDE.md — Oyster Group Website

> **Audience:** A coding agent (Claude Code / Cursor) working on this site.
> **Brand:** Oyster Group — strategic communications, government relations & crisis management.
> **Stack:** Next.js (App Router) + TypeScript, CSS Modules driven by a single global token set. Content lives in a local **Sanity-shaped data layer** (`lib/data` → `lib/content`), ready to swap to Sanity CMS without touching components.
> **Goal:** A prestige advisory-firm site blending **Hakluyt's** restraint with **Brunswick's** clarity, expressed entirely through the **Oyster system** (Ink · Shell · Gold, Arial, the dot/rule/dot-pattern devices).

This file is the current source of truth. It supersedes the original build brief; the history of how we got here lives in agent memory + git, not here.

---

## 0. How to use this file

- Treat every rule as a constraint. When in doubt, choose **less**: less copy, less ornament, more whitespace.
- **Style only through the tokens in §3.** Never hardcode a hex or font literal in a component. A rebrand should be a one-file change.
- Three signature devices — **dot pattern**, **gold dot**, **gold rule** (§5). One of each per surface is plenty.
- Build mobile-first; every section collapses to one column. Accessibility (WCAG 2.2 AA) and performance are acceptance criteria (§10).
- Content edits: see `EDITING.md` (maps on-screen copy → files).

---

## 1. Brand positioning & voice

**Discreet confidence — warm, never stark.** Brunswick's clarity, delivered with Hakluyt's restraint, in Oyster's warm Ink-and-Shell system. Avoid Hakluyt's over-opacity: the site must still *inform*.

**Three governing principles (override everything):**
1. **Lead with space.** Generous margins, clear hierarchy, one idea per surface.
2. **Gold is punctuation.** Treat Gold like a full stop, not a highlighter. One accent reads louder than many.
3. **Warm, never stark.** Build on Shell and Ink. **Never use pure white (`#FFFFFF`) as the page background.**

**Copy voice:** short, declarative, unhurried. Sentence case in body. Statements close on a **gold full stop** (§5.2). "Discreet" and "high-stakes" are load-bearing words.

The firm's stated principles (used on /about): **Strategic. Discreet. Driven.**

---

## 2. Current state

- **Live build:** Next.js 15 mockup, fully responsive, **light + dark mode**. Type-checks clean; `npm run build` prerenders all routes (SSG/ISR-ready).
- **Repo:** `github.com/matthewrab/oysterplayground` → deploy via Netlify (Git import; `@netlify/plugin-nextjs`).
- **Indexing is OFF** pre-launch (`app/robots.ts` disallow-all + `robots: { index:false }` in `app/layout.tsx`). Flip both to go live.
- **Real content already wired:** team roster, **verbatim bios + headshots ported from oystergroup.ca** (`public/people/*.jpg`, full colour), service names/descriptions, About copy, contacts, crisis cycling words + quiz.
- **Still placeholder:** hero video (YouTube embed stand-in), Work case studies, Insights feed items, form endpoints (Server Actions stubbed), crisis `tel:` number, logo/icon SVG source files.

---

## 3. Brand tokens (authoritative — `app/globals.css`)

```css
:root {
  /* CORE */
  --color-ink:#141414; --color-shell:#F6F4EE; --color-gold:#F7CA0F; --color-gold-light:#FFDD4D;
  /* NEUTRALS */
  --color-paper:#FFFFFF; --color-slate:#565550; --color-slate-2:#8C887E; --color-line:#DEDAD0;
  /* SEMANTIC (use these) */
  --bg-page:var(--color-shell); --bg-surface:var(--color-paper);
  --bg-inverse:var(--color-ink); --text-on-inverse:var(--color-shell); /* invertible — flips in dark */
  --text-primary:var(--color-ink); --text-secondary:var(--color-slate); --text-muted:var(--color-slate-2);
  --text-on-ink:var(--color-shell); /* shell text on fixed Ink "cover" bands — constant */
  --accent:var(--color-gold); --accent-hover:var(--color-gold-light); --border-hairline:var(--color-line);
  /* TYPE — Arial only, 400/700 */
  --font-sans: Arial, "Helvetica Neue", Helvetica, system-ui, sans-serif;
  --step-display:clamp(2.5rem,5.5vw,3.375rem); --track-display:-0.035em; --lh-display:1.0;
  --step-h2:clamp(1.625rem,3vw,1.875rem); --track-h2:-0.015em; --lh-h2:1.08;
  --step-h3:clamp(1.125rem,1.8vw,1.3125rem); --track-h3:-0.01em;
  --step-lead:clamp(1.0625rem,1.4vw,1.25rem); --step-body:1rem; --step-small:0.875rem; --label-track:0.18em;
  /* SPACE */
  --space-section:clamp(5rem,12vh,10rem); --space-block:clamp(2rem,5vw,4rem); --gutter:clamp(1.25rem,5vw,3rem);
  --maxw-content:72rem; --maxw-prose:42rem;
  /* DEVICES + MOTION */
  --rule-gold-height:4px; --rule-gold-width:3rem;
  --ease:cubic-bezier(0.22,1,0.36,1); --dur-fast:180ms; --dur-slow:600ms;
}
```

**Dark mode:** `:root[data-theme="dark"]` flips only `--bg-page/-surface`, `--text-*`, `--border-hairline`, and the invertible `--bg-inverse`/`--text-on-inverse`. The fixed Ink "cover" surfaces (crisis bands, footer, modals, the /alt video hero) use `--color-ink` directly and stay dark in both modes. **Never use literal `--color-shell`/`--color-paper` as a surface background** — it won't flip. **Dark is the site default** (no stored preference → dark); toggle lives in the footer; a no-FOUC boot script in `layout.tsx` sets the theme before paint.

**Usage rules:** Slate is AAA on Shell (safe body). Slate-2 is label/accent only. Gold is accent only — never large gold fields, **never Ink type on a Gold field**. Gold is punctuation: aim for **one gold moment per surface** (service tiles are hairline, not gold-topped; long list bullets are slate, not gold). Page background is always Shell; Paper is for cards only. **Type is Arial only** (body + display) — the serif lives in the wordmark art, not the running type.

---

## 4. Logo (`public/logo/`, `components/Logo.tsx`)

The real wordmark is a **high-contrast serif** ("Oyster Group." with the gold full stop) — NOT Arial as brand docs imply. Use the supplied art: `oyster-wordmark-ink.png` (light grounds), `oyster-wordmark-reversed.png` (dark grounds / dark mode), `oyster-disc.png` (favicon/avatar). Keep the gold dot; never recolour/distort. Header picks the variant by ground + theme. Replace with SVGs for production.

---

## 5. Brand devices

- **5.1 Dot pattern** (`components/brand/DotPattern.tsx`): gold halftone bleeding off the **top-right**, densest at the edge, fading inward. Now **dynamic** — idle shimmer + a cursor "spotlight" (nearby dots brighten/swell), rAF-driven, paused offscreen, **static under `prefers-reduced-motion`**. Use on Ink grounds only (home hero, crisis hero, Ink page headers). `maxWidth` prop controls spread (home hero = 100%).
- **5.2 Gold dot** (`components/brand/GoldDot.tsx`): the trailing full stop in Gold — one per statement. Rendered in **Georgia** so it's a true round dot, not Arial's squarish period. `<Statement>` golds a trailing `.`; `<GoldDot/>` is standalone.
- **5.3 Gold rule** (`.gold-rule`): short 4px gold horizontal accent introducing sections. Distinct from the 1px structural hairline (`--border-hairline`). Use sparingly — restraint is the rule.

---

## 6. Navigation

- Top bar, slim, minimal. Wordmark left. Internal pages: links right: **About · Services · Insights · Crisis · Contact · Careers**.
- **Home:** no inline links — an **icon menu button** (right of the crisis pill, all widths) opens an **Ink sidebar from the right** (focus-trapped, Esc/scrim to close): **About · Services · Insights · Crisis · Contact** set large + bold, each closing on a gold dot, with **Careers** set apart below a hairline. No header hairline until the page is scrolled.
- Persistent **"In crisis? →"** button (Ink-bordered pill, gold arrow) on every page → `/crisis`. The one place Gold acts as wayfinding.
- **Sticky** + solid Shell after scroll. On the `/alt` video hero only, the header overlays the video (transparent → on scroll it **drops in** from the top).
- Non-home mobile: hamburger → full-screen Ink overlay, focus-trapped, Esc to close, reversed logo.
- Footer is a single slim Ink bar: © · Privacy · Terms · Accessibility · "In a crisis →" (hidden on home) · LinkedIn mark · theme toggle. (Land acknowledgement removed by client decision, July 2026.)

---

## 7. Pages (actual)

- **`/` Home (T1):** the **"editorial cover"** — warm Shell (Ink in dark mode) ground; headline `Canada's / High-Stakes / Advisors.` set at broadsheet scale with a line-by-line mask-up reveal; lead "Discreet, trusted counsel for Canadian leaders facing their most consequential moments."; CTAs; the video contained in a tall hairline-bordered **panel** right (YouTube placeholder, dot pattern off its corner, gentle scroll parallax, wipes up on load). Below: **one** restrained section on the same 2-col grid — positioning statement left, the four services + All-services link right. (`components/home/EditorialHero.tsx`.)
- **`/alt`:** the **preserved original home** (full-bleed video hero, Ink scrim, overlay header) — kept for comparison, noindexed, not linked from the nav.
- **`/about` (T2):** opening combines the title + positioning statement + lede + a "what we do" service-bullet column; **The team** (flat, full-colour small tiles — bios open in a **modal**, with canonical indexable pages at `/people/[slug]`); **Our principles** (Strategic. Discreet. Driven.); close CTA "We're ready when you are."
- **`/services`:** PageHeader; four service **tiles** (icon + title, full inline description, sub-capability chips, `Service`/`ItemList` JSON-LD; anchorable `#slug`); **Selected work** (anonymised, display-only proof cards); **Who we work with** (sector list); CTA.
- **`/crisis` (flagship):** cycling-word hero ("Are you ready for a [lawsuit · data breach · …]?", calm fade, reduced-motion safe); intro + **hotline** (email only, restrained Ink card); **Our approach** (connected gold-dot **timeline**, reveals in sequence); **readiness quiz**. Standalone quiz at `/crisis/readiness-quiz`.
- **`/insights`:** feed (newest-first, paginated, no filters); `/[slug]` detail (article body / video embed / outbound); `/category/[c]` archive. RSS at `/insights/rss.xml`.
- **`/people/[slug]`:** canonical, indexable bio page (Person JSON-LD). No `/people` index — the team grid lives on `/about`.
- **`/careers`:** exclusive invitation (no job listings) — "For those ready to tackle Canada's biggest problems." + What we look for / The work / Ready to join us? + `join@` email + EDI/AODA accessibility line.
- **`/contact`:** "Ready when you are." + three horizontal email boxes (General · In a crisis now · Careers). No form.
- **Legal/utility:** `/privacy`, `/terms`, `/accessibility`, custom `not-found`, `sitemap.xml`, `robots.txt`.

**Shared components:** `PageHeader` (Shell/Ink band, optional divider, gold-dot title), `SectionHead`, `Statement`/`GoldDot`, `DotPattern`, `Reveal` (IO scroll reveal), `CTA` (link / bordered / gold), `Prose`, `RelatedStrip`, cards (`WorkCard`, `InsightCard`), `PeopleGrid` (+ bio modal), `ServicesShowcase`, `CrisisHero/Hotline/Quiz`, `FilterBar`/`Pagination`, `ThemeProvider`/`ThemeToggle`, forms.

---

## 8. Layout & imagery

- Container `--maxw-content`, padded by `--gutter`; full-bleed bands break out via `.bleed`. Body copy never exceeds `--maxw-prose`. Vertical rhythm is the primary tool. Mostly left-aligned, editorial.
- **Imagery is full colour everywhere** (the earlier monochrome/duotone rule was retired). Team headshots are real, full colour. Hero video full colour.
- Buttons understated (`CTA`): text link with growing underline; thin Ink-bordered; one filled high-contrast control per page (uses `--bg-inverse`, never Ink-on-Gold). Cards are Paper surfaces, hairline-bordered, no shadows.

---

## 9. Dynamic features

- **Dark mode** (§3), **dynamic dot pattern** (§5.1), **sticky/drop-in header**, mobile overlay, scroll reveals — all reduced-motion safe.
- **Crisis readiness quiz** (`crisisQuiz` data): six yes/no **checkboxes shown at once** with a **live score** (0–6) and band (Well prepared / Some gaps / High exposure); names the weakest service area; client-side only.
- **Forms** (Server Actions in `lib/actions.ts`, stubbed): contact/newsletter/careers/quiz-result — validation, consent, honeypot. (The contact page currently shows email boxes, not the form; `ContactForm` still exists.)
- **Data layer:** `lib/content.ts` mirrors GROQ (people, services, work, insights, careers, offices, siteSettings, crisisQuiz; cross-reference resolvers). Swap to `next-sanity` later — components don't read data directly.
- **SEO:** per-page metadata + OG, JSON-LD (Organization, Person, Service/ItemList), sitemap, RSS. (Indexing currently disabled.)

---

## 10. Quality bar

- **A11y:** WCAG 2.2 AA — landmarks, visible focus, keyboard nav (overlay, modals, quiz), alt text, AA contrast, `prefers-reduced-motion`.
- **Perf:** LCP < 2.5s, CLS < 0.1. No font download (Arial). SSG/ISR; lazy media; explicit image dimensions. First-load JS ~100–115 kB/route.
- **Responsive:** 320px → ultrawide, single-column collapse everywhere.
- **Tokens-only styling:** zero raw hex/font literals outside §3. Lean on Next + CSS Grid; no heavy UI/animation libs.

---

## 11. Anti-patterns (do NOT)

- ❌ Pure-white page background — always Shell. White is cards only.
- ❌ Literal `--color-shell`/`--color-paper` as a surface bg (breaks dark mode) — use `--bg-page`/`--bg-surface`.
- ❌ Ink type on a Gold field; Gold as a highlighter / large gold fields.
- ❌ Recolour/distort/shadow the wordmark or drop the gold full stop.
- ❌ Centred or repeated dot pattern — top-right, once, on Ink only.
- ❌ Carousels/sliders (the colour background **video** hero is the one allowed exception). Cramped spacing. Multi-weight/decorative icons. Marketing-breathless copy.

---

## 12. Decisions log & open items

**Locked decisions (override the original brief where they conflict):**
- Stack = Next.js mockup + Sanity-shaped local data; deploy Git→Netlify.
- Media Training folded into Corporate Communications & Reputation Management (not a 5th service).
- **Removed routes:** `/work` (+detail), `/services/[slug]`, `/people` index, `/offices`, `/search`, `/about/values`, `/about/social-impact`. Service depth lives in the tiles; team lives on /about; bios have canonical `/people/[slug]`.
- Imagery all full colour (duotone retired). Hero gold dot kept; home eyebrow removed.
- Nav: Crisis removed from top bar (the "In crisis?" button covers it). Theme toggle in footer.
- **Home = "editorial cover" hero** (July 2026): Shell-ground broadsheet headline + contained video panel replaced the full-bleed video hero; the original is preserved at `/alt` (noindexed). Home nav = Menu pill → Ink sidebar (oystergroup.ca-style items with gold dots).
- **Dark mode is the default**; land acknowledgement removed from the footer.
- French (fr-CA) deferred; architecture stays locale-ready.

**Open placeholders to supply:**
1. **Hero video** — replace YouTube placeholder with compressed self-hosted WebM/MP4 + poster (the embed shows YouTube chrome; not launch-ready).
2. **Sanity** — create project/dataset, port Work + Insights, wire `lib/content` to GROQ, add Studio.
3. **Form/email endpoints** — connect Server Actions to email/CRM (info@ / join@ / urgent@).
4. **Crisis `tel:` number** — add to `siteSettings` when one exists.
5. **Logo/icon SVGs** — replace PNG wordmarks + line icons with vector source.
6. **Go-live:** re-enable indexing (robots + layout metadata).
