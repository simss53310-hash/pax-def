import { useState } from "react";
import { pressedColor } from "../../utils/pressedColor";

export function PressedDemo() {
  const [hex, setHex] = useState("#8619F4");
  let out = "";
  try { out = pressedColor(hex); } catch { out = ""; }
  const presets = ["#8619F4", "#06C755", "#FF334B", "#638DFF", "#4270ED", "#323B54", "#1F1F1F"];
  return (
    <div style={{ border: "1px solid #EFEFEF", borderRadius: 12, padding: 20, margin: "12px 0 28px", background: "#fff" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {presets.map((p) => (
          <button key={p} onClick={() => setHex(p)} style={{ width: 28, height: 28, borderRadius: 6, border: hex === p ? "2px solid #111" : "1px solid #DFDFDF", background: p, cursor: "pointer" }} aria-label={p} />
        ))}
        <input value={hex} onChange={(e) => setHex(e.target.value)} aria-label="HEX 입력" style={{ fontFamily: "monospace", padding: "4px 8px", border: "1px solid #DFDFDF", borderRadius: 6, width: 100 }} />
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", fontFamily: "monospace", fontSize: 13 }}>
        <div style={{ textAlign: "center" }}><div style={{ width: 96, height: 56, borderRadius: 8, background: hex }} />Normal<br />{hex.toUpperCase()}</div>
        <span style={{ fontSize: 20 }}>→</span>
        <div style={{ textAlign: "center" }}><div style={{ width: 96, height: 56, borderRadius: 8, background: out || "#EFEFEF" }} />Pressed<br />{out || "잘못된 값"}</div>
      </div>
    </div>
  );
}

export function LayoutDemo() {
  const [cols, setCols] = useState(2);
  const gutter = { 2: 9, 3: 8, 4: 5 }[cols as 2 | 3 | 4];
  return (
    <div>
      <div style={{ display: "flex", gap: 8, margin: "8px 0 12px" }}>
        {[2, 3, 4].map((c) => (
          <button key={c} onClick={() => setCols(c)} style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid #DFDFDF", background: cols === c ? "#111" : "#fff", color: cols === c ? "#fff" : "#111", cursor: "pointer", fontWeight: 600 }}>{c} Column</button>
        ))}
      </div>
      <div style={{ width: 375, maxWidth: "100%", border: "1px solid #EFEFEF", borderRadius: 12, background: "#fff", padding: "16px 0", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: gutter, padding: "0 16px" }}>
          {Array.from({ length: cols * 2 }, (_, i) => <div key={i} style={{ aspectRatio: "1", background: "#8619F4", opacity: 0.85, borderRadius: 6 }} />)}
        </div>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 16, background: "rgba(255,51,75,.15)" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 16, background: "rgba(255,51,75,.15)" }} />
      </div>
      <div style={{ fontSize: 12, color: "#777", marginTop: 6 }}>빨간 영역 = 좌우 마진 16 · 거터 {gutter}</div>
    </div>
  );
}
