import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BeforeAfter, CountUp, EstimatePicker, Faq, Gallery, HeroVideo, Reveal } from "@/components/site/interactive";
import { THEME, TRADE, allSites, getSite, prettyPhone } from "@/lib/sites";

export function generateStaticParams() {
  return allSites().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSite((await params).slug);
  const title = s ? `${s.business} | ${s.city}` : "Website preview";
  const description = s
    ? `${s.business}: ${s.rating.toFixed(1)}★ from ${s.reviews} Google reviews. Free estimates in ${s.city} and nearby. (Website preview)`
    : "Website preview";
  return {
    title,
    description,
    openGraph: { title, description, images: s ? [TRADE[s.trade].hero[0]] : [] },
    twitter: { card: "summary_large_image", title, description },
    // A private preview, not their official site: keep it out of search engines.
    robots: { index: false, follow: false },
  };
}

const display = { fontFamily: '"Space Grotesk", "Inter", Arial, sans-serif' };

/** A free website preview for a local business with no website. Clearly labeled as a preview. */
export default async function SitePreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSite((await params).slug);
  if (!s) notFound();
  const t = THEME[s.trade];
  const media = TRADE[s.trade];
  const tel = `tel:${s.phone}`;
  const sms = `sms:${s.phone}`;

  return (
    <div style={{ fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }} className="min-h-screen bg-white pb-20 text-[#1d1d1b] md:pb-0">
      {/* Preview banner: always visible so nobody mistakes this for the official site */}
      <div className="relative z-30 bg-[#111] px-4 py-2 text-center text-xs text-white sm:text-sm">
        <b>Website preview</b> made for {s.business} by Jose Bravo. Photos are samples.{" "}
        <a href="sms:+15153904770" className="underline">
          Like it? Text Jose: (515) 390-4770
        </a>
      </div>

      {/* Hero: moving photo reel */}
      <section className="relative min-h-[88vh] overflow-hidden text-white">
        <HeroVideo videos={[...media.videos]} photos={[...media.hero]} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${t.dark}f2 0%, ${t.dark}b3 45%, #0000 100%)` }} />
        <header className="relative z-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
            <span style={display} className="text-lg font-bold sm:text-2xl">
              {s.business}
            </span>
            <a href={tel} className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold sm:inline-block" style={{ color: t.dark }}>
              Call {prettyPhone(s.phone)}
            </a>
          </div>
        </header>
        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-10 md:grid-cols-[1.15fr_1fr] md:items-center md:pt-16">
          <Reveal>
            <p className="mb-4 inline-block rounded-full px-4 py-1.5 text-sm font-semibold" style={{ background: t.accent }}>
              👋 Built for {s.owner ? `${s.owner} & the ${s.business} crew` : `the ${s.business} crew`}
            </p>
            <br />
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm backdrop-blur">
              <span className="text-[#f5b301]">★★★★★</span> {s.rating.toFixed(1)} from {s.reviews} Google reviews
            </p>
            <h1 style={display} className="text-5xl font-bold leading-[1.02] sm:text-7xl">
              {s.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              {t.label} in {s.city} and nearby.{s.owner ? ` Work directly with ${s.owner}, start to finish.` : ""}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={tel} className="rounded-full px-7 py-4 font-semibold text-white transition hover:scale-105" style={{ background: t.accent }}>
                Call for a free estimate
              </a>
              <a href={sms} className="rounded-full border border-white/50 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/10">
                Text us a photo
              </a>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <EstimatePicker phone={s.phone} business={s.business} accent={t.accent} jobs={[...media.jobs]} sizes={[...media.sizes]} />
          </Reveal>
        </div>
      </section>

      {/* Animated stats */}
      <section style={{ background: t.dark }} className="text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-5 py-10 text-center">
          <div>
            <p style={display} className="text-4xl font-bold sm:text-5xl">
              <CountUp to={s.rating} decimals={1} />★
            </p>
            <p className="mt-1 text-sm text-white/70">Google rating</p>
          </div>
          <div>
            <p style={display} className="text-4xl font-bold sm:text-5xl">
              <CountUp to={s.reviews} />
            </p>
            <p className="mt-1 text-sm text-white/70">5-star-level reviews</p>
          </div>
          <div>
            <p style={display} className="text-4xl font-bold sm:text-5xl">
              $0
            </p>
            <p className="mt-1 text-sm text-white/70">Estimates are free</p>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: t.accent }}>
            Why {s.city.split(",")[0]} picks us
          </p>
          <h2 style={display} className="mt-2 text-4xl font-bold sm:text-5xl">
            What our customers keep saying
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.strengths.map((x, n) => (
            <Reveal key={x} delay={n * 120}>
              <div className="h-full rounded-3xl border border-black/10 p-6 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-white" style={{ background: t.accent }}>
                  ✓
                </span>
                <p className="mt-4 text-lg font-semibold leading-snug">{x}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Before / after */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: t.accent }}>
            Before &amp; after
          </p>
          <h2 style={display} className="mt-2 text-4xl font-bold sm:text-5xl">
            Drag to see the difference
          </h2>
          <p className="mt-4 text-lg text-black/70">{media.beforeAfterCaption}</p>
          <p className="mt-2 text-sm text-black/50">Sample photos. Your real before &amp; after jobs go here.</p>
        </Reveal>
        <Reveal delay={150}>
          <BeforeAfter before={media.before} after={media.after} accent={t.accent} />
        </Reveal>
      </section>

      {/* Gallery */}
      <section style={{ background: t.soft }}>
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <h2 style={display} className="text-4xl font-bold sm:text-5xl">
              On the job
            </h2>
            <p className="mt-2 text-black/60">Tap a photo to see it bigger. (Sample photos. Your real job photos go here.)</p>
          </Reveal>
          <Reveal delay={150} className="mt-8">
            <Gallery photos={[...media.gallery]} />
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 style={display} className="text-4xl font-bold sm:text-5xl">
            What we do
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.services.map((x, n) => (
            <Reveal key={x.name} delay={(n % 3) * 120}>
              <div className="group h-full rounded-3xl p-7 transition hover:-translate-y-1" style={{ background: t.soft }}>
                <p style={{ ...display, color: t.accent }} className="text-sm font-bold">
                  0{n + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold" style={{ color: t.dark }}>
                  {x.name}
                </h3>
                <p className="mt-2 text-[15px] text-black/70">{x.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: t.dark }} className="text-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <h2 style={display} className="text-4xl font-bold sm:text-5xl">
              How it works
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Send a photo", "Call or text us a picture of the job. It takes 30 seconds."],
              ["Get your free quote", "We'll get back to you fast with a fair, honest price."],
              ["We get it done", `Our crew shows up on time, does it right and leaves your place clean.`],
            ].map(([h, p], n) => (
              <Reveal key={h} delay={n * 150}>
                <div className="relative rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
                  <span style={display} className="text-6xl font-bold text-white/15">
                    {n + 1}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold">{h}</h3>
                  <p className="mt-2 text-white/75">{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Areas marquee */}
      <section className="overflow-hidden border-y border-black/10 py-6">
        <div className="flex w-max gap-10 whitespace-nowrap" style={{ animation: "marquee 30s linear infinite" }}>
          {[...s.areas, ...s.areas].map((a, n) => (
            <span key={n} style={display} className="text-2xl font-semibold text-black/30">
              {a} <span style={{ color: t.accent }}>•</span>
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
      </section>

      {/* FAQ + contact */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <Reveal>
          <h2 style={display} className="text-4xl font-bold">
            Questions
          </h2>
          <div className="mt-6">
            <Faq items={[...media.faq]} accent={t.accent} />
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="rounded-3xl p-8 text-white md:sticky md:top-8" style={{ background: t.dark }}>
            <h2 style={display} className="text-4xl font-bold">
              Get your free estimate
            </h2>
            <p className="mt-3 text-white/80">Call or text a photo of the job and we&apos;ll get back to you fast.</p>
            {s.hours && <p className="mt-3 text-white/60">Hours: {s.hours}</p>}
            <div className="mt-6 flex flex-col gap-3">
              <a href={tel} className="rounded-full px-6 py-4 text-center font-semibold text-white" style={{ background: t.accent }}>
                Call {prettyPhone(s.phone)}
              </a>
              <a href={sms} className="rounded-full border border-white/40 px-6 py-4 text-center font-semibold">
                Text {prettyPhone(s.phone)}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-black/10 py-8 text-center text-sm text-black/50">
        © {new Date().getFullYear()} {s.business} · {s.city}
      </footer>

      {/* Sticky mobile call/text bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-black/10 bg-white/95 p-3 backdrop-blur md:hidden">
        <a href={tel} className="rounded-full py-3.5 text-center font-semibold text-white" style={{ background: t.accent }}>
          Call
        </a>
        <a href={sms} className="rounded-full border border-black/20 py-3.5 text-center font-semibold">
          Text a photo
        </a>
      </div>
    </div>
  );
}
