"use client";

import { useEffect, useRef, useState } from "react";

const cond = { fontFamily: 'Anton, "Bebas Neue", Impact, sans-serif' };
const mono = { fontFamily: '"JetBrains Mono", ui-monospace, monospace' };

export type Chapter = { title: string; label: string; img: string };

/** Scroll-driven "FPV flight": each scroll step flies into the next stage of the build. */
export function ScrollFilm({ chapters, accent, kicker, sub }: { chapters: Chapter[]; accent: string; kicker: string; sub: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  const n = chapters.length;
  const pos = p * (n - 1);
  const cur = Math.min(n - 1, Math.round(pos));
  const secs = Math.round(p * 15);

  return (
    <div ref={wrap} style={{ height: `${n * 110}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden bg-black text-white">
        {chapters.map((c, i) => {
          const d = pos - i; // <0 upcoming, 0 current, >0 passed
          const opacity = Math.max(0, 1 - Math.abs(d) * 1.15);
          const scale = 1.08 + Math.max(-0.08, Math.min(0.55, d * 0.45 + 0.1));
          return (
            <img
              key={c.img}
              src={c.img}
              alt=""
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
              style={{ opacity, transform: `scale(${scale}) translateY(${d * -3}%)`, filter: `blur(${Math.min(6, Math.abs(d) * 8)}px)` }}
            />
          );
        })}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#000a 0%,#0000 28%,#0000 55%,#000d 100%)" }} />

        <div className="absolute left-5 top-24 text-[11px] tracking-[0.2em] md:left-10" style={mono}>
          <span style={{ color: accent }}>●</span> {kicker}
        </div>
        <div className="absolute right-5 top-24 text-right text-[11px] tracking-[0.2em] md:right-10" style={mono}>
          {sub}
        </div>

        <div className="absolute inset-x-5 bottom-28 md:inset-x-10">
          <p className="mb-3 text-[11px] tracking-[0.25em] text-white/70" style={mono}>
            {String(cur + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · {chapters[cur].label.toUpperCase()}
          </p>
          <h1 key={cur} style={cond} className="animate-[rise_.5s_ease] text-[clamp(64px,13vw,190px)] uppercase leading-[0.86]">
            {chapters[cur].title}
            <span style={{ color: accent }}>.</span>
          </h1>
        </div>

        <div className="absolute inset-x-5 bottom-8 md:inset-x-10" style={mono}>
          <div className="mb-3 flex justify-between text-[11px] tracking-[0.2em] text-white/70">
            <span>↓ SCROLL TO FLY</span>
            <span>
              00:{String(secs).padStart(2, "0")} / 00:15
            </span>
            <a href="#process" className="hover:text-white">
              SKIP TO PROCESS →
            </a>
          </div>
          <div className="relative h-[2px] bg-white/20">
            <div className="absolute inset-y-0 left-0" style={{ width: `${p * 100}%`, background: accent }} />
          </div>
          <div className="mt-2 hidden justify-between text-[10px] tracking-[0.2em] text-white/50 sm:flex">
            {chapters.map((c, i) => (
              <span key={c.label} style={{ color: i === cur ? accent : undefined }}>
                {c.label.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
        <style>{`@keyframes rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}`}</style>
      </div>
    </div>
  );
}

type Layer = { name: string; depth: string; text: string; top: string; side: string; pattern?: "gravel" | "rebar" | "broom" | "soil" };

/** Isometric slab you can pull apart layer by layer, like a 3D exploded view. */
export function ExplodedSlab({ layers, accent }: { layers: Layer[]; accent: string }) {
  const [gap, setGap] = useState(0.7);
  const [sel, setSel] = useState(layers.length - 1);
  const W = 420;
  const H = 520;
  // isometric slab: diamond top + two side faces
  const cx = 210;
  const hw = 170; // half width of diamond
  const hh = 86; // half height of diamond
  const thick = 26;
  const baseY = 430;

  return (
    <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-[520px]">
          <defs>
            <pattern id="gravel" width="14" height="10" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="2" fill="#0004" />
              <circle cx="10" cy="7" r="1.6" fill="#fff3" />
            </pattern>
            <pattern id="soil" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="5" r="1" fill="#0003" />
            </pattern>
            <pattern id="broom" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-27)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#0002" strokeWidth="1.5" />
            </pattern>
          </defs>
          {layers.map((L, i) => {
            const y = baseY - i * (thick + gap * 62);
            const top = `M${cx} ${y - hh} L${cx + hw} ${y} L${cx} ${y + hh} L${cx - hw} ${y} Z`;
            const left = `M${cx - hw} ${y} L${cx} ${y + hh} L${cx} ${y + hh + thick} L${cx - hw} ${y + thick} Z`;
            const right = `M${cx + hw} ${y} L${cx} ${y + hh} L${cx} ${y + hh + thick} L${cx + hw} ${y + thick} Z`;
            const on = i === sel;
            return (
              <g key={L.name} onClick={() => setSel(i)} className="cursor-pointer" style={{ transition: "transform .4s" }}>
                <path d={left} fill={L.side} />
                <path d={right} fill={L.side} style={{ filter: "brightness(.8)" }} />
                <path d={top} fill={L.top} stroke={on ? accent : "#0003"} strokeWidth={on ? 3 : 1} />
                {L.pattern === "rebar" ? (
                  <g stroke="#6b4a2b" strokeWidth="2.5" opacity=".9">
                    {[0.2, 0.4, 0.6, 0.8].map((t) => (
                      <line key={"u" + t} x1={cx - hw + hw * t} y1={y - hh * t} x2={cx + hw * t} y2={y + hh - hh * t} />
                    ))}
                    {[0.2, 0.4, 0.6, 0.8].map((t) => (
                      <line key={"v" + t} x1={cx - hw + hw * t} y1={y + hh * t} x2={cx + hw * t} y2={y - hh + hh * t} />
                    ))}
                  </g>
                ) : L.pattern ? (
                  <path d={top} fill={`url(#${L.pattern})`} />
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
      <div>
        <div className="flex flex-col gap-2">
          {layers
            .map((L, i) => ({ L, i }))
            .reverse()
            .map(({ L, i }) => (
              <button
                key={L.name}
                onClick={() => setSel(i)}
                className="flex items-center justify-between gap-4 border-b py-3 text-left transition"
                style={{ borderColor: "#ffffff1f", color: i === sel ? "#fff" : "#ffffff80" }}
              >
                <span className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-sm" style={{ background: L.top, outline: i === sel ? `2px solid ${accent}` : "none", outlineOffset: 2 }} />
                  <span style={cond} className="text-2xl uppercase tracking-wide">
                    {L.name}
                  </span>
                </span>
                <span style={mono} className="text-xs">
                  {L.depth}
                </span>
              </button>
            ))}
        </div>
        <p className="mt-5 min-h-[72px] text-white/75">{layers[sel].text}</p>
        <label className="mt-6 block text-[11px] tracking-[0.2em] text-white/60" style={mono}>
          EXPLODED VIEW
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={gap}
            onChange={(e) => setGap(+e.target.value)}
            className="mt-3 block w-full"
            style={{ accentColor: accent }}
          />
        </label>
      </div>
    </div>
  );
}
