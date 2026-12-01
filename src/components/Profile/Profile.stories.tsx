import type { Meta, StoryObj } from "@storybook/react";
import { Profile } from "./Profile";

const img = (n: number) => `https://i.pravatar.cc/160?img=${n}`;
const meta = {
  title: "Components/Data Display/Profile",
  component: Profile,
  tags: ["autodocs"],
  args: { name: "Brown", src: img(12) },
  parameters: { docs: { description: { component: "화면 속 사용자를 나타내는 원형 컴포넌트입니다. 여러 장을 넘기면 그룹 채팅 프로필이 됩니다." } } },
} satisfies Meta<typeof Profile>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};
export const Fallback: Story = { args: { src: undefined } };
export const Online: Story = { args: { online: true } };
export const Group: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 16 }}>
      <Profile {...a} src={[img(1), img(2)]} name="2명" />
      <Profile {...a} src={[img(3), img(4), img(5)]} name="3명" />
      <Profile {...a} src={[img(6), img(7), img(8), img(9)]} name="4명" />
    </div>
  ),
};
export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {(["xsmall", "small", "medium", "large", "xlarge"] as const).map((s) => <Profile key={s} {...a} size={s} />)}
    </div>
  ),
};
