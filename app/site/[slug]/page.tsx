import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { THEME, allSites, getSite, prettyPhone } from "@/lib/sites";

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
    openGraph: { title, description },
    twitter: { card: "summary", title, description },
    // A private preview, not their official site: keep it out of search engines.
    robots: { index: false, follow: false },
  };
}

const font = { fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' };
const display = { fontFamily: '"Space Grotesk", "Inter", Arial, sans-serif' };

function Stars({ n }: { n: number }) {
  const full = Math.round(n);
  return (
    <span aria-label={`${n} stars`} className="tracking-tight text-[#f5b301]">
      {"★".repeat(full)}
      <span className="text-white/30">{"★".repeat(5 - full)}</span>
    </span>
  );
}

/** A free website preview for a local business with no website. Clearly labeled as a preview. */
export default async function SitePreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSite((await params).slug);
  if (!s) notFound();
  const t = THEME[s.trade];
  const tel = `tel:${s.phone}`;
  const sms = `sms:${s.phone}`;

  return (
    <div style={font} className="min-h-screen bg-white text-[#1d1d1b]">
      {/* Preview banner: always visible so nobody mistakes this for the official site */}
      <div className="sticky top-0 z-20 bg-[#111] px-4 py-2 text-center text-xs text-white sm:text-sm">
        <b>Website preview</b> made for {s.business} by Jose Bravo. Not live yet.{" "}
        <a href="sms:+15153904770" className="underline">
          Like it? Text Jose: (515) 390-4770
        </a>
      </div>

      {/* Header */}
      <header className="border-b border-black/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <span style={display} className="text-lg font-bold sm:text-xl">
            {s.business}
          </span>
          <a href={tel} className="rounded-full px-4 py-2 text-sm font-semibold text-white" style={{ background: t.accent }}>
            Call {prettyPhone(s.phone)}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section style={{ background: t.dark }} className="text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-24 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
              <Stars n={s.rating} /> {s.rating.toFixed(1)} · {s.reviews} Google reviews
            </p>
            <h1 style={display} className="text-4xl font-bold leading-[1.05] sm:text-6xl">
              {s.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">
              {t.label} in {s.city} and nearby. Free estimates{s.owner ? `, and you deal directly with ${s.owner}` : ""}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={tel} className="rounded-full px-6 py-3.5 font-semibold text-white" style={{ background: t.accent }}>
                Get a free estimate
              </a>
              <a href={sms} className="rounded-full border border-white/40 px-6 py-3.5 font-semibold">
                Text us a photo
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
            <p className="text-sm uppercase tracking-widest text-white/60">Why homeowners pick us</p>
            <ul className="mt-4 space-y-3">
              {s.strengths.map((x) => (
                <li key={x} className="flex gap-3">
                  <span style={{ color: "#7ddc8f" }}>✓</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 style={display} className="text-3xl font-bold sm:text-4xl">
          What we do
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.services.map((x) => (
            <div key={x.name} className="rounded-2xl p-6" style={{ background: t.soft }}>
              <h3 className="text-lg font-semibold" style={{ color: t.dark }}>
                {x.name}
              </h3>
              <p className="mt-2 text-[15px] text-black/70">{x.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews strip */}
      <section style={{ background: t.soft }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-14 text-center">
          <p style={display} className="text-5xl font-bold" >
            {s.rating.toFixed(1)}
          </p>
          <p className="text-2xl text-[#f5b301]">{"★".repeat(Math.round(s.rating))}</p>
          <p className="text-lg">
            Rated by <b>{s.reviews}</b> customers on Google
          </p>
        </div>
      </section>

      {/* Areas + contact */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 style={display} className="text-3xl font-bold">
            Areas we serve
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {s.areas.map((a) => (
              <span key={a} className="rounded-full border border-black/15 px-4 py-2 text-sm">
                {a}
              </span>
            ))}
          </div>
          {s.hours && <p className="mt-6 text-black/70">Hours: {s.hours}</p>}
        </div>
        <div className="rounded-3xl p-8 text-white" style={{ background: t.dark }}>
          <h2 style={display} className="text-3xl font-bold">
            Get your free estimate
          </h2>
          <p className="mt-3 text-white/80">Call or text a photo of the job and we&apos;ll get back to you fast.</p>
          <div className="mt-6 flex flex-col gap-3">
            <a href={tel} className="rounded-full px-6 py-3.5 text-center font-semibold text-white" style={{ background: t.accent }}>
              Call {prettyPhone(s.phone)}
            </a>
            <a href={sms} className="rounded-full border border-white/40 px-6 py-3.5 text-center font-semibold">
              Text {prettyPhone(s.phone)}
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 py-8 text-center text-sm text-black/50">
        © {new Date().getFullYear()} {s.business} · {s.city}
      </footer>
    </div>
  );
}
