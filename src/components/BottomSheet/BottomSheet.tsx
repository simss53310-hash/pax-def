import { useEffect, useId, useRef, type ReactNode } from "react";
import { IconButton } from "../IconButton/IconButton";
import { Icon, type IconName } from "../Icon/Icon";

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  /** 높이 조절 가능한 시트임을 알리는 핸들 바 */
  handle?: boolean;
  children: ReactNode;
}

/**
 * 화면 하단에 고정되어 이전 화면과 관련된 콘텐츠를 담는 시트.
 * 기존 화면의 맥락을 유지해야 할 때 씁니다. 딤 영역 탭, 닫기 버튼, 아래로 밀기로 닫습니다.
 */
export function BottomSheet({ open, onClose, title, handle = true, children }: BottomSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const tId = useId();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog ref={ref} className="pd-sheet" aria-labelledby={title ? tId : undefined}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {handle && <span className="pd-sheet__handle" aria-hidden />}
      {title && (
        <div className="pd-sheet__header">
          <h2 id={tId} className="pd-sheet__title">{title}</h2>
          <IconButton aria-label="닫기" icon={<Icon name="close" />} onClick={onClose} />
        </div>
      )}
      <div className="pd-sheet__body">{children}</div>
    </dialog>
  );
}

export interface ActionSheetItemProps { icon?: IconName; label: string; destructive?: boolean; onClick: () => void }

/** 삭제 대상 콘텐츠를 가리지 않고 확인받을 때 쓰는 액션 시트 항목 */
export function ActionSheetItem({ icon, label, destructive, onClick }: ActionSheetItemProps) {
  return (
    <button type="button" className="pd-action-sheet-item" data-destructive={destructive || undefined} onClick={onClick}>
      {icon && <Icon name={icon} />}
      {label}
    </button>
  );
}
