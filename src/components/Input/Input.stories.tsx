import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta = {
  title: "Components/Inputs/Input",
  component: Input,
  tags: ["autodocs"],
  args: { label: "이름", placeholder: "이름을 입력하세요", clearable: true },
  decorators: [(S) => <div style={{ width: 343 }}><S /></div>],
  parameters: { docs: { description: { component: "가입·로그인처럼 서비스에 중요한 정보를 입력받습니다. 기본은 밑줄형입니다." } } },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};
export const Box: Story = { args: { variant: "box" } };
export const WithCounter: Story = { args: { label: "상태 메시지", placeholder: "상태 메시지를 입력하세요", maxLength: 20, showCount: true, defaultValue: "오늘도 화이팅" } };
export const Invalid: Story = { args: { label: "이메일", defaultValue: "line@", invalid: true, hint: "올바른 이메일 형식이 아닙니다." } };
export const Disabled: Story = { args: { label: "아이디", defaultValue: "pax_user", disabled: true, clearable: false } };
