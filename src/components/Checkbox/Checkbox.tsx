import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  /** circle: LINE 기본 원형, square: 약관 동의 등 */
  shape?: "circle" | "square";
  /**
   * Numbered button — 선택 순서가 필요한 다중 선택(예: 사진 전송)에서 순서 번호를 표시.
   * 지정하면 선택된 상태로 간주합니다.
   */
  number?: number;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, shape = "circle", number, className, disabled, ...rest },
  ref,
) {
  const numbered = typeof number === "number";
  return (
    <label className={cx("pd-checkbox", className)} data-shape={shape} data-disabled={disabled || undefined} data-number={numbered ? number : undefined}>
      <input ref={ref} type="checkbox" className="pd-checkbox__input" disabled={disabled} checked={numbered ? true : undefined} readOnly={numbered || undefined} {...rest} />
      <span className="pd-checkbox__box" aria-hidden>
        {numbered ? number : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6.2 5 8.5l4.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
});

/** 리스트 항목 오른쪽에 쓰는 단순 체크 표시 (선택됐을 때만 노출) */
export function Checkmark({ checked }: { checked: boolean }) {
  return checked ? (
    <span className="pd-checkmark" aria-label="선택됨" role="img">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5l4.8 4.8L19.5 7" /></svg>
    </span>
  ) : null;
}
