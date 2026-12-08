import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BeforeAfter, EstimatePicker, HeroVideo, Reveal } from "@/components/site/interactive";
import { BigCount, ServiceExplorer, SlowZoom } from "@/components/site/editorial";
import { THEME, TRADE, allSites, getSite, prettyPhone } from "@/lib/sites";
import { SpaSite } from "@/components/site/spa-site";

export function generateStaticParams() {
  return allSites().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSite((await params).slug);
  const title = s ? `${s.business} | ${s.city}` : "Website preview";
  const description = s ? `${s.business}: ${s.rating.toFixed(1)}★ from ${s.reviews} Google reviews. (Website preview)` : "Website preview";
  return {
    title,
    description,
    openGraph: { title, description, images: s ? [TRADE[s.trade].hero[0]] : [] },
    robots: { index: false, follow: false },
  };
}

/** Editorial palette per trade: a deep brand tone, warm paper, and a brass accent. */
const LOOK: Record<
  "tree" | "concrete" | "medspa",
  { ink: string; paper: string; brass: string; line: string; why: string; statement: (who: string, town: string) => [string, string, string] }
> = {
  tree: { ink: "#13251a", paper: "#f3eee4", brass: "#b8925a", line: "Rooted in Des Moines", why: "WHY {T} CALLS US",
    statement: (who, town) => [`${who} treat every yard in ${town} like it's our own: `, "on time, careful, and spotless", " when we leave."] },
  concrete: { ink: "#1f1c19", paper: "#f2ede6", brass: "#c07a3a", line: "Built to last decades", why: "WHY {T} CALLS US",
    statement: (who, town) => [`${who} pour every job in ${town} like it's our own driveway: `, "level, clean, and built to last", "."] },
  medspa: { ink: "#2e1f24", paper: "#f7f1ec", brass: "#b8946a", line: "Natural results, beautifully done", why: "WHY CLIENTS COME BACK",
    statement: (who, town) => [`${who} takes the time to get to know every client in ${town}: `, "honest advice, natural results, never overdone", "."] },
};

const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' };
const sans = { fontFamily: 'Jost, "Inter", Arial, sans-serif' };

/** Version 2 preview: a high-end editorial website. */
export default async function EditorialPreview({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSite((await params).slug);
  if (!s) notFound();
  if (s.trade === "medspa") return <SpaSite s={s} />;
  const t = THEME[s.trade];
  const L = LOOK[s.trade];
  const m = TRADE[s.trade];
  const tel = `tel:${s.phone}`;
  const sms = `sms:${s.phone}`;
  const town = s.city.split(",")[0];
  const photos = m.gallery.map((g) => g.src);
  const spa = (s.trade as string) === "medspa";
  const who = spa ? (s.owner ?? "Our team") : s.owner ? `${s.owner} and the crew` : "Our crew";
  const st = L.statement(who, town);
  const book = s.booking ?? sms;
  const mood = "mood" in m ? m.mood : photos[1] ?? m.hero[0];
  const close = "close" in m ? m.close : m.hero[1] ?? m.hero[0];
  const nav = ["Services", spa ? "Reviews" : "Our work"];

  return (
    <div style={{ ...sans, background: L.paper, color: L.ink }} className="min-h-screen pb-20 md:pb-0">
      <div className="relative z-30 px-4 py-2 text-center text-xs text-white" style={{ background: "#000" }}>
        <b>Website preview</b> made for {s.business} by Jose Bravo. Photos are samples.{" "}
        <a href="sms:+15153904770" className="underline">
          Like it? Text Jose: (515) 390-4770
        </a>
      </div>

      {/* Hero: full-bleed film, centered serif title */}
      <section className="relative flex min-h-[92vh] flex-col overflow-hidden text-white">
        <HeroVideo videos={[...m.videos]} photos={[...m.hero]} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, #0009 0%, #0003 40%, ${L.ink}e6 100%)` }} />
        <header className="relative z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-6">
            <nav className="hidden gap-7 text-sm tracking-wide md:flex">
              {nav.slice(0, 2).map((n) => (
                <a key={n} href={`#${n.toLowerCase().replace(" ", "-")}`} className="opacity-85 hover:opacity-100">
                  {n}
                </a>
              ))}
            </nav>
            <span style={serif} className="text-2xl font-semibold tracking-wide sm:text-3xl">
              {s.business}
            </span>
            <a href={tel} className="rounded-full border border-white/60 px-5 py-2.5 text-sm tracking-wide backdrop-blur transition hover:bg-white hover:text-black">
              {prettyPhone(s.phone)}
            </a>
          </div>
        </header>
        <div className="relative z-10 mx-auto mt-auto w-full max-w-5xl px-5 pb-20 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.35em] text-white/80">
              {t.label.toUpperCase()} · {s.city.toUpperCase()}
            </p>
            <h1 style={serif} className="mt-5 text-[clamp(44px,8vw,104px)] font-medium leading-[0.95]">
              {s.tagline}
            </h1>
            <p className="mt-6 text-lg text-white/85">
              <span style={{ color: "#f2c14e" }}>★★★★★</span> {s.rating.toFixed(1)} from {s.reviews} Google reviews
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={spa ? book : sms} className="rounded-full px-8 py-4 text-sm font-medium tracking-wide text-black transition hover:scale-105" style={{ background: "#fff" }}>
                {spa ? "Book an appointment" : "Text for a free estimate"}
              </a>
              <a href="#services" className="rounded-full border border-white/60 px-8 py-4 text-sm tracking-wide backdrop-blur transition hover:bg-white/10">
                Explore our services
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Statement */}
      <section className="px-5 py-24 text-center" style={{ background: L.ink, color: L.paper }}>
        <Reveal className="mx-auto max-w-4xl">
          <p className="text-xs tracking-[0.35em]" style={{ color: L.brass }}>
            {L.line.toUpperCase()}
          </p>
          <p style={serif} className="mt-6 text-[clamp(30px,4.4vw,54px)] leading-[1.12]">
            {st[0]}
            <em style={{ color: L.brass }}>{st[1]}</em>
            {st[2]}
          </p>
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-4">
            {[
              [s.rating.toFixed(1), "Google rating"],
              [String(s.reviews), "5-star reviews"],
              [String(s.areas.length), "Towns served"],
            ].map(([v, l]) => (
              <div key={l} className="border-t pt-4" style={{ borderColor: `${L.brass}66` }}>
                <p style={serif} className="text-4xl font-semibold sm:text-5xl">
                  {v}
                </p>
                <p className="mt-1 text-xs tracking-widest opacity-70">{l.toUpperCase()}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Services explorer */}
      <section id="services" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <ServiceExplorer services={s.services} photos={photos} accent={L.brass} ink={L.ink} />
        </div>
      </section>

      {/* Story over photo */}
      <section className="relative overflow-hidden px-5 py-32 text-white">
        <SlowZoom src={mood} />
        <div className="absolute inset-0" style={{ background: `${L.ink}c7` }} />
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs tracking-[0.35em]" style={{ color: L.brass }}>
            {L.why.replace("{T}", town.toUpperCase())}
          </p>
          <h2 style={serif} className="mt-6 text-[clamp(34px,5vw,64px)] font-medium leading-[1.05]">
            {s.strengths.map((x, n) => (
              <span key={x} className="block">
                {n % 2 ? <em style={{ color: L.brass }}>{x}.</em> : `${x}.`}
              </span>
            ))}
          </h2>
        </Reveal>
      </section>

      {/* Before / after */}
      {m.before && (
      <section id="our-work" className="px-5 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="text-xs tracking-[0.35em]" style={{ color: L.brass }}>
              OUR WORK
            </p>
            <h2 style={serif} className="mt-4 text-5xl font-semibold leading-[1.02]">
              Drag to see the difference.
            </h2>
            <p className="mt-5 max-w-md text-black/60">{m.beforeAfterCaption}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-[24px] shadow-[0_40px_80px_-50px_#0008]">
              <BeforeAfter before={m.before} after={m.after} accent={L.brass} />
            </div>
          </Reveal>
        </div>
      </section>
      )}

      {/* Reviews */}
      <section id="reviews" className="px-5 py-24" style={{ background: L.ink, color: L.paper }}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.9fr_1.4fr]">
          <Reveal>
            <p className="text-xs tracking-[0.35em]" style={{ color: L.brass }}>
              LOVED ON GOOGLE
            </p>
            <p style={serif} className="mt-3 text-[clamp(84px,12vw,150px)] font-semibold leading-none">
              <BigCount to={s.reviews} />
            </p>
            <p className="mt-2 text-lg">
              <span style={{ color: "#f2c14e" }}>★★★★★</span> {s.rating.toFixed(1)} average from real {spa ? "clients" : "customers"}
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {s.strengths.map((x, n) => (
              <Reveal key={x} delay={n * 90}>
                <div className="h-full rounded-[20px] border p-6" style={{ borderColor: `${L.paper}22`, background: `${L.paper}0d` }}>
                  <p style={{ color: "#f2c14e" }}>★★★★★</p>
                  <p style={serif} className="mt-3 text-2xl leading-snug">
                    {x}
                  </p>
                  <p className="mt-3 text-xs tracking-widest opacity-60">{spa ? "WHAT CLIENTS LOVE" : "WHAT CUSTOMERS MENTION MOST"}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Estimate */}
      <section id="estimate" className="px-5 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Reveal>
            <p className="text-xs tracking-[0.35em]" style={{ color: L.brass }}>
              {spa ? "BOOK YOUR VISIT" : "FREE ESTIMATE"}
            </p>
            <h2 style={serif} className="mt-4 text-5xl font-semibold leading-[1.02]">
              {spa ? "Your first step is a conversation." : "Tell us about the job. We'll text you back."}
            </h2>
            <p className="mt-5 text-black/60">Serving {s.areas.join(" · ")}.</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-[24px] bg-white p-6 text-[#1d1d1b] shadow-[0_40px_80px_-50px_#0006] sm:p-8">
              {spa ? (
                <div className="flex flex-col gap-4">
                  <p style={serif} className="text-3xl">Book online in under a minute</p>
                  <p className="text-black/60">Pick your treatment and a time that works. New clients start with a consultation.</p>
                  <a href={book} className="rounded-full py-4 text-center text-sm font-medium tracking-wide text-white" style={{ background: L.ink }}>
                    Book an appointment
                  </a>
                  <div className="grid grid-cols-2 gap-3">
                    <a href={tel} className="rounded-full border border-black/15 py-3 text-center text-sm">Call</a>
                    <a href={sms} className="rounded-full border border-black/15 py-3 text-center text-sm">Text</a>
                  </div>
                </div>
              ) : (
                <EstimatePicker phone={s.phone} business={s.business} accent={L.ink} jobs={[...m.jobs]} sizes={[...m.sizes]} />
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cinematic close */}
      <section className="relative flex min-h-[80vh] items-end overflow-hidden px-5 pb-16 pt-40 text-white">
        <SlowZoom src={close} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, #0000 0%, ${L.ink}ee 75%)` }} />
        <div className="relative mx-auto w-full max-w-5xl text-center">
          <h2 style={serif} className="text-[clamp(40px,7vw,88px)] font-medium leading-[0.98]">
            See you in {town}.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={tel} className="rounded-full bg-white px-8 py-4 text-sm font-medium tracking-wide text-black">
              Call {prettyPhone(s.phone)}
            </a>
            <a href={spa ? book : sms} className="rounded-full border border-white/60 px-8 py-4 text-sm tracking-wide">
              {spa ? "Book online" : "Text us"}
            </a>
          </div>
          <p className="mt-14 text-xs tracking-widest text-white/60">
            {s.business.toUpperCase()} · {s.city.toUpperCase()}
            {s.hours ? ` · ${s.hours.toUpperCase()}` : ""}
          </p>
        </div>
      </section>

      {/* Mobile call bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 p-3 md:hidden" style={{ background: L.ink }}>
        <a href={tel} className="rounded-full bg-white py-3 text-center text-sm font-medium text-black">
          Call
        </a>
        <a href={spa ? book : sms} className="rounded-full border border-white/50 py-3 text-center text-sm text-white">
          {spa ? "Book" : "Text"}
        </a>
      </div>
    </div>
  );
}
