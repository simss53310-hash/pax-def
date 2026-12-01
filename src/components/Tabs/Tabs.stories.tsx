import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Tabs";

const items = [
  { value: "all", label: "전체", content: "모든 채팅방" },
  { value: "friends", label: "친구", content: "친구와의 채팅" },
  { value: "groups", label: "그룹", content: "그룹 채팅" },
  { value: "official", label: "공식 계정", content: "공식 계정 메시지" },
  { value: "openchat", label: "오픈채팅", content: "오픈채팅방" },
];
const meta = {
  title: "Components/Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: { items },
  decorators: [(S) => <div style={{ width: 375 }}><S /></div>],
  parameters: { docs: { description: { component: "비슷한 정보를 묶어 정리합니다. 2개 이상의 목적지가 있을 때 어느 계층에서든 쓸 수 있고, 탭이나 스와이프로 이동합니다." } } },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Scrollable: Story = {};
export const Fitted: Story = { args: { fitted: true, items: items.slice(0, 3) } };
export const WithDisabled: Story = { args: { items: [...items.slice(0, 3), { ...items[3], disabled: true }] } };
