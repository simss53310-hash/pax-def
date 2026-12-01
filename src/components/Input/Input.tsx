import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** 입력 필드 위 라벨 */
  label?: string;
  /** 도움말 또는 오류 메시지 */
  hint?: string;
  /** 오류 상태 */
  invalid?: boolean;
  size?: "sm" | "md" | "lg";
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, invalid, size = "md", leadingIcon, trailingIcon, className, id, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  return (
    <div className={cx("fd-field", className)} data-invalid={invalid || undefined}>
      {label && <label className="fd-field__label" htmlFor={inputId}>{label}</label>}
      <div className="fd-input" data-size={size} data-invalid={invalid || undefined} data-disabled={disabled || undefined}>
        {leadingIcon}
        <input
          ref={ref}
          id={inputId}
          className="fd-input__control"
          aria-invalid={invalid || undefined}
          aria-describedby={hintId}
          disabled={disabled}
          {...rest}
        />
        {trailingIcon}
      </div>
      {hint && <span id={hintId} className="fd-field__hint">{hint}</span>}
    </div>
  );
});
