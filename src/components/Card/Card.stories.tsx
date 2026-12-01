import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button/Button";
import { Badge } from "../Badge/Badge";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    title: "스티커 프리미엄",
    description: "1,000만 개 이상의 스티커를 무제한으로 사용하세요. 첫 달은 무료입니다.",
  },
  decorators: [(S) => <div style={{ width: 340 }}><S /></div>],
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Outline: Story = {};
export const Elevated: Story = { args: { variant: "elevated" } };
export const Filled: Story = { args: { variant: "filled" } };
export const WithActions: Story = {
  args: {
    variant: "elevated",
    children: <Badge tone="brand">첫 달 무료</Badge>,
    footer: (<><Button variant="outline" fullWidth>나중에</Button><Button fullWidth>시작하기</Button></>),
  },
};
export const Interactive: Story = { args: { interactive: true, variant: "elevated" } };
