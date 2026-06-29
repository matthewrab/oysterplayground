# Oyster Group — Website

A multi-page, content-driven marketing site for **Oyster Group** (strategic communications, government relations & crisis management), built per the brief in [`CLAUDE.md`](./CLAUDE.md).

Built with **Next.js 15 (App Router) + TypeScript**, styled with **CSS Modules** driven entirely by a single token set. This is the **Sanity-ready mockup**: every page, template, and interactive feature is real and final; content is served from a local placeholder data layer shaped exactly like the planned Sanity schemas, so swapping in the live CMS is a drop-in change (see [Swapping in Sanity](#swapping-in-sanity)).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (SSG/ISR-ready) + start with `npm start`
```

Requires Node 18.18+ (developed on Node 22).

## What's built

- **Brand system** — all design tokens (§3) live in [`app/globals.css`](app/globals.css). No component hardcodes a hex or font. A rebrand is a one-file change.
- **Brand devices** — the dot pattern ([`DotPattern`](components/brand/DotPattern.tsx), bleeds off top-right), the gold dot ([`GoldDot`/`Statement`](components/brand/GoldDot.tsx)), and the gold rule (`.gold-rule`).
- **Templates** — Home (T1), overview (T2), listing/feed (T3), detail/article (T4), contact/form (T5), utility (T6).
- **Pages** — `/` (minimal, hero-only), `/about` (includes the team; bios open in a pop-up modal), `/services` (+ `/[slug]`), `/crisis` (+ `/readiness-quiz`), `/work` (+ `/[slug]`), `/insights` (+ `/[slug]`, `/category/[c]`), `/contact`, `/careers`, `/offices`, legal pages, custom 404 + error boundary.
- **Flagship crisis section** — cycling-word hero ([`CrisisHero`](components/crisis/CrisisHero.tsx)) with the `?` hugging the word, the urgent hotline block, and the **6-question readiness quiz** ([`CrisisQuiz`](components/crisis/CrisisQuiz.tsx)) — all questions shown as checkboxes with a **live score** and band result (three bands + "name the weak area" logic).
- **Team** — the former People page is folded into `/about`; [`PeopleGrid`](components/people/PeopleGrid.tsx) renders the roster grouped by tier and opens each bio in an accessible modal (also reused in detail-page related strips).
- **Home hero** — full-bleed background video via a muted, looped YouTube placeholder, with an Ink poster fallback under reduced-motion.
- **Dynamic behaviour** — URL-driven filtering/pagination on listing pages, contact/newsletter/careers/quiz forms via Server Actions, on-scroll reveals, sticky slim header, full-screen mobile menu.
- **SEO** — per-page metadata + Open Graph, JSON-LD Organization, `sitemap.xml`, `robots.txt`, and an RSS feed at `/insights/rss.xml`.
- **A11y & perf** — WCAG 2.2 AA intent (semantic landmarks, focus states, keyboard nav, reduced-motion), no font download (Arial stack), ~102–113 kB first-load JS per route.

## Project structure

```
app/                 Routes (App Router). Each route owns its page.tsx + *.module.css.
  layout.tsx         Global Header + <main> + Footer, metadata, JSON-LD.
  globals.css        THE token set (§3) + base styles + utility classes.
components/           Shared, reusable, token-styled components.
  brand/             DotPattern, GoldDot/Statement.
  crisis/            CrisisHero, CrisisQuiz, CrisisHotline.
  people/            PeopleGrid (+ bio modal).
  cards/             WorkCard, InsightCard.
  forms/             Contact, Newsletter, Careers (Server-Action driven).
  listing/           FilterBar, Pagination.
lib/
  types.ts           Content types — mirror the Sanity document schemas (§7A.1).
  data/              Placeholder content (real copy where the brief provides it).
  content.ts         Access layer — stands in for GROQ queries + reference joins.
  actions.ts         Server Actions for forms (placeholder send).
public/logo/         Wordmark (ink + reversed) and disc mark.
```

## Swapping in Sanity

The data layer is the only seam. To go live:

1. Create a Sanity project; add `projectId`, `dataset`, and a read token to env.
2. Implement the document schemas from `lib/types.ts` in Sanity Studio.
3. Re-implement the functions in `lib/content.ts` as GROQ queries via `next-sanity` (signatures can become async; pages already `await` where needed and otherwise call them synchronously — switch those call sites to `await` as you convert).
4. Route images through `@sanity/image-url`; apply the duotone treatment in [`components/Media.tsx`](components/Media.tsx).
5. Add on-demand revalidation (webhook → `revalidatePath`/`revalidateTag`) for ISR.

Nothing in `app/` or `components/` reads data directly except through `lib/content.ts`.

## Outstanding placeholders (§12)

- **Hero video** (`public/video/hero.{webm,mp4}`) — not included; the poster + reduced-motion Ink fallback render in its place.
- **CMS content** — real bios, full service/article bodies, case studies, portraits, and the In-the-News feed are placeholders (roster, roles, service copy, About copy, and contacts are the real values from the brief).
- **Form/email endpoints** — Server Actions validate and simulate send; wire to email/CRM (`info@` / `join@` / `urgent@`).
- **Crisis hotline phone** — email-only today; add a `tel:` number in `lib/data/settings.ts` when available.
- **Logo/icon source** — using the supplied PNG wordmark; SVG `logo-ink`/reversed/disc recommended for production.

## Decisions locked for this build

- Next.js mockup with a Sanity-shaped local data layer.
- Media Training is surfaced within Corporate Communications & Reputation Management (not a 5th service).
- Home "Selected Work" ships with anonymised placeholder case studies.
- French (fr-CA) deferred; architecture stays locale-ready.
