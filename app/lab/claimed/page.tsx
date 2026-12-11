export const metadata = { title: "You're in | The Website Lab", robots: { index: false } };

export default async function Claimed({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const id = (await searchParams).id ?? "";
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", background: "#c8ff2e", color: "#0b0b0b", padding: 24, fontFamily: "Inter, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 620 }}>
        <h1 style={{ font: "400 clamp(64px,12vw,140px)/.85 Anton, sans-serif", textTransform: "uppercase" }}>You&apos;re in.</h1>
        <p style={{ fontSize: 20, fontWeight: 600, marginTop: 24 }}>Your website is yours. Jose will text you within one business day to connect your own domain and make any changes you want.</p>
        {/^[a-z0-9]{10}$/.test(id) && <p style={{ marginTop: 20 }}><a href={`/s/${id}?bar=0`} style={{ color: "#0b0b0b", fontWeight: 700 }}>See your site →</a></p>}
        <p style={{ marginTop: 28, fontSize: 15 }}>Questions now? Text Jose at <a href="sms:+15153904770" style={{ color: "#0b0b0b" }}>(515) 390-4770</a>.</p>
      </div>
    </main>
  );
}
