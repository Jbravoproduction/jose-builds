import { Faq, HeroReel, Reveal } from "@/components/site/interactive";
import { BigCount, SlowZoom } from "@/components/site/editorial";
import { FaceMap, TreatmentMenu, type Area } from "@/components/site/spa-parts";
import { TRADE, prettyPhone, type SitePreview } from "@/lib/sites";

const display = { fontFamily: '"Bodoni Moda", "Cormorant Garamond", Georgia, serif' };
const sans = { fontFamily: 'Jost, "Inter", Arial, sans-serif' };

const C = { ink: "#2a1a1f", plum: "#3b2329", paper: "#f6efe9", blush: "#ead8d0", gold: "#c6a274" };

/** Which treatment answers which part of the face. Names match the services list. */
const AREAS: Area[] = [
  { id: "forehead", label: "Forehead", x: 252, y: 160, treatments: ["Botox", "Dysport", "Jeuveau"], text: "Soften forehead lines and frown lines between the brows, while keeping your natural expression." },
  { id: "eyes", label: "Eyes", x: 270, y: 234, treatments: ["Botox", "Sculptra"], text: "Relax crow's feet and refresh tired-looking eyes for a brighter, more rested look." },
  { id: "cheeks", label: "Cheeks", x: 290, y: 292, treatments: ["Dermal filler", "Sculptra"], text: "Restore lost volume and lift for natural, youthful contour that still looks like you." },
  { id: "lips", label: "Lips", x: 240, y: 350, treatments: ["Lip filler"], text: "Balanced shape, soft definition and hydration, from subtle to fuller. Filler can be dissolved if ever needed." },
  { id: "jaw", label: "Jawline", x: 268, y: 398, treatments: ["PDO threads", "Dermal filler"], text: "Define and lift the jawline without surgery for a sharper, more sculpted profile." },
  { id: "skin", label: "Skin", x: 112, y: 300, treatments: ["Microneedling", "PRP", "Dermaplane"], text: "Smoother texture, softer scars and a real glow, with treatments that rebuild collagen over time." },
];

export function SpaSite({ s }: { s: SitePreview }) {
  const m = TRADE.medspa;
  const tel = `tel:${s.phone}`;
  const sms = `sms:${s.phone}`;
  const book = s.booking ?? sms;
  const town = s.city.split(",")[0];
  const photos = m.gallery.map((g) => g.src);
  const owner = s.owner ?? "our injector";
  const words = s.business.split(" ");
  const mark = words.slice(0, 2).join(" ");
  const steps = [
    ["Consultation", `Sit down one-on-one with ${owner}. Talk through your goals, ask anything, and see what's possible.`],
    ["Your plan", "Get a personalized treatment plan with honest recommendations. Nothing you don't need."],
    ["Treatment & follow-up", "Relax while your treatment is done with care, then enjoy natural-looking results."],
  ];

  return (
    <div style={{ ...sans, background: C.paper, color: C.ink }} className="min-h-screen overflow-x-clip pb-20 md:pb-0">
      <div className="px-4 py-2 text-center text-xs text-white" style={{ background: "#000" }}>
        <b>Website preview</b> made for {s.business} by Jose Bravo. Photos are samples.{" "}
        <a href="sms:+15153904770" className="underline">
          Like it? Text Jose: (515) 390-4770
        </a>
      </div>

      {/* Magazine-cover hero */}
      <section className="relative flex min-h-[96vh] flex-col overflow-hidden text-white">
        <HeroReel photos={[...m.hero]} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.ink}99 0%, #0000 30%, #0000 55%, ${C.ink}f2 100%)` }} />
        <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-6 text-sm tracking-wide">
          <span style={display} className="text-xl italic">
            {s.business}
          </span>
          <nav className="hidden gap-8 md:flex">
            <a href="#face">Treatments</a>
            <a href="#nadia">About</a>
            <a href="#reviews">Reviews</a>
          </nav>
          <a href={book} className="rounded-full border border-white/60 px-5 py-2.5 backdrop-blur transition hover:bg-white hover:text-black">
            Book now
          </a>
        </header>
        <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-5 pb-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="text-xs tracking-[0.35em] text-white/80">
                MEDICAL SPA · {town.toUpperCase()}, IOWA
              </p>
              <p style={display} className="mt-4 max-w-xl text-[clamp(22px,2.6vw,32px)] italic leading-snug text-white/90">
                {s.tagline}
              </p>
            </Reveal>
            <Reveal delay={150}>
              <div className="flex items-center gap-4 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm backdrop-blur">
                <span style={{ color: C.gold }}>★★★★★</span>
                <span>
                  {s.rating.toFixed(1)} · {s.reviews} Google reviews
                </span>
              </div>
            </Reveal>
          </div>
          <h1 style={display} className="mt-8 select-none text-[clamp(64px,15vw,220px)] font-medium uppercase leading-[0.82] tracking-[-0.03em]">
            {mark}
          </h1>
        </div>
      </section>

      {/* Treatment marquee */}
      <div className="overflow-hidden border-y py-5" style={{ borderColor: `${C.ink}1a`, background: C.blush }}>
        <div className="flex w-max animate-[mq_40s_linear_infinite] gap-10 whitespace-nowrap" style={display}>
          {[...s.services, ...s.services].map((t, n) => (
            <span key={n} className="text-2xl italic">
              {t.name} <span style={{ color: C.gold }}>✦</span>
            </span>
          ))}
        </div>
        <style>{`@keyframes mq{to{transform:translateX(-50%)}}@media (prefers-reduced-motion:reduce){[class*="animate-"]{animation:none!important}}`}</style>
      </div>

      {/* Intro with arch photo */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="text-xs tracking-[0.35em]" style={{ color: C.gold }}>
            WELCOME
          </p>
          <p style={display} className="mt-6 text-[clamp(30px,3.8vw,52px)] leading-[1.1]">
            You, <em>refreshed</em>. Never overdone. {owner} takes the time to understand your goals before a single treatment, because the best results are the ones nobody can point to.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={book} className="rounded-full px-8 py-4 text-sm tracking-wide text-white" style={{ background: C.ink }}>
              Book a consultation
            </a>
            <a href="#face" className="rounded-full border px-8 py-4 text-sm tracking-wide" style={{ borderColor: `${C.ink}40` }}>
              Find your treatment
            </a>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full">
            <SlowZoom src={m.hero[1]} />
          </div>
        </Reveal>
      </section>

      {/* Face map */}
      <section id="face" className="px-5 py-24" style={{ background: C.ink }}>
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs tracking-[0.35em]" style={{ color: C.gold }}>
              FIND YOUR TREATMENT
            </p>
            <h2 style={display} className="mt-4 max-w-2xl text-[clamp(36px,4.6vw,64px)] leading-[1] text-white">
              Tap the area you&apos;d like to <em>refresh</em>.
            </h2>
          </Reveal>
          <div className="mt-14">
            <FaceMap areas={AREAS} book={book} ink={C.ink} gold={C.gold} />
          </div>
        </div>
      </section>

      {/* Treatment menu */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <p className="text-xs tracking-[0.35em]" style={{ color: C.gold }}>
            THE MENU
          </p>
          <h2 style={display} className="mb-12 mt-4 text-[clamp(36px,4.6vw,64px)] leading-[1]">
            Treatments
          </h2>
        </Reveal>
        <TreatmentMenu items={s.services} photos={photos} ink={C.ink} gold={C.gold} />
      </section>

      {/* Meet the injector */}
      <section id="nadia" className="px-5 py-24" style={{ background: C.blush }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full">
              <SlowZoom src={m.mood} />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-xs tracking-[0.35em]" style={{ color: C.gold }}>
              MEET YOUR INJECTOR
            </p>
            <h2 style={display} className="mt-4 text-[clamp(40px,5vw,72px)] leading-[0.95]">
              {s.ownerFull ?? owner}
              {s.credential ? <span className="ml-3 align-middle text-2xl italic">{s.credential}</span> : null}
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed" style={{ color: `${C.ink}cc` }}>
              {s.business} is a boutique, one-provider practice. That means you see {owner} at every single visit: the same trusted hands, the same eye for natural results, and a plan that grows with you.
            </p>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t pt-6" style={{ borderColor: `${C.ink}22` }}>
              {[
                [s.rating.toFixed(1), "Google rating"],
                [String(s.reviews), "Reviews"],
                ["1:1", "Every visit"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p style={display} className="text-4xl">
                    {v}
                  </p>
                  <p className="mt-1 text-xs tracking-widest opacity-60">{l.toUpperCase()}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* First visit */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <p className="text-xs tracking-[0.35em]" style={{ color: C.gold }}>
            YOUR FIRST VISIT
          </p>
          <h2 style={display} className="mt-4 text-[clamp(36px,4.6vw,64px)] leading-[1]">
            Three easy steps.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map(([t, d], n) => (
            <Reveal key={t} delay={n * 120}>
              <div className="border-t pt-6" style={{ borderColor: C.gold }}>
                <p style={{ ...display, color: C.gold }} className="text-6xl italic">
                  {n + 1}
                </p>
                <p style={display} className="mt-4 text-3xl">
                  {t}
                </p>
                <p className="mt-3 leading-relaxed" style={{ color: `${C.ink}bb` }}>
                  {d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="px-5 py-24 text-white" style={{ background: C.plum }}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.9fr_1.4fr]">
          <Reveal>
            <p className="text-xs tracking-[0.35em]" style={{ color: C.gold }}>
              LOVED ON GOOGLE
            </p>
            <p style={display} className="mt-3 text-[clamp(96px,13vw,170px)] leading-none">
              {s.rating.toFixed(1)}
            </p>
            <p className="mt-2 text-lg">
              <span style={{ color: C.gold }}>★★★★★</span> from <BigCount to={s.reviews} /> real client reviews
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {s.strengths.map((x, n) => (
              <Reveal key={x} delay={n * 90}>
                <div className="h-full rounded-t-[120px] border px-6 pb-8 pt-12 text-center" style={{ borderColor: "#ffffff22", background: "#ffffff08" }}>
                  <p style={{ color: C.gold }}>★★★★★</p>
                  <p style={display} className="mt-4 text-2xl italic leading-snug">
                    {x}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-xs tracking-[0.35em]" style={{ color: C.gold }}>
            QUESTIONS
          </p>
          <h2 style={display} className="mt-4 text-[clamp(36px,4.6vw,64px)] leading-[1]">
            Good to know.
          </h2>
        </Reveal>
        <Faq items={[...m.faq]} accent={C.gold} />
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden px-5 pb-12 pt-40 text-white">
        <SlowZoom src={m.close} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${C.ink}55 0%, ${C.ink}f2 70%)` }} />
        <div className="relative mx-auto max-w-7xl">
          <p style={display} className="max-w-3xl text-[clamp(40px,6vw,88px)] leading-[0.98]">
            Your glow starts with <em>one conversation</em>.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={book} className="rounded-full px-8 py-4 text-sm tracking-wide" style={{ background: C.gold, color: C.ink }}>
              Book online
            </a>
            <a href={tel} className="rounded-full border border-white/50 px-8 py-4 text-sm tracking-wide">
              Call {prettyPhone(s.phone)}
            </a>
          </div>
          <div className="mt-24 grid gap-6 border-t border-white/20 pt-8 text-sm text-white/70 sm:grid-cols-3">
            <p style={display} className="text-2xl italic text-white">
              {s.business}
            </p>
            <p>{s.address ?? s.city}</p>
            <p>
              {prettyPhone(s.phone)} · Serving {s.areas.slice(0, 4).join(", ")}
            </p>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 p-3 md:hidden" style={{ background: C.ink }}>
        <a href={book} className="rounded-full py-3 text-center text-sm" style={{ background: C.gold, color: C.ink }}>
          Book now
        </a>
        <a href={tel} className="rounded-full border border-white/40 py-3 text-center text-sm text-white">
          Call
        </a>
      </div>
    </div>
  );
}
