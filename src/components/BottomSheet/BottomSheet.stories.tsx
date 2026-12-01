import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { BottomSheet, ActionSheetItem } from "./BottomSheet";
import { BoxButton } from "../BoxButton/BoxButton";
import { List, ListItem } from "../List/List";
import { Profile } from "../Profile/Profile";
import { Checkbox } from "../Checkbox/Checkbox";

const meta = {
  title: "Components/Overlay/Bottom Sheet",
  component: BottomSheet,
  tags: ["autodocs"],
  args: { open: false, onClose: () => {}, children: null },
  parameters: { docs: { description: { component: "화면 하단에 고정된 시트로, 이전 화면과 관련된 콘텐츠를 담습니다. 기존 화면의 맥락을 유지한 채 작업할 때 씁니다(Modal 가이드의 Sheet 타입)." } } },
} satisfies Meta<typeof BottomSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ActionSheet: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
      <>
        <BoxButton size="medium" buttonType="outline-gray" onClick={() => setOpen(true)}>메시지 옵션</BoxButton>
        <BottomSheet open={open} onClose={close}>
          <ActionSheetItem icon="share" label="공유" onClick={close} />
          <ActionSheetItem icon="download" label="저장" onClick={close} />
          <ActionSheetItem icon="trash" label="삭제" destructive onClick={close} />
        </BottomSheet>
      </>
    );
  },
};

const img = (n: number) => `https://i.pravatar.cc/160?img=${n}`;
export const ShareModule: Story = {
  name: "공유 모듈 (half modal)",
  render: () => {
    const [open, setOpen] = useState(false);
    const [sel, setSel] = useState<number[]>([]);
    const toggle = (i: number) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
    return (
      <>
        <BoxButton size="medium" onClick={() => setOpen(true)}>공유하기</BoxButton>
        <BottomSheet open={open} onClose={() => setOpen(false)} title="공유">
          <List>
            {["Brown", "Cony", "Sally", "James"].map((n, i) => (
              <ListItem key={n} leading={<Profile name={n} src={img(i + 10)} size="small" />} title={n}
                trailing={<Checkbox aria-label={`${n} 선택`} checked={sel.includes(i)} onChange={() => toggle(i)} />} />
            ))}
          </List>
          <div style={{ padding: "8px 16px 0" }}>
            <BoxButton fullWidth disabled={!sel.length} onClick={() => setOpen(false)}>{sel.length ? `${sel.length}명에게 보내기` : "보내기"}</BoxButton>
          </div>
        </BottomSheet>
      </>
    );
  },
};
