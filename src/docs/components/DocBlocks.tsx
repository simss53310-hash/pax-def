import type { CSSProperties, ReactNode } from "react";

const card: CSSProperties = {
  border: "1px solid #E5E8EB", borderRadius: 12, padding: 20, background: "#fff",
};

export function Hero({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ background: "linear-gradient(135deg,#06C755 0%,#04913E 100%)", color: "#fff", borderRadius: 16, padding: "40px 32px", margin: "8px 0 32px" }}>
      <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, background: "rgba(255,255,255,.2)", padding: "4px 10px", borderRadius: 999, marginBottom: 16 }}>v0.1.0</div>
      <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{title}</div>
      <div style={{ fontSize: 16, opacity: 0.92, marginTop: 12, lineHeight: 1.6, maxWidth: 640 }}>{children}</div>
    </div>
  );
}

export function Grid({ children, min = 220 }: { children: ReactNode; min?: number }) {
  return <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill,minmax(${min}px,1fr))`, gap: 16, margin: "16px 0 32px" }}>{children}</div>;
}

export function LinkCard({ title, href, children }: { title: string; href: string; children: ReactNode }) {
  return (
    <a href={href} target="_top" style={{ ...card, textDecoration: "none", color: "#111", display: "block" }}>
      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{title} →</div>
      <div style={{ fontSize: 14, color: "#6B7684", lineHeight: 1.5 }}>{children}</div>
    </a>
  );
}

export function Tier({ n, title, example, children }: { n: number; title: string; example: string; children: ReactNode }) {
  return (
    <div style={{ ...card, display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{ flex: "none", width: 36, height: 36, borderRadius: 10, background: "#E6F9EE", color: "#04913E", display: "grid", placeItems: "center", fontWeight: 800 }}>{n}</div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 16 }}>{title}</div>
        <div style={{ fontSize: 14, color: "#6B7684", margin: "4px 0 8px", lineHeight: 1.5 }}>{children}</div>
        <code style={{ fontSize: 12, background: "#F7F8FA", padding: "4px 8px", borderRadius: 6 }}>{example}</code>
      </div>
    </div>
  );
}

export function Swatch({ name, value, token }: { name: string; value: string; token: string }) {
  return (
    <div style={{ border: "1px solid #E5E8EB", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
      <div style={{ height: 56, background: value }} />
      <div style={{ padding: "8px 10px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{name}</div>
        <div style={{ fontSize: 11, color: "#6B7684", fontFamily: "monospace" }}>{value}</div>
        <div style={{ fontSize: 11, color: "#8B95A1", fontFamily: "monospace" }}>{token}</div>
      </div>
    </div>
  );
}

export function Palette({ name, prefix, steps }: { name: string; prefix: string; steps: Array<[string, string]> }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontWeight: 700, marginBottom: 8 }}>{name}</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${steps.length},1fr)`, borderRadius: 10, overflow: "hidden", border: "1px solid #E5E8EB" }}>
        {steps.map(([step, hex]) => {
          const n = parseInt(step, 10);
          const dark = n >= 500 && prefix !== "gray" ? true : n >= 600;
          return (
            <div key={step} style={{ background: hex, color: dark ? "#fff" : "#111", padding: "28px 6px 8px", fontSize: 11 }}>
              <div style={{ fontWeight: 700 }}>{step}</div>
              <div style={{ fontFamily: "monospace", opacity: 0.85 }}>{hex}</div>
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 11, color: "#8B95A1", fontFamily: "monospace", marginTop: 4 }}>--fd-{prefix}-&#123;step&#125;</div>
    </div>
  );
}
