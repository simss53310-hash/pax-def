import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { VideoPlayer } from "./VideoPlayer";
import { IconButton } from "../IconButton/IconButton";
import { Icon } from "../Icon/Icon";

const SRC = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const meta = {
  title: "Components/Data Display/Video Player",
  component: VideoPlayer,
  tags: ["autodocs"],
  args: { src: SRC, title: "Brown", avatar: "https://i.pravatar.cc/80?img=12" },
  decorators: [(S) => <div style={{ width: 375 }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          "동영상 재생을 제어합니다. 구성: 닫기 버튼 · 제목 영역 · 오른쪽 버튼 영역 · 재생/일시정지 · 비디오 트랙 · 전체 화면 토글 (닫기·제목·오른쪽 버튼·트랙은 선택).\n\n" +
          "- **Fullscreen 타입**: 화면 전체를 채웁니다(채팅방 사진·동영상 뷰어). 기기 방향이 바뀌면 최대 너비에 맞춥니다.\n" +
          "- **Module 타입**: 화면 일부에 놓입니다(LINE VOOM). Full-width는 좌우 마진 없이, Card는 좌우 마진을 둡니다.\n" +
          "- 화면 아무 곳이나 탭하면 컨트롤을 숨기거나 보여줍니다. 트랙은 드래그&드롭과 탭&점프를 모두 지원합니다.",
      },
    },
  },
} satisfies Meta<typeof VideoPlayer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ModuleFullWidth: Story = { name: "Module · Full-width" };
export const ModuleCard: Story = { name: "Module · Card", args: { layout: "card" } };
export const Fullscreen: Story = {
  name: "Fullscreen (채팅방 뷰어)",
  args: {
    type: "fullscreen", onClose: fn(), title: "Cony · 오후 3:12", avatar: "https://i.pravatar.cc/80?img=5",
    actions: (<><IconButton aria-label="공유" icon={<Icon name="share" />} /><IconButton aria-label="저장" icon={<Icon name="download" />} /></>),
  },
  decorators: [(S) => <div style={{ position: "relative", width: 375, height: 640, borderRadius: 16, overflow: "hidden" }}><S /></div>],
};
export const NoTrack: Story = { name: "Track 없음", args: { showTrack: false, title: undefined, avatar: undefined } };
