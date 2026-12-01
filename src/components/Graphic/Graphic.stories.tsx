import type { Meta, StoryObj } from "@storybook/react";
import { Graphic, graphicList } from "./Graphic";
import { useMemo, useState } from "react";
import { LineIcon, lineIconNames } from "../../icons";

const meta = {
  title: "Components/Graphic",
  component: Graphic,
  tags: ["autodocs"],
  args: { name: "coin", size: 96 },
  argTypes: { name: { control: "select", options: graphicList.map((g) => g.name) } },
  parameters: { docs: { description: { component: "Empty·Popup·Banner 등에서 개념을 단순하게 표현하는 오브젝트 그래픽입니다. Rainbow Color만 사용합니다." } } },
} satisfies Meta<typeof Graphic>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Library: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 112px)", gap: 8 }}>
      {graphicList.map((g) => (
        <div key={g.name} style={{ display: "grid", justifyItems: "center", gap: 4, padding: 12, borderRadius: 12, background: "var(--pd-color-secondary-background)" }}>
          <Graphic name={g.name} />
          <span style={{ font: "var(--pd-title5)", color: "var(--pd-color-primary-text)" }}>{g.label}</span>
          <span style={{ font: "var(--pd-body4)", color: "var(--pd-color-tertiary-text)" }}>{g.category}</span>
        </div>
      ))}
    </div>
  ),
};

/* ── Line Awesome 그래픽 아이콘 (Icons8, MIT) ── */

function LineAwesomeBrowser() {
  const [q, setQ] = useState("");
  const [size, setSize] = useState(32);
  const [copied, setCopied] = useState("");
  const list = useMemo(() => lineIconNames.filter((n) => n.includes(q.trim().toLowerCase())), [q]);
  const copy = (n: string) => { void navigator.clipboard?.writeText(`<LineIcon name="${n}" />`); setCopied(n); };
  const cell = { display: "grid", justifyItems: "center", alignContent: "center", gap: 6, padding: "12px 4px", borderRadius: 8, border: 0, cursor: "pointer", background: "var(--pd-color-secondary-background)", color: "var(--pd-color-primary-icon)" } as const;
  return (
    <div style={{ width: 760 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="검색 (예: cart, user, arrow)" aria-label="아이콘 검색"
          style={{ flex: 1, height: 36, padding: "0 12px", borderRadius: 8, border: "1px solid var(--pd-color-primary-border)", background: "var(--pd-color-background)", color: "var(--pd-color-primary-text)", font: "var(--pd-body2)" }} />
        <select value={size} onChange={(e) => setSize(Number(e.target.value))} aria-label="크기" style={{ height: 36, borderRadius: 8, border: "1px solid var(--pd-color-primary-border)", padding: "0 8px" }}>
          {[24, 32, 48].map((s) => <option key={s} value={s}>{s}px</option>)}
        </select>
        <span style={{ font: "var(--pd-body3)", color: "var(--pd-color-tertiary-text)" }}>{list.length} / {lineIconNames.length}</span>
      </div>
      {copied && <div style={{ font: "var(--pd-body3)", color: "var(--pd-color-accent)", marginBottom: 8 }}>복사됨: {`<LineIcon name="${copied}" />`}</div>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(92px, 1fr))", gap: 6, maxHeight: 560, overflowY: "auto" }}>
        {list.map((n) => (
          <button key={n} type="button" onClick={() => copy(n)} style={cell} title="클릭하면 코드 복사">
            <LineIcon name={n} size={size} />
            <span style={{ fontSize: 11, color: "var(--pd-color-secondary-text)", wordBreak: "break-all", textAlign: "center" }}>{n}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export const LineAwesome: Story = {
  name: "Line Awesome (1,111)",
  parameters: { docs: { description: { story: "Icons8 Line Awesome 그래픽 아이콘 전체입니다(브랜드 로고 제외). 클릭하면 사용 코드가 복사됩니다." } } },
  render: () => <LineAwesomeBrowser />,
};
