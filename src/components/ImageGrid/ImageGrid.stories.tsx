import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { ImageGrid } from "./ImageGrid";
import { Icon } from "../Icon/Icon";

const items = Array.from({ length: 12 }, (_, i) => ({ src: `https://picsum.photos/seed/grid${i}/400/400`, duration: i === 1 ? "0:32" : undefined }));
const meta = {
  title: "Components/Data Display/Image Grid",
  component: ImageGrid,
  tags: ["autodocs"],
  args: { items: items.slice(0, 6), onItemClick: fn() },
  decorators: [(S) => <div style={{ width: 375 }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "여러 이미지를 목록 형태로 정렬합니다. 원하는 타입을 이어 붙여 페이지를 구성합니다(기본 3행, 예: Basic + Multiple).\n\n" +
          "- 이미지 **아래에 텍스트를 넣지 않습니다.** 텍스트가 필요하면 Card를 쓰세요.\n" +
          "- 개별 이미지를 스와이프하는 제스처는 허용하지 않습니다.\n- 아이콘 영역으로 동영상 길이 같은 정보를 표시할 수 있습니다.",
      },
    },
  },
} satisfies Meta<typeof ImageGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeColumn: Story = { name: "Basic · 3 Column" };
export const TwoColumn: Story = { name: "Basic · 2 Column", args: { layout: "2", items: items.slice(0, 4) } };
export const OneColumnRect: Story = { name: "Basic · 1 Column (Rectangular)", args: { layout: "1", ratio: "rectangular", items: items.slice(0, 1) } };
export const MediumSmall: Story = { name: "Basic · Medium + Small", args: { layout: "medium-small" } };
export const SmallMedium: Story = { name: "Basic · Small + Medium", args: { layout: "small-medium" } };
export const Multiple1: Story = { name: "Multiple · 1", args: { layout: "multiple-1", items: items.slice(0, 3) } };
export const Multiple2: Story = { name: "Multiple · 2", args: { layout: "multiple-2", items: items.slice(0, 3) } };
export const WithIconsAndMore: Story = {
  name: "Icon 영역 + 더보기",
  args: { items: items.map((it, i) => (i === 4 ? { ...it, icon: <Icon name="heart" size={12} /> } : it)), maxItems: 9 },
};
export const ModularPage: Story = {
  name: "모듈 조합 (Multiple + Basic)",
  render: (a) => (
    <div style={{ display: "grid", gap: 2 }}>
      <ImageGrid {...a} layout="multiple-1" items={items.slice(0, 3)} />
      <ImageGrid {...a} layout="3" items={items.slice(3, 6)} />
      <ImageGrid {...a} layout="multiple-2" items={items.slice(6, 9)} />
    </div>
  ),
};
