"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const HELLO = "Hey! I'm Lab. I'll build your business a website right now, while we chat. What's the name of your business?";
const EDIT_HELLO = "Welcome back. Tell me what to change: the headline, colors, services, anything. I'll update your site live.";

function visitor() {
  try {
    let sid = localStorage.getItem("lab_sid");
    if (!sid) { sid = Math.random().toString(36).slice(2, 12); localStorage.setItem("lab_sid", sid); }
    return { sid, ref: localStorage.getItem("lab_ref") ?? "" };
  } catch { return { sid: "", ref: "" }; }
}

async function shrink(file: File): Promise<Blob> {
  const img = await createImageBitmap(file).catch(() => null);
  if (!img) return file;
  const max = 1800, k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return await new Promise((r) => c.toBlob((b) => r(b ?? file), "image/jpeg", 0.85));
}

export default function BuildChat({ initialSite }: { initialSite?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: initialSite ? EDIT_HELLO : HELLO }]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState<"chat" | "building" | "built">(initialSite ? "built" : "chat");
  const [site, setSite] = useState<string | undefined>(initialSite);
  const [uploads, setUploads] = useState<string[]>([]);
  const [frameKey, setFrameKey] = useState(0);
  const end = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, busy]);

  function say(m: Msg) { setMsgs((x) => [...x, m]); }

  async function build(brief: unknown, ups: string[]) {
    setStage("building");
    say({ role: "assistant", content: "Building your site now. This takes about a minute…" });
    const r = await fetch("/api/lab/build", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ brief, uploads: ups, ...visitor() }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.id) { setStage("chat"); say({ role: "assistant", content: d.error || "The build hit a snag. Say 'build it' to try again." }); return; }
    setSite(d.id); setStage("built");
    say({ role: "assistant", content: "Done! Your site is on the right. Want any changes? Tell me in plain words, like \"make it blue\" or \"add gutter cleaning\". When you love it, tap Claim my site." });
  }

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const t = text.trim();
    if (!t || busy) return;
    setText(""); setBusy(true);
    const next: Msg[] = [...msgs, { role: "user", content: t }];
    if (!site && !msgs.some((m) => m.role === "user")) fetch("/api/lab/track", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ type: "chat_start", path: "/build", ...visitor() }), keepalive: true }).catch(() => {});
    setMsgs(next);
    try {
      if (stage === "built" && site) {
        const r = await fetch("/api/lab/edit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: site, instruction: t, uploads }) });
        const d = await r.json().catch(() => ({}));
        setUploads([]);
        say({ role: "assistant", content: d.reply || "Updated." });
        setFrameKey((k) => k + 1);
      } else {
        const r = await fetch("/api/lab/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: next.slice(-24), photos: uploads.length }) });
        const d = await r.json().catch(() => ({}));
        say({ role: "assistant", content: d.reply || "Got it." });
        if (d.ready && d.brief) await build(d.brief, uploads);
      }
    } finally { setBusy(false); }
  }

  async function onFiles(list: FileList | null) {
    if (!list?.length) return;
    setBusy(true);
    const got: string[] = [];
    for (const f of Array.from(list).slice(0, 9)) {
      const fd = new FormData();
      const b = await shrink(f);
      fd.append("file", new File([b], "photo.jpg", { type: b.type || "image/jpeg" }));
      const r = await fetch("/api/lab/upload", { method: "POST", body: fd });
      const d = await r.json().catch(() => ({}));
      if (d.url) got.push(d.url);
    }
    setUploads((u) => [...u, ...got]);
    setBusy(false);
    say({ role: "user", content: `📷 Added ${got.length} photo${got.length === 1 ? "" : "s"}` });
    if (stage !== "built") setText("Those are my photos.");
    else setText("Use these new photos on the site.");
  }

  const preview = site ? `/s/${site}?bar=0&k=${frameKey}` : "";

  return (
    <main style={{ minHeight: "100svh", background: "#0b0b0b", color: "#f4f1ec", fontFamily: "Inter, system-ui, sans-serif", display: "grid", gridTemplateColumns: site ? "minmax(320px, 420px) 1fr" : "1fr", gap: 0 }} className="lab-build">
      <style>{`@media (max-width: 860px){.lab-build{grid-template-columns:1fr !important}.lab-prev{height:70svh !important}}`}</style>
      <section style={{ display: "flex", flexDirection: "column", height: "100svh", maxWidth: site ? undefined : 680, width: "100%", margin: site ? undefined : "0 auto", borderRight: site ? "1px solid #222" : undefined }}>
        <header style={{ padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1d1d1d" }}>
          <a href="/demos/lab/" style={{ color: "#c8ff2e", fontFamily: "Anton, sans-serif", fontSize: 22, textTransform: "uppercase", textDecoration: "none" }}>The Website Lab</a>
          <span style={{ fontSize: 12, letterSpacing: ".12em", textTransform: "uppercase", color: "#888" }}>{stage === "building" ? "Building…" : stage === "built" ? "Live preview" : "Chat with Lab"}</span>
        </header>
        <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "85%", padding: "12px 16px", borderRadius: 18, background: m.role === "user" ? "#c8ff2e" : "#1a1a1a", color: m.role === "user" ? "#0b0b0b" : "#f4f1ec", fontSize: 15, lineHeight: 1.45, whiteSpace: "pre-wrap" }}>{m.content}</div>
          ))}
          {busy && <div style={{ alignSelf: "flex-start", padding: "12px 16px", borderRadius: 18, background: "#1a1a1a", color: "#888", fontSize: 15 }}>Lab is typing…</div>}
          <div ref={end} />
        </div>
        <form onSubmit={send} style={{ display: "flex", gap: 8, padding: 14, borderTop: "1px solid #1d1d1d" }}>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
          <button type="button" onClick={() => fileRef.current?.click()} aria-label="Add photos" disabled={busy || stage === "building"} style={{ width: 48, minHeight: 48, borderRadius: 999, border: "1px solid #333", background: "#141414", color: "#f4f1ec", fontSize: 20, cursor: "pointer" }}>＋</button>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={stage === "built" ? "Tell Lab what to change…" : "Type your answer…"} disabled={stage === "building"} maxLength={1000} style={{ flex: 1, minHeight: 48, borderRadius: 999, border: "1px solid #333", background: "#141414", color: "#f4f1ec", padding: "0 18px", fontSize: 16 }} />
          <button disabled={busy || !text.trim() || stage === "building"} style={{ minHeight: 48, padding: "0 20px", borderRadius: 999, border: 0, background: "#c8ff2e", color: "#0b0b0b", fontWeight: 700, cursor: "pointer", opacity: busy || !text.trim() ? 0.5 : 1 }}>Send</button>
        </form>
      </section>
      {site && (
        <section style={{ display: "flex", flexDirection: "column", height: "100svh" }}>
          <iframe key={frameKey} src={preview} title="Your website preview" className="lab-prev" style={{ flex: 1, width: "100%", border: 0, background: "#0b0d10", height: "100%" }} />
          <div style={{ display: "flex", gap: 10, justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#c8ff2e", color: "#0b0b0b", fontWeight: 600, flexWrap: "wrap" }}>
            <span>Like it? Make it yours: own domain, edits anytime, $179/mo.</span>
            <span style={{ display: "flex", gap: 8 }}>
              <a href={`/s/${site}`} target="_blank" style={{ padding: "10px 16px", borderRadius: 999, border: "2px solid #0b0b0b", color: "#0b0b0b", textDecoration: "none" }}>Open full screen</a>
              <a href={`/lab/go?id=${site}&sid=${visitor().sid}`} target="_blank" style={{ padding: "10px 18px", borderRadius: 999, background: "#0b0b0b", color: "#c8ff2e", textDecoration: "none" }}>Claim my site</a>
            </span>
          </div>
        </section>
      )}
    </main>
  );
}
