import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";
import { Snackbar, SnackbarRegion } from "./Snackbar";
import { BoxButton } from "../BoxButton/BoxButton";

const meta = {
  title: "Components/Feedback/Snackbar",
  component: Snackbar,
  tags: ["autodocs"],
  args: { description: "사진 3장을 앨범에 저장했습니다.", action: { label: "보기", onClick: fn() }, duration: 0 },
  decorators: [(S) => <div style={{ width: 375, display: "flex", justifyContent: "center" }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "앱이 실행한 작업의 결과를 알려줍니다. 기본은 **하단**이며, 결과가 화면의 주요 콘텐츠와 직접 관련 있으면 Toast를, 부차적이면 Snackbar를 씁니다.\n\n" +
          "- 하단 타입의 오른쪽에는 관련 액션(텍스트 버튼)만 두고 **닫기 버튼은 두지 않습니다.**\n" +
          "- **상단 타입**은 채팅방처럼 하단에 주요 기능이 있을 때만 쓰며, X 버튼이나 위로 밀어 닫을 수 있습니다.\n" +
          "- 제목은 1줄, 설명은 최대 2줄입니다.",
      },
    },
  },
} satisfies Meta<typeof Snackbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DescriptionOnly: Story = { args: { action: undefined } };
export const WithAction: Story = {};
export const TitleDescription: Story = { args: { title: "다운로드 완료", description: "스티커를 채팅방에서 바로 쓸 수 있어요.", image: "https://picsum.photos/seed/st/80/80" } };
export const Profile: Story = { args: { title: "Brown", description: "님이 친구로 추가했습니다.", image: "https://i.pravatar.cc/80?img=12", imageShape: "circle", action: undefined } };
export const TopChatNotification: Story = {
  name: "Top (채팅 알림)",
  args: { position: "top", title: "Cony", description: "지금 어디야? 거의 다 왔어!", image: "https://i.pravatar.cc/80?img=5", imageShape: "circle", onClose: fn(), action: undefined },
  decorators: [(S) => <div style={{ background: "#9BB7D4", padding: "12px 0", width: 375, borderRadius: 12, display: "flex", justifyContent: "center" }}><S /></div>],
};
export const Interactive: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <BoxButton size="small" onClick={() => setOpen(true)}>저장하기</BoxButton>
        {open && <SnackbarRegion><Snackbar description="앨범에 저장했습니다." action={{ label: "보기", onClick: () => setOpen(false) }} onClose={() => setOpen(false)} /></SnackbarRegion>}
      </>
    );
  },
};
