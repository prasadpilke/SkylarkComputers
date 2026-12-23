# Skylark Computer website

Next.js 16, React 19, TypeScript, Tailwind v4.

```bash
npm install
npm run dev
```

Without credentials, `npm run dev` prints email codes to the server console and writes emails to `.mail/`.
A production build without credentials refuses to send and offers Call and WhatsApp.

Checks: `npm run typecheck`, `npm run lint`, `npm run build`, then `npm test` (needs `npx playwright install chromium` once).

## Set up email and rate limits

1. Copy `.env.example` to `.env.local`.
2. Gmail: turn on 2-Step Verification for the account, then Google Account > Security > App passwords. Create one and paste the 16 characters into `GMAIL_APP_PASSWORD`.
3. Supabase: run `supabase/migrations/20261223000000_rate_limits.sql` in the SQL Editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Project Settings, API Keys).
4. `OTP_SECRET`: `openssl rand -base64 32`.

## Deploy on Netlify

Import the project, keep the settings from `netlify.toml`, add the variables from `.env.example` under Site configuration > Environment variables, set `NEXT_PUBLIC_SITE_URL` to the live address, and deploy.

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
| Syllabus PDFs | replace files in `content/syllabi/` (same names) |
