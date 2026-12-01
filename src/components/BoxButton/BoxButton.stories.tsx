import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { BoxButton, ButtonGroup } from "./BoxButton";

const meta = {
  title: "Components/Buttons/Box Button",
  component: BoxButton,
  tags: ["autodocs"],
  args: { children: "확인", onClick: fn() },
  argTypes: { buttonType: { control: "inline-radio" }, size: { control: "inline-radio" } },
  parameters: {
    docs: {
      description: {
        component:
          "화면의 중요한 액션을 실행하는 상자형 버튼입니다. 콘텐츠 영역이나 화면 하단에 놓습니다.\n\n" +
          "- **Solid Primary(보라)·Solid Red**는 주요 버튼이므로 한 화면에 하나만 둡니다.\n" +
          "- 파괴적 액션(삭제·교체·제거)은 **Solid Red**를 씁니다. Outline Red는 단독으로 쓰지 않습니다.\n" +
          "- 비활성 상태에서는 배경은 그대로 두고 **라벨에만** disabled 색(흰색 40% / Gray 900 40%)을 적용합니다.\n" +
          "- 누른 상태 색은 HSV 명도 규칙으로 자동 계산합니다 (`pressedColor`).",
      },
    },
  },
} satisfies Meta<typeof BoxButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SolidPrimary: Story = {};
export const SolidRed: Story = { args: { buttonType: "solid-red", children: "삭제" } };
export const OutlinePrimary: Story = { args: { buttonType: "outline-primary", children: "친구 추가" } };
export const OutlineGray: Story = { args: { buttonType: "outline-gray", children: "취소" } };

export const States: Story = {
  render: (a) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, auto)", gap: 12, alignItems: "center" }}>
      {(["solid-primary", "solid-red", "outline-primary", "outline-gray"] as const).map((t) => (
        <div key={t} style={{ display: "contents" }}>
          <BoxButton {...a} buttonType={t} size="medium">Active</BoxButton>
          <BoxButton {...a} buttonType={t} size="medium" data-pressed="">Pressed</BoxButton>
          <BoxButton {...a} buttonType={t} size="medium" disabled>Inactive</BoxButton>
          <BoxButton {...a} buttonType={t} size="medium" loading>Loading</BoxButton>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      {(["xsmall", "small", "medium", "large", "xlarge"] as const).map((s) => (
        <BoxButton key={s} {...a} size={s}>{s}</BoxButton>
      ))}
    </div>
  ),
};

export const OnOff: Story = {
  name: "On / Off 상태",
  parameters: { docs: { description: { story: "on/off로 쓸 때 Solid는 켜진 상태, Outline은 꺼진 상태에만 씁니다." } } },
  render: (a) => (
    <div style={{ display: "flex", gap: 12 }}>
      <BoxButton {...a} size="small" buttonType="solid-primary" aria-pressed>팔로잉</BoxButton>
      <BoxButton {...a} size="small" buttonType="outline-gray" aria-pressed={false}>팔로우</BoxButton>
    </div>
  ),
};

export const HorizontalGroup: Story = {
  name: "가로 배치 (primary 오른쪽)",
  render: (a) => (
    <div style={{ width: 343 }}>
      <ButtonGroup>
        <BoxButton {...a} buttonType="outline-gray">이전</BoxButton>
        <BoxButton {...a}>다음</BoxButton>
      </ButtonGroup>
    </div>
  ),
};

export const DestructiveGroup: Story = {
  name: "가로 배치 — 파괴적 액션",
  render: (a) => (
    <div style={{ width: 343 }}>
      <ButtonGroup>
        <BoxButton {...a} buttonType="outline-gray">취소</BoxButton>
        <BoxButton {...a} buttonType="solid-red">삭제</BoxButton>
      </ButtonGroup>
    </div>
  ),
};

export const VerticalGroup: Story = {
  name: "세로 배치 (primary 위)",
  render: (a) => (
    <div style={{ width: 343 }}>
      <ButtonGroup direction="vertical">
        <BoxButton {...a}>LINE 계정으로 계속하기</BoxButton>
        <BoxButton {...a} buttonType="outline-gray">다른 방법으로 로그인</BoxButton>
      </ButtonGroup>
    </div>
  ),
};

export const StickyStateLabel: Story = {
  name: "상태를 라벨로 표시",
  parameters: { docs: { description: { story: "이미 구매한 스티커처럼 비활성 이유가 있으면 라벨 텍스트로 상태를 알려줍니다." } } },
  render: (a) => (
    <div style={{ width: 343 }}>
      <BoxButton {...a} fullWidth disabled>구매 완료</BoxButton>
    </div>
  ),
};
