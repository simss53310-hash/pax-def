import { useState } from "react";
import { BoxButton } from "../../components/BoxButton/BoxButton";
import { Popup } from "../../components/Popup/Popup";
import { BottomSheet, ActionSheetItem } from "../../components/BottomSheet/BottomSheet";
import { ToastProvider, useToast } from "../../components/Toast/Toast";
import { Snackbar, SnackbarRegion } from "../../components/Snackbar/Snackbar";
import { List, ListItem } from "../../components/List/List";
import { Profile } from "../../components/Profile/Profile";
import { Radio } from "../../components/Radio/Radio";
import { Checkbox } from "../../components/Checkbox/Checkbox";
import { TopNavigation } from "../../components/TopNavigation/TopNavigation";
import { TextButton } from "../../components/TextButton/TextButton";
import { Chip } from "../../components/Chip/Chip";
import { IconButton } from "../../components/IconButton/IconButton";
import { Icon } from "../../components/Icon/Icon";

const box = { display: "flex", gap: 8, flexWrap: "wrap" as const, padding: 20, border: "1px solid #EFEFEF", borderRadius: 12, background: "#fff", margin: "12px 0 28px" };
const img = (n: number) => `https://i.pravatar.cc/160?img=${n}`;

/** 삭제 확인 3단계: 중요도에 따라 Popup / Action sheet / Toast */
function DeleteInner() {
  const toast = useToast();
  const [popup, setPopup] = useState(false);
  const [sheet, setSheet] = useState(false);
  return (
    <div style={box}>
      <BoxButton size="small" buttonType="solid-red" onClick={() => setPopup(true)}>중요: 채팅방 삭제 (Popup)</BoxButton>
      <BoxButton size="small" buttonType="outline-gray" onClick={() => setSheet(true)}>대상 확인: 사진 삭제 (Action sheet)</BoxButton>
      <BoxButton size="small" buttonType="outline-gray" onClick={() => toast.show({ icon: "trash", message: "알림을 삭제했습니다." })}>사소함: 알림 삭제 (Toast)</BoxButton>
      <Popup open={popup} onClose={() => setPopup(false)} title="채팅방을 삭제할까요?" description={"대화 내용과 사진이 모두 삭제되며\n복구할 수 없습니다."}
        actions={[{ label: "취소", onClick: () => setPopup(false) }, { label: "삭제", kind: "destructive", onClick: () => { setPopup(false); toast.show({ message: "삭제했습니다." }); } }]} />
      <BottomSheet open={sheet} onClose={() => setSheet(false)}>
        <div style={{ padding: "4px 16px 12px", display: "flex", gap: 8 }}>
          {[1, 2, 3].map((i) => <img key={i} src={`https://picsum.photos/seed/del${i}/120/120`} alt="" style={{ width: 64, height: 64, borderRadius: 6 }} />)}
        </div>
        <ActionSheetItem icon="trash" label="사진 3장 삭제" destructive onClick={() => { setSheet(false); toast.show({ message: "삭제했습니다." }); }} />
        <ActionSheetItem label="취소" onClick={() => setSheet(false)} />
      </BottomSheet>
    </div>
  );
}
export const DeleteDemo = () => <ToastProvider><DeleteInner /></ToastProvider>;

/** 생산적 액션 vs 파괴적 액션 */
function ConfirmInner() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  return (
    <div style={box}>
      <BoxButton size="small" onClick={() => toast.show({ icon: "check", message: "앨범을 만들었습니다." })}>앨범 만들기 (확인 없음)</BoxButton>
      <BoxButton size="small" buttonType="outline-gray" onClick={() => setOpen(true)}>공개 범위 전체로 변경 (확인 필요)</BoxButton>
      <Popup open={open} onClose={() => setOpen(false)} title="전체 공개로 바꿀까요?" description="친구가 아닌 사람도 게시물을 볼 수 있게 됩니다."
        actions={[{ label: "취소", onClick: () => setOpen(false) }, { label: "변경", kind: "primary", onClick: () => { setOpen(false); toast.show({ message: "변경했습니다." }); } }]} />
    </div>
  );
}
export const ConfirmationDemo = () => <ToastProvider><ConfirmInner /></ToastProvider>;

/** 단일 선택 / 다중 선택(편집 영역) */
export function SingleSelectDemo() {
  const [v, setV] = useState("Brown");
  return (
    <div style={{ ...box, display: "block", width: 343, padding: 0, overflow: "hidden" }}>
      <List>
        {["Brown", "Cony", "Sally"].map((n, i) => (
          <ListItem key={n} leading={<Profile size="small" name={n} src={img(i + 11)} />} title={n}
            trailing={<Radio name="single" aria-label={n} checked={v === n} onChange={() => setV(n)} />} />
        ))}
      </List>
    </div>
  );
}

export function MultiSelectDemo() {
  const names = ["Brown", "Cony", "Sally", "James", "Moon"];
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (n: string) => setSel((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
  const all = sel.length === names.length;
  return (
    <div style={{ ...box, display: "block", width: 343, padding: 0, overflow: "hidden" }}>
      <TopNavigation dismiss="close" title={sel.length ? `친구 선택 ${sel.length}` : "친구 선택"} actions={<TextButton tone="primary" disabled={!sel.length}>확인</TextButton>} />
      {sel.length > 0 && (
        <div style={{ display: "flex", gap: 6, padding: "8px 16px", overflowX: "auto", borderBottom: "1px solid var(--pd-color-separator)" }}>
          {sel.map((n) => <Chip key={n} size="small" image={img(names.indexOf(n) + 11)} onClick={() => toggle(n)} icon={<Icon name="close" size={12} />}>{n}</Chip>)}
        </div>
      )}
      <div style={{ padding: "8px 16px 0" }}><Checkbox label="전체 선택" checked={all} onChange={() => setSel(all ? [] : names)} /></div>
      <List>
        {names.map((n, i) => (
          <ListItem key={n} leading={<Profile size="small" name={n} src={img(i + 11)} />} title={n}
            trailing={<Checkbox aria-label={n} checked={sel.includes(n)} onChange={() => toggle(n)} />} />
        ))}
      </List>
    </div>
  );
}

/** Toast vs Snackbar */
function FeedbackInner() {
  const toast = useToast();
  const [snack, setSnack] = useState(false);
  return (
    <div style={box}>
      <BoxButton size="small" onClick={() => toast.show({ icon: "check", message: "저장됨" })}>주요 콘텐츠 관련 → Toast</BoxButton>
      <BoxButton size="small" buttonType="outline-gray" onClick={() => setSnack(true)}>부차적 결과 → Bottom Snackbar</BoxButton>
      {snack && <SnackbarRegion><Snackbar description="채팅방을 보관함으로 옮겼습니다." action={{ label: "실행 취소", onClick: () => setSnack(false) }} onClose={() => setSnack(false)} /></SnackbarRegion>}
    </div>
  );
}
export const FeedbackDemo = () => <ToastProvider><FeedbackInner /></ToastProvider>;

/** Modal view vs Normal view */
export function ModalVsNormal() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", margin: "12px 0 28px" }}>
      {[
        { label: "Normal view", dismiss: "back" as const, title: "프로필 편집" },
        { label: "Modal view", dismiss: "close" as const, title: "채팅방 만들기" },
      ].map((v) => (
        <div key={v.label} style={{ width: 280, border: "1px solid #EFEFEF", borderRadius: 12, overflow: "hidden", background: "var(--pd-color-background)" }}>
          <TopNavigation dismiss={v.dismiss} title={v.title} actions={v.dismiss === "close" ? <TextButton tone="primary">완료</TextButton> : undefined} />
          <div style={{ padding: 16, font: "var(--pd-body3)", color: "var(--pd-color-tertiary-text)" }}>
            {v.dismiss === "back" ? "슬라이드 인 · 스와이프 백 · 하단 탭 유지" : "슬라이드 업 · 아래로 당겨 닫기 · 하단 탭 없음"}
          </div>
        </div>
      ))}
    </div>
  );
}

/** 뷰어 하단 버튼 배치: 공유는 왼쪽, 저장은 오른쪽 / 삭제가 있으면 삭제 왼쪽, 공유·저장 오른쪽 */
export function ViewerBottomDemo() {
  type N = Parameters<typeof Icon>[0]["name"];
  const btn = ([l, n]: [string, N]) => <IconButton key={l} aria-label={l} icon={<Icon name={n} />} style={{ color: "#fff" }} />;
  const bar = (left: Array<[string, N]>, right: Array<[string, N]>) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", background: "#111", borderRadius: 10, width: 300 }}>
      <span style={{ display: "flex" }}>{left.map(btn)}</span><span style={{ display: "flex" }}>{right.map(btn)}</span>
    </div>
  );
  return (
    <div style={{ display: "grid", gap: 12, margin: "12px 0 28px", justifyItems: "start" }}>
      {bar([["공유", "share"]], [["저장", "download"]])}
      {bar([["삭제", "trash"]], [["공유", "share"], ["저장", "download"]])}
    </div>
  );
}
