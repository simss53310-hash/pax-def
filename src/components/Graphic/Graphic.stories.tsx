import type { Meta, StoryObj } from "@storybook/react";
import { Graphic, graphicList } from "./Graphic";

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
