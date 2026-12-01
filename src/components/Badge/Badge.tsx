import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** 새 메시지 수. max 초과 시 "max+" */
  count?: number;
  /** 숫자 없이 점으로 표시 */
  dot?: boolean;
  /** N 배지 (새 기능/콘텐츠) */
  isNew?: boolean;
  tone?: "red" | "primary" | "gray";
  max?: number;
}

/** 새 메시지·업데이트를 알리는 배지 */
export function Badge({ count, dot, isNew, tone = "red", max = 999, className, ...rest }: BadgeProps) {
  const label = dot ? undefined : isNew ? "N" : count !== undefined ? (count > max ? `${max}+` : String(count)) : undefined;
  return (
    <span className={cx("pd-badge", className)} data-tone={tone} data-dot={dot || undefined} data-new={isNew || undefined}
      role="status" aria-label={dot ? "새 알림" : isNew ? "새로운 항목" : `${label}개`} {...rest}>
      {label}
    </span>
  );
}

/** 아이콘 등에 배지를 겹쳐 표시 */
export function BadgeAnchor({ children, badge }: { children: ReactNode; badge: ReactNode }) {
  return <span className="pd-badge-anchor">{children}{badge}</span>;
}
