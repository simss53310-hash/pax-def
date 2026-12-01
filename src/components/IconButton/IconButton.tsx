import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 접근성을 위한 필수 라벨 */
  "aria-label": string;
  icon: ReactNode;
  size?: "small" | "medium" | "large";
  /** overlay: 이미지 위에서 쓰는 반투명 버튼 */
  variant?: "plain" | "filled" | "overlay";
}

export function IconButton({ icon, size = "medium", variant = "plain", className, type = "button", ...rest }: IconButtonProps) {
  return (
    <button type={type} className={cx("pd-icon-button", className)} data-size={size} data-variant={variant} {...rest}>
      {icon}
    </button>
  );
}
