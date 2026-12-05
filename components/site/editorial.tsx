"use client";

import { useEffect, useState } from "react";

const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' };

/** "Explore our services": hover or tap a service and the big photo changes, like a restaurant menu explorer. */
export function ServiceExplorer({
  services,
  photos,
  accent,
  ink,
}: {
  services: { name: string; text: string }[];
  photos: string[];
  accent: string;
  ink: string;
}) {
  const [i, setI] = useState(0);
  return (
    <div className="grid overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-50px_#0008] md:grid-cols-[1.1fr_1fr]">
      <div className="relative min-h-[320px] md:min-h-[560px]">
        {photos.map((p, n) => (
          <img
            key={p + n}
            src={p}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700"
            style={{ opacity: n === i % photos.length ? 1 : 0, transform: n === i % photos.length ? "scale(1)" : "scale(1.06)" }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
          <p style={serif} className="text-3xl italic">
            {services[i].name}
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10" style={{ background: "#fbf8f2" }}>
        <p className="text-xs tracking-[0.25em]" style={{ color: accent }}>
          WHAT WE DO
        </p>
        <h3 style={{ ...serif, color: ink }} className="mt-2 text-4xl font-semibold">
          Explore our services
        </h3>
        <ul className="mt-6 divide-y divide-black/10">
          {services.map((sv, n) => (
            <li key={sv.name}>
              <button
                onMouseEnter={() => setI(n)}
                onFocus={() => setI(n)}
                onClick={() => setI(n)}
                className="flex w-full items-baseline gap-4 py-4 text-left"
              >
                <span className="w-6 text-sm" style={{ color: accent }}>
                  {n === i ? "—" : ""}
                </span>
                <span>
                  <span style={{ ...serif, color: ink }} className={`block text-2xl transition ${n === i ? "font-semibold" : "opacity-60"}`}>
                    {sv.name}
                  </span>
                  <span
                    className="block overflow-hidden text-[15px] text-black/60 transition-all duration-500"
                    style={{ maxHeight: n === i ? 120 : 0, opacity: n === i ? 1 : 0 }}
                  >
                    {sv.text}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Large number that counts up once it scrolls into view. */
export function BigCount({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const [el, setEl] = useState<HTMLSpanElement | null>(null);
  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1600);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [el, to]);
  return <span ref={setEl}>{n.toLocaleString("en-US")}</span>;
}

/** Slow cinematic zoom on a full-bleed photo. */
export function SlowZoom({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <img src={src} alt="" className="h-full w-full object-cover" style={{ animation: "slowzoom 18s ease-in-out infinite alternate" }} />
      <style>{`@keyframes slowzoom{from{transform:scale(1)}to{transform:scale(1.12)}}@media (prefers-reduced-motion:reduce){img{animation:none!important}}`}</style>
    </div>
  );
}
