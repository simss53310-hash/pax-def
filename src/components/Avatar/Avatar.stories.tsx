import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./Avatar";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Brown" },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Initial: Story = {};
export const Image: Story = { args: { src: "https://i.pravatar.cc/160?img=12" } };
export const Online: Story = { args: { src: "https://i.pravatar.cc/160?img=5", online: true } };
export const Circle: Story = { args: { shape: "circle", src: "https://i.pravatar.cc/160?img=32" } };
export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => <Avatar key={s} {...a} size={s} />)}
    </div>
  ),
};
