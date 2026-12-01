import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: "neutral" | "brand" | "info" | "warning" | "negative";
  title?: ReactNode;
  children?: ReactNode;
  /** 지정 시 닫기 버튼 노출 */
  onClose?: () => void;
}

const icons: Record<string, ReactNode> = {
  check: <path d="m8 12.5 2.5 2.5L16 9.5" />,
  info: <><path d="M12 11v5" /><path d="M12 8h.01" /></>,
  warn: <><path d="M12 8v5" /><path d="M12 16h.01" /></>,
};

export function Alert({ tone = "neutral", title, children, onClose, className, ...rest }: AlertProps) {
  const icon = tone === "brand" ? icons.check : tone === "warning" || tone === "negative" ? icons.warn : icons.info;
  return (
    <div role={tone === "negative" || tone === "warning" ? "alert" : "status"} className={cx("fd-alert", className)} data-tone={tone} {...rest}>
      <svg className="fd-alert__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="9.5" />
        {icon}
      </svg>
      <div className="fd-alert__body">
        {title && <div className="fd-alert__title">{title}</div>}
        {children && <div className="fd-alert__desc">{children}</div>}
      </div>
      {onClose && (
        <button className="fd-alert__close" aria-label="닫기" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      )}
    </div>
  );
}
