import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Alert } from "./Alert";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: { title: "알림", children: "새 버전의 앱을 사용할 수 있습니다." },
  decorators: [(S) => <div style={{ width: 420 }}><S /></div>],
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Brand: Story = { args: { tone: "brand", title: "저장 완료", children: "프로필이 업데이트되었습니다." } };
export const Info: Story = { args: { tone: "info" } };
export const Warning: Story = { args: { tone: "warning", title: "저장 공간 부족", children: "사진 백업을 위해 공간을 확보해 주세요." } };
export const Negative: Story = { args: { tone: "negative", title: "전송 실패", children: "네트워크 연결을 확인한 뒤 다시 시도해 주세요." } };
export const Dismissible: Story = { args: { tone: "info", onClose: fn() } };
