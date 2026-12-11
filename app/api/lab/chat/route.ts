import { NextResponse } from "next/server";
import { askJson } from "@/lib/lab";

export const maxDuration = 60;

type Msg = { role: "user" | "assistant"; content: string };

const SYSTEM = `You are Lab, the website builder agent for The Website Lab (Jose Bravo, Des Moines). You chat with a local business owner and collect what you need to build their website, then hand off to the builder.
Ask ONE short, friendly question at a time, in plain words. Collect, in roughly this order:
1. business name, 2. what they do (the trade), 3. city or area they serve, 4. their main services (3 to 5), 5. what makes them different or how they treat customers, 6. phone number for the site (optional), 7. email to send the finished site to, 8. photos: tell them they can tap the photo button to add 3 to 9 photos of their work, logo or team, or say "skip" to use sample photos for now.
If they give several answers at once, skip ahead. Never invent facts. Keep replies under 40 words. No emoji.
When you have at least name, trade, city, 3 services and an email, and they have answered the photo question, set ready to true and say you are building it now.
Respond with ONLY JSON: {"reply": string, "ready": boolean, "brief": {"business": string, "trade": string, "city": string, "services": string[], "different": string, "phone": string, "email": string, "booking": string, "areas": string[]}} filling brief with everything known so far ("" or [] when unknown).`;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { messages?: Msg[]; photos?: number } | null;
  const messages = (body?.messages ?? []).slice(-24).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.content ?? "").slice(0, 1200),
  }));
  if (!messages.length || messages.length > 24) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  const transcript = messages.map((m) => `${m.role === "user" ? "Owner" : "Lab"}: ${m.content}`).join("\n");
  try {
    const out = await askJson<{ reply: string; ready: boolean; brief: Record<string, unknown> }>(
      SYSTEM,
      `Photos uploaded so far: ${Number(body?.photos ?? 0)}.\n\nConversation:\n${transcript}\n\nYour next JSON:`,
      900,
    );
    return NextResponse.json(out);
  } catch (err) {
    console.error("lab chat failed", err);
    return NextResponse.json({ reply: "Sorry, I lost my train of thought. Can you say that again?", ready: false, brief: {} });
  }
}
