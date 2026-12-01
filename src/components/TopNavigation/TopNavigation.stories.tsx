import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { TopNavigation } from "./TopNavigation";
import { IconButton } from "../IconButton/IconButton";
import { Icon } from "../Icon/Icon";
import { TextButton } from "../TextButton/TextButton";

const meta = {
  title: "Components/Navigation/Top Navigation",
  component: TopNavigation,
  tags: ["autodocs"],
  args: { title: "설정", onDismiss: fn() },
  decorators: [(S) => <div style={{ width: 375, margin: -24 }}><S /></div>],
  parameters: { docs: { description: { component: "현재 화면의 제목과 주요 액션을 보여줍니다. 일반 화면은 `<` 뒤로 가기, 모달 화면은 `X` 닫기를 씁니다." } } },
} satisfies Meta<typeof TopNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NormalView: Story = { name: "Normal view (뒤로 가기)" };
export const ModalView: Story = {
  name: "Modal view (닫기)",
  args: { dismiss: "close", title: "채팅방 만들기", actions: <TextButton tone="primary">완료</TextButton> },
};
export const MainTab: Story = {
  args: {
    dismiss: "none", align: "start", title: "채팅",
    actions: (<><IconButton aria-label="검색" icon={<Icon name="search" />} /><IconButton aria-label="새 채팅" icon={<Icon name="chat" />} /><IconButton aria-label="설정" icon={<Icon name="settings" />} /></>),
  },
};
export const Navy: Story = { args: { tone: "navy", title: "LINE Pay" } };
