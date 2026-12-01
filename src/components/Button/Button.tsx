import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 시각적 위계 */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "negative";
  /** 크기 */
  size?: "sm" | "md" | "lg";
  /** 모서리 형태 */
  shape?: "rounded" | "pill";
  /** 부모 너비를 꽉 채움 */
  fullWidth?: boolean;
  /** 로딩 상태 (자동으로 disabled) */
  loading?: boolean;
  /** 텍스트 앞 아이콘 */
  leadingIcon?: ReactNode;
  /** 텍스트 뒤 아이콘 */
  trailingIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", shape = "rounded", fullWidth, loading, leadingIcon, trailingIcon, className, children, disabled, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("fd-button", className)}
      data-variant={variant}
      data-size={size}
      data-shape={shape}
      data-full-width={fullWidth ? "true" : undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="fd-button__spinner" aria-hidden /> : leadingIcon}
      {children}
      {!loading && trailingIcon}
    </button>
  );
});
