import { useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /**
   * - action: 콘텐츠 관련 액션 실행 (선택 상태 없음)
   * - filter: 콘텐츠 필터링, 다중 선택, 다시 누르면 해제
   * - choice: 옵션 중 하나만 선택
   */
  kind?: "action" | "filter" | "choice";
  variant?: "solid" | "outlined";
  size?: "large" | "small";
  selected?: boolean;
  /** 프로필·썸네일 이미지 (large에서 권장) */
  image?: string;
  icon?: ReactNode;
}

/** 속성이나 액션을 짧게 표시하는 칩. 라벨에 말줄임·줄바꿈을 쓰지 않습니다. */
export function Chip({ kind = "action", variant = "solid", size = "large", selected, image, icon, className, children, type = "button", ...rest }: ChipProps) {
  const a11y =
    kind === "filter" ? { "aria-pressed": !!selected } : kind === "choice" ? { role: "radio", "aria-checked": !!selected } : {};
  return (
    <button type={type} className={cx("pd-chip", className)} data-kind={kind} data-variant={variant} data-size={size} data-has-image={image ? "" : undefined} {...a11y} {...rest}>
      {image && <img className="pd-chip__img" src={image} alt="" />}
      {children}
      {icon}
    </button>
  );
}

export interface ChipGroupProps {
  kind: "filter" | "choice";
  options: Array<{ value: string; label: ReactNode; image?: string }>;
  /** filter는 string[], choice는 string */
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  variant?: "solid" | "outlined";
  size?: "large" | "small";
  /** 줄바꿈 대신 가로 스와이프 */
  scrollable?: boolean;
  "aria-label"?: string;
}

export function ChipGroup({ kind, options, defaultValue, onChange, variant, size, scrollable, ...rest }: ChipGroupProps) {
  const [value, setValue] = useState<string[]>(
    Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : kind === "choice" && options[0] ? [options[0].value] : [],
  );
  const toggle = (v: string) => {
    const next = kind === "choice" ? [v] : value.includes(v) ? value.filter((x) => x !== v) : [...value, v];
    setValue(next);
    onChange?.(kind === "choice" ? next[0] : next);
  };
  return (
    <div className="pd-chip-group" role={kind === "choice" ? "radiogroup" : "group"} data-scroll={scrollable || undefined} {...rest}>
      {options.map((o) => (
        <Chip key={o.value} kind={kind} variant={variant} size={size} image={o.image} selected={value.includes(o.value)} onClick={() => toggle(o.value)}>
          {o.label}
        </Chip>
      ))}
    </div>
  );
}
