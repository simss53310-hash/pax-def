import type { Meta, StoryObj } from "@storybook/react";
import { Empty } from "./Empty";
import { BoxButton } from "../BoxButton/BoxButton";

const meta = {
  title: "Components/Data Display/Empty",
  component: Empty,
  tags: ["autodocs"],
  args: { title: "아직 채팅이 없어요", description: "친구를 선택해서 첫 대화를 시작해 보세요." },
  decorators: [(S) => <div style={{ width: 343 }}><S /></div>],
  parameters: { docs: { description: { component: "콘텐츠가 없을 때 보여줍니다. 콘텐츠를 만들도록 돕는 메시지와 버튼 라벨을 씁니다." } } },
} satisfies Meta<typeof Empty>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithAction: Story = { args: { action: <BoxButton size="medium" buttonType="outline-primary">새 채팅</BoxButton> } };
export const NoResult: Story = { args: { icon: "search", title: "검색 결과가 없어요", description: "다른 검색어를 입력해 보세요." } };
