import { NextResponse } from "next/server";
import { logEvent, type LabEventType } from "@/lib/track";

/** Browser-side funnel events: visits, demo clicks, build clicks, chat starts. */
const CLIENT_TYPES: LabEventType[] = ["visit", "demo", "build_click", "chat_start"];

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as { type?: LabEventType; sid?: string; ref?: string; path?: string; name?: string } | null;
  if (!b?.type || !CLIENT_TYPES.includes(b.type)) return NextResponse.json({ ok: false }, { status: 400 });
  if (/bot|crawl|spider|preview/i.test(req.headers.get("user-agent") ?? "")) return NextResponse.json({ ok: true });
  const meta: Record<string, string> = {};
  if (b.name) meta.name = String(b.name).slice(0, 60);
  const city = req.headers.get("x-vercel-ip-city");
  if (city) meta.city = decodeURIComponent(city).slice(0, 40);
  const ua = req.headers.get("user-agent") ?? "";
  meta.device = /iphone|android|mobile/i.test(ua) ? "phone" : "computer";
  await logEvent({ type: b.type, sid: b.sid, ref: b.ref, path: b.path, meta });
  return NextResponse.json({ ok: true });
}
