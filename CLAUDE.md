# jose-builds: website demos for local businesses

Jose Bravo sells websites ($179/mo) and AI front desks to local businesses, and posts the demos on TikTok
(The Website Lab). Every site here must look custom-designed, never "AI generated".

## Design skills (installed in .claude/skills)

- `design-taste-frontend` (Taste Skill, tasteskill.dev): the main build system. Use it for every new demo site:
  deal the hero, palette, type and moments with its scripts, write copy by `references/copy.md`, build from
  `assets/starter.html` and the dealt hero, then run `copy-lint.mjs` and `assets/layout/check.mjs` until clean.
- `emil-design-eng`, `review-animations`, `choreograph`, `animate`, `apple-design`: motion and interaction polish.
- `fix-layout-shift`, `break-ui`, `mobile-native`: checks for jumpy loads, worst-case content and phones.
- `learn-taste`: when Jose corrects a design, turn the correction into a rule in DESIGN.md. Read DESIGN.md before every demo: Jose's taste overrides the skills' defaults.

## Before designing: references (from Jose's video, Nick Saraev's "5 links")

- Fonts: if the business has a logo or sign, match its lettering. Look the brand or style up on
  Font in Logo (fontinlogo.com) and use the same or the nearest free Google Font through
  `start.mjs brand --type`. A demo in the client's own lettering feels like theirs at first glance.
- Layout ideas: Godly (godly.website) and Land-book (land-book.com, sorted by industry) are where Jose
  browses real sites. When he sends a screenshot or link of one he likes, rebuild its structure and
  feel for the client with the Taste kit (never copy its code, words or photos).
- Motion: MotionSites (motionsites.ai) sells scroll-animation prompts. The Taste kit's dealt moments
  (`assets/moments`, e.g. photo-chapters, word-highlight) already cover scroll motion; use those first.
  If Jose pastes a MotionSites prompt, build it inside the kit's system and run the checks.

## Where demos live

- Static demos built with the Taste kit: `public/demos/<slug>/index.html`, loading the shared kit from
  `public/demos/kit/` (a trimmed copy of the skill's `assets/`). Live at https://jose-builds.vercel.app/demos/<slug>/
- The Next.js templates (`app/v2`, `app/v3`, `/spa/<slug>`) stay as they are.

## Rules for real businesses (these override the skill where they conflict)

- Use only real public facts about the business (data/sites/<slug>.json): name, services, rating, reviews,
  owner, booking link, area. Never invent prices, reviews, results, hours or claims.
- The business's real phone and booking link are fine to show (the skill's `.example` contact rule is for
  invented brands). Street and town are enough for the address.
- Photos: verified images.unsplash.com IDs only (this sandbox cannot reach photo sites, so the skill's
  photos.mjs search does not work here). Footer credit: "Photographs via Unsplash".
- Footer legal line carries "Demo design by Jose Bravo, (515) 390-4770".
- Checking: `check.mjs --root ..` works locally for layout; photos and Google Fonts do not load in the
  sandbox, so confirm the final look on the deployed URL (Chrome screenshot) before calling it done.
