# Jose's design taste (rules learned from his corrections)

- Dark, cinematic and bold beats calm and safe. The calm Taste-default contractor page (sand ground, small
  serif-free type, split hero) was "definitely not how I wanted it" (Dec 11, roofing demo). Why: his demos
  have to stop the scroll on TikTok and look premium next to the sites in the videos he follows.
- Default demo look: near-black ground, one hot accent colour, huge condensed uppercase headlines (Anton),
  glass panels (blurred, thin light border), full-bleed photos with dark gradients, a glass orb or similar
  3D-feeling object in the hero, bento photo grids, scroll motion (sticky step counter, word-by-word
  highlight, parallax hero). Reference: public/demos/roofing/.
- Taste Skill's "no effects on local businesses" rule does not apply to Jose's demos; its copy rules
  (plain headings, verb+object buttons, nothing invented) and layout checks still do.


## Balance over flash (Jose, Dec 2026)

- Client sites must be really good AND easy to use: "a good balance", not "so so fancy" with crazy effects.
- One or two quiet dealt moments per page at most; content, photos and a clear "Get a quote" / "Book" action come first.
- Every demo is built to help the business rank locally: city in the title, meta description and H1, one H1,
  LocalBusiness JSON-LD with real rating, phone and service areas, descriptive alt text, fast loading.
- Showcase page (The Website Lab): calm dark navy with a warm apricot accent, not bright lime; easy on the eyes.

## Cinematic standard (Jose approved, Dec 11 2026)

- Every client demo uses the cinematic system in `tools/demos/` (base.css/base.js from the approved Kingdom Tree page):
  full-screen photo hero with big type and a glass info card, scrolling service strip, photo bento services,
  sticky step story, big rating block, town chips, full-photo closing CTA. Each business gets its own fonts and accent.
- Generate with `python3 tools/demos/make.py` (add a new business block there).
- Before/after slider (`tools/demos/ba.py`) goes on every trade site with visible results (tree, concrete, roofing,
  junk removal, landscaping, cleaning). Use the client's real job photos once they send them; stock photos are labeled.
  Not on med spa sites (no result claims).
