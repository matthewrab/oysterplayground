# Editing the copy — content map

Two kinds of text live in this project:

- **Structured content** (bios, services, case studies, insights, settings) → in `lib/data/*.ts`
- **Page headings & intro lines** (the big statements at the top of each page) → inline in `app/**/page.tsx`

To edit on GitHub: open the file, click the ✏️ pencil, change the text **inside the quotes**, then "Commit changes." Netlify redeploys automatically (~1 min). **Stay inside the `'...'` quotes; don't remove commas, brackets, or the `[ ]`.** Apostrophes inside text use the curly `’` (or escape a straight one as `\'`).

## Structured content — `lib/data/`

| File | What it controls |
|---|---|
| `people.ts` | Team members — name, role, **bio**, focus areas, email, portrait filename |
| `services.ts` | The four services — title, summary, **full description**, sub-capabilities |
| `work.ts` | Anonymised case studies — title, sector, challenge / approach / outcome, metrics |
| `insights.ts` | "Insights" feed — title, type, date, outlet, excerpt, article body |
| `settings.ts` | **Nav labels, crisis email, footer, newsletter text, and the crisis-quiz questions + result bands** |
| `careers.ts`, `offices.ts` | Not shown on the site right now (careers is a single invitation; offices were removed) |

### Portraits
Team photos live in `public/people/<slug>.jpg`. To swap one, replace that file (keep the same name) or upload a new one and update the `portrait:` line in `people.ts`.

## Page headings & intro lines — `app/**/page.tsx`

| Page | File | Notable copy |
|---|---|---|
| Home | `app/page.tsx` + `components/home/HomeHero.tsx` | Hero headline + sub-line (HomeHero); the positioning statement + pathways (page.tsx) |
| About | `app/about/page.tsx` | The big "Oyster Group drives narratives…" statement, the lede paragraph, "What we do" list |
| Services | `app/services/page.tsx` | Title, intro, "Selected work" and closing CTA headings |
| Crisis | `app/crisis/page.tsx` + `components/crisis/CrisisHero.tsx` | "Are you ready for a…" cycling words come from `settings.ts`; supporting copy here |
| Insights | `app/insights/page.tsx` | Title + intro |
| Careers | `app/careers/page.tsx` | The full invitation copy + the apply email |
| Contact | `app/contact/page.tsx` | Title, lead, the General / Crisis / Careers blocks |
| Legal | `app/privacy|terms|accessibility|modern-slavery/page.tsx` | Placeholder legal text |

## Giving design tweaks

Easiest format for me to act on — a numbered list grouped by page, each item = **where + what**:

```
Home / hero: headline feels too large — reduce ~15%
About / team: add a one-line role description under each name
Services / boxes: tighten the gap between boxes
```

Even better: drop in **screenshots with notes/arrows** — visual context removes all ambiguity. You can also jot tweaks into `FEEDBACK.md` and I'll work through them.
