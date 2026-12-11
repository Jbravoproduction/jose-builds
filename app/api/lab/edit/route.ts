import { NextResponse } from "next/server";
import { logEvent } from "@/lib/track";
import { ACCENTS, CONTENT_RULES, CONTENT_SHAPE, askJson, assignPhotos, loadSite, saveSite } from "@/lib/lab";

export const maxDuration = 120;

/** The owner asks for a change in plain words; Claude rewrites the site content. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { id?: string; instruction?: string; uploads?: string[] } | null;
  const site = body?.id ? await loadSite(body.id) : null;
  const instruction = String(body?.instruction ?? "").slice(0, 600);
  if (!site || !instruction) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (site.edits >= 25) return NextResponse.json({ reply: "That's a lot of changes! Claim the site and Jose will handle the rest personally." });
  const newUploads = (body?.uploads ?? []).filter((x) => /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\//.test(x));
  if (newUploads.length) site.uploads = [...newUploads, ...site.uploads].slice(0, 12);
  const { brief, photos, uploads, id, created, updated, edits, ...content } = site;
  try {
    const out = await askJson<typeof content & { reply: string }>(
      `You edit the content of a local business website. ${CONTENT_RULES} Change only what the owner asks; keep everything else the same. If they give new facts (phone, services, area), use them.`,
      `Current content:\n${JSON.stringify(content)}\n\nBrief:\n${JSON.stringify(brief)}\n\nOwner's request: "${instruction}"\n\n${CONTENT_SHAPE.replace("Return ONLY a JSON object with exactly these keys:", 'Return ONLY a JSON object with a "reply" key (one short sentence telling the owner what you changed) plus exactly these keys:')}`,
    );
    const { reply, ...next } = out;
    Object.assign(site, next, {
      accent: ACCENTS.includes(next.accent) || /^#[0-9a-f]{6}$/i.test(next.accent) ? next.accent : site.accent,
      photos: assignPhotos(brief.trade, site.uploads),
      edits: site.edits + 1,
    });
    await saveSite(site);
    await logEvent({ type: "edit", site: site.id, meta: { business: site.brief.business, instruction: String(body?.instruction ?? "").slice(0, 140) } });
    return NextResponse.json({ reply: reply || "Done. Take a look." });
  } catch (err) {
    console.error("lab edit failed", err);
    return NextResponse.json({ reply: "I couldn't make that change. Try saying it a different way." });
  }
}
