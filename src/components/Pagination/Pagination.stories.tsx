import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Pagination } from "./Pagination";

const meta = {
  title: "Components/Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: { total: 5, current: 1 },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dots: Story = {
  render: (a) => { const [c, setC] = useState(a.current); return <Pagination {...a} current={c} onChange={setC} />; },
};
export const Count: Story = { args: { type: "count" } };
export const OnImage: Story = {
  args: { onImage: true },
  render: (a) => (
    <div style={{ width: 343, height: 180, borderRadius: 12, background: "url(https://picsum.photos/seed/pg/686/360) center/cover", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 12, boxSizing: "border-box" }}>
      <Pagination {...a} />
    </div>
  ),
};
