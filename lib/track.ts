/** Website Lab funnel tracking, stored in Supabase (table lab_events). */
export type LabEventType = "visit" | "demo" | "build_click" | "chat_start" | "site_built" | "edit" | "claim_click" | "paid";
export const EVENT_TYPES: LabEventType[] = ["visit", "demo", "build_click", "chat_start", "site_built", "edit", "claim_click", "paid"];

export type LabEvent = { at: string; type: LabEventType; sid?: string | null; site?: string | null; ref?: string | null; path?: string | null; meta?: Record<string, unknown> | null };

const clip = (v: unknown, n: number) => (typeof v === "string" && v ? v.replace(/[^\w\-./ :@+#?=&]/g, "").slice(0, n) : null);

export async function logEvent(e: Omit<LabEvent, "at">) {
  const url = process.env.LAB_SUPABASE_URL, key = process.env.LAB_SUPABASE_KEY;
  if (!url || !key || !EVENT_TYPES.includes(e.type)) return;
  const row = { type: e.type, sid: clip(e.sid, 40), site: clip(e.site, 20), ref: clip(e.ref, 40), path: clip(e.path, 120), meta: e.meta ?? null };
  try {
    await fetch(`${url}/rest/v1/lab_events`, {
      method: "POST",
      headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json", prefer: "return=minimal" },
      body: JSON.stringify(row),
      cache: "no-store",
    });
  } catch (err) {
    console.error("lab track failed", err);
  }
}

export async function loadEvents(adminKey: string): Promise<LabEvent[] | null> {
  const url = process.env.LAB_SUPABASE_URL, key = process.env.LAB_SUPABASE_KEY;
  if (!url || !key) return null;
  const r = await fetch(`${url}/rest/v1/rpc/lab_dashboard`, {
    method: "POST",
    headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ k: adminKey }),
    cache: "no-store",
  });
  if (!r.ok) return null;
  const d = (await r.json()) as { events: LabEvent[] };
  return d.events ?? [];
}
