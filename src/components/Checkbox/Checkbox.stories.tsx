import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: { label: "자동 로그인" },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Square: Story = { args: { shape: "square", defaultChecked: true, label: "약관에 동의합니다" } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };
export const Group: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Checkbox label="[필수] 서비스 이용약관" defaultChecked />
      <Checkbox label="[필수] 개인정보 처리방침" defaultChecked />
      <Checkbox label="[선택] 마케팅 정보 수신" />
    </div>
  ),
};
