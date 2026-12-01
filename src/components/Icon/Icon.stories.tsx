import type { Meta, StoryObj } from "@storybook/react";
import { Icon, iconNames } from "./Icon";

const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  args: { name: "chat", size: 24, stroke: 1.5 },
  argTypes: { name: { control: "select", options: iconNames }, stroke: { control: "inline-radio", options: [1.3, 1.5, 1.8] } },
  parameters: { docs: { description: { component: "24×24 그리드, 2px 패딩, 둥근 선 끝과 모서리. 크기만 바꾸고 형태는 바꾸지 않습니다." } } },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Library: Story = {
  render: (a) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 88px)", gap: 8 }}>
      {iconNames.map((n) => (
        <div key={n} style={{ display: "grid", justifyItems: "center", gap: 6, padding: 12, borderRadius: 8, background: "var(--pd-color-secondary-background)", color: "var(--pd-color-primary-icon)" }}>
          <Icon {...a} name={n} />
          <span style={{ fontSize: 11, color: "var(--pd-color-secondary-text)" }}>{n}</span>
        </div>
      ))}
    </div>
  ),
};
export const StrokeWidths: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 24, color: "var(--pd-color-primary-icon)" }}>
      {([1.3, 1.5, 1.8] as const).map((s) => (
        <div key={s} style={{ textAlign: "center", fontSize: 12 }}>
          <Icon {...a} size={40} stroke={s} /><div>{s}pt</div>
        </div>
      ))}
    </div>
  ),
};
