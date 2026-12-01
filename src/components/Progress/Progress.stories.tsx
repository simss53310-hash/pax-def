import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "./Progress";

const meta = {
  title: "Components/Feedback/Progress Indicator",
  component: Progress,
  tags: ["autodocs"],
  args: { value: 64, label: "사진 업로드 중", showValue: true },
  decorators: [(S) => <div style={{ width: 300 }}><S /></div>],
  parameters: { docs: { description: { component: "진행 중인 작업의 상태를 알려줍니다. 대용량 업로드처럼 오래 걸리는 작업에는 진행률을 꼭 보여주세요." } } },
} satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Linear: Story = {};
export const Indeterminate: Story = { args: { value: undefined, showValue: false } };
export const Circular: Story = { args: { type: "circular", size: 48 } };
