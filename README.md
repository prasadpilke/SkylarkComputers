# Skylark Computer website

Next.js 16, React 19, TypeScript, Tailwind v4.

The site is a static export hosted on Cloudflare Pages. The `/api` routes are Pages Functions in `functions/`, with their logic in `server/`.

```bash
npm install
npm run dev        # the site with working forms, at http://localhost:3000
npm run build      # writes out/
npm run pages:dev  # the built site as Cloudflare serves it, at http://localhost:8788
```

`dev` and `pages:dev` read `.env`, so forms send real email, save to your real database and post to your real Slack channel.

Checks: `npm run typecheck`, `npm run lint`, `npm run build`, then `npm test` (needs `npx playwright install chromium` once). `npm run test:offline` runs the same tests faster, without Wrangler. Tests replace Gmail, Supabase and Slack with fakes.

## Set up the enquiry forms

A visitor gives a mobile number and proves their email address with a 6-digit code. The server saves them in Supabase, one row per email address, and posts each request to Slack. A signed cookie then remembers them for 30 days, so they can send other forms and download any syllabus without another code.

1. Copy `.env.example` to `.env`.
2. Gmail: turn on 2-Step Verification for the account, then Google Account > Security > App passwords. Create one and paste the 16 characters into `GMAIL_APP_PASSWORD`.
3. `OTP_SECRET` signs the codes and the cookie: `openssl rand -base64 32`. Changing it signs everyone out.
4. Supabase: run the files in `supabase/migrations/` in order in the SQL Editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (Project Settings, API Keys).
5. Slack: create an app with Incoming Webhooks, add it to a channel, and set `SLACK_WEBHOOK_URL`.

Students are in the `enquiries` table. `syllabi` lists the PDFs they downloaded. `slack_notified` is false when the last Slack message failed, and `slack_error` says why.

If codes stop arriving, look for keys starting `send:failed:` in the `rate_limits` table, or `[mail]` in the Cloudflare function logs. `535` means Gmail refused the login: `GMAIL_USER` must be the account that created `GMAIL_APP_PASSWORD`.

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
| Placements section: students, records, stories, team, FAQs | `src/data/placements.ts` |
| Course overviews, durations, FAQs | `src/data/courseDetails.ts` |
| Internship, review and page copy | `src/data/internships.ts`, `reviews.ts`, `pages.ts` |
| Course photos | `src/data/media.ts`, `public/photos/` |
| Company logos | `public/logos/` |
| Hero photo | add `public/hero-bg.png` and rebuild |
| Syllabus PDFs | replace files in `public/syllabi/` (same names) |
