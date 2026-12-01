import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface TabItem { value: string; label: ReactNode; content?: ReactNode; disabled?: boolean }

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 탭을 전체 너비로 균등 분할 (탭이 적을 때) */
  fitted?: boolean;
  className?: string;
}

/** 비슷한 정보를 묶어 정리하는 탭. 2개 이상, 모든 계층에서 사용. ← → Home End 키 지원 */
export function Tabs({ items, value, defaultValue, onValueChange, fitted, className }: TabsProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const base = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const select = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v); };
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    const map: Record<string, number | undefined> = {
      ArrowRight: enabled[(pos + 1) % enabled.length],
      ArrowLeft: enabled[(pos - 1 + enabled.length) % enabled.length],
      Home: enabled[0],
      End: enabled[enabled.length - 1],
    };
    const next = map[e.key];
    if (next !== undefined) { e.preventDefault(); refs.current[next]?.focus(); select(items[next].value); }
  };
  const active = items.find((it) => it.value === current);
  return (
    <div className={cx("pd-tabs", className)} data-fitted={fitted || undefined}>
      <div role="tablist" className="pd-tabs__list">
        {items.map((it, i) => (
          <button key={it.value} ref={(el) => { refs.current[i] = el; }} role="tab" id={`${base}-t-${it.value}`}
            aria-controls={`${base}-p-${it.value}`} aria-selected={it.value === current} tabIndex={it.value === current ? 0 : -1}
            disabled={it.disabled} className="pd-tabs__trigger" onClick={() => select(it.value)} onKeyDown={(e) => onKeyDown(e, i)}>
            {it.label}
          </button>
        ))}
      </div>
      {active?.content !== undefined && (
        <div role="tabpanel" id={`${base}-p-${active.value}`} aria-labelledby={`${base}-t-${active.value}`} className="pd-tabs__panel">{active.content}</div>
      )}
    </div>
  );
}
