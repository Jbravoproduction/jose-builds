import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteView from "@/components/lab/site-view";
import { PRICE, loadSite } from "@/lib/lab";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = await loadSite((await params).id);
  return s ? { title: `${s.brief.business} | ${s.brief.city}`, description: s.lead, robots: { index: false } } : { title: "Site" };
}

export default async function LabSitePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ bar?: string }> }) {
  const s = await loadSite((await params).id);
  if (!s) notFound();
  const hideBar = (await searchParams).bar === "0";
  const link = process.env.NEXT_PUBLIC_LAB_PAYMENT_LINK;
  const claim = link
    ? `${link}?client_reference_id=${s.id}${s.brief.email ? `&prefilled_email=${encodeURIComponent(s.brief.email)}` : ""}`
    : `sms:+15153904770?&body=${encodeURIComponent(`Hi Jose, I want to claim my website: ${s.brief.business} (${s.id})`)}`;
  return (
    <>
      <SiteView s={s} />
      {!hideBar && (
        <div style={{ position: "fixed", left: 12, right: 12, bottom: 12, zIndex: 90, display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", padding: "12px 12px 12px 20px", borderRadius: 22, background: "rgba(200,255,46,.96)", color: "#0b0b0b", font: "600 15px/1.3 Inter, system-ui, sans-serif", boxShadow: "0 20px 60px -20px rgba(0,0,0,.6)" }}>
          <span>Built for <b>{s.brief.business}</b> by The Website Lab. Make it yours: custom domain, edits anytime, {PRICE}.</span>
          <span style={{ display: "flex", gap: 8 }}>
            <a href={`/build?site=${s.id}`} style={{ padding: "12px 18px", borderRadius: 999, border: "2px solid #0b0b0b", color: "#0b0b0b", textDecoration: "none" }}>Make changes</a>
            <a href={claim} style={{ padding: "12px 20px", borderRadius: 999, background: "#0b0b0b", color: "#c8ff2e", textDecoration: "none" }}>Claim my site · {PRICE}</a>
          </span>
        </div>
      )}
    </>
  );
}
