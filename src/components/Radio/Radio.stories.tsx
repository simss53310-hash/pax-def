import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioGroup } from "./Radio";

const meta = {
  title: "Components/Selection/Radio Button",
  component: Radio,
  tags: ["autodocs"],
  args: { label: "친구만", name: "demo" },
  parameters: { docs: { description: { component: "하나만 골라야 할 때 씁니다. 여러 개를 고를 수 있다면 Checkbox를 쓰세요." } } },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Group: Story = {
  render: () => (
    <RadioGroup
      legend="게시물 공개 범위"
      defaultValue="friends"
      options={[
        { value: "all", label: "전체 공개" },
        { value: "friends", label: "친구 공개" },
        { value: "me", label: "나만 보기" },
      ]}
    />
  ),
};
