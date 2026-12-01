import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "NEW" },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

const tones = ["neutral", "brand", "negative", "info", "warning"] as const;

export const Default: Story = { args: { tone: "brand" } };
export const Tones: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8 }}>{tones.map((t) => <Badge key={t} {...a} tone={t}>{t}</Badge>)}</div>
      <div style={{ display: "flex", gap: 8 }}>{tones.map((t) => <Badge key={t} {...a} tone={t} variant="solid">{t}</Badge>)}</div>
    </div>
  ),
};
export const Count: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Badge count={3} tone="negative" />
      <Badge count={42} tone="negative" />
      <Badge count={128} tone="negative" />
      <Badge count={7} tone="brand" />
    </div>
  ),
};
export const Pill: Story = { args: { shape: "pill", tone: "info", children: "공식 계정" } };
