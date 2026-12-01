import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import type { ReactNode } from "react";
import { FAB, FABContainer } from "./FAB";
import { List, ListItem } from "../List/List";
import { Profile } from "../Profile/Profile";
import { BottomNavigation } from "../BottomNavigation/BottomNavigation";

const meta = {
  title: "Components/Buttons/Floating Action Button",
  component: FAB,
  tags: ["autodocs"],
  args: { icon: "edit", "aria-label": "글쓰기", onClick: fn() },
  parameters: {
    docs: {
      description: {
        component:
          "화면에서 가장 기본적인 작업(주로 새 콘텐츠 만들기)을 수행합니다. 모든 콘텐츠 위에 떠 있는 원형 버튼입니다.\n\n" +
          "- **Primary(보라)**: 1Depth 기본 · **White**: 주로 2Depth\n- 크기는 하나뿐이며 디자인 커스터마이즈를 허용하지 않습니다.\n" +
          "- 오른쪽 아래에 **16** 간격으로 두고, 하단 내비게이션이 있으면 그 위에 둡니다.\n" +
          "- **'+' 아이콘은 확장형에만** 씁니다. 확장 시 메인 작업과 관련된 동작 **3~6개**를 제공하고, 더 깊은 단계로 펼치지 않습니다.\n" +
          "- 배경과 대비가 낮으면 FAB가 보이지 않을 수 있으니 주의하세요.",
      },
    },
  },
} satisfies Meta<typeof FAB>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const White: Story = { args: { type: "white" } };
export const States: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 16 }}>
      <FAB {...a} /><FAB {...a} data-pressed="" /><FAB {...a} type="white" /><FAB {...a} type="white" data-pressed="" />
    </div>
  ),
};

const img = (n: number) => `https://i.pravatar.cc/160?img=${n}`;
const Screen = ({ children, nav }: { children: ReactNode; nav?: boolean }) => (
  <div style={{ position: "relative", width: 375, height: 520, overflow: "hidden", border: "1px solid var(--pd-color-separator)", borderRadius: 16, background: "var(--pd-color-background)" }}>
    <List>{[1, 2, 3, 4, 5, 6].map((i) => <ListItem key={i} leading={<Profile name="" src={img(i + 40)} />} title={`게시물 ${i}`} description="LINE VOOM" />)}</List>
    {nav && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}><BottomNavigation value="voom" items={[{ value: "home", label: "홈", icon: "home" }, { value: "chats", label: "채팅", icon: "chat" }, { value: "voom", label: "VOOM", icon: "video" }]} /></div>}
    {children}
  </div>
);

export const SingleUsage: Story = {
  name: "단일 동작 (Placement)",
  render: () => <Screen><FABContainer icon="edit" label="글쓰기" onClick={fn()} /></Screen>,
};
export const Expandable: Story = {
  name: "확장형 (2Depth)",
  render: () => (
    <Screen nav>
      <FABContainer aboveBottomNav label="만들기" actions={[
        { icon: "edit", label: "글쓰기", onClick: fn() },
        { icon: "image", label: "사진", onClick: fn() },
        { icon: "video", label: "동영상", onClick: fn() },
      ]} />
    </Screen>
  ),
};
