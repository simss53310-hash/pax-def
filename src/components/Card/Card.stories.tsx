import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { BoxButton } from "../BoxButton/BoxButton";

const meta = {
  title: "Components/Data Display/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    image: "https://picsum.photos/seed/pax/640/360",
    eyebrow: "추천 서비스",
    title: "스티커 프리미엄",
    description: "수많은 스티커를 마음껏 써 보세요. 첫 달은 무료입니다.",
  },
  decorators: [(S) => <div style={{ width: 343 }}><S /></div>],
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Outlined: Story = {};
export const Elevated: Story = { args: { variant: "elevated", clickable: true } };
export const Filled: Story = { args: { variant: "filled", image: undefined } };
export const WithActions: Story = {
  args: { footer: (<><BoxButton size="medium" buttonType="outline-gray">나중에</BoxButton><BoxButton size="medium">시작하기</BoxButton></>) },
};
export const TwoColumn: Story = {
  name: "2 Column (거터 9)",
  render: (a) => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--pd-gutter-2col)" }}>
      <Card {...a} description={undefined} eyebrow={undefined} title="테마" />
      <Card {...a} image="https://picsum.photos/seed/pax2/640/360" description={undefined} eyebrow={undefined} title="이모지" />
    </div>
  ),
};
