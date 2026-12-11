import { cookies } from "next/headers";
import { loadSite } from "@/lib/lab";
import { logEvent } from "@/lib/track";

export const metadata = { title: "You're in | The Website Lab", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Claimed({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const q = (await searchParams).id ?? "";
  const id = /^[a-z0-9]{10}$/.test(q) ? q : (await cookies()).get("lab_site")?.value ?? "";
  const s = id ? await loadSite(id) : null;
  if (s) await logEvent({ type: "paid", site: s.id, meta: { business: s.brief.business, phone: s.brief.phone, email: s.brief.email } });
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", background: "#111a2b", color: "#efe9dd", padding: 24, fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 620 }}>
        <h1 style={{ font: "400 clamp(64px,12vw,140px)/.85 Anton, sans-serif", textTransform: "uppercase" }}>You&apos;re <span style={{ color: "#ffb27a" }}>in.</span></h1>
        <p style={{ fontSize: 20, fontWeight: 600, marginTop: 24 }}>Your website is yours{s ? `, ${s.brief.business}` : ""}. Jose will text you within one business day to connect your own domain and make any changes you want.</p>
        {s && <p style={{ marginTop: 20 }}><a href={`/s/${s.id}?bar=0`} style={{ color: "#ffb27a", fontWeight: 700 }}>See your site →</a></p>}
        <p style={{ marginTop: 28, fontSize: 15 }}>Questions now? Text Jose at <a href="sms:+15153904770" style={{ color: "#ffb27a" }}>(515) 390-4770</a>.</p>
      </div>
    </main>
  );
}
