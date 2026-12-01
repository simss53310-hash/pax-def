import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "./Spinner";

const meta = {
  title: "Components/Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "진행 상황을 알 수 없을 때 보여주는 로딩 애니메이션입니다. 진행률을 알면 Progress Indicator를 씁니다." } } },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tones: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Spinner /><Spinner tone="primary" />
      <span style={{ background: "#111", padding: 8, borderRadius: 8, display: "inline-flex" }}><Spinner tone="white" /></span>
      <Spinner size={16} /><Spinner size={40} />
    </div>
  ),
};
