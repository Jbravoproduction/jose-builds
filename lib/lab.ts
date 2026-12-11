import { put, list } from "@vercel/blob";
import { generateText } from "ai";

/** The Website Lab: AI-built sites that owners claim for $179/mo. */
export const MODEL = process.env.LAB_MODEL || "anthropic/claude-sonnet-5.5";
export const PRICE = "$179/mo";

export type Brief = {
  business: string;
  trade: string;
  city: string;
  services: string[];
  different?: string;
  phone?: string;
  email?: string;
  booking?: string;
  areas?: string[];
};

export type LabSite = {
  id: string;
  created: string;
  updated: string;
  brief: Brief;
  uploads: string[];
  accent: string;
  kicker: string;
  headline: string;
  outline: string;
  lead: string;
  facts: { label: string; value: string }[];
  services: { name: string; text: string }[];
  steps: { title: string; text: string }[];
  promise: string;
  promiseWord: string;
  cta: string;
  photos: { hero?: string; services: string[]; steps: string[]; quote?: string };
  edits: number;
};

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

/** Verified stock photos per trade, used until the owner sends their own. */
const STOCK: Record<string, string[]> = {
  roofing: ["1518736346281-76873166a64a", "1633759593085-1eaeb724fc88", "1726589004565-bedfba94d3a2", "1779941373840-a93f6e0d5db0", "1635424824849-1b09bdcc55b1", "1643225523483-e2c434191bba", "1763665814965-b5c4b3547908", "1763665814485-a0a1b6f51ed7", "1763665814538-8ba04597286c"],
  tree: ["1781642945922-b9452456d658", "1765064519883-651c506ec70d", "1754321871548-61bdbc6f1506", "1765064520296-1e56ebb82e17", "1626828476637-5bd713ef9f22", "1765064520253-379fff8eee9e", "1721486168037-aab8e6095f67", "1697623317093-7a50b4aaf676", "1781642945922-b9452456d658"],
  concrete: ["1685464196387-854858ce0f4f", "1685464196332-ed9c9da28d9a", "1574757987642-5755f0839101", "1685464197644-41d9b07e1e73", "1685464197144-790d716b8649", "1742036953114-86479b041e81", "1633319987325-aae32f3d8dd3", "1685464196387-854858ce0f4f", "1574757987642-5755f0839101"],
  medspa: ["1540555700478-4be289fbecef", "1746708810803-722593e53772", "1785861084191-3600dfc2a6d6", "1785861378703-1c991c4548ef", "1761819922656-d1b77eef49c0", "1713085085470-fba013d67e65", "1552693673-1bf958298935", "1555820585-c5ae44394b79", "1785861485926-93a13556d656"],
};

export function stockKey(trade: string) {
  const t = trade.toLowerCase();
  if (/roof|gutter|siding/.test(t)) return "roofing";
  if (/tree|arbor|stump|lawn|landscap/.test(t)) return "tree";
  if (/concrete|paving|driveway|mason|foundation|construct/.test(t)) return "concrete";
  if (/spa|botox|aesthetic|beauty|skin|lash|nail|salon|facial|injector/.test(t)) return "medspa";
  return "";
}

/** Owner photos first, then stock for the trade. Returns the photo slots the template uses. */
export function assignPhotos(trade: string, uploads: string[]): LabSite["photos"] {
  const key = stockKey(trade);
  const pool = [...uploads, ...(key ? STOCK[key].map((id) => u(id)) : [])];
  const at = (i: number) => pool[i];
  return {
    hero: at(0),
    services: [at(1), at(2), at(3), at(4)].filter(Boolean) as string[],
    steps: [at(5), at(6), at(7)].filter(Boolean) as string[],
    quote: at(8) ?? at(1),
  };
}

export const ACCENTS = ["#ff7a2f", "#c8ff2e", "#3dd9ff", "#ff4d8d", "#ffd23f", "#7cf2b5", "#f4b6a6", "#ff5a1f"];

export function newId() {
  const a = "abcdefghjkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < 10; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}

export async function saveSite(site: LabSite) {
  site.updated = new Date().toISOString();
  await put(`sites/${site.id}.json`, JSON.stringify(site), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 0,
  });
}

export async function loadSite(id: string): Promise<LabSite | null> {
  if (!/^[a-z0-9]{10}$/.test(id)) return null;
  const { blobs } = await list({ prefix: `sites/${id}.json`, limit: 1 });
  if (!blobs[0]) return null;
  const res = await fetch(`${blobs[0].url}?v=${Date.now()}`, { cache: "no-store" });
  return res.ok ? ((await res.json()) as LabSite) : null;
}

/** Calls Claude through Vercel AI Gateway and returns the first JSON object in the reply. */
export async function askJson<T>(system: string, prompt: string, maxTokens = 2500): Promise<T> {
  const { text } = await generateText({ model: MODEL, system, prompt, maxOutputTokens: maxTokens });
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end < start) throw new Error("No JSON in reply");
  return JSON.parse(text.slice(start, end + 1)) as T;
}

export const CONTENT_RULES = `Write like a real local business talks: plain, specific, confident, no hype words (no "elevate", "unlock", "seamless", "premier", "top-notch", "world-class"). Never invent reviews, ratings, years in business, prices, awards, licenses, guarantees or numbers the owner did not give. Buttons are a verb plus what the customer gets (e.g. "Get a quote", "Book a visit"), never "Learn more".`;

export const CONTENT_SHAPE = `Return ONLY a JSON object with exactly these keys:
{"accent": one hex color from ${JSON.stringify(ACCENTS)} that suits the trade,
 "kicker": "short line like 'Des Moines roofing · Booking spring jobs'" (under 60 chars),
 "headline": "3 to 6 word hero line in plain words, the category and place or promise" (under 34 chars),
 "outline": "1 to 2 words copied exactly from inside headline to show in outline style",
 "lead": "2 sentences: what they do, for whom/where, one concrete detail from the brief",
 "facts": [4 objects {"label":"1-2 words","value":"2-4 words"} using only facts from the brief],
 "services": [3 to 5 objects {"name":"2-4 words","text":"one short sentence"}],
 "steps": [3 objects {"title":"2-3 words","text":"one sentence"} describing how working with them goes],
 "promise": "one sentence, 15 to 28 words, what they promise customers, from the brief",
 "promiseWord": "one strong word copied exactly from promise",
 "cta": "the main button label, 2 to 4 words"}`;
