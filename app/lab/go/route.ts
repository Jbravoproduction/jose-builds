import { NextResponse } from "next/server";
import { loadSite } from "@/lib/lab";
import { logEvent } from "@/lib/track";

/** Claim button: logs the click, remembers the site, then sends the owner to Stripe (or a text to Jose). */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const s = await loadSite(u.searchParams.get("id") ?? "");
  if (!s) return NextResponse.redirect(new URL("/build", u));
  await logEvent({ type: "claim_click", site: s.id, sid: u.searchParams.get("sid"), meta: { business: s.brief.business } });
  const link = process.env.NEXT_PUBLIC_LAB_PAYMENT_LINK;
  const to = link
    ? `${link}?client_reference_id=${s.id}${s.brief.email ? `&prefilled_email=${encodeURIComponent(s.brief.email)}` : ""}`
    : `sms:+15153904770?&body=${encodeURIComponent(`Hi Jose, I want to claim my website: ${s.brief.business} (${s.id})`)}`;
  const res = NextResponse.redirect(to, 302);
  res.cookies.set("lab_site", s.id, { maxAge: 60 * 60 * 24 * 2, path: "/", sameSite: "lax", secure: true });
  return res;
}
