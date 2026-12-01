import type { Meta, StoryObj } from "@storybook/react";
import { IconButton } from "./IconButton";
import { Icon } from "../Icon/Icon";

const meta = {
  title: "Components/Buttons/Icon Button",
  component: IconButton,
  tags: ["autodocs"],
  args: { "aria-label": "설정", icon: <Icon name="settings" /> },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Filled: Story = { args: { variant: "filled" } };
export const Overlay: Story = {
  args: { variant: "overlay", "aria-label": "닫기", icon: <Icon name="close" /> },
  decorators: [(S) => <div style={{ padding: 24, background: "linear-gradient(135deg,#638DFF,#06C755)", borderRadius: 12 }}><S /></div>],
};
export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <IconButton {...a} size="small" variant="filled" />
      <IconButton {...a} size="medium" variant="filled" />
      <IconButton {...a} size="large" variant="filled" />
    </div>
  ),
};
