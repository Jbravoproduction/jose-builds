"use client";

import { useEffect, useRef, useState } from "react";

/** Fades/slides children in when they scroll into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "none" : "translateY(28px)",
        transition: `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/** Counts up to a number when visible. */
export function CountUp({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Full-bleed hero photos that slowly zoom and crossfade, like a short video clip. */
export function HeroReel({ photos }: { photos: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % photos.length), 5500);
    return () => clearInterval(t);
  }, [photos.length]);
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {photos.map((src, n) => (
        <div
          key={src}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: n === i ? 1 : 0,
            transition: "opacity 1.4s ease",
            animation: n === i ? "kenburns 7s ease-out forwards" : undefined,
          }}
        />
      ))}
      <style>{`@keyframes kenburns{from{transform:scale(1.02) translate(0,0)}to{transform:scale(1.14) translate(-1.5%,-1%)}}`}</style>
    </div>
  );
}

/** Pick the job, the size and how soon: get a ready-to-send text with a photo request. */
export function EstimatePicker({
  phone,
  business,
  accent,
  jobs,
  sizes,
}: {
  phone: string;
  business: string;
  accent: string;
  jobs: string[];
  sizes: string[];
}) {
  const [job, setJob] = useState(jobs[0]);
  const [size, setSize] = useState(sizes[1] ?? sizes[0]);
  const [when, setWhen] = useState("This week");
  const msg = `Hi ${business}! I'd like a free estimate: ${job.toLowerCase()} (${size.toLowerCase()}), ${when.toLowerCase()}. I'll send a photo.`;
  const sms = `sms:${phone}?&body=${encodeURIComponent(msg)}`;
  const Chip = ({ v, cur, set }: { v: string; cur: string; set: (s: string) => void }) => (
    <button
      type="button"
      onClick={() => set(v)}
      className="rounded-full border px-4 py-2 text-sm transition"
      style={cur === v ? { background: accent, borderColor: accent, color: "#fff" } : { borderColor: "#0002" }}
    >
      {v}
    </button>
  );
  return (
    <div className="rounded-3xl bg-white p-6 text-[#1d1d1b] shadow-2xl sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
        Free estimate in 30 seconds
      </p>
      <p className="mt-4 text-sm font-semibold">What do you need?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {jobs.map((j) => (
          <Chip key={j} v={j} cur={job} set={setJob} />
        ))}
      </div>
      <p className="mt-5 text-sm font-semibold">How big?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {sizes.map((j) => (
          <Chip key={j} v={j} cur={size} set={setSize} />
        ))}
      </div>
      <p className="mt-5 text-sm font-semibold">How soon?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {["ASAP / emergency", "This week", "This month", "Just pricing"].map((j) => (
          <Chip key={j} v={j} cur={when} set={setWhen} />
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-[#f6f7f9] p-4 text-sm text-black/70">&ldquo;{msg}&rdquo;</div>
      <a href={sms} className="mt-4 block rounded-full py-4 text-center font-semibold text-white" style={{ background: accent }}>
        Send this text + a photo →
      </a>
    </div>
  );
}

/** Simple accordion. */
export function Faq({ items, accent }: { items: [string, string][]; accent: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-black/10 rounded-3xl border border-black/10 bg-white">
      {items.map(([q, a], n) => (
        <div key={q}>
          <button type="button" onClick={() => setOpen(open === n ? null : n)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold">
            {q}
            <span className="text-2xl transition" style={{ color: accent, transform: open === n ? "rotate(45deg)" : "none" }}>
              +
            </span>
          </button>
          <div className="overflow-hidden px-6 text-black/70 transition-all" style={{ maxHeight: open === n ? 200 : 0, paddingBottom: open === n ? 20 : 0 }}>
            {a}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Photo gallery with hover zoom and a tap-to-enlarge lightbox. */
export function Gallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [big, setBig] = useState<string | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {photos.map((p, n) => (
          <button
            type="button"
            key={p.src}
            onClick={() => setBig(p.src)}
            className={`group relative overflow-hidden rounded-2xl ${n === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[4/3]"}`}
          >
            <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm text-white opacity-0 transition group-hover:opacity-100">
              {p.alt}
            </span>
          </button>
        ))}
      </div>
      {big && (
        <button type="button" onClick={() => setBig(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <img src={big} alt="" className="max-h-full max-w-full rounded-xl" />
        </button>
      )}
    </>
  );
}

/** Looping video clip in the hero. If the video can't play, the photo reel behind it shows instead. */
export function HeroVideo({ videos, photos }: { videos: string[]; photos: string[] }) {
  const [n, setN] = useState(0);
  const [failed, setFailed] = useState(false);
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <HeroReel photos={photos} />
      {!failed && videos.length > 0 && (
        <video
          key={videos[n]}
          className="absolute inset-0 h-full w-full object-cover"
          src={videos[n]}
          poster={photos[0]}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => setN((x) => (x + 1) % videos.length)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

/** Drag the handle to wipe between "before" and "after". */
export function BeforeAfter({ before, after, accent }: { before: string; after: string; accent: string }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={box}
      className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl shadow-2xl"
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => e.buttons && move(e.clientX)}
      style={{ touchAction: "pan-y" }}
    >
      <img src={after} alt="After" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before} alt="Before" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-sm font-semibold text-white">Before</span>
      <span className="absolute right-4 top-4 rounded-full px-3 py-1 text-sm font-semibold text-white" style={{ background: accent }}>
        After
      </span>
      <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
        <div className="absolute top-1/2 -ml-6 -mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-bold shadow-xl" style={{ color: accent }}>
          ⇆
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="absolute inset-x-0 bottom-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
