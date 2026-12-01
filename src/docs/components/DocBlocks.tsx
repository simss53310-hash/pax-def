import type { CSSProperties, ReactNode } from "react";

const card: CSSProperties = { border: "1px solid #EFEFEF", borderRadius: 12, padding: 20, background: "#fff" };

export function Hero({ title, eyebrow = "v0.4.0", children }: { title: string; eyebrow?: string; children: ReactNode }) {
  return (
    <div style={{ background: "#06C755", color: "#fff", borderRadius: 16, padding: "40px 32px", margin: "8px 0 32px" }}>
      <div style={{ display: "inline-block", fontSize: 12, fontWeight: 700, background: "rgba(255,255,255,.2)", padding: "4px 10px", borderRadius: 999, marginBottom: 16 }}>{eyebrow}</div>
      <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{title}</div>
      <div style={{ fontSize: 16, opacity: 0.95, marginTop: 12, lineHeight: 1.6, maxWidth: 680 }}>{children}</div>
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
      <div style={{ fontSize: 14, color: "#777", lineHeight: 1.5 }}>{children}</div>
    </a>
  );
}

export function Tier({ n, title, example, children }: { n: number; title: string; example: string; children: ReactNode }) {
  return (
    <div style={{ ...card, display: "flex", gap: 16, alignItems: "flex-start" }}>
      <div style={{ flex: "none", width: 36, height: 36, borderRadius: 10, background: "#06C755", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{n}</div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 16 }}>{title}</div>
        <div style={{ fontSize: 14, color: "#616161", margin: "4px 0 8px", lineHeight: 1.5 }}>{children}</div>
        <code style={{ fontSize: 12, background: "#F5F5F5", padding: "4px 8px", borderRadius: 6 }}>{example}</code>
      </div>
    </div>
  );
}

function contrast(hex: string, bg: string) {
  const lum = (h: string) => {
    const [r, g, b] = (h.replace("#", "").match(/\w\w/g) ?? []).map((x) => parseInt(x, 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [a, b] = [lum(hex), lum(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

export function Palette({ name, steps, note }: { name: string; steps: Array<[string, string, string?]>; note?: string }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{name}</div>
      {note && <div style={{ fontSize: 13, color: "#777", marginBottom: 8 }}>{note}</div>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(112px,1fr))", border: "1px solid #EFEFEF", borderRadius: 10, overflow: "hidden" }}>
        {steps.map(([label, hex, token]) => {
          const L = contrast(hex, "#FFFFFF"), D = contrast(hex, "#111111");
          const fg = L > D ? "#fff" : "#111";
          return (
            <div key={label} title={`L ${L.toFixed(2)} / D ${D.toFixed(2)}`} style={{ background: hex, color: fg, padding: "30px 8px 8px", fontSize: 11, lineHeight: 1.4 }}>
              <div style={{ fontWeight: 700 }}>{label}</div>
              <div style={{ fontFamily: "monospace" }}>{hex}</div>
              <div style={{ fontFamily: "monospace", opacity: 0.8 }}>L {L.toFixed(1)} · D {D.toFixed(1)}</div>
              {token && <div style={{ fontFamily: "monospace", opacity: 0.75 }}>{token}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DoDont({ type, children, example }: { type: "do" | "dont" | "caution"; children: ReactNode; example?: ReactNode }) {
  const c = { do: ["#06C755", "Do"], dont: ["#FF334B", "Don't"], caution: ["#FF9500", "Caution"] }[type];
  return (
    <div style={{ border: "1px solid #EFEFEF", borderTop: `4px solid ${c[0]}`, borderRadius: 10, overflow: "hidden", background: "#fff" }}>
      {example && <div style={{ background: "#F5F5F5", padding: 20, display: "flex", justifyContent: "center" }}>{example}</div>}
      <div style={{ padding: "12px 16px", fontSize: 14, lineHeight: 1.6, color: "#111" }}>
        <b style={{ color: c[0], marginRight: 8 }}>{c[1]}</b>{children}
      </div>
    </div>
  );
}

export function Pair({ children }: { children: ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16, margin: "12px 0 28px" }}>{children}</div>;
}

/** 375px 모바일 화면 프레임 */
export function Phone({ children, height = 640, dark }: { children: ReactNode; height?: number; dark?: boolean }) {
  return (
    <div data-theme={dark ? "dark" : "light"} style={{ width: 375, maxWidth: "100%", height, margin: "16px auto 32px", border: "8px solid #1A1A1A", borderRadius: 40, overflow: "hidden", display: "flex", flexDirection: "column", position: "relative", background: "var(--pd-color-background)", boxShadow: "0 12px 40px rgba(0,0,0,.18)" }}>
      {children}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <div style={{ background: "#F5F5F5", borderRadius: 10, padding: "14px 16px", fontSize: 14, lineHeight: 1.6, margin: "12px 0 24px", color: "#3F3F3F" }}>{children}</div>;
}
