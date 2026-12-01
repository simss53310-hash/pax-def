import type { Meta, StoryObj } from "@storybook/react";
import { TextButton } from "./TextButton";
import { Icon } from "../Icon/Icon";

const meta = {
  title: "Components/Buttons/Text Button",
  component: TextButton,
  tags: ["autodocs"],
  args: { children: "더보기" },
  parameters: { docs: { description: { component: "버튼의 작업이 화면 전체 콘텐츠와 크게 관련이 없거나 주목도가 낮을 때 사용합니다." } } },
} satisfies Meta<typeof TextButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Tones: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 16 }}>
      {(["black", "primary", "blue", "gray", "red"] as const).map((t) => <TextButton key={t} {...a} tone={t}>{t}</TextButton>)}
    </div>
  ),
};
export const WithArrow: Story = { args: { tone: "gray", size: "small", children: "전체보기", trailingIcon: <Icon name="chevron-right" size={16} /> } };
export const Disabled: Story = { args: { disabled: true } };
