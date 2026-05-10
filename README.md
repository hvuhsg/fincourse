# fincourse — ISA Investment Advisor interactive course

SvelteKit + Cloudflare Pages + D1. Ports the Claude Design prototype
(`interactive-course/`) into a production stack and persists progress on
the server.

## Stack

- **SvelteKit 2** with **Svelte 5** runes
- **Cloudflare Pages** + **D1** (SQLite)
- Anonymous device-bound users via an `HttpOnly` cookie (`fincourse_uid`)
- Server-side progress: lesson completion, best quiz score per module,
  every exam attempt with per-module breakdown, daily streak

## Development

```sh
# Apply the local D1 schema once (already applied if you've run dev)
npm run db:migrate

# Dev server (uses wrangler platform proxy, so D1 works in dev)
npm run dev
```

Visit `http://localhost:5173`.

## Deployment

1. Provision a real D1 database (one time):
   ```sh
   npx wrangler d1 create fincourse
   ```
   Paste the returned `database_id` into `wrangler.toml`
   (replace `local-placeholder`).

2. Apply migrations against the remote DB:
   ```sh
   npm run db:migrate:remote
   ```

3. Build & deploy:
   ```sh
   npm run build
   npx wrangler pages deploy .svelte-kit/cloudflare
   ```

## Layout

```
content/                      # All course content (YAML — translator-friendly)
├── exam.yaml
└── modules/
    ├── m0-foundations/
    │   ├── module.yaml       # Module metadata
    │   ├── lessons/          # One file per lesson
    │   ├── flashcards.yaml
    │   └── quiz.yaml
    └── m1-stats/ … m6-portfolio/

src/
├── app.css                   # Tailwind v4 + course design system
├── app.d.ts                  # Platform.env.DB type
├── app.html
├── hooks.server.ts           # Anonymous user cookie middleware
├── lib/
│   ├── components/           # Svelte UI (cards, quiz, flashcards, topbar)
│   │   └── cards/            # Lesson card variants (incl. interactive FormulaCard)
│   ├── content/              # YAML loader + zod schema (build-time bundling)
│   ├── data/                 # Type definitions + thin re-export
│   ├── grade.ts              # Question grading
│   ├── progress.svelte.ts    # Client-side mutation helpers (call API + invalidate)
│   ├── server/db/queries.ts  # D1 queries
│   ├── styles/course.css     # Original design CSS, copied verbatim
│   └── widgets/              # 10 interactive widgets (TVM, bonds, options, …)
└── routes/
    ├── +layout.{svelte,server.ts}
    ├── +page.svelte                     # Dashboard
    ├── m/[mod]/+page.svelte             # Module page
    ├── m/[mod]/l/[lesson]/+page.svelte  # Lesson stage
    ├── exam/+page.svelte                # Final mock exam
    └── api/
        ├── progress/+server.ts          # POST: lesson | quiz | exam
        └── stats/+server.ts             # GET: exam attempt history
```

## Authoring content

Course content lives in `content/` as YAML — no code changes needed to add lessons.

- **Add a lesson** → drop `content/modules/<slug>/lessons/<id>.yaml`. Filenames sort numerically.
- **Translate** → edit the `he:` field next to its `en:` sibling on any localized string.
- **Add a module** → create `content/modules/<new-slug>/` with `module.yaml` + `lessons/`. The loader picks it up automatically.
- **Custom widgets** stay in `src/lib/widgets/` (TS/Svelte) — referenced from a YAML `interactive` card by string id (`widget: TVMCalculator`).

Schema validation runs at build time via `src/lib/content/schema.ts` (zod) — typos fail the build instead of breaking lessons silently.

## Database schema

`src/lib/server/db/migrations/0000_init.sql`:

- `users` — anonymous, with streak counter
- `lesson_progress` — one row per completed lesson
- `quiz_scores` — best score per (user, module)
- `exam_attempts` — every exam attempt + per-module breakdown
