import type { ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import { BadgeAnchor } from "../Badge/Badge";

export interface BottomNavItem { value: string; label: string; icon: IconName; badge?: ReactNode }

export interface BottomNavigationProps {
  /** 3~5개의 최상위 목적지 */
  items: BottomNavItem[];
  value: string;
  onChange?: (value: string) => void;
}

/** 핵심 기능으로 빠르게 이동하는 하단 내비게이션 (3~5개) */
export function BottomNavigation({ items, value, onChange }: BottomNavigationProps) {
  return (
    <nav className="pd-bottom-nav" aria-label="주요 메뉴">
      {items.map((it) => (
        <button key={it.value} type="button" className="pd-bottom-nav__item" aria-current={it.value === value ? "page" : undefined} onClick={() => onChange?.(it.value)}>
          {it.badge ? <BadgeAnchor badge={it.badge}><Icon name={it.icon} size={26} /></BadgeAnchor> : <Icon name={it.icon} size={26} />}
          {it.label}
        </button>
      ))}
    </nav>
  );
}
