import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  /** circle은 LINE 스타일의 원형 체크박스 */
  shape?: "circle" | "square";
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, shape = "circle", className, disabled, ...rest },
  ref,
) {
  return (
    <label className={cx("fd-checkbox", className)} data-shape={shape} data-disabled={disabled || undefined}>
      <input ref={ref} type="checkbox" className="fd-checkbox__input" disabled={disabled} {...rest} />
      <span className="fd-checkbox__box" aria-hidden>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6.2 5 8.5l4.5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {label}
    </label>
  );
});
