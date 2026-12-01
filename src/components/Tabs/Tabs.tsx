import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface TabItem {
  value: string;
  label: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** line: 밑줄형, chip: 칩형 */
  variant?: "line" | "chip";
  /** 탭이 전체 너비를 균등 분할 */
  fitted?: boolean;
  className?: string;
}

export function Tabs({ items, value, defaultValue, onValueChange, variant = "line", fitted, className }: TabsProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const baseId = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (v: string) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    let next: number | undefined;
    if (e.key === "ArrowRight") next = enabled[(pos + 1) % enabled.length];
    if (e.key === "ArrowLeft") next = enabled[(pos - 1 + enabled.length) % enabled.length];
    if (e.key === "Home") next = enabled[0];
    if (e.key === "End") next = enabled[enabled.length - 1];
    if (next !== undefined) {
      e.preventDefault();
      refs.current[next]?.focus();
      select(items[next].value);
    }
  };

  const active = items.find((it) => it.value === current);
  return (
    <div className={cx("fd-tabs", className)} data-variant={variant} data-fitted={fitted || undefined}>
      <div role="tablist" className="fd-tabs__list">
        {items.map((it, i) => {
          const selected = it.value === current;
          return (
            <button
              key={it.value}
              ref={(el) => { refs.current[i] = el; }}
              role="tab"
              id={`${baseId}-tab-${it.value}`}
              aria-controls={`${baseId}-panel-${it.value}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              disabled={it.disabled}
              className="fd-tabs__trigger"
              onClick={() => select(it.value)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {it.label}
            </button>
          );
        })}
      </div>
      {active?.content !== undefined && (
        <div role="tabpanel" id={`${baseId}-panel-${active.value}`} aria-labelledby={`${baseId}-tab-${active.value}`} className="fd-tabs__panel">
          {active.content}
        </div>
      )}
    </div>
  );
}
