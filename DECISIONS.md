# Decisions

## Design plan
Palette, sampled from the logo: navy #0C0C30 and #090723, gold #DBAC31. Small gold text on light uses #7A5A0B.
Light: canvas #F8F7F4, card #FFF, band #F1EFEA, line #DDDAD2. Dark: canvas #07061C, card #121136, band #0C0B28, line #27265A.
Type: Outfit display (clamp 2.4rem to 4.5rem, -0.03em), Plus Jakarta text 16/1.7, JetBrains Mono for numbers and labels.
Motif: ascent. Gold hairlines that step upward, numbered climbs, the flock.
Home: headline left, flock in the open sky to the right (above the actions on phones); ledger as one ruled line.
Courses: finder as three stacked questions beside a live suggestion; explorer; ruled matrix and table.
Course: object beside the title, sticky action panel, hairline syllabus. Internships: tabs, sprint table, certificate.
Placements: stages as a rising staircase list. Reviews: filters and breakdown, designed invitation when empty.
About: prose and ruled objectives, the Lab diorama. Contact: form first, campus card beside it.
3D storyboard: murmuration (skylark, </>, database, phone, chart, skylark climbing); The Climb (5 platforms on a gold path);
7 course objects in one navy and gold material family; sample certificate with foil; isometric lab.

## Choices made while building
- The folder held only the logo at the start of this build, so everything here is new.

## Phase 1 rebuild (supersedes the 3D plan above)
- All Three.js scenes removed. The only 3D is a 2D-canvas icon cloud on the home page.
- Palette: navy #0A1628 / #0F2040, gold #B88928 / #E5C36E; darker gold #7A5A0B for small text in light theme.
- Animation: `motion` through `components/ui/MotionPrimitives.tsx`; reduced motion honoured.
- Tool icons generated from Iconify sets (devicon, logos, simple-icons); company SVGs from Wikimedia Commons; photos from Unsplash.
- No Google logo on review cards; sample reviews are labelled so nobody mistakes them for real ones.
- CSP keeps script 'unsafe-inline' because pages are static and cannot carry per-request nonces.
- Recruiter desk uses phone and email links, not the OTP form. Fees are not shown.

## Phase 2 (typography, course domains, placements page)
- Serif accent is Playfair Display italic, self-hosted from Fontsource.
- 16 courses in 6 domains; the same grouping drives the mega-menu, mobile drawer and explorer.
- Menu domain buttons use a darker gold gradient than the brief so white text stays readable.
- Placed students, records, stories and reviews are samples, labelled as such, with initials instead of faces.
- The records heading says "Verified Records" only once no sample rows remain.
- The header "Request Callback" button is hidden from 1024 to 1279px so menu labels stay on one line.
- The "Book Demo" side tab shows from 1360px; below that it covered page text.
- The footer lists seven core courses plus a link to all of them.

## Phase 3 (dark only, compact forms, remaining pages)
- Dark mode is permanent: `class="dark"` on `<html>`, `next-themes` removed.
- One compact lead form; contact adds optional timing and learning mode, which are saved with the enquiry.
- The hero headline rotates phrases; the space for the longest is reserved, and reduced motion keeps the first.
- The contact map iframe now loads with the page (lazy), replacing the click-to-load button. Google may set cookies.
- Mentors are roles, not invented people. Timeline has only facts we hold.

## One page
- Home, courses, internships, placements, reviews, about and contact are sections of one page (`src/components/sections/`). Course and policy pages keep their own addresses for search engines and open with a short fade.
- Old addresses such as `/about` redirect to `/#about` (`public/_redirects`; `next.config.ts` does the same in development).
- `SectionScroll` handles links within the page: Next.js does not scroll again for the same hash, and Back must return to the exact place.
- There is no `loading.tsx`: it hid the page behind "Loading..." on first load, so links to a section stayed at the top.
- Longer sections use tabs. Every panel is in the HTML, so search engines still read it.
- Call strip, navbar, numbers strip and footer share one navy gradient (`.bar`), dark on the left and light on the right. A champagne version was tried and dropped.
- Dialogs hide the overflow of `<html>`, not `<body>` (that unstuck the navbar), and the scrollbar's space is reserved so the page keeps its width.
- The moving logos and student messages have no pause button, at the owner's request. They stop under the mouse, on keyboard focus and with reduced motion.

## Database
- Supabase replaces Upstash Redis for rate limits and one-time-code use. The site calls SQL functions with the secret key from the server; anonymous access is revoked. Leads are stored in Supabase and announced on Slack (see below).

## Cloudflare Pages
- Static export plus Pages Functions, replacing the Netlify setup and Next.js API routes.
- Forms verify the email address with a code. SMS was dropped because it needs a paid plan, so the mobile number is stored as given and marked not verified on Slack.
- Mail goes to Gmail through `worker-mailer` on port 465, and once more if the connection drops. Nodemailer was tried and dropped: it looks up Gmail's IP address and connects to that. Local Wrangler hides the problem, but on Cloudflare's servers the connection fails.
- A verified student is remembered by a signed 30-day cookie, and has one row in `enquiries`. A saved enquiry counts as sent even if Slack fails.
- Security headers are in `public/_headers`; function responses set their own.
- Syllabus PDFs are in `public/syllabi/`. A function blocks direct access; the API route reads them through `ASSETS`.
- No Wrangler config file, so variables stay editable in the Cloudflare dashboard.
