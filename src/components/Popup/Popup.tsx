import { useEffect, useId, useRef, type ReactNode } from "react";
import { BoxButton } from "../BoxButton/BoxButton";
import { cx } from "../../utils/cx";

export interface PopupAction {
  label: string;
  onClick: () => void;
  /** primary: 주요 액션 / destructive: 삭제 등 / dismiss: 닫기 */
  kind?: "primary" | "destructive" | "dismiss";
}

export interface PopupProps {
  open: boolean;
  /** 팝업을 닫는 동작 (ESC, dismiss 버튼) */
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  image?: string;
  /** 진행 표시, 페이지네이션 등 선택 요소 */
  option?: ReactNode;
  /**
   * vertical: 액션 버튼을 강조하는 세로 버튼형 (1~3개, primary가 위)
   * simple: 기본 알림형 (1~2개, 가로, primary가 오른쪽)
   */
  type?: "vertical" | "simple";
  /** 버튼은 반드시 닫기 수단을 포함해야 합니다. 순서대로 [dismiss, primary] 로 넘기면 배치는 타입 규칙을 따릅니다. */
  actions: PopupAction[];
  /** 스크림(배경) 탭으로 닫기. iOS 기본은 닫지 않음(false) */
  closeOnScrim?: boolean;
  className?: string;
}

/** 앱 콘텐츠 앞에 나타나 중요한 정보를 전달하거나 결정을 요청하는 LINE 커스텀 팝업 */
export function Popup({ open, onClose, title, description, image, option, type = "simple", actions, closeOnScrim = false, className }: PopupProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const tId = useId(), dId = useId();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const dismiss = actions.filter((a) => (a.kind ?? "dismiss") === "dismiss");
  const main = actions.filter((a) => a.kind === "primary" || a.kind === "destructive");
  // simple: 가로 — dismiss 왼쪽, primary 오른쪽 / vertical: primary 위, dismiss 아래
  const ordered = type === "simple" ? [...dismiss, ...main] : [...main, ...dismiss];

  return (
    <dialog ref={ref} className={cx("pd-popup", className)} data-type={type} aria-labelledby={title ? tId : undefined} aria-describedby={description ? dId : undefined}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (closeOnScrim && e.target === ref.current) onClose(); }}>
      {image && <img className="pd-popup__image" src={image} alt="" />}
      <div className="pd-popup__content">
        {title && <h2 id={tId} className="pd-popup__title">{title}</h2>}
        {description && <p id={dId} className="pd-popup__desc">{description}</p>}
        {option && <div className="pd-popup__option">{option}</div>}
      </div>
      <div className="pd-popup__actions">
        {ordered.map((a) =>
          type === "simple" ? (
            <button key={a.label} type="button" className="pd-popup__simple-btn" data-primary={a.kind === "primary" || undefined} data-destructive={a.kind === "destructive" || undefined} onClick={a.onClick}>{a.label}</button>
          ) : (
            <BoxButton key={a.label} size="large" fullWidth onClick={a.onClick}
              buttonType={a.kind === "destructive" ? "solid-red" : a.kind === "primary" ? "solid-primary" : "outline-gray"}>{a.label}</BoxButton>
          ),
        )}
      </div>
    </dialog>
  );
}
