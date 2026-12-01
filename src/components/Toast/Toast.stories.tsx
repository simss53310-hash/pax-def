import type { Meta, StoryObj } from "@storybook/react";
import { Toast, ToastProvider, useToast } from "./Toast";
import { BoxButton } from "../BoxButton/BoxButton";

const meta = {
  title: "Components/Feedback/Toast Overlay",
  component: Toast,
  tags: ["autodocs"],
  args: { message: "링크를 복사했습니다." },
  parameters: {
    docs: {
      description: {
        component:
          "작업 결과로 바뀐 **시스템 상태**를 알려줍니다. 사용자의 현재 작업을 방해하지 않고 저절로 사라집니다(0.5초 페이드아웃).\n\n" +
          "- 한 번에 **하나만** 보여줍니다.\n- 추가 확인이 필요한 상황에는 쓰지 않습니다.\n- 기본 위치는 화면 중앙이며, 중요한 액션이나 내비게이션 버튼 위에 놓지 않습니다.",
      },
    },
  },
  decorators: [(S) => <div style={{ background: "url(https://picsum.photos/seed/toast/600/300) center/cover", padding: 40, borderRadius: 12 }}><S /></div>],
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TextShort: Story = {};
export const TextLong: Story = { args: { message: "메시지를 보내지 못했습니다. 네트워크 연결 상태를 확인한 후 다시 시도해 주세요." } };
export const IconText: Story = { args: { icon: "check", message: "저장됨" } };
export const SpinnerOnly: Story = { args: { loading: true, message: undefined } };
export const SpinnerText: Story = { args: { loading: true, message: "처리 중" } };

function Demo() {
  const toast = useToast();
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <BoxButton size="small" onClick={() => toast.show({ message: "링크를 복사했습니다." })}>텍스트</BoxButton>
      <BoxButton size="small" onClick={() => toast.show({ icon: "check", message: "저장됨" })}>아이콘</BoxButton>
      <BoxButton size="small" onClick={() => { toast.show({ loading: true, message: "처리 중" }); setTimeout(() => toast.show({ icon: "check", message: "완료" }), 1500); }}>스피너 → 완료</BoxButton>
    </div>
  );
}
export const Interactive: Story = {
  decorators: [(S) => <ToastProvider><S /></ToastProvider>],
  render: () => <Demo />,
};
