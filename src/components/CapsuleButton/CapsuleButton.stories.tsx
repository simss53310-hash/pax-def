import type { Meta, StoryObj } from "@storybook/react";
import { CapsuleButton } from "./CapsuleButton";
import { Icon } from "../Icon/Icon";

const meta = {
  title: "Components/Buttons/Capsule Button",
  component: CapsuleButton,
  tags: ["autodocs"],
  args: { children: "새 메시지 3개", icon: <Icon name="arrow-down" size={16} /> },
  parameters: { docs: { description: { component: "새로 들어온 콘텐츠의 스크롤 위치로 이동시킬 때 씁니다. 콘텐츠 위에 떠 있습니다." } } },
} satisfies Meta<typeof CapsuleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const White: Story = { args: { tone: "white", children: "맨 위로", icon: <Icon name="arrow-up" size={16} /> } };
