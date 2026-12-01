import type { Meta, StoryObj } from "@storybook/react";
import { Slider } from "./Slider";
import { Icon } from "../Icon/Icon";

const meta = {
  title: "Components/Selection/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: { "aria-label": "음량", defaultValue: 40 },
  decorators: [(S) => <div style={{ width: 320 }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "특정 범위에서 값을 고를 때 씁니다. 바뀐 값은 즉시 적용되므로 원하는 값을 찾을 때까지 조절하면 됩니다.\n\n" +
          "- **Continuous**: 범위 안에서 값을 직접 고르고, 트랙 왼쪽이 채워집니다.\n" +
          "- **Discrete**: 정해진 지점으로 스냅되며, 지점에 닿으면 진동으로 알립니다(지원 기기). 트랙은 채워지지 않습니다.\n" +
          "- 왼쪽이 최솟값, 오른쪽이 최댓값입니다. 드래그&드롭(마지막 위치)과 탭&점프(처음 탭 위치)를 모두 지원합니다.",
      },
    },
  },
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Continuous: Story = {};
export const WithIcons: Story = {
  name: "Option · Icon",
  args: { startIcon: <Icon name="bell" size={18} stroke={1.5} />, endIcon: <Icon name="bell" size={24} /> },
};
export const WithNumber: Story = { name: "Option · Number", args: { showValue: true } };
export const Discrete: Story = {
  args: { type: "discrete", min: 0, max: 4, step: 1, defaultValue: 2, showValue: true, "aria-label": "글자 크기",
    formatValue: (v: number) => ["아주 작게", "작게", "보통", "크게", "아주 크게"][v] },
  decorators: [(S) => <div style={{ width: 360 }}><S /></div>],
};
export const Disabled: Story = { args: { disabled: true } };
export const Vertical: Story = {
  name: "Vertical (카메라 필터)",
  args: { orientation: "vertical", showValue: true, "aria-label": "필터 강도", defaultValue: 70 },
  decorators: [(S) => <div style={{ width: 80, height: 260, display: "flex", justifyContent: "center", background: "url(https://picsum.photos/seed/cam/200/520) center/cover", borderRadius: 12, padding: 8 }}><S /></div>],
};
