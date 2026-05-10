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
src/
├── app.css                   # Tailwind v4 + course design system
├── app.d.ts                  # Platform.env.DB type
├── app.html
├── hooks.server.ts           # Anonymous user cookie middleware
├── lib/
│   ├── components/           # Svelte UI (cards, quiz, flashcards, topbar)
│   │   └── cards/            # Lesson card variants
│   ├── data/                 # Course content (m0..m6, exam) + types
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

## Database schema

`src/lib/server/db/migrations/0000_init.sql`:

- `users` — anonymous, with streak counter
- `lesson_progress` — one row per completed lesson
- `quiz_scores` — best score per (user, module)
- `exam_attempts` — every exam attempt + per-module breakdown
