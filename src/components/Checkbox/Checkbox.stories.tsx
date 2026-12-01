import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Checkbox, Checkmark } from "./Checkbox";

const meta = {
  title: "Components/Selection/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: { label: "자동 로그인" },
  parameters: { docs: { description: { component: "여러 항목을 고르는 선택 컨트롤입니다. 선택 순서가 중요하면 Numbered 형태를 씁니다." } } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Square: Story = { args: { shape: "square", defaultChecked: true, label: "약관에 동의합니다" } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

export const Numbered: Story = {
  name: "Numbered (선택 순서)",
  render: () => {
    const [order, setOrder] = useState<number[]>([2, 0]);
    const toggle = (i: number) => setOrder((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 96px)", gap: 4 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const n = order.indexOf(i);
          return (
            <button key={i} onClick={() => toggle(i)} aria-pressed={n >= 0} style={{ position: "relative", height: 96, border: 0, borderRadius: 4, background: `hsl(${140 + i * 30} 40% 75%)`, cursor: "pointer" }}>
              <span style={{ position: "absolute", top: 6, right: 6 }}>
                {n >= 0 ? <Checkbox number={n + 1} tabIndex={-1} aria-label={`${n + 1}번째 선택`} /> : <Checkbox tabIndex={-1} aria-label="선택 안 됨" />}
              </span>
            </button>
          );
        })}
      </div>
    );
  },
};

export const CheckmarkInList: Story = {
  name: "Checkmark",
  render: () => (
    <div style={{ width: 280, display: "grid" }}>
      {["한국어", "English", "日本語"].map((l, i) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", font: "var(--pd-body1)", color: "var(--pd-color-primary-text)" }}>
          {l}<Checkmark checked={i === 0} />
        </div>
      ))}
    </div>
  ),
};
