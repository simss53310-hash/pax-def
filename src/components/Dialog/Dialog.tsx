import { useEffect, useId, useRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  /** 하단 버튼 영역 */
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** 네이티브 <dialog> 기반 모달. ESC / 배경 클릭으로 닫힙니다. */
export function Dialog({ open, onClose, title, description, actions, children, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cx("fd-dialog", className)}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="fd-dialog__content">
        {title && <h2 id={titleId} className="fd-dialog__title">{title}</h2>}
        {description && <p id={descId} className="fd-dialog__desc">{description}</p>}
        {children}
      </div>
      {actions && <div className="fd-dialog__actions">{actions}</div>}
    </dialog>
  );
}
