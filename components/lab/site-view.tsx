import type { LabSite } from "@/lib/lab";

const CSS = `
.ls{--bg:#0b0d10;--ink:#f4f1ec;--muted:#a9adb5;--line:rgba(255,255,255,.14);--glass:rgba(255,255,255,.07);--r:28px;--wrap:min(1240px,calc(100vw - 48px));--ease:cubic-bezier(.2,.7,.1,1);background:var(--bg);color:var(--ink);font:400 17px/1.6 Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
.ls *{box-sizing:border-box;margin:0;padding:0}
.ls a{color:inherit;text-decoration:none}.ls img{display:block;max-width:100%}
.ls .wrap{width:var(--wrap);margin:0 auto}
.ls .display{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:.92}
.ls .glass{background:var(--glass);border:1px solid var(--line);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);border-radius:var(--r)}
.ls .btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;font-weight:600;font-size:16px;transition:transform .2s var(--ease),filter .2s}
.ls .btn:active{transform:scale(.97)}.ls .btn--a{background:var(--a);color:#0b0d10}.ls .btn--a:hover{filter:brightness(1.1);transform:translateY(-2px)}
.ls .btn--g{border:1px solid var(--line);background:var(--glass)}
.ls .kicker{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--a)}
.ls .kicker i{width:8px;height:8px;border-radius:50%;background:var(--a);box-shadow:0 0 12px var(--a)}
.ls .nav{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:50;width:var(--wrap);display:flex;align-items:center;justify-content:space-between;padding:10px 10px 10px 24px;border-radius:999px}
.ls .logo{font-family:Anton,sans-serif;font-size:22px;letter-spacing:.04em;text-transform:uppercase;max-width:50vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ls .nav ul{display:flex;gap:28px;list-style:none;font-size:15px;color:var(--muted)}
.ls .hero{position:relative;min-height:100svh;display:flex;align-items:flex-end;padding:140px 0 56px;overflow:hidden;isolation:isolate}
.ls .hero__bg{position:absolute;inset:-6% 0 0 0;z-index:-2}
.ls .hero__bg img{width:100%;height:100%;object-fit:cover;filter:saturate(.75) contrast(1.08);transform:scale(1.08)}
.ls .hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(11,13,16,.55),rgba(11,13,16,.4) 35%,rgba(11,13,16,.93) 82%,var(--bg))}
.ls .orb{position:absolute;right:8%;top:16%;width:min(28vw,360px);aspect-ratio:1;border-radius:50%;z-index:-1;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.9) 0,color-mix(in srgb,var(--a) 55%,white) 8%,color-mix(in srgb,var(--a) 35%,transparent) 32%,transparent 70%);box-shadow:inset -30px -40px 80px rgba(0,0,0,.45),0 40px 120px -30px var(--a);border:1px solid rgba(255,255,255,.18)}
.ls .hero h1{font-size:clamp(58px,10.4vw,168px);max-width:13ch}
.ls .hero h1 span{color:transparent;-webkit-text-stroke:1.5px var(--ink)}
.ls .hero__row{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:end;margin-top:34px}
.ls .lead{font-size:19px;color:#d6d3cf;max-width:540px}
.ls .btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.ls .card{padding:26px 28px;justify-self:end;width:min(100%,440px)}
.ls .card dl{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.ls .card dt{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.ls .card dd{font-weight:600}
.ls .mq{border-block:1px solid var(--line);overflow:hidden;padding:22px 0;background:#0e1014}
.ls .mq__t{display:flex;gap:48px;width:max-content;animation:lsmq 26s linear infinite;font-family:Anton,sans-serif;font-size:38px;text-transform:uppercase}
.ls .mq__t span{display:flex;align-items:center;gap:48px}.ls .mq__t span::after{content:"";width:12px;height:12px;border-radius:50%;background:var(--a)}
@keyframes lsmq{to{transform:translateX(-50%)}}
.ls section{padding:clamp(90px,12vw,150px) 0}
.ls .head{display:flex;justify-content:space-between;align-items:end;gap:40px;margin-bottom:52px}
.ls .head h2{font-size:clamp(46px,7vw,100px)}.ls .head p{max-width:420px;color:var(--muted)}
.ls .bento{display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:280px;gap:16px}
.ls .tile{position:relative;overflow:hidden;border-radius:var(--r);border:1px solid var(--line);isolation:isolate;background:linear-gradient(135deg,#1a1d23,#121418);grid-column:span 6}
.ls .tile:first-child{grid-column:span 7;grid-row:span 2}.ls .tile:nth-child(2),.ls .tile:nth-child(3){grid-column:span 5}
.ls .tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .8s var(--ease);filter:saturate(.85)}
.ls .tile::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,transparent 30%,rgba(11,13,16,.88))}
.ls .tile:hover img{transform:scale(1.05)}
.ls .tile__b{position:absolute;left:16px;right:16px;bottom:16px;padding:20px 22px}
.ls .tile h3{font-family:Anton,sans-serif;font-weight:400;font-size:30px;text-transform:uppercase;line-height:1}.ls .tile p{font-size:15px;color:#cfccc7;margin-top:6px}
.ls .proc{display:grid;grid-template-columns:5fr 7fr;gap:60px}
.ls .stick{position:sticky;top:120px;align-self:start}
.ls .num{font-family:Anton,sans-serif;font-size:clamp(140px,18vw,250px);line-height:.8;color:transparent;-webkit-text-stroke:2px var(--a)}
.ls .numl{margin-top:18px;font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.ls .step{min-height:70vh;display:flex;flex-direction:column;justify-content:center;gap:22px}
.ls .step figure{border-radius:var(--r);overflow:hidden;border:1px solid var(--line);aspect-ratio:16/10;background:linear-gradient(135deg,#1a1d23,#121418)}
.ls .step figure img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 1.2s var(--ease)}.ls .step.on figure img{transform:none}
.ls .step h3{font-family:Anton,sans-serif;font-weight:400;font-size:44px;text-transform:uppercase;line-height:1}.ls .step p{color:var(--muted);max-width:560px}
.ls .stmt p.big{font-size:clamp(34px,4.6vw,66px);line-height:1.12;font-weight:600;letter-spacing:-.02em;margin-top:24px}
.ls .stmt .w{color:rgba(244,241,236,.18);transition:color .3s}.ls .stmt .w.lit{color:var(--ink)}.ls .stmt .w.hot.lit{color:var(--a)}
.ls .quote{position:relative;overflow:hidden;border-radius:40px;border:1px solid var(--line);isolation:isolate;background:#14171c}
.ls .quote>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;filter:saturate(.6)}
.ls .quote::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(11,13,16,.93),rgba(11,13,16,.6) 60%,rgba(11,13,16,.4))}
.ls .quote__in{padding:clamp(28px,5vw,64px);display:grid;gap:22px}
.ls .quote h2{font-size:clamp(46px,6.4vw,96px)}
.ls .chips{display:flex;flex-wrap:wrap;gap:8px}.ls .chips span{padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--glass);font-size:14px}
.ls footer{border-top:1px solid var(--line);padding:48px 0 140px;color:var(--muted);font-size:14px}
.ls .rv{opacity:0;transform:translateY(40px);transition:opacity .9s var(--ease),transform .9s var(--ease)}.ls .rv.in{opacity:1;transform:none}
@media (max-width:900px){.ls .nav ul{display:none}.ls .hero__row,.ls .proc{grid-template-columns:1fr}.ls .card{justify-self:stretch}.ls .head{flex-direction:column;align-items:start}.ls .bento{grid-auto-rows:240px}.ls .tile,.ls .tile:first-child,.ls .tile:nth-child(2),.ls .tile:nth-child(3){grid-column:1/-1;grid-row:span 1}.ls .stick{position:static}.ls .num{font-size:110px}.ls .step{min-height:auto;padding:22px 0}.ls .orb{width:44vw;right:-6%}}
@media (prefers-reduced-motion:reduce){.ls *{animation:none!important;transition:none!important}.ls .rv{opacity:1;transform:none}}
`;

const JS = `(()=>{const r=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.ls .rv').forEach(el=>io.observe(el));
const n=document.getElementById('lsNum'),l=document.getElementById('lsNumL');
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');n.textContent=e.target.dataset.n;l.textContent=e.target.dataset.l}}),{rootMargin:'-45% 0px -45% 0px'});
document.querySelectorAll('.ls .step').forEach(s=>so.observe(s));
const ws=[...document.querySelectorAll('.ls .stmt .w')],st=document.querySelector('.ls .stmt .big'),h=document.getElementById('lsHero'),o=document.getElementById('lsOrb');
function f(){const y=scrollY;if(!r&&h){h.style.transform='scale(1.08) translateY('+(y*.18)+'px)';o.style.transform='translateY('+(y*-.25)+'px)'}
if(st){const b=st.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.8-b.top)/(b.height+innerHeight*.3)));ws.forEach((w,i)=>w.classList.toggle('lit',r||i/ws.length<p))}}
addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f();})();`;

function Outline({ text, outline }: { text: string; outline: string }) {
  const i = outline ? text.toLowerCase().indexOf(outline.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span>{text.slice(i, i + outline.length)}</span>
      {text.slice(i + outline.length)}
    </>
  );
}

export default function SiteView({ s }: { s: LabSite }) {
  const tel = s.brief.phone?.replace(/[^\d+]/g, "");
  const ctaHref = s.brief.booking || (tel ? `tel:${tel}` : "#contact");
  const words = s.promise.split(" ");
  return (
    <div className="ls" style={{ ["--a" as string]: s.accent }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header className="nav glass">
        <a className="logo" href="#top">{s.brief.business}</a>
        <ul><li><a href="#services">Services</a></li><li><a href="#how">How it works</a></li><li><a href="#contact">Contact</a></li></ul>
        <a className="btn btn--a" href={ctaHref}>{s.cta}</a>
      </header>
      <main id="top">
        <section className="hero" aria-labelledby="ls-h">
          <div className="hero__bg">{s.photos.hero && <img id="lsHero" src={s.photos.hero} alt={`${s.brief.business} at work`} />}</div>
          <div className="orb" id="lsOrb" aria-hidden="true" />
          <div className="wrap">
            <p className="kicker rv"><i />{s.kicker}</p>
            <h1 id="ls-h" className="display rv"><Outline text={s.headline} outline={s.outline} /></h1>
            <div className="hero__row">
              <div className="rv">
                <p className="lead">{s.lead}</p>
                <div className="btns"><a className="btn btn--a" href={ctaHref}>{s.cta} →</a><a className="btn btn--g" href="#services">See our services</a></div>
              </div>
              <div className="card glass rv"><dl>{s.facts.slice(0, 4).map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl></div>
            </div>
          </div>
        </section>
        <div className="mq" aria-hidden="true"><div className="mq__t">{[...s.services, ...s.services].map((x, i) => <span key={i}>{x.name}</span>)}</div></div>
        <section id="services" aria-labelledby="ls-sv">
          <div className="wrap">
            <div className="head"><h2 id="ls-sv" className="display rv">What we do</h2><p className="rv">{s.brief.different || s.lead}</p></div>
            <div className="bento">
              {s.services.slice(0, 5).map((x, i) => (
                <article className="tile rv" key={x.name}>
                  {s.photos.services[i] && <img src={s.photos.services[i]} alt={x.name} loading="lazy" />}
                  <div className="tile__b glass"><h3>{x.name}</h3><p>{x.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="how" aria-labelledby="ls-how">
          <div className="wrap">
            <div className="head"><h2 id="ls-how" className="display rv">How it works</h2><p className="rv">Three steps from your first message to the finished job.</p></div>
            <div className="proc">
              <div className="stick"><div className="num" id="lsNum">01</div><div className="numl" id="lsNumL">{s.steps[0]?.title}</div></div>
              <div>
                {s.steps.slice(0, 3).map((x, i) => (
                  <div className="step" key={x.title} data-n={`0${i + 1}`} data-l={x.title}>
                    <figure>{s.photos.steps[i] && <img src={s.photos.steps[i]} alt={x.title} loading="lazy" />}</figure>
                    <h3>{x.title}</h3><p>{x.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="stmt" aria-label="Our promise">
          <div className="wrap"><p className="kicker"><i />Our promise</p>
            <p className="big">{words.map((w, i) => <span key={i} className={`w${w.replace(/[^\w]/g, "").toLowerCase() === s.promiseWord.toLowerCase() ? " hot" : ""}`}>{w} </span>)}</p>
          </div>
        </section>
        <section id="contact" style={{ paddingTop: 0 }} aria-labelledby="ls-c">
          <div className="wrap">
            <div className="quote rv">
              {s.photos.quote && <img src={s.photos.quote} alt="" loading="lazy" />}
              <div className="quote__in">
                <p className="kicker"><i />{s.brief.city}</p>
                <h2 id="ls-c" className="display">{s.cta}</h2>
                <div className="btns" style={{ marginTop: 0 }}>
                  <a className="btn btn--a" href={ctaHref}>{s.cta} →</a>
                  {tel && <a className="btn btn--g" href={`tel:${tel}`}>Call {s.brief.phone}</a>}
                  {s.brief.email && <a className="btn btn--g" href={`mailto:${s.brief.email}`}>Email us</a>}
                </div>
                {!!s.brief.areas?.length && <div className="chips">{s.brief.areas.map((a) => <span key={a}>{a}</span>)}</div>}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer><div className="wrap">© {new Date().getFullYear()} {s.brief.business} · {s.brief.city} · Website by The Website Lab</div></footer>
      <script dangerouslySetInnerHTML={{ __html: JS }} />
    </div>
  );
}
