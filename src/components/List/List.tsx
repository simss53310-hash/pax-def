import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface ListHeaderProps {
  title: ReactNode;
  count?: number;
  /** 오른쪽 액션 (이동·필터·드롭다운 등) */
  action?: ReactNode;
}

/** 리스트 섹션을 나타내는 헤더. 리스트 그룹 맨 위에 둡니다. */
export function ListHeader({ title, count, action }: ListHeaderProps) {
  return (
    <div className="pd-list-header">
      <span className="pd-list-header__title">{title}{count !== undefined && <span className="pd-list-header__count">{count}</span>}</span>
      {action}
    </div>
  );
}

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  divider?: boolean;
}

/** 텍스트·이미지가 세로로 이어진 목록 */
export function List({ divider, className, ...rest }: ListProps) {
  return <ul className={cx("pd-list", className)} data-divider={divider || undefined} {...rest} />;
}

export interface ListItemProps {
  leading?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  trailing?: ReactNode;
  size?: "medium" | "large";
  onClick?: () => void;
  href?: string;
}

export function ListItem({ leading, title, description, trailing, size = "medium", onClick, href }: ListItemProps) {
  const inner = (
    <>
      {leading}
      <span className="pd-list-item__body">
        <span className="pd-list-item__title">{title}</span>
        {description && <span className="pd-list-item__desc">{description}</span>}
      </span>
      {trailing && <span className="pd-list-item__trailing">{trailing}</span>}
    </>
  );
  return (
    <li>
      {href ? <a className="pd-list-item" data-size={size} href={href}>{inner}</a>
        : onClick ? <button type="button" className="pd-list-item" data-size={size} onClick={onClick}>{inner}</button>
        : <div className="pd-list-item" data-size={size}>{inner}</div>}
    </li>
  );
}
