import { NextResponse } from "next/server";
import { logEvent } from "@/lib/track";
import { ACCENTS, CONTENT_RULES, CONTENT_SHAPE, assignPhotos, askJson, newId, saveSite, type Brief, type LabSite } from "@/lib/lab";

export const maxDuration = 120;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { brief?: Brief; uploads?: string[]; sid?: string; ref?: string } | null;
  const b = body?.brief;
  if (!b?.business || !b?.trade) return NextResponse.json({ error: "Missing business details" }, { status: 400 });
  const brief: Brief = {
    business: String(b.business).slice(0, 80),
    trade: String(b.trade).slice(0, 80),
    city: String(b.city ?? "").slice(0, 80),
    services: (b.services ?? []).slice(0, 8).map((s) => String(s).slice(0, 80)),
    different: String(b.different ?? "").slice(0, 400),
    phone: String(b.phone ?? "").slice(0, 30),
    email: String(b.email ?? "").slice(0, 120),
    booking: String(b.booking ?? "").slice(0, 300),
    areas: (b.areas ?? []).slice(0, 12).map((s) => String(s).slice(0, 40)),
  };
  const uploads = (body?.uploads ?? []).filter((x) => /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//.test(x)).slice(0, 12);
  try {
    const c = await askJson<Omit<LabSite, "id" | "created" | "updated" | "brief" | "uploads" | "photos" | "edits">>(
      `You write the content for a bold, dark, premium one-page website for a local business. ${CONTENT_RULES}`,
      `Business brief:\n${JSON.stringify(brief, null, 2)}\n\n${CONTENT_SHAPE}`,
    );
    const now = new Date().toISOString();
    const site: LabSite = {
      ...c,
      accent: ACCENTS.includes(c.accent) ? c.accent : ACCENTS[0],
      id: newId(),
      created: now,
      updated: now,
      brief,
      uploads,
      photos: assignPhotos(brief.trade, uploads),
      edits: 0,
    };
    await saveSite(site);
    await logEvent({ type: "site_built", site: site.id, sid: body?.sid, ref: body?.ref, meta: { business: brief.business, trade: brief.trade, city: brief.city, phone: brief.phone, email: brief.email, photos: uploads.length } });
    return NextResponse.json({ id: site.id });
  } catch (err) {
    console.error("lab build failed", err);
    return NextResponse.json({ error: "The build hit a snag. Try again in a moment." }, { status: 500 });
  }
}
