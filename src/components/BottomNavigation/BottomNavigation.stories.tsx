import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { BottomNavigation } from "./BottomNavigation";
import { Badge } from "../Badge/Badge";

const meta = {
  title: "Components/Navigation/Bottom Navigation",
  component: BottomNavigation,
  tags: ["autodocs"],
  args: { value: "chats", items: [] },
  decorators: [(S) => <div style={{ width: 375, margin: -24 }}><S /></div>],
  parameters: { docs: { description: { component: "모든 화면에서 같은 최상위 메뉴를 보여줍니다. 목적지는 3~5개를 권장합니다. 모달 화면에서는 유지되지 않습니다." } } },
} satisfies Meta<typeof BottomNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [v, setV] = useState("chats");
    return (
      <BottomNavigation value={v} onChange={setV} items={[
        { value: "home", label: "홈", icon: "home" },
        { value: "chats", label: "채팅", icon: "chat", badge: <Badge count={24} /> },
        { value: "voom", label: "VOOM", icon: "video" },
        { value: "news", label: "뉴스", icon: "news", badge: <Badge dot /> },
        { value: "wallet", label: "월렛", icon: "wallet" },
      ]} />
    );
  },
};
