import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Banner } from "./Banner";

const meta = {
  title: "Components/Data Display/Banner",
  component: Banner,
  tags: ["autodocs"],
  args: { title: "새로운 테마가 나왔어요", description: "지금 테마샵에서 확인해 보세요", onClose: fn() },
  decorators: [(S) => <div style={{ width: 343 }}><S /></div>],
  parameters: { docs: { description: { component: "이벤트·프로모션·공지를 강조합니다. 채팅 목록 위에 둘 때는 닫기 버튼을 제공하고, 채팅방과 배지보다 튀지 않게 합니다." } } },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gray: Story = { args: { thumbnail: "https://picsum.photos/seed/theme/88/88" } };
export const Primary: Story = { args: { tone: "primary" } };
export const Navy: Story = { args: { tone: "navy", title: "LINE Pay 이벤트", description: "결제하면 포인트 2배" } };
export const Image: Story = { args: { tone: "image", backgroundImage: "https://picsum.photos/seed/banner/686/192", title: "여름 스티커 페스티벌" } };
