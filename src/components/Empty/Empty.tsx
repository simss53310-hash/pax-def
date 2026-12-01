import type { ReactNode } from "react";
import { Icon, type IconName } from "../Icon/Icon";

export interface EmptyProps {
  icon?: IconName;
  title: ReactNode;
  description?: ReactNode;
  /** 콘텐츠를 만들도록 돕는 버튼 (Box Button 권장) */
  action?: ReactNode;
}

/** 표시할 콘텐츠가 없을 때의 빈 상태 */
export function Empty({ icon = "chat", title, description, action }: EmptyProps) {
  return (
    <div className="pd-empty">
      <span className="pd-empty__icon"><Icon name={icon} size={32} /></span>
      <p className="pd-empty__title">{title}</p>
      {description && <p className="pd-empty__desc">{description}</p>}
      {action && <div className="pd-empty__action">{action}</div>}
    </div>
  );
}
