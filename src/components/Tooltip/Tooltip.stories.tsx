import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "./Tooltip";
import { IconButton } from "../IconButton/IconButton";
import { Icon } from "../Icon/Icon";

const meta = {
  title: "Components/Feedback/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  args: { content: "여기서 채팅방 폴더를 만들 수 있어요", children: <IconButton aria-label="폴더" variant="filled" icon={<Icon name="plus" />} /> },
  decorators: [(S) => <div style={{ padding: "64px 80px" }}><S /></div>],
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Hover: Story = {};
export const Persistent: Story = { args: { trigger: "persistent" } };
export const Bottom: Story = { args: { trigger: "persistent", placement: "bottom" } };
export const Dark: Story = { args: { trigger: "persistent", tone: "dark", content: "길게 눌러 순서 변경" } };
