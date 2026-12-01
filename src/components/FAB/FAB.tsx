import { useState, type ButtonHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { Icon, type IconName } from "../Icon/Icon";

export interface FABProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  "aria-label": string;
  /** 대표 동작 아이콘. '+'(plus)는 확장형에만 씁니다. */
  icon: IconName;
  /** primary: 1Depth 기본 / white: 주로 2Depth */
  type?: "primary" | "white";
}

/** 화면에서 가장 기본적이고 흔한 작업을 수행하는 플로팅 액션 버튼. 크기·색 커스터마이즈 불가 */
export function FAB({ icon, type = "primary", className, ...rest }: FABProps) {
  return (
    <button type="button" className={cx("pd-fab", className)} data-type={type} {...rest}>
      <Icon name={icon} size={26} stroke={1.8} />
    </button>
  );
}

export interface FABAction { icon: IconName; label: string; onClick: () => void }

export interface FABContainerProps {
  /** 단일 FAB */
  icon?: IconName;
  label: string;
  onClick?: () => void;
  /** 지정하면 확장형(2Depth, 3~6개). 메인 버튼은 '+' 아이콘 */
  actions?: FABAction[];
  /** 하단 내비게이션이 있으면 그 위에 배치 */
  aboveBottomNav?: boolean;
}

/**
 * 화면 오른쪽 아래(마진 16)에 고정되는 FAB 배치 컨테이너.
 * 부모 요소는 position: relative 여야 합니다.
 */
export function FABContainer({ icon = "edit", label, onClick, actions, aboveBottomNav }: FABContainerProps) {
  const [open, setOpen] = useState(false);
  const expandable = !!actions?.length;
  return (
    <>
      {open && <div className="pd-fab-scrim" onClick={() => setOpen(false)} />}
      <div className="pd-fab-anchor" data-above-nav={aboveBottomNav || undefined}>
        {open && actions?.map((a, i) => (
          <div key={a.label} className="pd-fab-item" style={{ animationDelay: `${(actions.length - i) * 30}ms` }}>
            <span className="pd-fab-item__label">{a.label}</span>
            <FAB type="white" icon={a.icon} aria-label={a.label} onClick={() => { setOpen(false); a.onClick(); }} />
          </div>
        ))}
        <FAB
          icon={expandable ? "plus" : icon}
          aria-label={label}
          aria-expanded={expandable ? open : undefined}
          onClick={expandable ? () => setOpen((o) => !o) : onClick}
        />
      </div>
    </>
  );
}
