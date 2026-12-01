import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface CapsuleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "primary" | "white";
  icon?: ReactNode;
}

/** 새 콘텐츠가 있을 때 해당 스크롤 위치로 이동시키는 캡슐 버튼 (예: "새 메시지 ↓") */
export function CapsuleButton({ tone = "primary", icon, className, children, type = "button", ...rest }: CapsuleButtonProps) {
  return (
    <button type={type} className={cx("pd-capsule-button", className)} data-tone={tone} {...rest}>
      {children}
      {icon}
    </button>
  );
}
