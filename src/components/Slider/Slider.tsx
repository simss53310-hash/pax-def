import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface SliderProps {
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /**
   * continuous: 범위 안의 값을 직접 선택, 트랙 왼쪽이 채워짐
   * discrete: 정해진 지점으로 스냅, 지점 도달 시 진동, 트랙 채움 없음
   */
  type?: "continuous" | "discrete";
  /** discrete일 때 지점 간격 */
  step?: number;
  /** 옵션 영역 — 양 끝 아이콘 */
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  /** 옵션 영역 — 선택 값을 숫자로 표시 */
  showValue?: boolean;
  formatValue?: (v: number) => string;
  disabled?: boolean;
  /** 카메라 필터처럼 세로로 쓸 때 */
  orientation?: "horizontal" | "vertical";
  "aria-label": string;
  className?: string;
}

/** 특정 범위에서 값을 고르는 슬라이더. 값은 즉시 적용됩니다. 드래그&드롭, 탭&점프를 모두 지원합니다. */
export function Slider({
  min = 0, max = 100, value, defaultValue, onChange, type = "continuous", step, startIcon, endIcon, showValue, formatValue,
  disabled, orientation = "horizontal", className, ...rest
}: SliderProps) {
  const [inner, setInner] = useState(defaultValue ?? min);
  const v = value ?? inner;
  const last = useRef(v);
  const id = useId();
  const s = type === "discrete" ? step ?? (max - min) / 4 : step ?? 1;
  const pct = ((v - min) / (max - min)) * 100;
  const ticks = type === "discrete" ? Math.round((max - min) / s) + 1 : 0;
  const handle = (n: number) => {
    if (type === "discrete" && n !== last.current && typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(8);
    last.current = n;
    if (value === undefined) setInner(n);
    onChange?.(n);
  };
  return (
    <div className={cx("pd-slider", className)} data-type={type} data-orientation={orientation} data-disabled={disabled || undefined}
      style={{ "--pd-slider-pct": `${pct}%` } as CSSProperties}>
      {startIcon}
      <div className="pd-slider__wrap">
        {ticks > 0 && <div className="pd-slider__ticks" aria-hidden>{Array.from({ length: ticks }, (_, i) => <span key={i} className="pd-slider__tick" />)}</div>}
        <input id={id} type="range" className="pd-slider__input" min={min} max={max} step={s} value={v} disabled={disabled}
          aria-valuetext={formatValue?.(v)} onChange={(e) => handle(Number(e.target.value))} {...rest} />
      </div>
      {endIcon}
      {showValue && <output htmlFor={id} className="pd-slider__value">{formatValue ? formatValue(v) : v}</output>}
    </div>
  );
}
