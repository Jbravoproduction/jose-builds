"use client";

import { useState } from "react";

const display = { fontFamily: '"Bodoni Moda", "Cormorant Garamond", Georgia, serif' };

export type Area = { id: string; label: string; x: number; y: number; treatments: string[]; text: string };

/** Signature piece: a line-drawn face. Tap an area to see what treats it. */
export function FaceMap({ areas, book, ink, gold }: { areas: Area[]; book: string; ink: string; gold: string }) {
  const [sel, setSel] = useState(areas[0].id);
  const a = areas.find((x) => x.id === sel) ?? areas[0];
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr]">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px]">
        <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" fill="none" stroke={gold} strokeWidth="1.6" strokeLinecap="round">
          {/* hair */}
          <path d="M92 210 C80 110 150 48 205 48 C276 48 330 105 318 215" opacity=".55" />
          <path d="M118 150 C150 96 250 86 296 150" opacity=".35" />
          {/* face outline */}
          <path d="M108 200 C104 290 130 370 168 410 C184 428 196 436 204 436 C214 436 228 426 242 408 C278 366 300 290 294 200" />
          {/* neck */}
          <path d="M160 404 C162 440 156 470 140 498 M248 404 C246 440 252 470 268 498" opacity=".6" />
          {/* brows */}
          <path d="M138 214 C155 202 176 202 190 209 M214 209 C230 202 250 202 266 214" />
          {/* eyes */}
          <path d="M142 238 C154 228 172 228 184 238 C172 246 154 246 142 238 Z M220 238 C232 228 250 228 262 238 C250 246 232 246 220 238 Z" />
          <circle cx="163" cy="237.5" r="4" fill={gold} stroke="none" />
          <circle cx="241" cy="237.5" r="4" fill={gold} stroke="none" />
          {/* nose */}
          <path d="M202 246 C200 280 194 300 188 312 C196 320 208 320 216 312" />
          {/* lips */}
          <path d="M170 352 C184 342 196 344 202 348 C208 344 220 342 234 352 C220 368 186 368 170 352 Z" />
          <path d="M170 352 C190 356 214 356 234 352" opacity=".6" />
        </svg>
        {areas.map((x) => (
          <button
            key={x.id}
            onClick={() => setSel(x.id)}
            aria-pressed={x.id === sel}
            aria-label={x.label}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(x.x / 400) * 100}%`, top: `${(x.y / 500) * 100}%` }}
          >
            <span
              className="block h-5 w-5 rounded-full border-2 transition"
              style={{ borderColor: gold, background: x.id === sel ? gold : `${ink}cc`, boxShadow: x.id === sel ? `0 0 0 8px ${gold}33` : "none" }}
            />
            <span
              className="pointer-events-none absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap text-xs tracking-[0.2em] transition"
              style={{ color: gold, opacity: x.id === sel ? 1 : 0.55 }}
            >
              {x.label.toUpperCase()}
            </span>
          </button>
        ))}
      </div>
      <div key={a.id} className="animate-[fadein_.5s_ease]">
        <p className="text-xs tracking-[0.3em]" style={{ color: gold }}>
          {a.label.toUpperCase()}
        </p>
        <p style={display} className="mt-4 text-[clamp(34px,4.2vw,54px)] leading-[1.02] text-white">
          {a.treatments.join(" · ")}
        </p>
        <p className="mt-5 max-w-md text-lg text-white/70">{a.text}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {areas.map((x) => (
            <button
              key={x.id}
              onClick={() => setSel(x.id)}
              className="rounded-full border px-4 py-2 text-sm transition"
              style={x.id === sel ? { background: gold, borderColor: gold, color: ink } : { borderColor: "#ffffff33", color: "#fffc" }}
            >
              {x.label}
            </button>
          ))}
        </div>
        <a href={book} className="mt-8 inline-block rounded-full px-8 py-4 text-sm tracking-wide" style={{ background: gold, color: ink }}>
          Book a consultation
        </a>
      </div>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

/** Treatment menu like a printed spa menu. Hover (or tap) a row to reveal its photo. */
export function TreatmentMenu({
  items,
  photos,
  ink,
  gold,
}: {
  items: { name: string; text: string }[];
  photos: string[];
  ink: string;
  gold: string;
}) {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-10 md:grid-cols-[1.25fr_1fr]">
      <ol>
        {items.map((t, n) => (
          <li key={t.name} className="border-t" style={{ borderColor: `${ink}22` }}>
            <button onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)} className="grid w-full grid-cols-[3rem_1fr] items-baseline gap-2 py-6 text-left">
              <span className="text-sm" style={{ color: gold }}>
                {String(n + 1).padStart(2, "0")}
              </span>
              <span>
                <span style={{ ...display, color: ink }} className={`block text-[clamp(26px,3vw,38px)] leading-tight transition ${n === i ? "" : "opacity-45"}`}>
                  {t.name}
                </span>
                <span
                  className="block overflow-hidden text-[15px] leading-relaxed transition-all duration-500"
                  style={{ color: `${ink}aa`, maxHeight: n === i ? 140 : 0, opacity: n === i ? 1 : 0, marginTop: n === i ? 8 : 0 }}
                >
                  {t.text}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="relative hidden md:block">
        <div className="sticky top-24 aspect-[3/4] overflow-hidden rounded-t-full">
          {photos.map((p, n) => (
            <img
              key={p}
              src={p}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition duration-700"
              style={{ opacity: n === i % photos.length ? 1 : 0, transform: n === i % photos.length ? "scale(1)" : "scale(1.08)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
