import type { Metadata } from "next";
import { loadEvents, type LabEvent } from "@/lib/track";

export const metadata: Metadata = { title: "Lab tracker | The Website Lab", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const PRICE = 179;
const C = { bg: "#111a2b", card: "#172238", line: "rgba(239,233,221,.12)", ink: "#efe9dd", muted: "#9aa3b5", acc: "#ffb27a", good: "#7ee0a1" };
const RANGES: Record<string, number> = { today: 1, "7d": 7, "30d": 30, all: 100000 };

function when(iso: string) {
  return new Date(iso).toLocaleString("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}
function ago(iso: string) {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return "just now"; if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60); if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}
const uniq = (xs: (string | null | undefined)[]) => new Set(xs.filter(Boolean)).size;
const str = (v: unknown) => (typeof v === "string" ? v : "");

const LABEL: Record<string, string> = {
  visit: "Visited the Lab page", demo: "Opened a demo", build_click: "Clicked Build yours", chat_start: "Started chatting with Lab",
  site_built: "Got a site built", edit: "Asked for a change", claim_click: "Clicked Claim my site", paid: "Paid · new client",
};

export default async function Admin({ searchParams }: { searchParams: Promise<{ key?: string; range?: string }> }) {
  const sp = await searchParams;
  const key = sp.key ?? "";
  const ok = !!process.env.LAB_ADMIN_KEY && key === process.env.LAB_ADMIN_KEY;
  if (!ok) return <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", background: C.bg, color: C.muted, fontFamily: "Inter, system-ui, sans-serif" }}>Not found.</main>;

  const all = (await loadEvents(key)) ?? [];
  const range = sp.range && RANGES[sp.range] ? sp.range : "30d";
  const since = Date.now() - RANGES[range] * 864e5;
  const ev = all.filter((e) => new Date(e.at).getTime() >= since);
  const of = (t: string, list: LabEvent[] = ev) => list.filter((e) => e.type === t);

  const visitors = uniq(of("visit").map((e) => e.sid));
  const builders = uniq(of("build_click").map((e) => e.sid));
  const chats = uniq(of("chat_start").map((e) => e.sid));
  const built = uniq(of("site_built").map((e) => e.site));
  const claims = uniq(of("claim_click").map((e) => e.site));
  const paidAll = of("paid", all);
  const paid = uniq(of("paid").map((e) => e.site));
  const mrr = uniq(paidAll.map((e) => e.site)) * PRICE;

  const funnel = [
    ["Visitors", visitors], ["Clicked Build yours", builders], ["Chatted with Lab", chats],
    ["Sites built", built], ["Clicked Claim", claims], ["Paid", paid],
  ] as const;
  const top = Math.max(1, ...funnel.map((f) => f[1]));

  const sources = new Map<string, Set<string>>();
  of("visit").forEach((e) => { const k = e.ref || "direct"; if (!sources.has(k)) sources.set(k, new Set()); sources.get(k)!.add(e.sid ?? ""); });
  const srcRows = [...sources].map(([k, s]) => [k, s.size] as const).sort((a, b) => b[1] - a[1]);

  const demos = new Map<string, number>();
  of("demo").forEach((e) => { const n = str(e.meta?.name) || e.path || "demo"; demos.set(n, (demos.get(n) ?? 0) + 1); });

  // every site anyone has built, with its latest status (all time)
  const sites = new Map<string, { id: string; business: string; trade: string; city: string; phone: string; email: string; created: string; last: string; edits: number; claim: boolean; paid: boolean }>();
  [...all].reverse().forEach((e) => {
    if (!e.site) return;
    if (e.type === "site_built") sites.set(e.site, { id: e.site, business: str(e.meta?.business), trade: str(e.meta?.trade), city: str(e.meta?.city), phone: str(e.meta?.phone), email: str(e.meta?.email), created: e.at, last: e.at, edits: 0, claim: false, paid: false });
    const s = sites.get(e.site); if (!s) return;
    s.last = e.at;
    if (e.type === "edit") s.edits++;
    if (e.type === "claim_click") s.claim = true;
    if (e.type === "paid") s.paid = true;
  });
  const siteRows = [...sites.values()].sort((a, b) => b.last.localeCompare(a.last));
  const chattingNoSite = uniq(of("chat_start").map((e) => e.sid)) - uniq(of("site_built").map((e) => e.sid));

  const card: React.CSSProperties = { background: C.card, border: `1px solid ${C.line}`, borderRadius: 20, padding: 22 };
  const h2: React.CSSProperties = { font: "700 13px/1 Inter, sans-serif", letterSpacing: ".14em", textTransform: "uppercase", color: C.acc, marginBottom: 16 };
  const th: React.CSSProperties = { textAlign: "left", padding: "10px 12px", color: C.muted, fontWeight: 600, fontSize: 13, borderBottom: `1px solid ${C.line}` };
  const td: React.CSSProperties = { padding: "12px", borderBottom: `1px solid ${C.line}`, fontSize: 14, verticalAlign: "top" };
  const pill = (bg: string, fg: string): React.CSSProperties => ({ display: "inline-block", padding: "4px 10px", borderRadius: 999, background: bg, color: fg, fontSize: 12, fontWeight: 700 });

  const kpis = [
    ["Visitors", visitors, `${range === "all" ? "all time" : range === "today" ? "last 24 hours" : "last " + range}`],
    ["Building now", Math.max(0, chattingNoSite) + siteRows.filter((s) => !s.paid && Date.now() - new Date(s.last).getTime() < 7 * 864e5).length, "chatting or editing this week"],
    ["Sites built", built, "in this range"],
    ["Sales", paid, "in this range"],
    ["Monthly revenue", `$${mrr.toLocaleString()}`, `${mrr / PRICE} clients × $${PRICE}`],
  ] as const;

  return (
    <main style={{ minHeight: "100svh", background: C.bg, color: C.ink, fontFamily: "Inter, system-ui, sans-serif", padding: "32px clamp(16px,4vw,48px) 64px" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "end", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
          <div>
            <p style={{ ...h2, marginBottom: 8 }}>The Website Lab</p>
            <h1 style={{ font: "400 clamp(44px,6vw,76px)/.9 Anton, Impact, sans-serif", textTransform: "uppercase" }}>Sales tracker</h1>
          </div>
          <nav style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {Object.keys(RANGES).map((r) => (
              <a key={r} href={`?key=${encodeURIComponent(key)}&range=${r}`} style={{ padding: "10px 16px", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none", border: `1px solid ${r === range ? C.acc : C.line}`, background: r === range ? C.acc : "transparent", color: r === range ? C.bg : C.ink }}>
                {r === "all" ? "All time" : r === "today" ? "Today" : r}
              </a>
            ))}
            <a href={`?key=${encodeURIComponent(key)}&range=${range}`} style={{ padding: "10px 16px", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none", border: `1px solid ${C.line}`, color: C.ink }}>↻ Refresh</a>
          </nav>
        </header>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 14 }}>
          {kpis.map(([l, v, sub], i) => (
            <div key={l} style={{ ...card, ...(i === 4 ? { background: C.acc, color: C.bg, border: "none" } : {}) }}>
              <p style={{ fontSize: 13, fontWeight: 700, opacity: .8 }}>{l}</p>
              <p style={{ font: "400 54px/1 Anton, Impact, sans-serif", margin: "10px 0 6px" }}>{v}</p>
              <p style={{ fontSize: 13, opacity: .75 }}>{sub}</p>
            </div>
          ))}
        </section>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 14, marginBottom: 14 }}>
          <div style={card}>
            <p style={h2}>Funnel</p>
            {funnel.map(([l, v], i) => (
              <div key={l} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6 }}>
                  <span>{l}</span>
                  <span style={{ color: C.muted }}><b style={{ color: C.ink }}>{v}</b>{i > 0 && funnel[i - 1][1] > 0 ? ` · ${Math.round((v / funnel[i - 1][1]) * 100)}%` : ""}</span>
                </div>
                <div style={{ height: 10, borderRadius: 99, background: "rgba(239,233,221,.07)" }}>
                  <div style={{ width: `${(v / top) * 100}%`, minWidth: v ? 8 : 0, height: "100%", borderRadius: 99, background: i === 5 ? C.good : C.acc }} />
                </div>
              </div>
            ))}
          </div>
          <div style={card}>
            <p style={h2}>Where visitors came from</p>
            {srcRows.length === 0 && <p style={{ color: C.muted, fontSize: 14 }}>No visits yet. Share your link with <b style={{ color: C.ink }}>?ref=tiktok</b> (or instagram, text, etc.) on the end to see which one works.</p>}
            {srcRows.map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${C.line}`, fontSize: 15 }}><span>{k}</span><b>{v}</b></div>
            ))}
            {demos.size > 0 && <>
              <p style={{ ...h2, marginTop: 24 }}>Demos opened</p>
              {[...demos].sort((a, b) => b[1] - a[1]).map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.line}`, fontSize: 14 }}><span>{k}</span><b>{v}</b></div>
              ))}
            </>}
          </div>
        </section>

        <section style={{ ...card, marginBottom: 14, overflowX: "auto" }}>
          <p style={h2}>Businesses building with Lab ({siteRows.length})</p>
          {siteRows.length === 0 ? <p style={{ color: C.muted, fontSize: 14 }}>Nobody has built a site yet. When they do, their business, contact info and progress show up here.</p> : (
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
              <thead><tr><th style={th}>Business</th><th style={th}>Contact</th><th style={th}>Status</th><th style={th}>Changes</th><th style={th}>Last active</th><th style={th}></th></tr></thead>
              <tbody>
                {siteRows.map((s) => (
                  <tr key={s.id}>
                    <td style={td}><b>{s.business || "Unnamed"}</b><br /><span style={{ color: C.muted }}>{[s.trade, s.city].filter(Boolean).join(" · ")}</span></td>
                    <td style={td}>{s.phone && <a href={`sms:${s.phone}`} style={{ color: C.acc }}>{s.phone}</a>}{s.phone && s.email && <br />}{s.email && <a href={`mailto:${s.email}`} style={{ color: C.acc }}>{s.email}</a>}{!s.phone && !s.email && <span style={{ color: C.muted }}>none given</span>}</td>
                    <td style={td}>{s.paid ? <span style={pill(C.good, C.bg)}>Paid</span> : s.claim ? <span style={pill(C.acc, C.bg)}>Clicked Claim, not paid</span> : s.edits ? <span style={pill("rgba(239,233,221,.12)", C.ink)}>Editing</span> : <span style={pill("rgba(239,233,221,.12)", C.ink)}>Built</span>}</td>
                    <td style={td}>{s.edits}</td>
                    <td style={td}>{ago(s.last)}<br /><span style={{ color: C.muted, fontSize: 12 }}>started {when(s.created)}</span></td>
                    <td style={td}><a href={`/s/${s.id}?bar=0`} target="_blank" style={{ color: C.acc, fontWeight: 700 }}>View site →</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section style={card}>
          <p style={h2}>Live activity</p>
          {ev.length === 0 && <p style={{ color: C.muted, fontSize: 14 }}>Nothing yet in this range.</p>}
          {ev.slice(0, 40).map((e, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "130px 1fr auto", gap: 12, padding: "10px 0", borderBottom: `1px solid ${C.line}`, fontSize: 14, alignItems: "baseline" }}>
              <span style={{ color: C.muted }}>{when(e.at)}</span>
              <span>
                <b style={{ color: e.type === "paid" ? C.good : e.type === "claim_click" || e.type === "site_built" ? C.acc : C.ink }}>{LABEL[e.type] ?? e.type}</b>
                {str(e.meta?.business) && <> · {str(e.meta?.business)}</>}
                {e.type === "demo" && str(e.meta?.name) && <> · {str(e.meta?.name)}</>}
                {e.type === "edit" && str(e.meta?.instruction) && <span style={{ color: C.muted }}> · “{str(e.meta?.instruction)}”</span>}
              </span>
              <span style={{ color: C.muted, fontSize: 12 }}>{[e.ref, str(e.meta?.city), str(e.meta?.device)].filter(Boolean).join(" · ")}</span>
            </div>
          ))}
        </section>
        <p style={{ color: C.muted, fontSize: 12, marginTop: 20 }}>Private page. Don&apos;t share this link. Stripe stays the final word on payments.</p>
      </div>
    </main>
  );
}
