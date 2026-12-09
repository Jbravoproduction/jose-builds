import { Reveal } from "@/components/site/interactive";
import { BigCount } from "@/components/site/editorial";
import { ScrollFilm } from "@/components/site/build-film";
import { FaceMap, type Area } from "@/components/site/spa-parts";
import { prettyPhone, type SitePreview } from "@/lib/sites";

const u = (id: string, w = 1800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;
const cond = { fontFamily: 'Anton, "Bebas Neue", Impact, sans-serif' };
const mono = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };
const serif = { fontFamily: '"Bodoni Moda", "Cormorant Garamond", Georgia, serif' };

const A = "#f2c4b3"; // blush neon
const DARK = "#0e0b0c";
const PAPER = "#f4eeea";

/** Free Unsplash photos (samples until the spa sends its own). */
const FILM = [
  { title: "The consult", label: "Consult", img: u("1785852790570-0d2858068c70") },
  { title: "The plan", label: "Plan", img: u("1785861378703-1c991c4548ef") },
  { title: "The treatment", label: "Treat", img: u("1785861485926-93a13556d656") },
  { title: "The glow", label: "Glow", img: u("1555820585-c5ae44394b79") },
];

/** Treatment categories every injector offers, so the map stays true for each spa. */
const AREAS: Area[] = [
  { id: "forehead", label: "Forehead", x: 252, y: 160, treatments: ["Neurotoxin"], text: "Soften forehead lines and the 11s between your brows while keeping your natural expression." },
  { id: "eyes", label: "Eyes", x: 270, y: 234, treatments: ["Neurotoxin"], text: "Relax crow's feet for a brighter, more rested look." },
  { id: "cheeks", label: "Cheeks", x: 290, y: 292, treatments: ["Dermal filler"], text: "Restore lost volume and lift with contour that still looks like you." },
  { id: "lips", label: "Lips", x: 240, y: 350, treatments: ["Lip filler"], text: "Shape, balance and hydration, from subtle to fuller." },
  { id: "jaw", label: "Jawline", x: 268, y: 398, treatments: ["Filler", "Neurotoxin"], text: "Define the jaw and chin for a sharper, more sculpted profile." },
  { id: "skin", label: "Skin", x: 112, y: 300, treatments: ["Skin treatments"], text: "Smoother texture, softer tone and a real glow." },
];

export function SpaFilm({ s }: { s: SitePreview }) {
  const hasPhone = s.phone.replace(/\D/g, "").length >= 10;
  const tel = hasPhone ? `tel:${s.phone}` : undefined;
  const sms = hasPhone ? `sms:${s.phone}` : undefined;
  const book = s.booking ?? sms ?? "#";
  const town = s.city.split(",")[0];

  return (
    <div style={{ background: DARK, fontFamily: 'Inter, "Jost", Arial, sans-serif' }} className="min-h-screen overflow-x-clip text-white">
      <div className="relative z-50 px-4 py-2 text-center text-xs text-black" style={{ background: A }}>
        <b>Website preview</b> made for {s.business} by Jose Bravo. Photos are samples.{" "}
        <a href="sms:+15153904770" className="underline">
          Like it? Text Jose: (515) 390-4770
        </a>
      </div>

      <header className="fixed inset-x-0 top-8 z-40">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 md:px-10">
          <a href="#" style={serif} className="text-2xl italic">
            {s.business}
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#film">The film</a>
            <a href="#face">Treatments</a>
            <a href="#reviews">Reviews</a>
          </nav>
          <a href={book} className="border px-4 py-2 text-sm transition hover:bg-white hover:text-black" style={{ borderColor: "#ffffff80" }}>
            Book now
          </a>
        </div>
      </header>

      <section id="film">
        <ScrollFilm chapters={FILM} accent={A} kicker={`MEDICAL SPA · ${town.toUpperCase()}`} sub={`★ ${s.rating.toFixed(1)} · ${s.reviews} GOOGLE REVIEWS`} />
      </section>

      {/* Statement */}
      <section className="px-5 py-24 text-[#0e0b0c] md:px-10" style={{ background: PAPER }}>
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p style={mono} className="text-[11px] tracking-[0.25em] text-black/50">
              ● {s.business.toUpperCase()}
            </p>
            <h2 style={cond} className="mt-4 text-[clamp(56px,8vw,120px)] uppercase leading-[0.88]">
              You, but
              <br />
              rested<span style={{ color: "#d9897a" }}>.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-black/65">
              {s.tagline} Start with a consultation to talk through your goals, so your results look natural and never overdone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={book} className="bg-black px-6 py-4 text-sm text-white">
                Book a consultation
              </a>
              <a href="#face" className="border border-black/30 px-6 py-4 text-sm">
                Find your treatment
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/3]">
              <img src={u("1552693673-1bf958298935", 1400)} alt="" className="h-full w-full object-cover" />
              <div style={mono} className="absolute bottom-0 left-0 bg-black px-4 py-2 text-[11px] tracking-[0.2em] text-white">
                ★ {s.rating.toFixed(1)} · {s.reviews} GOOGLE REVIEWS
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Face map */}
      <section id="face" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p style={mono} className="text-[11px] tracking-[0.25em] text-white/50">
              <span style={{ color: A }}>●</span> INTERACTIVE
            </p>
            <h2 style={cond} className="mt-4 text-[clamp(56px,8vw,120px)] uppercase leading-[0.88]">
              Find your treatment<span style={{ color: A }}>.</span>
            </h2>
          </Reveal>
          <div className="mt-14">
            <FaceMap areas={AREAS} book={book} ink={DARK} gold={A} />
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="px-5 py-24 text-[#0e0b0c] md:px-10" style={{ background: PAPER }}>
        <div className="mx-auto max-w-[1400px]">
          <h2 style={cond} className="text-[clamp(48px,6vw,90px)] uppercase leading-[0.9]">
            Treatments<span style={{ color: "#d9897a" }}>.</span>
          </h2>
          <div className="mt-12 grid gap-x-10 border-t border-black/15 md:grid-cols-2">
            {s.services.map((sv, i) => (
              <div key={sv.name} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-black/15 py-6">
                <span style={mono} className="text-sm text-black/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span style={cond} className="block text-2xl uppercase">
                    {sv.name}
                  </span>
                  <span className="mt-1 block text-black/60">{sv.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Injector */}
      {s.ownerFull ? (
        <section className="px-5 py-24 md:px-10">
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-[1fr_1.2fr]">
            <div className="aspect-[3/4] overflow-hidden">
              <img src={u("1540555700478-4be289fbecef", 1200)} alt="" className="h-full w-full object-cover" />
            </div>
            <Reveal>
              <p style={mono} className="text-[11px] tracking-[0.25em] text-white/50">
                <span style={{ color: A }}>●</span> MEET YOUR INJECTOR
              </p>
              <h2 style={cond} className="mt-4 text-[clamp(56px,7vw,110px)] uppercase leading-[0.9]">
                {s.ownerFull}
                {s.credential ? <span style={{ color: A }}>, {s.credential}</span> : null}
              </h2>
              <p className="mt-6 max-w-lg text-lg text-white/70">
                {s.ownerFull} leads {s.business}. Book a consultation to talk through your goals and build a plan that fits your face and your life.
              </p>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Reviews */}
      <section id="reviews" className="px-5 py-24 md:px-10" style={{ background: "#150f11" }}>
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p style={cond} className="text-[clamp(110px,16vw,230px)] leading-none">
              {s.rating.toFixed(1)}
            </p>
            <p style={mono} className="mt-2 text-xs tracking-[0.2em] text-white/60">
              <span style={{ color: A }}>★★★★★</span> FROM <BigCount to={s.reviews} /> GOOGLE REVIEWS
            </p>
          </Reveal>
          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {s.strengths.map((x) => (
              <div key={x} className="p-8" style={{ background: "#150f11" }}>
                <p style={{ color: A }} className="text-sm">
                  ★★★★★
                </p>
                <p style={cond} className="mt-3 text-2xl uppercase leading-tight">
                  {x}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 text-black md:px-10" style={{ background: A }}>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8">
          <h2 style={cond} className="text-[clamp(56px,9vw,140px)] uppercase leading-[0.86]">
            Book your
            <br />
            glow.
          </h2>
          <div className="flex flex-col gap-3">
            <a href={book} className="bg-black px-8 py-4 text-center text-sm text-white">
              Book online
            </a>
            {tel ? (
              <a href={tel} className="border border-black px-8 py-4 text-center text-sm">
                Call or text {prettyPhone(s.phone)}
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <footer className="px-5 py-10 md:px-10" style={mono}>
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-4 text-[11px] tracking-[0.2em] text-white/50">
          <span>{s.business.toUpperCase()}</span>
          <span>{(s.address ?? s.city).toUpperCase()}</span>
          <span>SERVING {s.areas.slice(0, 4).join(" · ").toUpperCase()}</span>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 p-3 md:hidden" style={{ background: DARK }}>
        <a href={book} className="py-3 text-center text-sm text-black" style={{ background: A }}>
          Book now
        </a>
        <a href={tel ?? "#face"} className="border border-white/40 py-3 text-center text-sm">
          {tel ? "Call" : "Treatments"}
        </a>
      </div>
    </div>
  );
}
