import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Tabs";

const items = [
  { value: "friends", label: "친구", content: "친구 목록이 여기에 표시됩니다." },
  { value: "chats", label: "채팅", content: "최근 채팅방 목록입니다." },
  { value: "news", label: "뉴스", content: "오늘의 주요 뉴스입니다." },
  { value: "wallet", label: "월렛", content: "결제 및 포인트 정보입니다." },
];

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: { items },
  decorators: [(S) => <div style={{ width: 420 }}><S /></div>],
  parameters: { docs: { description: { component: "← → / Home / End 키로 탭을 이동할 수 있습니다 (WAI-ARIA Tabs 패턴)." } } },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};
export const Fitted: Story = { args: { fitted: true } };
export const Chip: Story = { args: { variant: "chip" } };
export const WithDisabled: Story = { args: { items: [...items.slice(0, 3), { ...items[3], disabled: true }] } };
