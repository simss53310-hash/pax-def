import { useId, useState, type ReactNode } from "react";
import { Icon } from "../Icon/Icon";

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: "top" | "bottom";
  /** blue: LINE Blue 500 (기본, 큰 툴팁) / dark */
  tone?: "blue" | "dark";
  /**
   * hover: 마우스·포커스 시 표시
   * persistent: 기능 안내용으로 처음부터 표시, 닫기 버튼 제공
   */
  trigger?: "hover" | "persistent";
}

/** 기능이 있는 영역에 부가 설명을 제공하는 툴팁 */
export function Tooltip({ content, children, placement = "top", tone = "blue", trigger = "hover" }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(trigger === "persistent");
  const hover = trigger === "hover";
  return (
    <span className="pd-tooltip-anchor" aria-describedby={open ? id : undefined}
      onMouseEnter={hover ? () => setOpen(true) : undefined} onMouseLeave={hover ? () => setOpen(false) : undefined}
      onFocus={hover ? () => setOpen(true) : undefined} onBlur={hover ? () => setOpen(false) : undefined}>
      {children}
      {open && (
        <span id={id} role="tooltip" className="pd-tooltip" data-placement={placement} data-tone={tone}>
          <span>{content}</span>
          {!hover && (
            <button type="button" className="pd-tooltip__close" aria-label="툴팁 닫기" onClick={() => setOpen(false)}><Icon name="close" size={14} stroke={1.8} /></button>
          )}
        </span>
      )}
    </span>
  );
}
