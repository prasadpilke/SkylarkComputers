# Skylark Computer website

Next.js 16, React 19, TypeScript, Tailwind v4.

The site is a static export hosted on Cloudflare Pages. The `/api` routes are Pages Functions in `functions/`, with their logic in `server/`.

```bash
npm install
npm run dev        # pages only; forms need the next two commands
npm run build      # writes out/
npm run pages:dev  # out/ plus functions, at http://localhost:8788
```

`pages:dev` reads `.env`, so forms send real email from your Gmail account.

Checks: `npm run typecheck`, `npm run lint`, `npm run build`, then `npm test` (needs `npx playwright install chromium` once). Tests never send email.

## Set up email and rate limits

1. Copy `.env.example` to `.env`.
2. Gmail: turn on 2-Step Verification for the account, then Google Account > Security > App passwords. Create one and paste the 16 characters into `GMAIL_APP_PASSWORD`.
3. `LEAD_RECEIVER_EMAIL` is optional; enquiries go to `GMAIL_USER` without it.
4. Supabase: run `supabase/migrations/20261223000000_rate_limits.sql` in the SQL Editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Project Settings, API Keys).
5. `OTP_SECRET`: `openssl rand -base64 32`.

## Deploy on Cloudflare Pages

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, and pick this repository.
2. Framework preset `Next.js (Static HTML Export)`, build command `npm run build`, output directory `out`, branch `main`.
3. Add the variables from `.env.example` and `NODE_VERSION=22`.
4. Settings > Runtime: compatibility flag `nodejs_compat`, then redeploy.
5. Once you know the address, set `NEXT_PUBLIC_SITE_URL` to it and redeploy (it is read at build time).

## Change content

| What | Where |
| --- | --- |
| Phone, address, social links, video, partner count, rating | `src/data/site.ts` |
| Courses | `src/data/courses.ts`, then `npm run syllabi` |
| Home page text, reviews, guides, roadmap, logos list | `src/data/home.ts` |
| Placements page: students, records, stories, team, FAQs | `src/data/placements.ts` |
| Course overviews, durations, FAQs | `src/data/courseDetails.ts` |
| Internship, review and page copy | `src/data/internships.ts`, `reviews.ts`, `pages.ts` |
| Course photos | `src/data/media.ts`, `public/photos/` |
| Company logos | `public/logos/` |
| Hero photo | add `public/hero-bg.png` and rebuild |
| Syllabus PDFs | replace files in `public/syllabi/` (same names) |
