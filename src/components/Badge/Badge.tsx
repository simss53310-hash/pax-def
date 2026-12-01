import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "brand" | "negative" | "info" | "warning";
  variant?: "subtle" | "solid";
  shape?: "rounded" | "pill";
  /** 숫자 카운트 배지 (99 초과 시 99+) */
  count?: number;
}

export function Badge({ tone = "neutral", variant = "subtle", shape = "rounded", count, className, children, ...rest }: BadgeProps) {
  const isCount = typeof count === "number";
  return (
    <span
      className={cx("fd-badge", className)}
      data-tone={tone}
      data-variant={isCount ? "solid" : variant}
      data-shape={shape}
      data-count={isCount ? "" : undefined}
      {...rest}
    >
      {isCount ? (count > 99 ? "99+" : count) : children}
    </span>
  );
}
