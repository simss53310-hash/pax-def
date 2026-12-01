import type { Meta, StoryObj } from "@storybook/react";
import { Switch } from "./Switch";

const meta = {
  title: "Components/Selection/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: { label: "알림 받기" },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Small: Story = { args: { size: "small", defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const SettingRow: Story = {
  name: "설정 리스트",
  render: () => (
    <div style={{ width: 343, display: "grid", gap: 20 }}>
      <Switch labelPosition="start" label="메시지 알림" defaultChecked />
      <Switch labelPosition="start" label="알림 미리보기" />
      <Switch labelPosition="start" label="소리" defaultChecked />
    </div>
  ),
};
