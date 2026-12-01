import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Popup, type PopupProps } from "./Popup";
import { BoxButton } from "../BoxButton/BoxButton";
import { Pagination } from "../Pagination/Pagination";
import { Progress } from "../Progress/Progress";

const meta = {
  title: "Components/Overlay/Popup",
  component: Popup,
  tags: ["autodocs"],
  args: { open: false, onClose: () => {}, actions: [] },
  parameters: {
    docs: {
      description: {
        component:
          "앱 콘텐츠 앞에 나타나 중요한 정보를 전달하거나 결정을 요청하는 **LINE 커스텀 팝업**입니다(OS 시스템 팝업 아님).\n\n" +
          "- 팝업을 닫는 버튼은 **반드시** 제공합니다.\n- 단순 확인이면 버튼 1개(확인), 승인·특정 액션이 있으면 닫기 버튼과 액션 버튼을 함께 둡니다.\n" +
          "- **Simple**: 가로 배치, 주요 액션이 오른쪽 · **Vertical**: 세로 배치, 주요 액션이 위\n" +
          "- iOS 기준으로 스크림(배경)을 눌러도 닫히지 않는 것이 기본입니다.",
      },
    },
  },
} satisfies Meta<typeof Popup>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo({ trigger, ...p }: Omit<PopupProps, "open" | "onClose"> & { trigger: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <BoxButton size="medium" onClick={() => setOpen(true)}>{trigger}</BoxButton>
      <Popup {...p} open={open} onClose={close} actions={p.actions.map((a) => ({ ...a, onClick: close }))} />
    </>
  );
}
const noop = () => {};

export const SimpleOneButton: Story = {
  name: "Simple · 1 button",
  render: () => <Demo trigger="열기" title="업데이트 완료" description="새 버전으로 업데이트되었습니다." actions={[{ label: "확인", kind: "primary", onClick: noop }]} />,
};
export const SimpleTwoButton: Story = {
  name: "Simple · 2 button (삭제)",
  render: () => <Demo trigger="채팅방 나가기" title="채팅방을 나가시겠습니까?" description={"나가면 대화 내용이 모두 삭제되며\n복구할 수 없습니다."} actions={[{ label: "취소", onClick: noop }, { label: "나가기", kind: "destructive", onClick: noop }]} />,
};
export const VerticalTwoButton: Story = {
  name: "Vertical · 2 button + image",
  render: () => <Demo trigger="열기" type="vertical" image="https://picsum.photos/seed/popup/560/420" title="새 스티커 도착!" description="이번 주 무료 스티커를 받아보세요." option={<Pagination total={3} current={0} />} actions={[{ label: "닫기", onClick: noop }, { label: "받으러 가기", kind: "primary", onClick: noop }]} />,
};
export const VerticalThreeButton: Story = {
  name: "Vertical · 3 button",
  render: () => <Demo trigger="열기" type="vertical" title="사진 백업" description="채팅방 사진을 어떻게 백업할까요?" actions={[{ label: "나중에", onClick: noop }, { label: "Wi-Fi에서만", kind: "primary", onClick: noop }, { label: "지금 백업", kind: "primary", onClick: noop }]} />,
};
export const WithProgress: Story = {
  name: "Option · Progress",
  render: () => <Demo trigger="열기" title="동영상 보내는 중" description="잠시만 기다려 주세요." option={<div style={{ width: "100%" }}><Progress value={45} /></div>} actions={[{ label: "취소", onClick: noop }]} />,
};
