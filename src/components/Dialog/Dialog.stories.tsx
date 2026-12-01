import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Dialog, type DialogProps } from "./Dialog";
import { Button } from "../Button/Button";

const meta = {
  title: "Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  args: {
    open: false,
    onClose: () => {},
    title: "채팅방을 나가시겠습니까?",
    description: "나가기를 하면 대화 내용이 모두 삭제되고 채팅 목록에서도 사라집니다.",
  },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

function Demo(props: DialogProps & { confirm?: string; negative?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={props.negative ? "negative" : "primary"} onClick={() => setOpen(true)}>다이얼로그 열기</Button>
      <Dialog
        {...props}
        open={open}
        onClose={() => setOpen(false)}
        actions={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>취소</Button>
            <Button variant={props.negative ? "negative" : "primary"} onClick={() => setOpen(false)}>{props.confirm ?? "확인"}</Button>
          </>
        }
      />
    </>
  );
}

export const Confirm: Story = { render: (a) => <Demo {...a} confirm="나가기" negative /> };
export const Simple: Story = {
  args: { title: "업데이트 안내", description: "새로운 기능이 추가되었습니다. 지금 확인해 보세요." },
  render: (a) => <Demo {...a} />,
};
