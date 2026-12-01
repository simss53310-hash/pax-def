import type { Meta, StoryObj } from "@storybook/react";
import { Chip, ChipGroup } from "./Chip";
import { Icon } from "../Icon/Icon";

const meta = {
  title: "Components/Selection/Chips",
  component: Chip,
  tags: ["autodocs"],
  args: { children: "사진" },
  parameters: {
    docs: {
      description: {
        component:
          "입력·상태·액션을 짧게 보여주는 작은 컴포넌트입니다.\n\n" +
          "- **Action**: 콘텐츠와 관련된 액션 실행\n- **Filter**: 다중 선택 가능, 다시 누르면 해제\n- **Choice**: 하나만 선택, 기본값을 미리 지정\n\n" +
          "라벨에는 말줄임과 줄바꿈을 쓰지 않습니다.",
      },
    },
  },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Action: Story = { args: { icon: <Icon name="plus" size={16} />, children: "앨범 만들기" } };
export const Variants: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Chip {...a} image="https://i.pravatar.cc/80?img=8">Solid L + Image</Chip>
        <Chip {...a}>Solid Large</Chip>
        <Chip {...a} size="small">Solid Small</Chip>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Chip {...a} variant="outlined" image="https://i.pravatar.cc/80?img=9">Outlined L + Image</Chip>
        <Chip {...a} variant="outlined">Outlined Large</Chip>
        <Chip {...a} variant="outlined" size="small">Outlined Small</Chip>
      </div>
    </div>
  ),
};
export const Filter: Story = {
  render: () => (
    <ChipGroup kind="filter" aria-label="미디어 필터" defaultValue={["photo"]} options={[
      { value: "photo", label: "사진" }, { value: "video", label: "동영상" }, { value: "file", label: "파일" }, { value: "link", label: "링크" },
    ]} />
  ),
};
export const Choice: Story = {
  render: () => (
    <ChipGroup kind="choice" variant="outlined" aria-label="정렬" defaultValue="recent" options={[
      { value: "recent", label: "최신순" }, { value: "popular", label: "인기순" }, { value: "name", label: "이름순" },
    ]} />
  ),
};
export const Scrollable: Story = {
  render: () => (
    <div style={{ width: 343, overflow: "hidden" }}>
      <ChipGroup kind="filter" scrollable aria-label="카테고리" options={["전체", "엔터", "스포츠", "경제", "IT", "라이프", "여행"].map((l) => ({ value: l, label: l }))} />
    </div>
  ),
};
