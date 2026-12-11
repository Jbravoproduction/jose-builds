import os
import json
CSS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'base.css')).read()
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'base.js')).read()
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/demos/')
def U(i, w): return f'https://images.unsplash.com/photo-{i}?auto=format&fit=crop&q=80&w={w}'
ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>'

def theme(bg, bg2, ink, acc, acc2, leaf, accInk, disp, extra=''):
    c = CSS.replace('--bg:#0a0f0b;--bg2:#0f1611;--ink:#f3efe6;', f'--bg:{bg};--bg2:{bg2};--ink:{ink};--disp:{disp};')
    c = c.replace('--amb:#f2a541;--amb2:#ffcf8a;--leaf:#8fbf6a;', f'--amb:{acc};--amb2:{acc2};--leaf:{leaf};')
    c = c.replace('color:#1a1004', f'color:{accInk}').replace('background:#ffb553', 'filter:brightness(1.08)')
    c = c.replace('rgba(242,165,65,', 'rgba(var(--accrgb),')
    c = c.replace('rgba(10,15,11,', 'rgba(var(--bgrgb),')
    return c + extra

def page(slug, title, desc, ogt, hero_img, theme_color, fonts, ld, css, body):
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{ogt}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{U(hero_img, 1200)}&h=630">
<meta property="og:type" content="website">
<meta name="theme-color" content="{theme_color}">
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?{fonts}&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<script type="application/ld+json">{json.dumps(ld)}</script>
<style>{css}</style>
</head>
<body>
{body}
{JS}</body>
</html>
'''
    open(ROOT + slug + '/index.html', 'w').write(html)

def marquee(items, icon):
    one = ''.join(f'{x}{icon}' for x in items)
    return f'<div class="marquee" aria-hidden="true"><div class="marquee__track"><span>{one}</span><span>{one}</span></div></div>'

def tile(cls, img, alt, num, h, p, w=1000):
    return f'<article class="tile {cls} rv"><img src="{U(img, w)}" alt="{alt}" loading="lazy"><span class="num">{num}</span><div class="tile__body"><h3>{h}</h3><p>{p}</p></div></article>'

def steps(items):
    out = ''
    for i, (img, alt, h, p) in enumerate(items):
        out += f'<article class="step glass" data-img="{U(img, 1200)}" data-alt="{alt}"><span class="n">0{i+1}</span><h3>{h}</h3><p>{p}</p></article>'
    return out

def whylist(items):
    return ''.join(f'<li class="rv"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{ic}</svg><h3>{h}</h3><p>{p}</p></li>' for ic, h, p in items)

FOOT = '<div class="legal"><span>© {name} · Photographs via Unsplash</span><span>Demo design by Jose Bravo, (515) 390-4770</span></div>'

# ---------------- THE KISSED PEACH ----------------
P = dict(a='1785861485926-93a13556d656', b='1785852790570-0d2858068c70', n='1746708810803-722593e53772',
         f='1785861084191-3600dfc2a6d6', s='1713085085470-fba013d67e65', fa='1552693673-1bf958298935',
         room='1540555700478-4be289fbecef', st='1555820585-c5ae44394b79')
BOOK = 'https://tinyurl.com/KPBookHere'
ARCH = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 22V11a8 8 0 0 1 16 0v11h-4V11a4 4 0 0 0-8 0v11z"/></svg>'
pcss = theme('#140d0c', '#1c1311', '#f8ede7', '#f4a68f', '#ffd3c4', '#f4a68f', '#2a120c', '"Fraunces",Georgia,serif', '''
:root{--accrgb:244,166,143;--bgrgb:20,13,12}
.display{font-weight:400;text-transform:none;letter-spacing:-.025em;line-height:.95}
.display em{font-style:italic}
.hero h1{font-size:clamp(60px,8.2vw,136px);max-width:11ch}
.hero h1 em{color:var(--amb)}
.logo{font-family:"Fraunces",serif;font-weight:500;text-transform:none;letter-spacing:-.01em;font-size:24px}
.hero__card h2,.tile h3,.step h3{font-weight:400;text-transform:none;letter-spacing:-.02em}
.tile h3{font-size:36px}.step h3{font-size:46px}
.marquee__track span{font-weight:400;font-style:italic;text-transform:none;font-size:46px}
.chips li{font-weight:400;text-transform:none;font-size:30px}
.step .n{font-weight:400;font-style:italic}
.score b{font-weight:400}
.head h2,.storm__pin h2,.areas h2{font-size:clamp(52px,7vw,104px)}
.t1{grid-column:span 7;grid-row:span 2}.t2,.t3{grid-column:span 5}.t4{grid-column:span 12;grid-row:span 1}
@media (max-width:980px){.t4{grid-column:span 12}}
''')
pbody = f'''<header class="nav glass" id="nav">
 <a class="logo" href="#top" aria-label="The Kissed Peach home">{ARCH}The Kissed Peach</a>
 <nav aria-label="Main"><ul><li><a href="#services">Treatments</a></li><li><a href="#storm">Your visit</a></li><li><a href="#why">Reviews</a></li><li><a href="#areas">Visit</a></li></ul></nav>
 <div class="nav__end"><a class="nav__tel" href="tel:+15154346918">(515) 434-6918</a><a class="btn btn--amb" href="{BOOK}">Book a visit</a></div>
</header>
<main id="top">
<section class="hero" aria-label="Intro">
 <div class="hero__bg"><img src="{U(P['a'], 2400)}" alt="A calm, softly lit treatment space at The Kissed Peach" fetchpriority="high" id="heroImg"></div>
 <div class="wrap">
  <span class="kicker rv"><i></i>Med spa · Waukee, Iowa</span>
  <h1 class="display rv">Waukee's med spa for <em>Botox, fillers</em> &amp; skin</h1>
  <div class="hero__row">
   <div class="rv">
    <p class="hero__lead">Injectables, skin treatments and IV therapy under one roof, in a brand-new space on Walnut Street in the Historic Triangle.</p>
    <div class="btns"><a class="btn btn--amb" href="{BOOK}">Book a visit {ARROW}</a><a class="btn btn--ghost" href="sms:+15154346918">Text to book</a></div>
   </div>
   <aside class="hero__card glass rv" aria-label="About the studio">
    <h2>Results that look like you</h2>
    <ul><li>{CHECK}Serving Waukee for 10 years</li><li>{CHECK}Injectables, skin and IV in one place</li><li>{CHECK}New space in the Historic Triangle</li></ul>
    <div class="stars"><b>4.9</b><div><span aria-hidden="true">★★★★★</span><br>148 Google reviews</div></div>
   </aside>
  </div>
 </div>
</section>
{marquee(["Botox", "Dermal fillers", "Lips", "Skin treatments", "IV therapy", "Glow"], ARCH)}
<section id="services">
 <div class="wrap">
  <div class="head rv"><h2 class="display">Treatments</h2><p>Every plan starts with what you want to change, and what you want to keep.</p></div>
  <div class="bento">
   {tile('t1', P['n'], 'An injector giving a precise neurotoxin treatment', '01', 'Botox &amp; neurotoxins', 'Smooth forehead lines, frown lines and crow\'s feet with natural-looking results.', 1400)}
   {tile('t2', P['f'], 'A dermal filler treatment for the lips', '02', 'Dermal fillers', 'Lips, cheeks and contour, done with balance.')}
   {tile('t3', P['s'], 'A skin treatment for brighter, even skin', '03', 'Skin treatments', 'Refresh texture and tone for a healthy glow.')}
   {tile('t4', P['st'], 'A calm spa setting', '04', 'IV therapy', 'Hydration and vitamin IVs to help you feel your best, inside and out.', 1800)}
  </div>
 </div>
</section>
<section class="storm" id="storm">
 <div class="wrap storm__grid">
  <div class="storm__pin">
   <span class="kicker"><i></i>Your visit</span>
   <h2 class="display" style="margin-top:16px">From booking to <em>glowing</em></h2>
   <p>Book online or by text, and leave looking rested, never overdone.</p>
   <div class="storm__photo"><img id="stormImg" src="{U(P['b'], 1200)}" alt="The Kissed Peach treatment space" loading="lazy"></div>
  </div>
  <div class="steps">{steps([
    (P['b'], 'The Kissed Peach treatment space', 'Book in a minute', 'Pick a time online, or send a text and the studio finds one for you.'),
    (P['room'], 'A calm treatment room in soft daylight', 'Make a plan', 'Talk through what you want to change and what you want to keep, before anything starts.'),
    (P['fa'], 'A client relaxing during a facial', 'Leave refreshed', 'Rested and refreshed, still you. Come back when it is time for a touch-up.')])}</div>
 </div>
</section>
<section id="why">
 <div class="wrap why__grid">
  <div class="score glass rv"><b>4.9</b><div class="st" aria-hidden="true">★★★★★</div><p>From 148 Google reviews</p><small>540 Walnut St, in Waukee's Historic Triangle.</small></div>
  <div>
   <div class="head rv" style="margin-bottom:32px"><h2 class="display">Why the Peach</h2></div>
   <ul class="whylist">{whylist([
    ('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', '10 years in Waukee', 'A team the town has trusted for a decade.'),
    ('<path d="M4 7h16M4 12h16M4 17h10"/>', 'All under one roof', 'Injectables, skin and IV therapy in one visit.'),
    ('<path d="M4 22V11a8 8 0 0 1 16 0v11"/>', 'A brand-new space', 'Right on Walnut Street in the Historic Triangle.'),
    ('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 'Fast text-to-book', 'Send a text and get a time, no phone tag.')])}</ul>
  </div>
 </div>
</section>
<section class="areas" id="areas" style="padding-top:0">
 <div class="wrap">
  <span class="kicker rv"><i></i>540 Walnut St, Waukee</span>
  <h2 class="display rv" style="margin-top:16px">Close to you</h2>
  <ul class="chips rv"><li class="home">Waukee</li><li>West Des Moines</li><li>Clive</li><li>Adel</li><li>Urbandale</li><li>Grimes</li></ul>
 </div>
</section>
<section class="cta" aria-label="Book a visit">
 <img src="{U(P['room'], 2000)}" alt="" loading="lazy">
 <div class="wrap">
  <span class="kicker"><i></i>The Kissed Peach</span>
  <h2 class="display">Rested, refreshed, <em>still you.</em></h2>
  <p>Book online in a minute, or text the studio for a time.</p>
  <div class="btns"><a class="btn btn--amb" href="{BOOK}">Book a visit {ARROW}</a><a class="btn btn--ghost" href="tel:+15154346918">Call (515) 434-6918</a></div>
 </div>
</section>
</main>
<footer><div class="wrap">
 <div class="foot">
  <div><a class="logo" href="#top">{ARCH}The Kissed Peach</a><p style="margin-top:12px;max-width:360px">Botox, fillers, skin treatments and IV therapy in Waukee, Iowa.</p></div>
  <div><h3>Visit</h3><p>540 Walnut St<br>Waukee, IA 50263<br><a href="tel:+15154346918">(515) 434-6918</a></p></div>
  <div><h3>Treatments</h3><p>Botox &amp; neurotoxins<br>Dermal fillers<br>Skin treatments<br>IV therapy</p></div>
 </div>
 {FOOT.format(name="The Kissed Peach")}
</div></footer>'''
page('kissed-peach', 'The Kissed Peach: Botox, fillers and skin care in Waukee, Iowa',
     'Botox, dermal fillers, skin treatments and IV therapy at 540 Walnut St in Waukee\'s Historic Triangle. Rated 4.9 from 148 Google reviews. Book online.',
     'The Kissed Peach: Waukee\'s med spa', P['a'], '#140d0c',
     'family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400',
     {"@context": "https://schema.org", "@type": "MedicalBusiness", "name": "The Kissed Peach", "telephone": "+1-515-434-6918",
      "address": {"@type": "PostalAddress", "streetAddress": "540 Walnut St", "addressLocality": "Waukee", "addressRegion": "IA", "postalCode": "50263", "addressCountry": "US"},
      "areaServed": ["Waukee", "West Des Moines", "Clive", "Adel", "Urbandale", "Grimes"],
      "aggregateRating": {"@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "148"}, "url": BOOK},
     pcss, pbody)

# ---------------- VICE CONSTRUCTION ----------------
V = dict(hero='1685464196387-854858ce0f4f', pour='1685464196332-ed9c9da28d9a', path='1574757987642-5755f0839101',
         spread='1685464197644-41d9b07e1e73', finish='1685464197144-790d716b8649', before='1742036953114-86479b041e81',
         after='1633319987325-aae32f3d8dd3')
BARS = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="13" height="4" rx="1"/><rect x="3" y="16" width="8" height="4" rx="1"/></svg>'
vcss = theme('#0e0e0d', '#161614', '#f2efe8', '#ff5a1f', '#ff9b70', '#ff5a1f', '#160700', '"Archivo",Arial,sans-serif', '''
:root{--accrgb:255,90,31;--bgrgb:14,14,13}
.display{font-weight:800;font-stretch:125%;letter-spacing:-.02em;line-height:.9}
.hero h1{font-size:clamp(50px,6.6vw,112px);max-width:13ch}
.logo{font-family:"Archivo",sans-serif;font-weight:800;font-stretch:115%;letter-spacing:-.01em;font-size:21px}
.hero__card h2,.tile h3,.step h3,.marquee__track span,.chips li,.step .n,.score b{font-family:"Archivo",sans-serif;font-stretch:125%}
.tile h3{font-size:27px}.step h3{font-size:36px}.marquee__track span{font-size:34px}.chips li{font-size:22px}
.hero__card h2{font-size:24px}
.head h2,.storm__pin h2,.areas h2{font-size:clamp(46px,6.2vw,96px)}
.t1{grid-column:span 7;grid-row:span 2}.t2,.t3{grid-column:span 5}.t4,.t5,.t6{grid-column:span 4}
.hours{display:inline-flex;gap:8px;align-items:center;margin-left:14px;font-size:13px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase;font-weight:700}
@media (max-width:520px){.hero h1{font-size:clamp(42px,11.5vw,60px)}.hours{display:none}}
''')
vbody = f'''<header class="nav glass" id="nav">
 <a class="logo" href="#top" aria-label="Vice Construction home">{BARS}Vice Construction</a>
 <nav aria-label="Main"><ul><li><a href="#services">Services</a></li><li><a href="#storm">How a pour goes</a></li><li><a href="#why">Reviews</a></li><li><a href="#areas">Areas</a></li></ul></nav>
 <div class="nav__end"><a class="nav__tel" href="tel:+15159625914">(515) 962-5914</a><a class="btn btn--amb" href="sms:+15159625914">Get a quote</a></div>
</header>
<main id="top">
<section class="hero" aria-label="Intro">
 <div class="hero__bg"><img src="{U(V['hero'], 2400)}" alt="A Vice Construction crew placing concrete for a new slab" fetchpriority="high" id="heroImg" style="object-position:70% 40%"></div>
 <div class="wrap">
  <span class="kicker rv"><i></i>Indianola, Iowa<span class="hours">Mon–Fri, 8 to 3</span></span>
  <h1 class="display rv">Concrete &amp; grading in <em>Indianola</em> and Des Moines</h1>
  <div class="hero__row">
   <div class="rv">
    <p class="hero__lead">Driveways, patios, slabs and site prep, from the first cut of dirt to the last broom finish. One crew, no hand-offs.</p>
    <div class="btns"><a class="btn btn--amb" href="sms:+15159625914">Text for a quote {ARROW}</a><a class="btn btn--ghost" href="tel:+15159625914">Call (515) 962-5914</a></div>
   </div>
   <aside class="hero__card glass rv" aria-label="Why Vice">
    <h2>Big jobs, done right</h2>
    <ul><li>{CHECK}Long driveways and big residential jobs</li><li>{CHECK}Grading and concrete from one crew</li><li>{CHECK}Fair pricing, great communication</li></ul>
    <div class="stars"><b>4.9</b><div><span aria-hidden="true">★★★★★</span><br>33 Google reviews</div></div>
   </aside>
  </div>
 </div>
</section>
{marquee(["Driveways", "Patios", "Sidewalks", "Garage floors", "Drainage", "Grading", "Trucking"], BARS)}
<section id="services">
 <div class="wrap">
  <div class="head rv"><h2 class="display">Concrete &amp; dirt work</h2><p>Long driveways and big residential jobs are the specialty, with drainage fixes, trucking and clearing too.</p></div>
  <div class="bento">
   {tile('t1', V['pour'], 'Concrete being poured from a truck chute', '01', 'Driveways', 'Tear-out and replacement, extensions and new two-car driveways, poured to last through Iowa winters.', 1400)}
   {tile('t2', V['path'], 'A finished concrete walkway', '02', 'Patios &amp; sidewalks', 'Plain or stamped patios, steps and walks that look sharp.')}
   {tile('t3', V['finish'], 'Finishing work on a new slab', '03', 'Garage floors &amp; slabs', 'Garage, shed and shop slabs poured flat and strong.')}
   {tile('t4', V['before'], 'Cracked concrete that needs replacing', '04', 'Drainage fixes', 'Sloped so rain runs away from your foundation.', 900)}
   {tile('t5', V['spread'], 'A crew spreading and leveling fresh concrete', '05', 'Grading &amp; site prep', 'Lots graded so everything sits and drains right.', 900)}
   <article class="tile t6 rv"><span class="num">06</span><div class="tile__body"><h3>Trucking &amp; clearing</h3><p>Hauling and land clearing for bigger residential projects.</p><div class="btns"><a class="btn btn--amb" href="sms:+15159625914">Text Jake</a></div></div></article>
  </div>
 </div>
</section>
<section class="storm" id="storm">
 <div class="wrap storm__grid">
  <div class="storm__pin">
   <span class="kicker"><i></i>How a pour goes</span>
   <h2 class="display" style="margin-top:16px">Old slab out, new one in</h2>
   <p>A driveway replacement, start to finish, with one crew the whole way.</p>
   <div class="storm__photo"><img id="stormImg" src="{U(V['before'], 1200)}" alt="Cracked concrete before replacement" loading="lazy"></div>
  </div>
  <div class="steps">{steps([
    (V['before'], 'Cracked, broken concrete before replacement', 'Tear-out', 'The old, cracked slab is broken up and hauled away.'),
    (V['spread'], 'A crew spreading and leveling fresh concrete', 'Grade &amp; form', 'The base is graded so water runs away from the house, then the forms go in.'),
    (V['after'], 'A smooth, new concrete surface', 'Pour &amp; finish', 'Poured, leveled and finished smooth, then left to cure before you drive on it.')])}</div>
 </div>
</section>
<section id="why">
 <div class="wrap why__grid">
  <div class="score glass rv"><b>4.9</b><div class="st" aria-hidden="true">★★★★★</div><p>From 33 Google reviews</p><small>Owner Jake runs every job, Monday to Friday, 8 to 3.</small></div>
  <div>
   <div class="head rv" style="margin-bottom:32px"><h2 class="display">Why Vice</h2></div>
   <ul class="whylist">{whylist([
    ('<path d="M3 20h18M5 20V9l7-5 7 5v11"/>', 'Big residential jobs', 'Long driveways and large pours are the specialty.'),
    ('<path d="M4 17l6-6 4 4 6-6"/><path d="M14 9h6v6"/>', 'Grading and concrete', 'Dirt work and concrete from the same crew, no hand-offs.'),
    ('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', 'Respectful crews', 'Professional on your property, start to finish.'),
    ('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 'Fair and in touch', 'Fair pricing and clear updates on every job.')])}</ul>
  </div>
 </div>
</section>
<section class="areas" id="areas" style="padding-top:0">
 <div class="wrap">
  <span class="kicker rv"><i></i>Service area</span>
  <h2 class="display rv" style="margin-top:16px">South of the metro</h2>
  <ul class="chips rv"><li class="home">Indianola</li><li>Norwalk</li><li>Carlisle</li><li>Des Moines</li><li>West Des Moines</li><li>Pleasant Hill</li><li>Ankeny</li></ul>
 </div>
</section>
<section class="cta" aria-label="Get a quote">
 <img src="{U(V['finish'], 2000)}" alt="" loading="lazy">
 <div class="wrap">
  <span class="kicker"><i></i>Vice Construction</span>
  <h2 class="display">Ready for a new <em>driveway?</em></h2>
  <p>Text Jake a photo of the job and get a quote back.</p>
  <div class="btns"><a class="btn btn--amb" href="sms:+15159625914">Text for a quote {ARROW}</a><a class="btn btn--ghost" href="tel:+15159625914">Call (515) 962-5914</a></div>
 </div>
</section>
</main>
<footer><div class="wrap">
 <div class="foot">
  <div><a class="logo" href="#top">{BARS}Vice Construction</a><p style="margin-top:12px;max-width:360px">Concrete, grading and dirt work in Indianola and the Des Moines metro.</p></div>
  <div><h3>Contact</h3><p><a href="tel:+15159625914">(515) 962-5914</a><br>Indianola, Iowa<br>Mon–Fri, 8 AM–3 PM</p></div>
  <div><h3>Services</h3><p>Driveways<br>Patios &amp; sidewalks<br>Garage floors &amp; slabs<br>Grading &amp; site prep</p></div>
 </div>
 {FOOT.format(name="Vice Construction")}
</div></footer>'''
page('vice', 'Vice Construction: concrete driveways and grading in Indianola, Iowa',
     'Concrete driveways, patios, slabs, drainage and grading in Indianola, Norwalk and the Des Moines metro. Rated 4.9 from 33 Google reviews. Text for a quote.',
     'Vice Construction: concrete and grading, one crew', V['hero'], '#0e0e0d',
     'family=Archivo:wdth,wght@100..125,700..800',
     {"@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "name": "Vice Construction", "telephone": "+1-515-962-5914",
      "address": {"@type": "PostalAddress", "addressLocality": "Indianola", "addressRegion": "IA", "addressCountry": "US"},
      "openingHours": "Mo-Fr 08:00-15:00", "areaServed": ["Indianola", "Norwalk", "Carlisle", "Des Moines", "West Des Moines", "Pleasant Hill", "Ankeny"],
      "aggregateRating": {"@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "33"}},
     vcss, vbody)
print('ok')

exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ba.py')).read())
