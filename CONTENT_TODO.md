# Owner to supply or confirm before launch

## Claims to confirm (shown publicly now)
- `src/data/companies.ts`: 23 employers are shown as places alumni work, with typed name tiles for the new ones. Keep only those you can back up.
- "Why Skylark" points (focused batches, trainers since 2008), "Limited batch seats" in the hero, and the 14 course syllabi are drafts to check.
- `src/data/site.ts`: `partners` (50+), `googleRating` (4.9).
- `src/components/home/Hero.tsx`: "Pune's Most Trusted" and "50+ Hiring Partners".
- `src/data/home.ts`: `companyLogos` ("Our Alumni Work At"). List only employers where students really work. Logos are trademarks of their owners.

## Replace before launch
- `src/data/home.ts` `studentReviews`: the 8 names and texts are samples, labelled "Sample review". Put in real reviews with permission and set `sample: false`.
- `public/hero-bg.png`: missing. A stock classroom photo is used until it is added.
- `public/photos/`: all stock (Unsplash licence). Swap in real campus photos, including the video preview `lab.jpg`.
- `src/data/site.ts`: `social` links for YouTube, X and Telegram (each button appears once its link is filled in), `campusVideoUrl` (YouTube embed link from youtube-nocookie.com), `googleReviewUrl`, `NEXT_PUBLIC_SITE_URL`.
- Course durations: cards say "Duration on request".

## Review drafts
- `src/data/courses.ts`: modules, capstones, tools, roles. `src/data/home.ts`: tool-to-course links, guides.
- `src/data/pages.ts`, `src/data/policies.ts`: processes, FAQs, privacy, terms, refund, placement support.
- `public/syllabi/`: PDFs are marked "Draft syllabus".
- `public/brand/skylark-bird.svg` and `skylark-name.svg` were redrawn from the 500px `skylark-logo.jpeg`. If you have the designer's original vector file, use that.

## Placements section and new courses (Phase 2)
- `src/data/placements.ts`: all 26 students, the year records, 3 stories and 6 reviews are made-up SAMPLES and are labelled on the page. Replace with real, permitted details and set `sample: false`. The records heading changes to "Verified Records" only when no sample rows remain.
- `src/data/placements.ts` `team`: names and real photos for the Placement Head and Career Coordinator.
- `src/data/placements.ts` `companies`: confirm each employer. KPIT and Cybage are plain text placeholders, not official logos.
- Ratings shown as "Google Reviews" and "Student Feedback" both use `site.googleRating`. Confirm both.
- `src/data/courses.ts`: confirm the nine added courses are really offered, and review their syllabi.
- Policy wording: 80% syllabus and attendance rules, pan-India assistance.

## Phase 3 (please confirm before launch)
- Internship stats: "10,000+ Projects Delivered", "100% Code Reviewed", "4 to 8 Weeks" (`src/components/sections/Internships.tsx`). About section: "100% Industry-Exposed Trainers".
- Campus hours "Monday to Saturday, 8:00 AM to 8:00 PM" (`src/data/site.ts`).
- Course durations and batch timings are indicative (`src/data/courseDetails.ts`, `src/data/courses.ts`). Check every course's modules, outcomes, projects and FAQs, then check the PDFs.
- Mentors are shown as roles only. Add real names, backgrounds and years (`src/data/pages.ts`).
- Reviews and the star split are SAMPLES (`src/data/reviews.ts`), including the Marathi and Hindi ones. Internship capstones are samples (`src/data/internships.ts`).
- Internship certificate: the page says an ID can be quoted to the institute to verify it. Make sure certificates carry an ID and someone can check it. Confirm the rubric weights.
- College credit letter wording, and the directions text in the contact section.
- Videos and campus photos: all thumbnails and photos are stock.

## Student messages (src/data/messages.ts)
- Get each student's permission to publish their name and message. Remove anyone who declines.
- Confirm "since 2007" and "10,000+ trained": the requirements document says 2008 and 7,000+.

## Logos
- `public/logos/`: company trademarks from Wikimedia Commons, the companies' own sites and the iconify/simple-icons sets. GlobalTech is left out until its exact company and logo are known.
