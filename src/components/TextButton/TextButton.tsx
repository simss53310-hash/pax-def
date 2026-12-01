import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface TextButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "black" | "primary" | "blue" | "gray" | "red";
  size?: "small" | "medium";
  /** 라벨 뒤 아이콘 (예: 더보기 화살표) */
  trailingIcon?: ReactNode;
}

/** 화면 전체 콘텐츠와 관련이 적거나 주목도가 낮은 액션에 쓰는 텍스트 버튼 */
export const TextButton = forwardRef<HTMLButtonElement, TextButtonProps>(function TextButton(
  { tone = "black", size = "medium", trailingIcon, className, children, type = "button", ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={cx("pd-text-button", className)} data-tone={tone} data-size={size} {...rest}>
      {children}
      {trailingIcon}
    </button>
  );
});
