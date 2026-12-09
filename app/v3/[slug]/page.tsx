import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/site/interactive";
import { BigCount } from "@/components/site/editorial";
import { ExplodedSlab, ScrollFilm } from "@/components/site/build-film";
import { allSites, getSite, prettyPhone } from "@/lib/sites";
import { SpaFilm } from "@/components/site/spa-film";

const u = (id: string, w = 1800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;

/** Free Unsplash photos for each stage of a concrete job (samples until the owner sends real ones). */
const FILM = [
  { title: "The site", label: "Dig", img: u("1780054984792-c5105f20390a") },
  { title: "The grade", label: "Grade", img: u("1763515188645-a09e188ad47c") },
  { title: "The steel", label: "Rebar", img: u("1783753445561-91f3d4fe9118") },
  { title: "The pour", label: "Pour", img: u("1774931363306-5a896cd4dd02") },
  { title: "The drive", label: "Finished", img: u("1783125127341-81112b795c23") },
];

const LAYERS = [
  { name: "Compacted soil", depth: "SUBGRADE", top: "#8a6a4a", side: "#6e5238", pattern: "soil" as const, text: "We grade and compact the ground first, sloped so water runs away from your house. Most cracked slabs fail here, not in the concrete." },
  { name: "Gravel base", depth: "4–6 IN", top: "#a8a29a", side: "#857f77", pattern: "gravel" as const, text: "A compacted rock base spreads the load and lets water drain, so the slab doesn't heave in Iowa freeze-thaw winters." },
  { name: "Steel reinforcement", depth: "REBAR GRID", top: "#c9c4bb00", side: "#00000000", pattern: "rebar" as const, text: "Rebar set in a grid and lifted into the middle of the slab holds everything together when the ground moves." },
  { name: "Concrete", depth: "4–6 IN", top: "#cfcac2", side: "#a9a49c", text: "Poured, screeded flat and edged with control joints so any movement cracks where it's supposed to, out of sight." },
  { name: "Broom finish", depth: "SURFACE", top: "#dcd8d0", side: "#b7b2aa", pattern: "broom" as const, text: "A broom finish for grip in rain and ice, then cured properly so the surface stays hard for decades." },
];

const PROCESS = [
  { name: "Grading", img: u("1780054984791-ef3f58ca753e", 900), text: "Dirt work, grading and compaction so everything sits and drains right." },
  { name: "Forms & steel", img: u("1783753445561-91f3d4fe9118", 900), text: "Forms set to the exact shape, gravel compacted, rebar placed." },
  { name: "Pour & finish", img: u("1773432114474-c1afba22a339", 900), text: "Poured, leveled, jointed and finished, then left clean." },
];

export function generateStaticParams() {
  return allSites()
    .filter((s) => s.trade === "concrete" || s.trade === "medspa")
    .map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSite((await params).slug);
  const title = s ? `${s.business} | ${s.city}` : "Website preview";
  return { title, description: s ? `${s.business}: ${s.tagline} (Website preview)` : "", openGraph: { title, images: [FILM[4].img] }, robots: { index: false, follow: false } };
}

const cond = { fontFamily: 'Anton, "Bebas Neue", Impact, sans-serif' };
const mono = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };
const A = "#d7ff3a";
const DARK = "#0c0d0b";

export default async function BuildSite({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSite((await params).slug);
  if (!s) notFound();
  if (s.trade === "medspa") return <SpaFilm s={s} />;
  if (s.trade !== "concrete") notFound();
  const tel = `tel:${s.phone}`;
  const sms = `sms:${s.phone}`;
  const [first, ...rest] = s.business.split(" ");
  const town = s.city.split(",")[0];

  return (
    <div style={{ background: DARK, fontFamily: 'Inter, "Jost", Arial, sans-serif' }} className="min-h-screen overflow-x-clip text-white">
      <div className="relative z-50 px-4 py-2 text-center text-xs text-black" style={{ background: A }}>
        <b>Website preview</b> made for {s.business} by Jose Bravo. Photos are samples.{" "}
        <a href="sms:+15153904770" className="underline">
          Like it? Text Jose: (515) 390-4770
        </a>
      </div>

      {/* Nav */}
      <header className="fixed inset-x-0 top-8 z-40">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 md:px-10">
          <a href="#" className="flex items-center gap-2" style={cond}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke={A} strokeWidth="2" strokeLinejoin="round">
              <path d="M12 2 21 7v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10" />
            </svg>
            <span className="text-xl uppercase tracking-wide">
              {first} <span style={{ color: A }}>{rest.join(" ")}</span>
            </span>
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#film">The film</a>
            <a href="#process">Our process</a>
            <a href="#slab">3D slab</a>
          </nav>
          <a href={sms} className="border px-4 py-2 text-sm transition hover:bg-white hover:text-black" style={{ borderColor: "#ffffff80" }}>
            Discuss your project
          </a>
        </div>
      </header>

      <section id="film">
        <ScrollFilm chapters={FILM} accent={A} kicker="FPV FLIGHT" sub={`FROM DIRT TO DRIVEWAY · ${town.toUpperCase()}`} />
      </section>

      {/* From ground to slab */}
      <section className="bg-[#f2f1ec] px-5 py-24 text-[#0c0d0b] md:px-10">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p style={mono} className="text-[11px] tracking-[0.25em] text-black/50">
              ● CONCRETE · GRADING · DIRT WORK
            </p>
            <h2 style={cond} className="mt-4 text-[clamp(56px,8vw,120px)] uppercase leading-[0.88]">
              From dirt
              <br />
              to drive<span style={{ color: "#9bbf00" }}>.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-black/65">
              {s.tagline} {s.owner ? `${s.owner}'s` : "Our"} crew handles the grading, the forms and the pour, so one team owns the whole job from the ground up.
            </p>
            <a href="#slab" className="mt-8 inline-flex items-center gap-3 bg-black px-6 py-4 text-sm text-white">
              <span style={{ color: A }}>◆</span> Explore the 3D slab
            </a>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={u("1783125127143-d4e18726bab3", 1400)} alt="" className="h-full w-full object-cover" />
              <div style={mono} className="absolute bottom-0 left-0 bg-black px-4 py-2 text-[11px] tracking-[0.2em] text-white">
                ★ {s.rating.toFixed(1)} · {s.reviews} GOOGLE REVIEWS
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Exploded slab */}
      <section id="slab" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p style={mono} className="text-[11px] tracking-[0.25em] text-white/50">
                <span style={{ color: A }}>●</span> EXPLODED VIEW
              </p>
              <h2 style={cond} className="mt-4 text-[clamp(56px,8vw,120px)] uppercase leading-[0.88]">
                Inside the slab<span style={{ color: A }}>.</span>
              </h2>
            </Reveal>
            <p className="max-w-sm text-white/60">Tap a layer, or drag the slider to pull it apart. This is what&apos;s under every driveway we pour, and why it lasts.</p>
          </div>
          <div className="mt-14">
            <ExplodedSlab layers={LAYERS} accent={A} />
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-[#f2f1ec] px-5 py-24 text-[#0c0d0b] md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <h2 style={cond} className="text-[clamp(48px,6vw,90px)] uppercase leading-[0.9]">
            Our process<span style={{ color: "#9bbf00" }}>.</span>
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROCESS.map((p, i) => (
              <Reveal key={p.name} delay={i * 120}>
                <div>
                  <p style={mono} className="mb-3 text-[11px] tracking-[0.25em] text-black/50">
                    0{i + 1}
                  </p>
                  <p style={cond} className="mb-3 text-3xl uppercase">
                    {p.name}
                  </p>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.img} alt="" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                  </div>
                  <p className="mt-4 text-black/65">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-24 grid gap-x-10 border-t border-black/15 md:grid-cols-2">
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

      {/* Reviews */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p style={cond} className="text-[clamp(110px,16vw,230px)] leading-none" >
              {s.rating.toFixed(1)}
            </p>
            <p style={mono} className="mt-2 text-xs tracking-[0.2em] text-white/60">
              <span style={{ color: A }}>★★★★★</span> FROM <BigCount to={s.reviews} /> GOOGLE REVIEWS
            </p>
          </Reveal>
          <div className="grid gap-px bg-white/10 sm:grid-cols-2">
            {s.strengths.map((x) => (
              <div key={x} className="p-8" style={{ background: DARK }}>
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

      {/* CTA band */}
      <section className="px-5 py-20 text-black md:px-10" style={{ background: A }}>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8">
          <h2 style={cond} className="text-[clamp(56px,9vw,140px)] uppercase leading-[0.86]">
            Plan your
            <br />
            project.
          </h2>
          <div className="flex flex-col gap-3">
            <a href={sms} className="bg-black px-8 py-4 text-center text-sm text-white">
              Text for a free estimate
            </a>
            <a href={tel} className="border border-black px-8 py-4 text-center text-sm">
              Call {prettyPhone(s.phone)}
            </a>
          </div>
        </div>
      </section>

      <footer className="px-5 py-10 md:px-10" style={mono}>
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-4 text-[11px] tracking-[0.2em] text-white/50">
          <span>
            {s.business.toUpperCase()} · {s.city.toUpperCase()}
          </span>
          {s.hours ? <span>{s.hours.toUpperCase()}</span> : null}
          <span>SERVING {s.areas.slice(0, 5).join(" · ").toUpperCase()}</span>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 p-3 md:hidden" style={{ background: DARK }}>
        <a href={tel} className="py-3 text-center text-sm text-black" style={{ background: A }}>
          Call
        </a>
        <a href={sms} className="border border-white/40 py-3 text-center text-sm">
          Text
        </a>
      </div>
    </div>
  );
}
