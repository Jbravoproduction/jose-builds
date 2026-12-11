# jose-builds: website demos for local businesses

Jose Bravo sells websites ($179/mo) and AI front desks to local businesses, and posts the demos on TikTok
(The Website Lab). Every site here must look custom-designed, never "AI generated".

## Design skills (installed in .claude/skills)

- `design-taste-frontend` (Taste Skill, tasteskill.dev): the main build system. Use it for every new demo site:
  deal the hero, palette, type and moments with its scripts, write copy by `references/copy.md`, build from
  `assets/starter.html` and the dealt hero, then run `copy-lint.mjs` and `assets/layout/check.mjs` until clean.
- `emil-design-eng`, `review-animations`, `choreograph`, `animate`, `apple-design`: motion and interaction polish.
- `fix-layout-shift`, `break-ui`, `mobile-native`: checks for jumpy loads, worst-case content and phones.
- `learn-taste`: when Jose corrects a design, turn the correction into a rule in DESIGN.md.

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
