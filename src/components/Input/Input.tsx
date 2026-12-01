import { forwardRef, useId, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  invalid?: boolean;
  /** line: LINE 기본 밑줄형 / box: 박스형 */
  variant?: "line" | "box";
  /** 값이 있을 때 지우기 버튼 표시 */
  clearable?: boolean;
  /** 글자 수 카운터 (maxLength와 함께) */
  showCount?: boolean;
  trailing?: ReactNode;
}

/** 가입·로그인 등 중요한 정보를 입력받는 컴포넌트 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, invalid, variant = "line", clearable, showCount, trailing, className, id, value, defaultValue, onChange, maxLength, ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const [inner, setInner] = useState(String(defaultValue ?? ""));
  const current = value !== undefined ? String(value) : inner;
  const handle = (e: ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) setInner(e.target.value);
    onChange?.(e);
  };
  const clear = () => {
    if (value === undefined) setInner("");
    onChange?.({ target: { value: "" } } as ChangeEvent<HTMLInputElement>);
  };
  return (
    <div className={cx("pd-input", className)} data-variant={variant} data-invalid={invalid || undefined}>
      {label && <label className="pd-input__label" htmlFor={inputId}>{label}</label>}
      <div className="pd-input__field">
        <input ref={ref} id={inputId} className="pd-input__control" value={current} onChange={handle} maxLength={maxLength}
          aria-invalid={invalid || undefined} aria-describedby={hintId} {...rest} />
        {clearable && current && (
          <button type="button" className="pd-input__clear" aria-label="입력 내용 지우기" onClick={clear}>
            <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2 2l6 6M8 2 2 8" /></svg>
          </button>
        )}
        {trailing}
      </div>
      {(hint || showCount) && (
        <div className="pd-input__meta">
          <span id={hintId} className="pd-input__hint">{hint}</span>
          {showCount && maxLength && <span>{current.length}/{maxLength}</span>}
        </div>
      )}
    </div>
  );
});
