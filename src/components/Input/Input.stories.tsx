import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  args: { placeholder: "이름을 입력하세요" },
  decorators: [(S) => <div style={{ width: 320 }}><S /></div>],
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithLabel: Story = { args: { label: "닉네임", hint: "2~20자로 입력해 주세요." } };
export const Invalid: Story = { args: { label: "이메일", defaultValue: "line@", invalid: true, hint: "올바른 이메일 형식이 아닙니다." } };
export const Disabled: Story = { args: { label: "아이디", defaultValue: "forest_user", disabled: true } };
export const Search: Story = {
  args: {
    placeholder: "친구, 채팅, 서비스 검색",
    leadingIcon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" />
      </svg>
    ),
  },
};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12 }}>
      <Input {...args} size="sm" placeholder="Small" />
      <Input {...args} size="md" placeholder="Medium" />
      <Input {...args} size="lg" placeholder="Large" />
    </div>
  ),
};
