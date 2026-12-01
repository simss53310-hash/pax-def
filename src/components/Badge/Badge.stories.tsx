import type { Meta, StoryObj } from "@storybook/react";
import { Badge, BadgeAnchor } from "./Badge";
import { Icon } from "../Icon/Icon";

const meta = {
  title: "Components/Data Display/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { count: 3 },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Count: Story = {};
export const Types: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Badge count={1} /><Badge count={28} /><Badge count={1200} /><Badge isNew /><Badge dot /><Badge count={5} tone="primary" /><Badge count={5} tone="gray" />
    </div>
  ),
};
export const OnIcon: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 28, color: "var(--pd-color-primary-icon)" }}>
      <BadgeAnchor badge={<Badge count={12} />}><Icon name="chat" size={28} /></BadgeAnchor>
      <BadgeAnchor badge={<Badge dot />}><Icon name="bell" size={28} /></BadgeAnchor>
      <BadgeAnchor badge={<Badge isNew />}><Icon name="news" size={28} /></BadgeAnchor>
    </div>
  ),
};
