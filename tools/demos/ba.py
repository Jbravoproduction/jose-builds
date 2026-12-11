import os
"""Before/after slider: drag (or arrow keys) to compare; it wipes itself once when scrolled into view."""
CSS = """
.ba{position:relative;aspect-ratio:16/9;border-radius:var(--r);overflow:hidden;border:1px solid var(--line);user-select:none;touch-action:pan-y;cursor:ew-resize;--p:50%}
.ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.ba__before{clip-path:inset(0 calc(100% - var(--p)) 0 0)}
.ba__line{position:absolute;top:0;bottom:0;left:var(--p);width:2px;margin-left:-1px;background:var(--ink);box-shadow:0 0 24px rgba(0,0,0,.5)}
.ba__knob{position:absolute;top:50%;left:var(--p);width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:var(--amb);color:var(--bg);display:grid;place-items:center;box-shadow:0 10px 30px -8px rgba(0,0,0,.6);border:0;cursor:ew-resize}
.ba__knob svg{width:26px;height:26px}
.ba__tag{position:absolute;top:18px;padding:8px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;background:rgba(0,0,0,.55);backdrop-filter:blur(8px);color:#fff}
.ba__tag--b{left:18px}.ba__tag--a{right:18px;background:var(--amb);color:var(--bg)}
.ba-note{margin-top:14px;font-size:13px;color:var(--muted)}
.ba-sec .head{margin-bottom:36px}
@media (max-width:520px){.ba{aspect-ratio:4/5}.ba__knob{width:48px;height:48px;margin:-24px 0 0 -24px}}
"""
def html(title, sub, before, b_alt, after, a_alt, note="Stock photos for this demo. Real job photos go here."):
    return f'''<section class="ba-sec" id="before-after">
 <div class="wrap">
  <div class="head rv"><h2 class="display">{title}</h2><p>{sub}</p></div>
  <div class="ba rv" data-ba>
   <img src="{after}" alt="{a_alt}" loading="lazy">
   <img class="ba__before" src="{before}" alt="{b_alt}" loading="lazy">
   <span class="ba__tag ba__tag--b">Before</span><span class="ba__tag ba__tag--a">After</span>
   <span class="ba__line" aria-hidden="true"></span>
   <button class="ba__knob" type="button" role="slider" aria-label="Drag to compare before and after" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></button>
  </div>
  <p class="ba-note">{note}</p>
 </div>
</section>'''
JS = """<script>
document.querySelectorAll('[data-ba]').forEach(el=>{
 const knob=el.querySelector('.ba__knob');let drag=false,done=false;
 const set=p=>{p=Math.max(0,Math.min(100,p));el.style.setProperty('--p',p+'%');knob.setAttribute('aria-valuenow',Math.round(p))};
 const at=x=>{const r=el.getBoundingClientRect();set((x-r.left)/r.width*100)};
 el.addEventListener('pointerdown',e=>{drag=done=true;el.setPointerCapture(e.pointerId);at(e.clientX)});
 el.addEventListener('pointermove',e=>{if(drag)at(e.clientX)});
 el.addEventListener('pointerup',()=>drag=false);el.addEventListener('pointercancel',()=>drag=false);
 knob.addEventListener('keydown',e=>{const v=+knob.getAttribute('aria-valuenow');if(e.key==='ArrowLeft'){set(v-5);e.preventDefault()}if(e.key==='ArrowRight'){set(v+5);e.preventDefault()}});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting||done)return;o.disconnect();const t0=performance.now();
  const f=t=>{if(done)return;const k=Math.min(1,(t-t0)/2200);set(50+40*Math.sin(k*Math.PI*2)*(1-k));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6}).observe(el);
});
</script>"""
def inject(path, block):
    s = open(path).read()
    if 'data-ba' in s: return
    s = s.replace('</style>', CSS + '</style>', 1)
    s = s.replace('<section id="why">', block + '\n<section id="why">', 1)
    s = s.replace('</body>', JS + '\n</body>', 1)
    open(path, 'w').write(s)

U = lambda i, w=1800: f'https://images.unsplash.com/photo-{i}?auto=format&fit=crop&q=80&w={w}'
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public/demos/') + '/'
inject(R + 'kingdom-tree/index.html', html('Before &amp; after', 'Drag the handle. A storm-felled tree, then the same kind of yard once the crew is done.', U('1721486168037-aab8e6095f67'), 'A tree fallen across a backyard', U('1697623317093-7a50b4aaf676'), 'A cleared yard after the tree was hauled away'))
inject(R + 'vice/index.html', html('Before &amp; after', 'Drag the handle. Cracked, failing concrete versus a fresh, smooth pour.', U('1742036953114-86479b041e81'), 'Cracked, broken concrete before replacement', U('1633319987325-aae32f3d8dd3'), 'A smooth, new concrete surface'))
print('ok')
